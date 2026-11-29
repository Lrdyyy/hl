"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

/*
  Hero stage: the HL mark as a thick 3D object in the middle, with small cards for
  each service floating around it at different depths. Decorative only (aria-hidden);
  the real content lives in the sections below.

  - Entrance plays when the stage scrolls into view (CSS, gated by data-in).
  - The mark sways on its own and leans toward the cursor on mouse devices (rAF loop,
    runs only while the stage is on screen).
  - prefers-reduced-motion: static pose, quick fade, no loops.
*/

const LAYERS = 12; // slices behind the front face that make the mark look solid
const n = (i: number) => ({ "--n": i }) as CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path
        className="tick"
        d="M6 12.5l4 4 8-9"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bell() {
  return (
    <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
      <path d="M10 21h4" />
    </svg>
  );
}

function Card({ id, label, children }: { id: string; label?: string; children: ReactNode }) {
  return (
    <div className={`pos pos--${id}`}>
      <div className={`float float--${id}`}>
        <div className={`scard scard--${id}`}>
          {label && <p className="scard-label">{label}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;
    const mark = markRef.current;
    if (!stage || !scene || !mark) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      stage.dataset.in = "1";
      stage.style.setProperty("--reveal", "1");
      return;
    }
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let raf = 0;
    let running = false;
    let startAt = 0;
    let last = 0;
    let tx = 0, ty = 0, px = 0, py = 0, pw = 0, lastMove = -1e9;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      lastMove = performance.now();
    };

    // Corner cards are scrubbed by scroll: 0 at the top of the page, 1 after ~40% of a screen.
    let reveal = -1;
    const syncReveal = () => {
      const v = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.4)));
      const r2 = Math.round(v * 200) / 200;
      if (r2 !== reveal) {
        reveal = r2;
        stage.style.setProperty("--reveal", String(r2));
      }
    };
    syncReveal();

    const tick = (now: number) => {
      syncReveal();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = stage.dataset.in ? (now - startAt) / 1000 : 0;
      const r = Math.min(1, t / 1.6);
      const amp = r * r * (3 - 2 * r); // sway eases in after the entrance
      // pointer follows with a soft lag; idle sway fades back when the cursor is active
      px += (tx - px) * (1 - Math.exp(-dt * 5));
      py += (ty - py) * (1 - Math.exp(-dt * 5));
      pw += ((now - lastMove < 2500 ? 1 : 0) - pw) * (1 - Math.exp(-dt * 2));
      const idle = 1 - 0.7 * pw;
      const sr = Math.max(0, reveal); // scroll progress: the mark turns as you scroll down
      const ry = (1 - amp) * -16 + amp * (Math.sin(t * 0.55) * 18 * idle + px * 16) + sr * 62;
      const rx = (1 - amp) * 3 + amp * (Math.sin(t * 0.37 + 1) * 5 * idle - py * 10);
      mark.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      scene.style.transform = `rotateX(${(-py * 4 * amp).toFixed(2)}deg) rotateY(${(px * 7 * amp).toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.intersectionRatio > 0.2 && !stage.dataset.in) {
            stage.dataset.in = "1";
            startAt = performance.now();
          }
          if (e.isIntersecting) {
            delete stage.dataset.off;
            if (!running) {
              running = true;
              last = performance.now();
              raf = requestAnimationFrame(tick);
            }
          } else {
            stage.dataset.off = "1";
            running = false;
            cancelAnimationFrame(raf);
          }
        }
      },
      { threshold: [0, 0.2] },
    );
    io.observe(stage);
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="stage" ref={stageRef} aria-hidden="true">
      <div className="stage-glow" />
      <div className="scene" ref={sceneRef}>
        <div className="mark-enter">
          <div className="mark" ref={markRef}>
            {Array.from({ length: LAYERS }, (_, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={i}
                className="mark-layer"
                src="/brand/hl-mark-side.webp"
                alt=""
                draggable={false}
                style={{
                  transform: `translateZ(calc(var(--u) * ${(13.4 - i * 2.6).toFixed(1)}))`,
                  filter: `brightness(${(1 - i * 0.05).toFixed(2)})`,
                }}
              />
            ))}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mark-layer mark-front" src="/brand/hl-mark-front.webp" alt="" draggable={false} fetchPriority="high" />
          </div>
        </div>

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

        <Card id="toast">
          <div className="toast">
            <span className="toast-ic"><Bell /></span>
            <span className="toast-msgs">
              <span style={n(0)}>Enquiry received</span>
              <span style={n(1)}>Reply sent</span>
              <span style={n(2)}>Call booked</span>
            </span>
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
      </div>
    </div>
  );
}
