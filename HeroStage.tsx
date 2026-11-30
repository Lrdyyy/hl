"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { stackedLogo } from "./logoData";

/*
  Scroll sequence (decorative, aria-hidden):
  1. The logo card sits under the hero copy.
  2. Scrolling down, it glides to the centre of the screen and pins there while six
     cards fade in out of a blur and orbit clockwise.
  3. The orbit slows and each card stops, sharp, at a corner of the hexagon:
     Web development on top, Chat with us at the bottom. The page then scrolls on.
  Scrolling back up plays it in reverse. Reduced motion: the final frame, no motion.
*/

const n = (i: number) => ({ "--n": i }) as CSSProperties;
// Clockwise slot of each card around the hexagon, 0 = top corner. Card 1 is on top and
// card 6 is the opposite corner, at the bottom.
const SLOT = [0, 1, 2, 4, 5, 3];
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
      const u = vw <= 640 ? vw * 0.00215 : Math.min(1, vw * 0.001, vh * 0.0011);
      const rx = Math.min(vw * (vw <= 640 ? 0.3 : 0.3), 440);
      const ry = Math.min(vh * (vw <= 640 ? 0.34 : 0.3), vw <= 640 ? 300 : 250);

      // One progress value for the whole move; it is finished a little before the end of
      // the pinned stretch so the final frame holds still for a moment.
      const g = clamp01((approach * 0.35 + pinned * 0.65) / 0.8);
      const fadeIn = smooth(g / 0.4);
      const sharp = smooth(g / 0.85); // 0 = blurred and moving, 1 = sharp and at rest
      // Remaining turn, in degrees: starts large and eases out to exactly 0, so every
      // card lands on its corner.
      const rot = 300 * Math.pow(1 - g, 3);

      // Logo card: rises from under the hero copy into the centre of the screen.
      const offset = (-0.22 + 0.25 * smooth(approach)) * vh; // settles slightly below centre, clear of the header
      const tiltY = Math.sin((rot * Math.PI) / 180) * 8 * fadeIn;
      logo.style.transform = `translate(-50%, -50%) translateY(${offset.toFixed(1)}px) rotateY(${tiltY.toFixed(2)}deg)`;

      const spread = 0.55 + 0.45 * smooth(g / 0.7);
      const cardScale = vw <= 640 ? (vh < 740 ? 0.64 : 0.74) : 0.9;
      cards.forEach((el, i) => {
        const theta = ((-90 + SLOT[i] * 60 - rot) * Math.PI) / 180;
        const x = Math.cos(theta) * rx * spread;
        const y = Math.sin(theta) * ry * spread + offset;
        const depth = Math.sin(theta); // 1 = front (bottom of the ring), -1 = back (top)
        const front = (depth + 1) / 2;
        // Depth shading only while the orbit is moving; at rest every card is equal.
        const shade = 1 - sharp;
        const scale = cardScale * (1 - 0.16 * (1 - front) * shade) * (0.88 + 0.12 * fadeIn);
        const blur = ((1 - front) * 2 * shade + (1 - sharp) * 9) * u;
        const opacity = fadeIn * (1 - 0.45 * (1 - front) * shade);
        const turn = -Math.cos(theta) * 16 * shade;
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
          <Card id="lp" label="Web development">
            <div className="lp">
              <span className="lp-bar" />
              <span className="lp-h" />
              <span className="lp-h lp-h--s" />
              <span className="lp-bar lp-bar--s" />
              <span className="lp-btn">Book a service call</span>
            </div>
          </Card>

          <Card id="auto" label="Automations">
            <ol className="flow">
              {["New enquiry", "Reply sent", "Call booked"].map((t, i) => (
                <li className="node" style={n(i)} key={t}>
                  <span className="dot" />
                  {t}
                </li>
              ))}
            </ol>
          </Card>

          <Card id="cloud" label="Cloud">
            <div className="sws">
              {["Hosting", "Backups", "Monitoring"].map((t, i) => (
                <div className="sw-row" style={n(i)} key={t}>
                  <span>{t}</span>
                  <span className="sw" />
                </div>
              ))}
            </div>
          </Card>

          <Card id="ai" label="AI">
            <div className="chat">
              <span className="bub bub--in">Need a repair visit</span>
              <span className="bub bub--out">Booked for Tuesday</span>
              <span className="typing"><i /><i /><i /></span>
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

          <Card id="chat" label="Chat with us">
            <div className="cta">
              <p className="cta-t">For more details</p>
              <span className="form-btn cta-btn">Start a chat</span>
            </div>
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
