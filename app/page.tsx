import type { ReactNode } from "react";
import HeroStage from "./HeroStage";
import ScrollReveal from "./ScrollReveal";

const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || null,
};

// Add real projects here. Each one: a name, a line on what it does, a screenshot in /public/work
// (e.g. image: "/work/my-project.webp") and a link. Leave empty until there is real work to show.
type Project = { title: string; summary: string; image?: string; href?: string };
const projects: Project[] = [];

const icons: Record<string, ReactNode> = {
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></>),
  phone: (<><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>),
  workflow: (<><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="15" y="15" width="6" height="6" rx="1.5" /><path d="M9 6h3a3 3 0 0 1 3 3v6" /></>),
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />,
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4 4 0 0 1 0 8z" />,
  shieldcheck: (<><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  check: (<><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16 9.5" /></>),
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}

const services = [
  { icon: "globe", title: "Web Development" },
  { icon: "phone", title: "App Development" },
  { icon: "workflow", title: "Automation" },
  { icon: "spark", title: "AI Solutions" },
  { icon: "cloud", title: "Cloud Solutions" },
  { icon: "shieldcheck", title: "Cybersecurity" },
];

const whyPoints = ["All-in-one solutions", "Tailored to your needs", "Security-conscious approach", "Scalable technology"];

const steps = ["Discovery call", "Planning", "Build", "Run", "Scale"];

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
              <li><a href="#services">Services</a></li>
              <li><a href="#why">Why choose us</a></li>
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
            <h1 id="hero-title" className="h1 enter-lead" style={delay(0)}>
              Your one-stop digital agency.
            </h1>
            <p className="subhead enter-support" style={delay(140)}>
              Your <span className="em-word">Partner</span> in all things <span className="em-word">Digital</span>
            </p>
          </div>

          <HeroStage />

          <noscript>
            <style>{`.seq{height:auto}.seq-pin{position:relative;height:60vh}.orbit-card{display:none}.logo-card{transform:translate(-50%,-50%)!important}.logo-card-in{animation:none!important}`}</style>
          </noscript>
        </section>

        <section id="about" className="section section--surface about" aria-labelledby="about-title">
          <div className="container">
            <p className="label about-label">Who we are</p>
            <h2 id="about-title" className="h2">Everything Digital. One Trusted Partner.</h2>
            <p className="lead lead--on-dark">
              Why work with multiple service providers when you can find everything you need in one place?
            </p>
            <div className="about-body">
              <p>
                At HL Stack, we bring together web development, progressive web applications, automation, artificial
                intelligence, cloud solutions, and cybersecurity under one roof.
              </p>
              <p>
                Our mission is to simplify your digital journey by providing integrated solutions that work seamlessly
                together. No unnecessary complexity, no fragmented services — just one dependable partner committed to
                helping your business build, automate, secure, and scale.
              </p>
            </div>
            <p className="about-close">
              Your <span className="em-word">Partner</span> in All Things <span className="em-word">Digital</span>.
            </p>
          </div>
        </section>

        <section id="services" className="section section--ink services" aria-labelledby="services-title">
          <div className="container">
            <p className="label">Our services</p>
            <h2 id="services-title" className="h2">Solutions Built Around Your Business.</h2>
            <ul className="service-grid">
              {services.map((sv) => (
                <li key={sv.title} className="service-card">
                  <Icon name={sv.icon} className="service-ic" />
                  <h3 className="service-title">{sv.title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why" className="section section--surface why" aria-labelledby="why-title">
          <div className="container">
            <p className="label">Why choose us</p>
            <h2 id="why-title" className="h2">One Partner. Less Complexity.</h2>
            <ul className="why-list">
              {whyPoints.map((t) => (
                <li key={t}>
                  <Icon name="check" className="why-ic" />
                  {t}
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
            <h2 id="process-title" className="h2">Five steps, in this order.</h2>
            <ol className="timeline">
              {steps.map((title) => (
                <li key={title} className="timeline-step">
                  <h3 className="timeline-title">{title}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Contact />
      </main>

      <ScrollReveal />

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
