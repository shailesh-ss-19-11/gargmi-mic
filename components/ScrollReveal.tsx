"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Global scroll-reveal. Watches every element carrying a `data-reveal`
 * attribute and adds `.is-visible` when it scrolls into view.
 * Add `data-reveal` (fade-up), or `data-reveal="left|right|zoom"` for a
 * direction, and `style={{ "--reveal-delay": "120ms" }}` to stagger.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    // If IntersectionObserver is unavailable, just show everything.
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => {
      // Reveal immediately if already in view on load (e.g. hero).
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        obs.observe(el);
      }
    });

    return () => obs.disconnect();
  }, [pathname]);

  return null;
}
