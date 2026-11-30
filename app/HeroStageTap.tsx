"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { stackedLogo } from "./logoData";
import "./tap.css";

/*
  Tap variant (decorative stage, one real button):
  - The service cards are hidden. The logo blinks the accent colour to say "press me".
  - Press it (click, tap, Enter or Space) and the six cards come out from behind the logo,
    fading in from a blur as they move out to the corners of the hexagon:
    Web development on top, Chat with us at the bottom. Press again (or Escape) to put them away.
*/

const n = (i: number) => ({ "--n": i }) as CSSProperties;
// Clockwise slot around the hexagon, 0 = top. Card 6 sits opposite card 1.
const SLOT = [0, 1, 2, 4, 5, 3];

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path className="tick" d="M6 12.5l4 4 8-9" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ id, label, i, children }: { id: string; label: string; i: number; children: ReactNode }) {
  return (
    <div className={`orbit-card orbit-card--${id}`} data-orbit style={{ "--i": i } as CSSProperties}>
      <div className="scard">
        <p className="scard-label">{label}</p>
        {children}
      </div>
    </div>
  );
}

export default function HeroStageTap() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Where each card rests: the same hexagon ring as the scroll version.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const place = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const phone = window.innerWidth <= 640;
      const rx = Math.min(w * 0.3, 440);
      const ry = Math.min(h * (phone ? 0.37 : 0.36), phone ? 300 : 270);
      const s = phone ? (window.innerHeight < 740 ? 0.64 : 0.74) : 0.9;
      stage.querySelectorAll<HTMLElement>("[data-orbit]").forEach((el, i) => {
        const a = ((-90 + SLOT[i] * 60) * Math.PI) / 180;
        el.style.setProperty("--x", `${(Math.cos(a) * rx).toFixed(1)}px`);
        el.style.setProperty("--y", `${(Math.sin(a) * ry).toFixed(1)}px`);
        el.style.setProperty("--s", String(s));
      });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="tap" ref={stageRef} data-open={open ? "" : undefined}>
      <div className="tap-cards" aria-hidden="true">
        <Card id="lp" label="Web development" i={0}>
          <div className="lp">
            <span className="lp-bar" />
            <span className="lp-h" />
            <span className="lp-h lp-h--s" />
            <span className="lp-bar lp-bar--s" />
            <span className="lp-btn">Book a service call</span>
          </div>
        </Card>

        <Card id="auto" label="Automations" i={1}>
          <ol className="flow">
            {["New enquiry", "Reply sent", "Call booked"].map((t, k) => (
              <li className="node" style={n(k)} key={t}>
                <span className="dot" />
                {t}
              </li>
            ))}
          </ol>
        </Card>

        <Card id="cloud" label="Cloud" i={2}>
          <div className="sws">
            {["Hosting", "Backups", "Monitoring"].map((t, k) => (
              <div className="sw-row" style={n(k)} key={t}>
                <span>{t}</span>
                <span className="sw" />
              </div>
            ))}
          </div>
        </Card>

        <Card id="ai" label="AI" i={3}>
          <div className="chat">
            <span className="bub bub--in">Need a repair visit</span>
            <span className="bub bub--out">Booked for Tuesday</span>
            <span className="typing"><i /><i /><i /></span>
          </div>
        </Card>

        <Card id="sec" label="Security" i={4}>
          <ul className="checks">
            {["HTTPS enforced", "Hardened forms", "Access checks"].map((t, k) => (
              <li style={n(k)} key={t}>
                <span className="ck"><Tick /></span>
                {t}
              </li>
            ))}
          </ul>
        </Card>

        <Card id="chat" label="Chat with us" i={5}>
          <div className="cta">
            <p className="cta-t">For more details</p>
            <span className="form-btn cta-btn">Start a chat</span>
          </div>
        </Card>
      </div>

      <button
        type="button"
        className="tap-logo"
        aria-expanded={open}
        aria-label={open ? "Hide our services" : "Show our services"}
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) {
            // Bring the whole stage into view so every card lands on screen.
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            stageRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
          }
        }}
        style={{ "--logo": `url(${stackedLogo})` } as CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={stackedLogo} alt="" width={640} height={668} draggable={false} />
        <span className="tap-blink" aria-hidden="true" />
      </button>

      <p className="tap-hint" aria-hidden="true">Press the logo</p>
    </div>
  );
}
