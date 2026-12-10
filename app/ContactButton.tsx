"use client";

import { useId, useRef } from "react";

// A Contact button (header Contact, hero Chat with us) that opens a small pop-up with WhatsApp and email.
// Each button goes live once its detail is set (NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_CONTACT_EMAIL);
// until then it shows as "coming soon" and does nothing.
export default function ContactButton({
  email,
  whatsapp,
  label = "Contact",
  className = "btn btn--primary btn--sm",
}: {
  email: string | null;
  whatsapp: string | null;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        className="svc-dialog contact-dialog"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="svc-body">
          <button type="button" className="dialog-x" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <h2 id={titleId} className="svc-title">Talk to us</h2>
          <p className="svc-text">Pick what suits you. We reply within 24 hours.</p>
          <div className="contact-choices">
            {whatsapp ? (
              <a className="btn btn--primary contact-choice" href={`https://api.whatsapp.com/send?phone=${whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={close}>
                <WhatsAppIcon /> WhatsApp
              </a>
            ) : (
              <span className="btn btn--primary contact-choice is-pending" aria-disabled="true">
                <WhatsAppIcon /> WhatsApp <small>coming soon</small>
              </span>
            )}
            {email ? (
              <a className="btn btn--ghost contact-choice" href={`mailto:${email}`} onClick={close}>
                <MailIcon /> Email
              </a>
            ) : (
              <span className="btn btn--ghost contact-choice is-pending" aria-disabled="true">
                <MailIcon /> Email <small>coming soon</small>
              </span>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}
