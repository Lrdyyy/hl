"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { stackedLogo } from "./logoData";

/*
  Scroll sequence (decorative, aria-hidden):
  1. The logo card sits under the hero copy.
  2. Scrolling down, it glides to the centre of the screen and pins there while six
     service cards fade in around it and orbit clockwise.
  3. The orbit settles at a fixed angle and stays; the page then scrolls on normally.
  Scrolling back up plays it in reverse. Reduced motion: a still frame of step 2.
*/

const n = (i: number) => ({ "--n": i }) as CSSProperties;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path className="tick" d="M6 12.5l4 4 8-9" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className={`orbit-card orbit-card--${id}`} data-orbit>
      <div className="scard">
        <p className="scard-label">{label}</p>
        {children}
      </div>
    </div>
  );
}

export default function HeroStage() {
  const seqRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seq = seqRef.current;
    const logo = logoRef.current;
    if (!seq || !logo) return;
    const cards = Array.from(seq.querySelectorAll<HTMLElement>("[data-orbit]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = (approach: number, pinned: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const u = vw <= 640 ? vw * 0.0016 : Math.min(1, vw * 0.001, vh * 0.0011);
      const rx = Math.min(vw * 0.36, 520);
      const ry = Math.min(vh * 0.32, 320);

      const appear = smooth((approach - 0.3) / 0.7);
      // The orbit turns while scrolling and comes to rest at a fixed angle: the sequence
      // ends on that frame and the page then scrolls on normally.
      const angle = approach * 60 + pinned * 240;

      // Logo card: rises from under the hero copy into the centre of the screen.
      const offset = (-0.22 + 0.22 * smooth(approach)) * vh;
      const tiltY = Math.sin((angle * Math.PI) / 180) * 8 * appear * (1 - pinned);
      logo.style.transform = `translate(-50%, -50%) translateY(${offset.toFixed(1)}px) rotateY(${tiltY.toFixed(2)}deg)`;

      const spread = 0.55 + 0.45 * appear;
      cards.forEach((el, i) => {
        const theta = ((-90 + i * 60 + angle) * Math.PI) / 180;
        const x = Math.cos(theta) * rx * spread;
        const y = Math.sin(theta) * ry * spread + offset;
        const depth = Math.sin(theta); // 1 = front (bottom of the ring), -1 = back (top)
        const front = (depth + 1) / 2;
        const scale = (0.84 + 0.16 * front) * (0.88 + 0.12 * appear);
        const blur = (1 - front) * 2.5 * u + (1 - appear) * 12 * u;
        const opacity = appear * (0.55 + 0.45 * front);
        const turn = -Math.cos(theta) * 16;
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${turn.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
        el.style.zIndex = depth > 0 ? "3" : "1";
      });
    };

    if (reduce) {
      seq.dataset.in = "1";
      render(1, 1);
      const onResize = () => render(1, 1);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let raf = 0;
    let startTop = 0; // distance from page top to the sequence at scroll 0
    const measure = () => {
      startTop = Math.max(1, seq.getBoundingClientRect().top + window.scrollY);
    };
    const frame = () => {
      raf = 0;
      const rect = seq.getBoundingClientRect();
      const approach = clamp01(1 - rect.top / startTop);
      const pinned = clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      render(approach, pinned);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    frame();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            seq.dataset.in = "1";
            delete seq.dataset.off;
          } else {
            seq.dataset.off = "1";
          }
        }
      },
      { threshold: 0 },
    );
    io.observe(seq);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="seq" ref={seqRef} aria-hidden="true">
      <div className="seq-pin">
        <div className="seq-scene">
          <Card id="lp" label="Landing page">
            <div className="lp">
              <span className="lp-bar" />
              <span className="lp-h" />
              <span className="lp-h lp-h--s" />
              <span className="lp-bar lp-bar--s" />
              <span className="lp-btn">Book a service call</span>
            </div>
          </Card>

          <Card id="app" label="Web app">
            <div className="form">
              <div className="field"><span>Service</span><b>Repair</b></div>
              <div className="field"><span>Preferred day</span><b>Tuesday<i className="caret" /></b></div>
              <span className="form-btn">Request a quote</span>
            </div>
          </Card>

          <Card id="sec" label="Security">
            <ul className="checks">
              {["HTTPS enforced", "Hardened forms", "Access checks"].map((t, i) => (
                <li style={n(i)} key={t}>
                  <span className="ck"><Tick /></span>
                  {t}
                </li>
              ))}
            </ul>
          </Card>

          <Card id="auto" label="Automation">
            <ol className="flow">
              {["New enquiry", "Reply sent", "Call booked"].map((t, i) => (
                <li className="node" style={n(i)} key={t}>
                  <span className="dot" />
                  {t}
                </li>
              ))}
            </ol>
          </Card>

          <Card id="sw" label="Follow-ups">
            <div className="sws">
              {["Auto-reply", "Reminders", "Review request"].map((t, i) => (
                <div className="sw-row" style={n(i)} key={t}>
                  <span>{t}</span>
                  <span className="sw" />
                </div>
              ))}
            </div>
          </Card>

          <Card id="scale" label="Scale">
            <ul className="checks checks--slow">
              {["Build", "Automate", "Secure", "Scale"].map((t, i) => (
                <li style={n(i)} key={t}>
                  <span className="ck"><Tick /></span>
                  {t}
                </li>
              ))}
            </ul>
          </Card>

          <div className="logo-card" ref={logoRef}>
            <div className="logo-card-in">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={stackedLogo} alt="" width={640} height={668} draggable={false} fetchPriority="high" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
