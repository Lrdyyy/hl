import HeroStage from "./HeroStage";
import ScrollReveal from "./ScrollReveal";
import TimelineDraw from "./TimelineDraw";
import ContactButton from "./ContactButton";

const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || null,
  // International format, digits only (e.g. 639171234567).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || null,
};

type WorkItem = {
  kind: string;
  client: string;
  url?: string;
  text: string;
  tags: string[];
  image?: string;
  flow?: string[];
  link?: string;
  note?: string;
  stat?: string;
  statLabel?: string;
  sample?: boolean;
};

const work: WorkItem[] = [
  {
    kind: "Mirror brand · Collections website",
    client: "MIRRORAPH",
    url: "mirroraph.vercel.app",
    text: "Mirrora needed one place to show every mirror line. We built a collections site for its Round, Arch, Capsule, Grid and other ranges, with a Contact us button for Messenger or email.",
    tags: ["Website", "Hosting"],
    image: "/work/mirrora.jpg",
    link: "https://mirroraph.vercel.app",
  },
  {
    kind: "Mirror maker · Order tracking app",
    client: "MRPH Order Tracker",
    url: "mrph-tracker.vercel.app",
    text: "An order dashboard where the team creates orders, tracks them and makes invoices and job orders, all in one web app. Upload a job order PDF and the order fills itself in; tag a teammate and they get an email.",
    tags: ["Web app", "Invoices", "Automation", "Logins & roles"],
    flow: ["Job order PDF uploaded", "Order fields fill in", "Team reviews and saves", "Teammate tagged", "Email sent to them"],
    note: "Private team app, sign-in only",
  },
  {
    kind: "Own project · Analytics dashboard",
    client: "NBA Analytics Dashboard",
    text: "A stats dashboard for all 30 teams: defense and offense ranks, matchup lookups and player form over the last 10 games, refreshed daily.",
    tags: ["Web app", "Data", "Dashboard"],
    image: "/work/nba-analytics.jpg",
    note: "Personal side project",
  },
];

const steps = [
  { title: "Discovery call", text: "We learn how your business runs and where time or customers slip away." },
  { title: "Planning", text: "You get a clear plan: what we build, in what order and what it costs." },
  { title: "Build", text: "We build your site, automations and security, and keep you updated as we go." },
  { title: "Run", text: "We launch, host and look after everything so it stays fast and secure." },
  { title: "Scale", text: "As you grow, we add features, automations and capacity when you need them." },
];

// Per-element start time for the hero entrance (see globals.css, "Hero entrance").
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

function LogoLink() {
  return (
    <a href="/" className="logo-link" aria-label="HL Stack — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/hl-logo-dark.webp"
        alt=""
        width={493}
        height={120}
        className="logo"
      />
    </a>
  );
}

