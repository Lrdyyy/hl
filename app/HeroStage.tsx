"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

/*
  The hero's scroll sequence, and the site's only services list.
  Wide screens: the logo glides to the left half and pins while four hexagons fade in on the right, one after another.
  Narrower screens: the same honeycomb sits under the logo; small hexagons show only the icon and title.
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
  // Wide screens: logo on the left half, honeycomb on the right half.
  const W = Math.min(vw - 96, 1200);
  const r = Math.min((W / 2 - 12) / (SQ3 * (GAP + 1)), avail / (3 * GAP + 2), 175);
  const cy = top + avail / 2 - vh / 2;
  return { r, rest: honeycomb(r, W / 4, cy), logoX: -W / 4, logoY: cy, logoW: Math.min(W * 0.3, (avail * 0.7) / LOGO_RATIO, 380) };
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

      // Hexagons fade in one after another, in order, each rising slightly into place.
      cards.forEach((el, i) => {
        const t = smooth((g - 0.3 - i * 0.13) / 0.3);
        const blur = (1 - t) * 6;
        el.style.transform = `translate(-50%, -50%) translate3d(${geo.rest[i].x.toFixed(1)}px, ${(geo.rest[i].y + (1 - t) * 36).toFixed(1)}px, 0) scale(${mix(0.9, 1, t).toFixed(3)})`;
        el.style.opacity = t.toFixed(3);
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
      seq.style.setProperty("--card-w", `${(SQ3 * geo.r).toFixed(1)}px`);
      seq.style.setProperty("--card-h", `${(2 * geo.r).toFixed(1)}px`);
      seq.toggleAttribute("data-compact", geo.r < 125); // small hexagons: icon and title only
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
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
