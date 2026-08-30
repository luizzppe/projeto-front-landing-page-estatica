/* Quiet Signal: an offset editorial landing page where every section moves visitors from clarity to contact. */
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Circle,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";

const navItems = [
  ["What we do", "services"],
  ["How it works", "process"],
  ["Packages", "packages"],
] as const;

const packages = [
  {
    name: "Launch",
    kicker: "For getting clear",
    price: "From $790",
    description: "A focused one-page site that makes the next step obvious.",
    features: ["One conversion-ready page", "Mobile-first build", "Contact + map setup", "7–10 day turnaround"],
  },
  {
    name: "Signal",
    kicker: "Most chosen",
    price: "From $1,490",
    description: "A fuller digital front door for businesses ready to look established.",
    features: ["Up to five tailored pages", "Copy direction + content polish", "SEO-ready structure", "30 days of refinements"],
    featured: true,
  },
  {
    name: "Custom",
    kicker: "For a bigger brief",
    price: "Let’s talk",
    description: "A considered system for teams with more pages, more nuance, or more moving parts.",
    features: ["Flexible page architecture", "Custom interactions", "Booking or form flows", "Ongoing care options"],
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-shell">
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <a className="wordmark" href="#top" aria-label="More More Crew home">
          <span className="wordmark-mark" aria-hidden="true"><span /><span /></span>
          <span>more more <em>crew</em></span>
        </a>
        <nav className={`nav-links ${menuOpen ? "nav-links--open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href="#quote" className="nav-cta" onClick={() => setMenuOpen(false)}>Request a quote <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span className="signal-dot" /> Small sites. Serious direction.</p>
            <h1>Your next customer is one <span>clear click</span> away.</h1>
            <p className="hero-subtitle">We make simple, focused websites for small and mid-sized businesses — built to explain what you do and make it easy to choose you.</p>
            <div className="hero-actions">
              <button className="button button--navy" onClick={() => scrollToId("quote")}>Start with a quick brief <ArrowRight size={17} /></button>
              <button className="text-link" onClick={() => scrollToId("services")}>See what we solve <ArrowDown size={16} /></button>
            </div>
            <div className="hero-proof"><span className="proof-rule" /> <span>Clear by design</span><span className="proof-rule" /> <span>Built for action</span></div>
          </div>
          <div className="hero-art reveal-art" aria-label="Editorial browser window composition">
            <div className="orbit orbit--one" /><div className="orbit orbit--two" />
            <div className="hero-note hero-note--top"><span className="signal-dot signal-dot--small" /> clarity, on purpose</div>
            <div className="browser-card browser-card--hero">
              <div className="browser-top"><span className="browser-dots"><i /><i /><i /></span><span className="browser-url">yourbusiness.com</span><MoveUpRight size={14} /></div>
              <div className="browser-body">
                <div className="browser-kicker">A better first impression</div>
                <div className="browser-heading">Make it easy<br /><span>to say yes.</span></div>
                <div className="browser-line browser-line--long" /><div className="browser-line" />
                <div className="browser-bottom"><span>Explore the difference</span><span className="browser-arrow">↗</span></div>
              </div>
            </div>
            <div className="mini-card mini-card--one"><Sparkles size={15} /><span>focused<br /><b>experience</b></span></div>
            <div className="mini-card mini-card--two"><Circle size={10} fill="currentColor" /><span>more <b>signal</b></span></div>
            <span className="art-cross art-cross--one">+</span><span className="art-cross art-cross--two">+</span>
          </div>
          <div className="hero-side-note"><span>01</span><span>Make the<br />next move<br /><b>obvious.</b></span></div>
        </section>

        <section className="marquee-band" aria-label="More More Crew principles">
          <div className="marquee-track"><span>less noise</span><i>✳</i><span>more clarity</span><i>✳</i><span>less friction</span><i>✳</i><span>more action</span><i>✳</i><span>less noise</span><i>✳</i><span>more clarity</span></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-intro"><p className="section-index">02 / What we do</p><h2>Simple on the surface.<br />Thoughtful underneath.</h2></div>
          <div className="services-content"><p className="lead-copy">Most businesses don’t need a bigger website. They need a clearer one. We strip away the noise, keep what matters, and turn your online presence into a useful first conversation.</p><div className="service-list">
            {[["01", "Direction", "We find the one thing your website needs to make clear — and build around it."], ["02", "Design", "A visual system that feels like your business: considered, memorable, and easy to trust."], ["03", "Build", "Fast, responsive, and ready for real people on real phones to take the next step."]].map(([num, title, body]) => <div className="service-row" key={num}><span className="service-num">{num}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight size={19} /></div>)}
          </div></div>
        </section>

        <section className="section process-section" id="process">
          <div className="process-visual">
            <svg viewBox="0 0 640 480" role="img" aria-label="Abstract connected journey from discovery to contact">
              <rect width="640" height="480" fill="#f5f7f8" />
              <circle cx="315" cy="245" r="86" fill="none" stroke="#71839a" strokeOpacity="0.22" />
              <path d="M20 24 h16 M28 16 v16" stroke="#71839a" strokeWidth="1.4" />
              <path d="M604 448 h16 M612 440 v16" stroke="#c7a46a" strokeWidth="1.4" />
              <line x1="72" y1="382" x2="562" y2="108" stroke="#c7a46a" strokeWidth="1.5" strokeDasharray="2 10" />
              <circle cx="72" cy="382" r="9" fill="#10253f" />
              <circle cx="317" cy="245" r="9" fill="#10253f" />
              <circle cx="562" cy="108" r="11" fill="#c7a46a" />
              <text x="72" y="420" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="700" fill="#71839a" textAnchor="middle">01</text>
              <text x="317" y="283" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="700" fill="#71839a" textAnchor="middle">02</text>
              <text x="562" y="76" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="700" fill="#71839a" textAnchor="middle">03</text>
              <text x="30" y="450" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2" fill="#9ba9b5">DISCOVERY — SIGNAL — CONTACT</text>
            </svg>
            <div className="visual-caption"><span>THE PATH TO YES</span><span>01 — 03</span></div>
          </div>
          <div className="process-copy"><p className="section-index">03 / How it works</p><h2>Good work,<br />without the runaround.</h2><p className="lead-copy">You bring the business. We bring the clarity. A short, collaborative process gets you from “we should update our site” to “send them the link” without the agency fog.</p><div className="process-steps"><div><b>01</b><span><strong>Tell us the essentials</strong><small>A quick brief about your business, your people, and what should happen next.</small></span></div><div><b>02</b><span><strong>We make the signal</strong><small>We shape the content, design the direction, and build a focused first version.</small></span></div><div><b>03</b><span><strong>You go live with confidence</strong><small>Review, refine, and launch a site you’ll actually want to send people to.</small></span></div></div></div>
        </section>

        <section className="section packages-section" id="packages">
          <div className="packages-heading"><div><p className="section-index">04 / Packages</p><h2>Choose your<br />next right step.</h2></div><p className="packages-note">Every package starts with the same belief: a useful website beats a busy one.</p></div>
          <div className="package-grid">{packages.map((pkg) => <article className={`package-card ${pkg.featured ? "package-card--featured" : ""}`} key={pkg.name}>{pkg.featured && <div className="featured-badge"><Sparkles size={13} /> most chosen</div>}<p className="package-kicker">{pkg.kicker}</p><h3>{pkg.name}</h3><p className="package-price">{pkg.price}</p><p className="package-description">{pkg.description}</p><div className="package-divider" />{pkg.features.map((feature) => <div className="feature" key={feature}><Check size={15} /><span>{feature}</span></div>)}<a href="#quote" className="package-link">Talk through this package <ArrowUpRight size={15} /></a></article>)}</div>
        </section>

        <section className="quote-section" id="quote">
          <div className="quote-intro"><p className="section-index section-index--light">05 / Start a conversation</p><h2>Tell us what<br /><em>needs to work.</em></h2><p>Give us the shape of the problem. We’ll help you find the simplest useful solution.</p><div className="quote-aside"><span className="signal-dot" /> Usually reply within 1–2 business days.</div></div>
          <form className="quote-form" name="quote-request" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/?submitted=true"><input type="hidden" name="form-name" value="quote-request" /><p className="hidden-field"><label>Don’t fill this out: <input name="bot-field" /></label></p><div className="form-row"><label>Your name<input required name="name" type="text" placeholder="Alex Morgan" /></label><label>Work email<input required name="email" type="email" placeholder="alex@yourbusiness.com" /></label></div><label>Business name<input required name="business" type="text" placeholder="Your business name" /></label><label>What would you like to make clearer?<textarea required name="brief" rows={4} placeholder="A few lines about your business, your current site, or what you’d like to improve…" /></label><div className="form-bottom"><label className="select-label">What are you looking for?<select name="package"><option value="not-sure">I’m not sure yet</option><option value="launch">Launch package</option><option value="signal">Signal package</option><option value="custom">Custom project</option></select><ChevronDown size={16} /></label><button className="button button--gold" type="submit">Send my brief <ArrowUpRight size={17} /></button></div><p className="form-note">No sales pitch, no obligation. Your brief is handled through Netlify Forms.</p></form>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-top"><a className="wordmark wordmark--footer" href="#top"><span className="wordmark-mark" aria-hidden="true"><span /><span /></span><span>more more <em>crew</em></span></a><p>A clearer path from curious visitor<br />to real customer.</p><a className="footer-arrow" href="#top" aria-label="Back to top"><ArrowUpRight size={22} /></a></div><div className="footer-bottom"><span>© 2026 More More Crew</span><span>Small sites. Serious direction.</span><a href="mailto:hello@moremorecrew.com">hello@moremorecrew.com</a></div></footer>
    </div>
  );
}
