#!/usr/bin/env python3
"""Screenshot + console-error audit for the R.S.M. Roofing build."""
import asyncio, sys, os
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"
OUT = "/home/user/rsm-roofing/audit"
os.makedirs(OUT, exist_ok=True)

PAGES = [
    ("home", "/"),
    ("services", "/services"),
    ("service-roof-repairs", "/services/roof-repairs"),
    ("service-flat-roofing", "/services/flat-roofing"),
    ("our-work", "/our-work"),
    ("about", "/about"),
    ("reviews", "/reviews"),
    ("faqs", "/faqs"),
    ("contact", "/contact"),
    ("quote", "/quote"),
    ("privacy", "/privacy"),
    ("404", "/does-not-exist"),
]

VIEWPORTS = [("desktop", 1440, 900), ("mobile", 390, 844)]

async def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for vname, w, h in VIEWPORTS:
            ctx = await browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
            page = await ctx.new_page()
            problems = []
            page.on("console", lambda m: problems.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
            page.on("pageerror", lambda e: problems.append(f"pageerror: {e}"))
            page.on("requestfailed", lambda r: problems.append(f"requestfailed: {r.url} {r.failure}"))
            for name, path in PAGES:
                if only and only not in name and only not in path:
                    continue
                await page.goto(BASE + path, wait_until="networkidle")
                # walk the page in viewport-sized steps (mimics real scrolling so
                # the reveal observer and lazy images behave as they would for a user)
                height = await page.evaluate("() => document.body.scrollHeight")
                y = 0
                while y < min(height, 14000):
                    await page.evaluate(f"window.scrollTo(0, {y})")
                    await page.wait_for_timeout(240)
                    y += h
                await page.evaluate("window.scrollTo(0, 0)")
                await page.wait_for_timeout(600)
                # detect horizontal overflow
                overflow = await page.evaluate(
                    "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                )
                # broken images
                broken = await page.evaluate(
                    "() => Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src)"
                )
                # segmented screenshots (full-page capture fails on very tall pages)
                height = await page.evaluate("() => document.body.scrollHeight")
                seg = 0
                y = 0
                while y < min(height, 12000):
                    await page.evaluate(f"window.scrollTo(0, {y})")
                    await page.wait_for_timeout(420)
                    await page.screenshot(path=f"{OUT}/{vname}-{name}-{seg:02d}.png")
                    y += h
                    seg += 1
                flag = "OVERFLOW" if overflow > 1 else ""
                print(f"[{vname}] {path:32} overflow={overflow:3} broken_imgs={len(broken)} {flag}")
                for b in broken[:5]:
                    print("    broken:", b)
            if problems:
                uniq = sorted(set(problems))
                print(f"  !! {len(uniq)} console/network issues on {vname}")
                for u in uniq[:12]:
                    print("    -", u[:220])
            await ctx.close()
        await browser.close()

asyncio.run(main())
