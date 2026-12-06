"use client";

import { useEffect } from "react";

// Reveals each section's content as it scrolls into view: a short rise and fade, staggered
// across list items. Anything already on screen at load stays put, and nothing is hidden
// unless this script runs, so the page is fully readable without JavaScript.
const STEP_MS = 90;

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main > section:not(.hero) > .container").forEach((container) => {
      Array.from(container.children).forEach((child) => {
        if (!(child instanceof HTMLElement) || child.tagName === "DIALOG") return;
        if (child.tagName === "UL" || child.tagName === "OL") {
          Array.from(child.children).forEach((li, i) => {
            if (li instanceof HTMLElement) {
              li.style.setProperty("--reveal-delay", `${i * STEP_MS}ms`);
              targets.push(li);
            }
          });
        } else {
          targets.push(child);
        }
      });
    });

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("is-revealed");
          // Hand the element back to its normal styles once the reveal has played.
          const delay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
          timers.push(
            window.setTimeout(() => {
              el.removeAttribute("data-reveal");
              el.classList.remove("is-revealed");
              el.style.removeProperty("--reveal-delay");
            }, 900 + delay),
          );
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of targets) {
      // Skip anything already in view when the page loads.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      el.setAttribute("data-reveal", "");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, []);

  return null;
}
