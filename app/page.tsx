import HeroStage from "./HeroStage";
import ScrollReveal from "./ScrollReveal";
import ServiceCards from "./ServiceCards";
import { Icon } from "./icons";

const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || null,
};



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
            <ServiceCards />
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