function Contact() {
  const { email, bookingUrl, whatsapp } = contact;
  const hasAny = Boolean(email || bookingUrl || whatsapp);
  return (
    <section id="contact" className="section section--ink" aria-labelledby="contact-title">
      <div className="container contact">
        <p className="label">Contact</p>
        <h2 id="contact-title" className="h2">Tell us about your business.</h2>
        <p className="lead lead--on-dark">
          Share what you do, where you work and what is slowing you down. We will reply within 24 hours with a plain answer on what to build first.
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
            {whatsapp && (
              <a className={bookingUrl || email ? "btn btn--ghost" : "btn btn--primary"} href={`https://api.whatsapp.com/send?phone=${whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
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
          <LogoLink />
          <nav aria-label="Main">
            <ul className="nav">
              <li><a href="#services">Services</a></li>
              <li><a href="#process">How we work</a></li>
              <li><a href="#work">Our work</a></li>
              <li><ContactButton email={contact.email} whatsapp={contact.whatsapp} /></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section--ink" aria-labelledby="hero-title">
          <div className="container hero-enter">
            <p className="hero-kicker enter-fade" style={delay(0)}>Your one-stop digital agency</p>
            <h1 id="hero-title" className="h1 enter-lead" style={delay(0)}>
              Websites, Automations and other digital solutions
            </h1>
            <p className="subhead enter-support" style={delay(140)}>
              We build your site, take the busywork off your hands and keep it all protected.
            </p>
            <div className="actions enter-support" style={delay(220)}>
              <ContactButton email={contact.email} whatsapp={contact.whatsapp} label="Chat with us" className="btn btn--primary" />
              <a className="btn btn--ghost" href="#services">See what we do</a>
            </div>
          </div>

          <HeroStage />

          <noscript>
            <style>{`.seq,.seq-pin{height:auto;position:static}.seq-logo,.seq-hint{display:none}.orbit-card{position:static;transform:none;opacity:1;pointer-events:auto;margin:12px auto}`}</style>
          </noscript>
        </section>

        <section id="about" className="section section--surface about" aria-labelledby="about-title">
          <div className="container">
            <p className="label">About us</p>
            <h2 id="about-title" className="h2">Everything Digital. One Trusted Partner.</h2>
            <p className="lead lead--on-dark">
              HL Stack is a digital agency that builds, automates and protects the technology your business runs on, so
              you can spend your time on customers instead of systems.
            </p>
            <div className="about-points">
              <div>
                <h3 className="about-point-title">Who we are</h3>
                <p>One partner for your whole digital setup. From the first call to launch and beyond, you deal with one team instead of a chain of contractors.</p>
              </div>
              <div>
                <h3 className="about-point-title">What we offer</h3>
                <p>Websites and progressive web apps, AI chatbots and automations, cloud hosting and cybersecurity, all built to work together.</p>
              </div>
              <div>
                <h3 className="about-point-title">How we help</h3>
                <p>We turn more visitors into enquiries, take repetitive work off your hands and keep everything secure and running.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="section section--bone" aria-labelledby="process-title">
          <div className="container">
            <p className="label label--on-light">How we work</p>
            <h2 id="process-title" className="h2">From first call to a running system.</h2>
            <ol className="timeline">
              {steps.map((step, i) => (
                <li key={step.title} className="timeline-step" style={{ "--i": i } as React.CSSProperties}>
                  <span className="timeline-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="timeline-title">{step.title}</h3>
                  <p className="timeline-text">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="timeline-cta">
              <ContactButton email={contact.email} whatsapp={contact.whatsapp} label="Book a discovery call" className="btn btn--primary" />
            </div>
          </div>
        </section>

        <section id="work" className="section section--surface" aria-labelledby="work-title">
          <div className="container">
            <p className="label">Our work</p>
            <h2 id="work-title" className="h2">Projects we have built and run.</h2>
            <ul className="work-grid">
              {work.map((w) => (
                <li key={w.client} className="work-card">
                  <div className="work-shot">
                    {w.sample && <span className="work-sample">Sample</span>}
                    <div className="work-browser" aria-hidden="true">
                      <span className="work-dots"><i /><i /><i /></span>
                      {w.url && <span className="work-url">{w.url}</span>}
                    </div>
                    {w.flow ? (
                      <ol className="work-flow" aria-label="How the automation works">
                        {w.flow.map((step, i) => (
                          <li key={step} style={{ "--i": i } as React.CSSProperties}>
                            <span className="work-flow-dot" aria-hidden="true">{i + 1}</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    ) : w.image ? (
                      <img className="work-img" src={w.image} alt={`${w.client} screenshot`} loading="lazy" />
                    ) : (
                      <div className="work-page" aria-hidden="true">
                        <span className="work-bar work-bar--lg" />
                        <span className="work-bar" />
                        <span className="work-bar work-bar--sm" />
                        <span className="work-btn" />
                      </div>
                    )}
                  </div>
                  <div className="work-body">
                    <p className="work-kind">{w.kind}</p>
                    <h3 className="work-client">{w.client}</h3>
                    <p className="work-text">{w.text}</p>
                    <ul className="work-tags">
                      {w.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    {w.stat ? (
                      <p className="work-result"><strong>{w.stat}</strong> {w.statLabel}</p>
                    ) : w.link ? (
                      <p className="work-result"><a className="work-link" href={w.link} target="_blank" rel="noopener noreferrer">Visit the live site <span aria-hidden="true">→</span></a></p>
                    ) : (
                      <p className="work-result">{w.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact />
      </main>

      <ScrollReveal />
      <TimelineDraw />

      <footer className="site-footer">
        <div className="container footer-inner">
          <LogoLink />
          <p className="footer-copy">© {year} HL Stack</p>
        </div>
      </footer>
    </>
  );
}
