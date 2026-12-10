"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

/*
  The hero's scroll sequence, and the site's only services list.
  Wide screens: the logo glides to the left and pins while four hexagons come out of it, one after another,
  and settle on the right in a staggered two-column honeycomb, where they float gently.
  Narrower screens: the same honeycomb sits under the logo; small hexagons keep their description in smaller type,
  and only very small ones drop it.
  Reduced motion: the final frame, no movement.
*/

type Service = { icon: string; title: string; line: string; body: string; points: string[] };

const SERVICES: Service[] = [
  {
    icon: "globe", title: "Websites & apps", line: "Turn visits into calls and bookings.",
    body: "Fast, modern sites and tools built around how your team works, made to turn a visit into a call or a booking.",
    points: ["Landing pages and business websites", "Progressive web apps", "Dashboards"],
  },
  {
    icon: "spark", title: "AI & automation", line: "Follow-ups and routine questions, handled.",
    body: "Follow-ups, reminders and routine enquiries handled for you, so fewer leads slip through and your team gets its time back.",
    points: ["AI chatbots and agents", "Workflow and business process automation", "CRM automation", "AI consultations and assessments"],
  },
  {
    icon: "shieldcheck", title: "Cloud & security", line: "Hosted, protected and kept running.",
    body: "Hosting, deployment and access control set up properly, so your site stays up and customer details stay protected.",
    points: ["Cloud hosting and deployment", "Security policies and threat mapping", "Access control (IAM)"],
  },
];

