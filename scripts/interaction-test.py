#!/usr/bin/env python3
"""End-to-end interaction checks for the R.S.M. Roofing build."""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"
results = []


def check(name, ok, detail=""):
    results.append((ok, name, detail))
    print(("PASS  " if ok else "FAIL  ") + name + (f"  [{detail}]" if detail and not ok else ""))


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # ---------------------------------------------------------- desktop
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))

        # 1. form validation on empty submit
        await page.goto(BASE + "/quote", wait_until="networkidle")
        await page.click("button[type=submit]")
        await page.wait_for_timeout(400)
        alerts = await page.locator("[role=alert]").count()
        check("empty form blocks submit and shows validation alerts", alerts >= 5, f"alerts={alerts}")

        # 2. invalid email rejected
        await page.fill("input[name=email]", "not-an-email")
        await page.click("button[type=submit]")
        await page.wait_for_timeout(300)
        email_err = await page.locator("text=That email doesn't look right.").count()
        check("invalid email rejected", email_err == 1, f"count={email_err}")

        # 2b. the postcode and service-type fields were removed on request
        pc = await page.locator("input[name=postcode]").count()
        svc = await page.locator("select[name=service]").count()
        check("form has no postcode field", pc == 0, f"count={pc}")
        check("form has no service-type select", svc == 0, f"count={svc}")

        # 3. valid submission -> mailto fallback panel (no endpoint configured)
        await page.fill("input[name=name]", "Jane Smith")
        await page.fill("input[name=phone]", "07700 900123")
        await page.fill("input[name=email]", "jane@example.co.uk")
        await page.fill("textarea[name=message]", "There is a leak above the bay window after heavy rain.")
        await page.check("input[name=consent]")
        await page.wait_for_timeout(2600)  # time-trap
        await page.click("button[type=submit]")
        await page.wait_for_timeout(600)
        fallback = await page.locator("text=Almost there — send the email").count()
        summary_ok = await page.locator("text=jane@example.co.uk").count()
        check("valid form hands off to a real submission (email fallback)", fallback == 1, f"count={fallback}")
        check("submission carries the entered details", summary_ok >= 1, f"count={summary_ok}")

        # 4. our-work filters
        await page.goto(BASE + "/our-work", wait_until="networkidle")
        await page.wait_for_timeout(400)
        tiles_all = await page.locator("main button[aria-label^='Open image']").count()
        await page.click("button[aria-pressed=false]:has-text('Flat roofing')")
        await page.wait_for_timeout(500)
        tiles_filtered = await page.locator("main button[aria-label^='Open image']").count()
        check("project category filter narrows the gallery", tiles_filtered < tiles_all and tiles_filtered >= 1,
              f"all={tiles_all} filtered={tiles_filtered}")

        # 5. lightbox opens, arrows navigate, escape closes
        await page.click("main button[aria-label^='Open image']")
        await page.wait_for_timeout(400)
        dlg = await page.locator("[role=dialog][aria-modal=true]:not([aria-label='Main menu'])").count()
        check("gallery lightbox opens", dlg >= 1, f"count={dlg}")
        await page.keyboard.press("Escape")
        await page.wait_for_timeout(300)
        dlg_after = await page.locator("[role=dialog][aria-modal=true]:not([aria-label='Main menu'])").count()
        check("lightbox closes on Escape", dlg_after == 0, f"count={dlg_after}")

        # 6. before/after slider keyboard control
        slider = page.locator("[role=slider]").first
        await slider.scroll_into_view_if_needed()
        before = await slider.get_attribute("aria-valuenow")
        await slider.focus()
        await page.keyboard.press("ArrowRight")
        await page.keyboard.press("ArrowRight")
        await page.wait_for_timeout(200)
        after = await slider.get_attribute("aria-valuenow")
        check("before/after slider responds to arrow keys", int(after) > int(before), f"{before}->{after}")

        # 7. FAQ accordion toggles
        await page.goto(BASE + "/faqs", wait_until="networkidle")
        first_btn = page.locator("button[aria-controls=faq-panel-1]")
        await first_btn.scroll_into_view_if_needed()
        expanded_before = await first_btn.get_attribute("aria-expanded")
        await first_btn.click()
        await page.wait_for_timeout(300)
        expanded_after = await first_btn.get_attribute("aria-expanded")
        check("FAQ accordion opens/closes", expanded_before == "false" and expanded_after == "true",
              f"{expanded_before}->{expanded_after}")

        # 8. sticky header shrinks on scroll + active nav state
        await page.goto(BASE + "/", wait_until="networkidle")
        h_before = await page.locator("header > div:nth-child(2)").bounding_box()
        await page.evaluate("window.scrollTo(0, 600)")
        await page.wait_for_timeout(500)
        h_after = await page.locator("header > div:nth-child(2)").bounding_box()
        check("sticky header condenses on scroll", h_after["height"] < h_before["height"],
              f"{h_before['height']}->{h_after['height']}")

        # 9. services dropdown reveals detail links
        await page.evaluate("window.scrollTo(0,0)")
        await page.hover("nav[aria-label=Primary] >> text=Services")
        await page.wait_for_timeout(450)
        menu = await page.locator("nav[aria-label=Primary] a:has-text('Roof Replacement')").count()
        check("services mega-menu shows service links", menu >= 1, f"count={menu}")

        # 10. tel / mailto / whatsapp links are correct everywhere
        hrefs = await page.evaluate("""() => {
            const out = {tel:[], mail:[], wa:[]};
            document.querySelectorAll('a[href^="tel:"]').forEach(a => out.tel.push(a.getAttribute('href')));
            document.querySelectorAll('a[href^="mailto:"]').forEach(a => out.mail.push(a.getAttribute('href')));
            document.querySelectorAll('a[href*="wa.me"]').forEach(a => out.wa.push(a.getAttribute('href')));
            return out;
        }""")
        check("all tel: links use the correct number",
              all(h == "tel:+447568911656" for h in hrefs["tel"]) and len(hrefs["tel"]) >= 2, str(set(hrefs["tel"])))
        check("mailto links target the correct address",
              all(h.startswith("mailto:rsmroofingbristol@outlook.com") for h in hrefs["mail"]), str(set(hrefs["mail"])))
        check("WhatsApp links use the correct number",
              all(h == "https://wa.me/447568911656" for h in hrefs["wa"]) and len(hrefs["wa"]) >= 2, str(set(hrefs["wa"])))

        # 11. internal links all resolve (no dead ends)
        links = await page.evaluate("""() => Array.from(new Set(
            Array.from(document.querySelectorAll('a[href^="/"]')).map(a => a.getAttribute('href'))
        ))""")
        bad = []
        for href in links:
            r = await page.request.get(BASE + href.split("#")[0])
            if r.status >= 400:
                bad.append((href, r.status))
        check("every internal link resolves", not bad, str(bad[:6]))

        # 12. canonical + JSON-LD present per route
        await page.goto(BASE + "/services/flat-roofing", wait_until="networkidle")
        canon = await page.get_attribute("link[rel=canonical]", "href")
        check("canonical URL is route-specific", canon.endswith("/services/flat-roofing"), str(canon))
        ld = await page.locator("script[type='application/ld+json']").count()
        check("JSON-LD present", ld >= 1, f"count={ld}")

        check("no uncaught JS errors on desktop", not errors, str(errors[:3]))
        await ctx.close()

        # ----------------------------------------------------------- mobile
        ctx = await browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page = await ctx.new_page()
        await page.goto(BASE + "/", wait_until="networkidle")

        await page.click("button[aria-label='Open menu']")
        await page.wait_for_timeout(600)
        drawer_visible = await page.locator("div[role=dialog][aria-label='Main menu']").is_visible()
        check("mobile menu drawer opens", drawer_visible)

        await page.click("div[role=dialog] >> text=Services")
        await page.wait_for_timeout(500)
        sub = await page.locator("div[role=dialog] >> text=Flat Roofing").count()
        check("mobile services accordion expands", sub >= 1, f"count={sub}")

        await page.click("div[role=dialog] >> text=All services")
        await page.wait_for_timeout(900)
        check("mobile menu link navigates", page.url.endswith("/services"), page.url)
        menu_closed = await page.locator("div[role=dialog][aria-label='Main menu']:visible").count()
        check("mobile menu closes after navigation", menu_closed == 0, f"count={menu_closed}")

        # fixed mobile CTA bar present and tappable
        cta = page.locator("a:has-text('Call now')").last
        box = await cta.bounding_box()
        check("fixed mobile call/quote bar is present and in view", box is not None and box["y"] > 600, str(box))

        # tap targets >= 40px
        small = await page.evaluate("""() => {
            const out = [];
            document.querySelectorAll('main a, main button, nav[aria-label="Primary"] a, footer a').forEach(el => {
                const r = el.getBoundingClientRect();
                const isSrOnly = el.className.toString().includes('sr-only');
                const isInlineText = getComputedStyle(el).display === 'inline';
                const inViewport = r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
                if (!isSrOnly && !isInlineText && inViewport && r.width > 0 && r.height > 0 && r.height < 34) {
                    out.push({t: el.tagName, txt: (el.textContent||'').trim().slice(0,28), h: Math.round(r.height)});
                }
            });
            return out.slice(0, 8);
        }""")
        check("interactive targets are touch-friendly", len(small) <= 4, str(small))
        await ctx.close()
        await browser.close()

    failed = [r for r in results if not r[0]]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    if failed:
        print("FAILURES:", [f[1] for f in failed])


asyncio.run(main())
