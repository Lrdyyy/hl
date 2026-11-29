import { contact } from "./site";
import HeroStage from "./HeroStage";

const services = [
  {
    label: "01",
    title: "Web apps",
    body: "Customer portals, quote tools and internal dashboards built around how your team already works.",
  },
  {
    label: "02",
    title: "Landing pages",
    body: "Fast, focused pages for a single service, season or area, made to turn a visit into a call or a booking.",
  },
  {
    label: "03",
    title: "Secure web pages",
    body: "HTTPS, hardened forms and sensible defaults so customer details stay protected from day one.",
  },
  {
    label: "04",
    title: "Automations",
    body: "Follow-ups, reminders and hand-offs between your tools that run on their own, so fewer leads slip through.",
  },
];

const reasons = [
  {
    title: "Customers search when something breaks",
    body: "When a system fails, people look for a local company they can trust and call quickly. A clear, fast site makes that call easy.",
  },
  {
    title: "Busy seasons need systems",
    body: "Peak heating and cooling months bring a rush of enquiries. Automations keep replies, bookings and follow-ups moving while your team is on site.",
  },
  {
    title: "Trust is part of the job",
    body: "You go into people’s homes and businesses. A secure, professional website shows the same care before anyone picks up the phone.",
  },
  {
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
        width={483}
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
              <li><a href="#services">Services</a></li>
              <li><a href="#why">Why it matters</a></li>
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
              <a className="btn btn--ghost" href="#services">See services</a>
            </div>
          </div>

          <HeroStage />

          <div className="container">
            <p className="tagline enter-fade" style={delay(260)} aria-label="Build, automate, secure, scale">
              <span>Build <i aria-hidden="true">·</i></span>
              <span>Automate <i aria-hidden="true">·</i></span>
              <span>Secure <i aria-hidden="true">·</i></span>
              <span>Scale</span>
            </p>
          </div>
          <noscript>
            <style>{`.stage{--reveal:1!important}.stage .scard,.stage .mark-enter,.stage .stage-glow{animation:none!important}`}</style>
          </noscript>
        </section>

        <section id="services" className="section section--bone" aria-labelledby="services-title">
          <div className="container">
            <p className="label label--on-light">Services</p>
            <h2 id="services-title" className="h2">Everything your website needs to do, in one place.</h2>
            <ul className="grid grid--4">
              {services.map((s) => (
                <li key={s.title} className="card">
                  <span className="card-num">{s.label}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why" className="section section--surface" aria-labelledby="why-title">
          <div className="container">
            <p className="label">Why it matters for AC companies</p>
            <h2 id="why-title" className="h2">Your website is often the first call you never hear about.</h2>
            <ul className="grid grid--2">
              {reasons.map((r) => (
                <li key={r.title} className="reason">
                  <h3 className="h3">{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ul>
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
