"use client";

import { useEffect } from "react";

// Draws the How we work line once the timeline scrolls into view: the line fills step by step
// and each dot lights up in turn (see .timeline[data-drawn] in globals.css). Without
// JavaScript, or with reduced motion, the timeline simply shows complete.
export default function TimelineDraw() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".timeline");
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.setAttribute("data-drawn", "");
      return;
    }
    el.setAttribute("data-draw", "");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.setAttribute("data-drawn", "");
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return null;
}
