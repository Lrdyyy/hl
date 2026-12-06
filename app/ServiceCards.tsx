"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { serviceWork, type ServiceKey } from "./work";

const SERVICES: { key: ServiceKey; icon: string; title: string; desc: string }[] = [
  { key: "web", icon: "globe", title: "Web Development", desc: "Fast, modern websites that win customers." },
  { key: "app", icon: "phone", title: "Progressive Web Apps", desc: "Installable apps that work on any device." },
  { key: "automation", icon: "workflow", title: "Automation", desc: "Routine work that runs itself." },
  { key: "ai", icon: "spark", title: "AI Solutions", desc: "Chatbots, agents and smart assistants." },
  { key: "cloud", icon: "cloud", title: "Cloud Solutions", desc: "Reliable hosting that scales with you." },
  { key: "security", icon: "shieldcheck", title: "Cybersecurity", desc: "Protect your business and your customers." },
];

export default function ServiceCards() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openKey, setOpenKey] = useState<ServiceKey | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (openKey && !d.open) d.showModal();
    if (!openKey && d.open) d.close();
  }, [openKey]);

  const open = openKey ? SERVICES.find((s) => s.key === openKey) : null;
  const samples = openKey ? serviceWork[openKey] : [];

  return (
    <>
      <p className="service-hint"><i aria-hidden="true" />Click on the cards to show work samples</p>

      <ul className="service-grid">
        {SERVICES.map((sv) => (
          <li key={sv.key}>
            <button type="button" className="service-card" onClick={() => setOpenKey(sv.key)} aria-haspopup="dialog">
              <Icon name={sv.icon} className="service-ic" />
              <span className="service-title">{sv.title}</span>
              <span className="service-desc">{sv.desc}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="svc-dialog svc-dialog--work"
        aria-labelledby="work-dialog-title"
        onClose={() => setOpenKey(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenKey(null);
        }}
      >
        {open && (
          <div className="svc-body">
            <span className="svc-ic"><Icon name={open.icon} /></span>
            <h2 id="work-dialog-title" className="svc-title">{open.title}</h2>
            {samples.length > 0 ? (
              <ul className="work-samples">
                {samples.map((w) => (
                  <li key={w.title}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={w.image} alt={w.alt} loading="lazy" />
                    <div className="work-sample-meta">
                      <span>{w.title}</span>
                      {w.href && (
                        <a href={w.href} target="_blank" rel="noopener noreferrer">View project<span aria-hidden="true"> →</span></a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="work-empty" role="note">Work samples coming soon.</p>
            )}
            <div className="svc-actions">
              <button type="button" className="btn btn--ghost" autoFocus onClick={() => setOpenKey(null)}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