const LOGO_RATIO = 668 / 640;
const SQ3 = Math.sqrt(3);
const GAP = 1.07; // spacing between hexagons, as a multiple of their size
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (v: number) => {
  const t = clamp(v, 0, 1);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Four pointy-top hexagons (width √3·r, height 2r) in a honeycomb: top, left, right, bottom.
const honeycomb = (r: number, cx: number, cy: number) => {
  const half = (SQ3 * r * GAP) / 2;
  return [
    { x: cx, y: cy - 1.5 * r * GAP },
    { x: cx - half, y: cy },
    { x: cx + half, y: cy },
    { x: cx, y: cy + 1.5 * r * GAP },
  ];
};

// Wide screens: a staggered honeycomb in two columns. The left column sits higher, the right half a step lower:
// 1 top left, 2 right, 3 left, 4 lowest right.
const CGAP = 1.04; // thin gap between neighbouring hexagons
const CASCADE_W = SQ3 * (CGAP + 1); // overall width, in r
const CASCADE_H = 3 * CGAP + 2; // overall height, in r
const cascade = (r: number, cx: number, cy: number) => {
  const dx = (SQ3 * r * CGAP) / 2; // columns side by side
  const dy = r * CGAP; // each step down: half the distance between two hexagons in one column
  return [
    { x: cx - dx, y: cy - 1.5 * dy },
    { x: cx + dx, y: cy - 0.5 * dy },
    { x: cx - dx, y: cy + 0.5 * dy },
    { x: cx + dx, y: cy + 1.5 * dy },
  ];
};

// Where everything rests, in px from the centre of the pinned stage.
function layout(vw: number, vh: number, headH: number) {
  const top = headH + 14;
  const avail = vh - top - 44; // 44 = the hint line
  if (vw < 1000) {
    // Below this the split is too cramped: logo on top, honeycomb under it.
    const logoH = clamp(avail * 0.22, 90, 160);
    const r = Math.min((vw - 32) / (SQ3 * (GAP + 1)), (avail - logoH - 18) / (3 * GAP + 2), 150);
    const clusterH = r * (3 * GAP + 2);
    const y0 = top + (avail - (logoH + 18 + clusterH)) / 2 - vh / 2;
    return { r, rest: honeycomb(r, 0, y0 + logoH + 18 + clusterH / 2), logoX: 0, logoY: y0 + logoH / 2, logoW: logoH / LOGO_RATIO };
  }
  // Wide screens: small logo on the left half, the cascade on the right half.
  const W = Math.min(vw - 96, 1200);
  const wTop = headH + 18; // room for the 8px float under the header
  const wAvail = vh - wTop - 14; // the hint sits under the logo here, not under the cards
  const r = Math.min((W * 0.6 - 24) / CASCADE_W, wAvail / CASCADE_H, 175);
  const cy = wTop + wAvail / 2 - vh / 2;
  return { r, rest: cascade(r, W * 0.44 - (CASCADE_W * r) / 2, cy), logoX: -W / 4, logoY: cy, logoW: Math.min(W * 0.19, (avail * 0.42) / LOGO_RATIO, 240) };
}

export default function HeroStage() {
  const seqRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Service | null>(null);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  useEffect(() => {
    const seq = seqRef.current;
    const logo = logoRef.current;
    const pin = seq?.querySelector<HTMLElement>(".seq-pin");
    if (!seq || !logo || !pin) return;
    const cards = Array.from(seq.querySelectorAll<HTMLElement>(".orbit-card"));
    cards.forEach((el, i) => el.style.setProperty("--i", String(i))); // staggers the idle float
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let geo = layout(1, 1, 0);
    let vh = 1;
    let startTop = 1; // distance from the page top to the sequence
    let raf = 0;

    const render = (approach: number, pinned: number) => {
      // Finishes before the end of the pinned stretch, so the last frame holds for a moment.
      const g = clamp((approach * 0.45 + pinned * 0.55) / 0.82, 0, 1);
      const settle = smooth(g / 0.9);
      const startW = Math.min(vh * 0.31, 290);
      const logoY = mix(-0.5 * vh + startW * 0.5 * LOGO_RATIO + 44, geo.logoY, smooth(approach));
      const logoX = mix(0, geo.logoX, settle);
      logo.style.transform = `translate(-50%, -50%) translate(${logoX.toFixed(1)}px, ${logoY.toFixed(1)}px) scale(${(mix(startW, geo.logoW, settle) / 290).toFixed(3)})`;

      // Hexagons come out of the logo one after another: each starts small behind it and travels to its place.
      cards.forEach((el, i) => {
        const t = smooth((g - 0.3 - i * 0.13) / 0.3);
        const blur = (1 - t) * 6;
        const x = mix(logoX, geo.rest[i].x, t);
        const y = mix(logoY, geo.rest[i].y, t);
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${mix(0.35, 1, t).toFixed(3)})`;
        el.style.opacity = smooth(t / 0.4).toFixed(3);
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
        el.tabIndex = g >= 0.98 ? 0 : -1;
      });
      seq.toggleAttribute("data-ready", g >= 0.98);
    };

    const frame = () => {
      raf = 0;
      if (reduce) return render(1, 1);
      const rect = seq.getBoundingClientRect();
      render(clamp(1 - rect.top / startTop, 0, 1), clamp(-rect.top / Math.max(1, rect.height - vh), 0, 1));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const measure = () => {
      vh = pin.clientHeight;
      startTop = Math.max(1, seq.getBoundingClientRect().top + window.scrollY);
      const headH = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 77;
      geo = layout(pin.clientWidth, vh, headH);
      seq.style.setProperty("--hint-x", `${geo.logoX.toFixed(1)}px`); // the hint sits under the logo
      seq.style.setProperty("--card-w", `${(SQ3 * geo.r).toFixed(1)}px`);
      seq.style.setProperty("--card-h", `${(2 * geo.r).toFixed(1)}px`);
      seq.toggleAttribute("data-compact", geo.r < 108); // small hexagons: smaller type, description kept
      seq.toggleAttribute("data-tiny", geo.r < 88); // very small hexagons: icon and title only
      schedule();
    };

    // Tilt: a settled hexagon leans towards the pointer and a soft shine follows it. Mouse only, never with reduced motion.
    const canTilt = !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      if (!seq.hasAttribute("data-ready")) return;
      const b = el.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width; // 0..1
      const py = (e.clientY - b.top) / b.height;
      const dx = px * 2 - 1;
      const dy = py * 2 - 1;
      el.style.rotate = `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${(Math.min(1, Math.hypot(dx, dy)) * 10).toFixed(2)}deg`;
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    };
    const onLeave = (e: PointerEvent) => {
      (e.currentTarget as HTMLElement).style.rotate = "";
    };
    if (canTilt) {
      cards.forEach((el) => {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      });
    }

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      cards.forEach((el) => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    };
  }, []);

  return (
    <div className="seq" ref={seqRef}>
      {/* Link target: the scroll position where the cards have settled. */}
      <span id="services" className="seq-anchor" />
      <div className="seq-pin">
        <h2 className="sr-only">What we do</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={logoRef} className="seq-logo" src="/brand/hl-logo-stacked.webp" alt="" width={640} height={668} draggable={false} fetchPriority="high" />
        {SERVICES.map((s) => (
          <button key={s.title} type="button" className="orbit-card" aria-haspopup="dialog" onClick={() => setOpen(s)}>
            <Icon name={s.icon} className="orbit-ic" />
            <span className="orbit-title">{s.title}</span>
            <span className="orbit-line">{s.line}</span>
          </button>
        ))}
        <a className="orbit-card orbit-card--chat" href="#contact">
          <Icon name="message" className="orbit-ic" />
          <span className="orbit-title">Chat with us</span>
          <span className="orbit-line">Tell us what is slowing you down.</span>
        </a>
        <p className="seq-hint" aria-hidden="true">Select a card for details</p>
      </div>

      <dialog
        ref={dialogRef}
        className="svc-dialog"
        aria-labelledby="svc-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {open && (
          <div className="svc-body">
            <h2 id="svc-title" className="svc-title">{open.title}</h2>
            <p className="svc-text">{open.body}</p>
            <ul className="svc-points">
              {open.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="svc-actions">
              <a className="btn btn--primary" href="#contact" onClick={() => dialogRef.current?.close()}>Chat with us</a>
              <button type="button" className="btn btn--ghost" onClick={() => dialogRef.current?.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
