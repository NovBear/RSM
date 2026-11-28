import { useEffect, useRef, useState } from "react";

/**
 * Adds `.is-visible` to every `[data-reveal]` element as it enters the viewport.
 *
 * Uses IntersectionObserver for the animation timing, plus a passive scroll
 * fallback so anything that has already passed above the viewport (fast
 * scrolling, anchor jumps, restored scroll positions) is revealed too — content
 * must never be left permanently invisible.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const reveal = (el: Element) => el.classList.add("is-visible");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    nodes.forEach((n) => {
      if (!n.classList.contains("is-visible")) io.observe(n);
    });

    // Safety net: anything at or above the fold once the user scrolls.
    let ticking = false;
    const sweep = () => {
      ticking = false;
      const limit = window.innerHeight * 0.94;
      nodes.forEach((n) => {
        if (n.classList.contains("is-visible")) return;
        const rect = n.getBoundingClientRect();
        if (rect.top < limit) {
          reveal(n);
          io.unobserve(n);
        }
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(sweep);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Elements already on screen at mount.
    window.requestAnimationFrame(sweep);
    const lateSweep = window.setTimeout(sweep, 1200);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(sweep as unknown as number);
      window.clearTimeout(lateSweep);
      nodes = [];
    };
  }, []);
}

/** Lock body scroll while a modal / mobile menu is open. */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [locked]);
}

/** True once the page has been scrolled past `offset` px. */
export function useScrolled(offset = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

/** Tracks which section id is currently in view (for nav active states). */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const idsRef = useRef(ids);
  idsRef.current = ids;

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    idsRef.current.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return active;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}
