import type { ReactNode } from "react";
import HeroStage from "./HeroStage";

const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || null,
};

// Add real projects here. Each one: a name, a line on what it does, a screenshot in /public/work
// (e.g. image: "/work/my-project.webp") and a link. Leave empty until there is real work to show.
type Project = { title: string; summary: string; image?: string; href?: string };
const projects: Project[] = [];

const reasonIcons: Record<string, ReactNode> = {
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></>),
  zap: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  handshake: (<><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></>),
  person: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5" /></>),
};

function ReasonIcon({ name }: { name: string }) {
  return (
    <span className="reason-ic" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {reasonIcons[name]}
      </svg>
    </span>
  );
}

const reasons = [
  {
    icon: "globe",
    title: "Customers look you up first",
    body: "Before they call, visit or buy, people search for you online. A clear, fast site makes the next step easy.",
  },
  {
    icon: "zap",
    title: "Busy periods need systems",
    body: "When enquiries pile up, automations keep replies, bookings and follow-ups moving while your team gets on with the work.",
  },
  {
    icon: "handshake",
    title: "Trust is part of the job",
    body: "Customers share personal details with you. A secure, professional website shows the same care before anyone gets in touch.",
  },
  {
    icon: "person",
    title: "One partner, not four",
    body: "Website, automations and security from one team, so you are not coordinating a designer, a developer and an IT contractor.",
  },
];

const steps = [
  { label: "01", title: "Build", body: "We agree what the site or tool needs to do, then build it around your services and service area." },
  { label: "02", title: "Automate", body: "We connect forms, email and your existing tools so routine follow-ups happen without manual work." },
  { label: "03", title: "Secure", body: "We lock down forms, hosting and access before launch, and check it again after." },
  { label: "04", title: "Scale", body: "As you add services, areas or staff, the site and automations grow with you." },
];

// Per-element start time for the hero entrance (see globals.css, "Hero entrance").
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

function LogoLink({ variant }: { variant: "dark" | "light" }) {
  return (
    <a href="/" className="logo-link" aria-label="HL Stack — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/brand/hl-logo-${variant}.webp`}
        alt=""
        width={493}
        height={120}
        className="logo"
      />
    </a>
  );
}

function Contact() {
  const { email, bookingUrl } = contact;
  const hasAny = Boolean(email || bookingUrl);
  return (
    <section id="contact" className="section section--ink" aria-labelledby="contact-title">
      <div className="container contact">
        <p className="label">Contact</p>
        <h2 id="contact-title" className="h2">Tell us about your business.</h2>
        <p className="lead lead--on-dark">
          Share what you do, where you work and what is slowing you down. We will reply with a plain answer on what to build first.
        </p>
        {hasAny ? (
          <div className="actions">
            {bookingUrl && (
              <a className="btn btn--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            )}
            {email && (
              <a className={bookingUrl ? "btn btn--ghost" : "btn btn--primary"} href={`mailto:${email}`}>
                {email}
              </a>
            )}
          </div>
        ) : (
          <p className="pending" role="note">Contact details coming soon.</p>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <LogoLink variant="dark" />
          <nav aria-label="Main">
            <ul className="nav">
                            <li><a href="#why">Why it matters</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#process">Process</a></li>
              <li><a className="btn btn--primary btn--sm" href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section--ink" aria-labelledby="hero-title">
          <div className="container hero-enter">
            <p className="label enter-fade" style={delay(0)}>For heating &amp; air-conditioning companies · US &amp; UK</p>
            <h1 id="hero-title" className="h1 enter-lead" style={delay(0)}>
              Your one-stop digital agency.
            </h1>
            <p className="subhead enter-support" style={delay(110)}>
              Web development, automations, security.
            </p>
            <div className="actions enter-support enter-support--short" style={delay(190)}>
              <a className="btn btn--primary" href="#contact">Start a project</a>
              <a className="btn btn--ghost" href="#work">See our work</a>
            </div>
          </div>

          <HeroStage />

          <noscript>
            <style>{`.seq{height:auto}.seq-pin{position:relative;height:60vh}.orbit-card{display:none}.logo-card{transform:translate(-50%,-50%)!important}.logo-card-in{animation:none!important}`}</style>
          </noscript>
        </section>

        <section id="why" className="section section--surface" aria-labelledby="why-title">
          <div className="container">
            <p className="label">Why it matters</p>
            <h2 id="why-title" className="h2">Your website is often the first impression you never see.</h2>
            <ul className="grid grid--2">
              {reasons.map((r) => (
                <li key={r.title} className="reason">
                  <ReasonIcon name={r.icon} />
                  <h3 className="h3">{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="section section--ink" aria-labelledby="work-title">
          <div className="container">
            <p className="label">Work</p>
            <h2 id="work-title" className="h2">Recent work.</h2>
            {projects.length > 0 ? (
              <ul className="work-grid">
                {projects.map((p) => (
                  <li key={p.title} className="work-card">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="work-img" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                    ) : (
                      <div className="work-img work-img--empty" aria-hidden="true" />
                    )}
                    <h3 className="h3">{p.title}</h3>
                    <p>{p.summary}</p>
                    {p.href && (
                      <a className="work-link" href={p.href} target="_blank" rel="noopener noreferrer">
                        View project<span aria-hidden="true"> →</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pending" role="note">Portfolio coming soon.</p>
            )}
          </div>
        </section>

        <section id="process" className="section section--bone" aria-labelledby="process-title">
          <div className="container">
            <p className="label label--on-light">Process</p>
            <h2 id="process-title" className="h2">Four steps, in this order.</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.title} className="step">
                  <span className="step-num">{s.label}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <LogoLink variant="dark" />
          <p className="label footer-tag">Build · Automate · Secure · Scale</p>
          <p className="footer-copy">© {year} HL Stack</p>
        </div>
      </footer>
    </>
  );
}
