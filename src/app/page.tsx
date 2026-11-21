import { pricing, services, site } from "@/lib/site";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const common = {
    className,
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "sheets":
      return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M4 9h16M9 9v12m6-12v12M4 15h16" /></svg>;
    case "documents":
      return <svg {...common}><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M9 13h6m-6 4h6" /></svg>;
    case "workflow":
      return <svg {...common}><rect x="3" y="4" width="7" height="6" rx="1.5" /><rect x="14" y="14" width="7" height="6" rx="1.5" /><path d="M10 7h3a2 2 0 0 1 2 2v5M14 17h-3a2 2 0 0 1-2-2v-5" /></svg>;
    case "support":
      return <svg {...common}><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 13h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4ZM12 21h2" /></svg>;
    default:
      return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
  }
}

function Wordmark({ footer = false }: { footer?: boolean }) {
  return <a className={`wordmark${footer ? " wordmark-footer" : ""}`} href="#top" aria-label="Methodridge home">
    <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
    <span>methodridge</span>
  </a>;
}

function ConsultationLink({ className = "button button-dark" }: { className?: string }) {
  return <a className={className} href="#contact">Request a consultation <Icon name="arrow" /></a>;
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="shell nav-wrap">
          <Wordmark />
          <nav aria-label="Main navigation" className="main-nav">
            <a href="#services">Services</a><a href="#approach">How it works</a><a href="#about">About</a><a href="#contact">Contact</a>
          </nav>
          <ConsultationLink className="button button-nav" />
          <a className="mobile-cta" href="#contact" aria-label="Request a consultation"><Icon name="arrow" /></a>
        </div>
      </header>

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> BUSINESS OPERATIONS &amp; TECHNOLOGY</p>
          <h1 id="hero-title">Less busywork.<br /><em>Better business</em><br />operations.</h1>
          <p className="hero-description">Practical business support, organized information, and smarter workflows for growing businesses.</p>
          <div className="hero-actions"><ConsultationLink /><a className="button button-light" href="#services">Explore our services <Icon name="arrow" /></a></div>
          <p className="hero-note"><span className="status-dot" /> Thoughtful support for the work behind your work</p>
        </div>
        <div className="hero-art" aria-label="Illustration of organized business information" role="img">
          <div className="art-topline"><span>THE WORK, IN GOOD ORDER</span><span>MR — 01</span></div>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-core"><span className="core-m">M</span><span>MAKE SPACE<br />FOR THE WORK</span></div>
          <div className="art-label label-one"><span className="label-dot sage-dot" /> INFORMATION <b>01</b></div>
          <div className="art-label label-two"><span className="label-dot rust-dot" /> PROCESS <b>02</b></div>
          <div className="art-label label-three"><span className="label-dot navy-dot" /> TECHNOLOGY <b>03</b></div>
          <div className="art-foot"><span>Clarity in the details.</span><span className="art-coordinate">38° 34′ N&nbsp; 121° 29′ W</span></div>
          <div className="art-index">01<br />—<br />04</div>
        </div>
      </section>

      <div className="trust-strip"><div className="shell trust-inner"><span>HELPING SMALL BUSINESSES WORK SMARTER</span><span className="trust-separator" /><span>GOOD SYSTEMS MAKE ROOM FOR GOOD WORK</span><span className="trust-separator" /><span>BUILT AROUND THE WAY YOU WORK</span></div></div>

      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-heading split-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> HOW WE CAN HELP</p><h2 id="services-title">Practical help for<br /><em>the moving parts.</em></h2></div><p className="section-intro">From a spreadsheet that needs sorting to a workflow that needs rethinking, we help make the day-to-day run a little more smoothly.</p></div>
          <div className="service-grid">
            {services.map((service) => <article className="service-card" key={service.number}>
              <div className="card-top"><span className="service-icon"><Icon name={service.icon} /></span><span className="card-number">{service.number} / 04</span></div>
              <h3>{service.title}</h3><p>{service.description}</p>
              <ul>{service.deliverables.map((item) => <li key={item}><span />{item}</li>)}</ul>
            </article>)}
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-title">
        <div className="shell approach-inner">
          <div className="approach-lead"><p className="eyebrow eyebrow-pale"><span className="eyebrow-line" /> A CLEAR WAY FORWARD</p><h2 id="approach-title">Good work starts<br />with <em>a good conversation.</em></h2><p>Simple, collaborative, and shaped around what your business needs right now.</p></div>
          <div className="steps">
            <article className="step"><span className="step-index">01</span><div><h3>Tell us what you need</h3><p>Share what’s taking too much time, causing friction, or simply needs a more organized approach.</p></div><span className="step-arrow">↘</span></article>
            <article className="step"><span className="step-index">02</span><div><h3>Receive a clear plan</h3><p>We’ll talk through the scope, agree on a practical next step, and provide a straightforward quote.</p></div><span className="step-arrow">↘</span></article>
            <article className="step"><span className="step-index">03</span><div><h3>Get it done</h3><p>We get to work, keep you in the loop, and deliver something useful that fits how you operate.</p></div><span className="step-arrow">↘</span></article>
          </div>
        </div>
      </section>

      <section className="about-section section" id="about" aria-labelledby="about-title">
        <div className="shell about-grid"><div className="about-visual"><div className="about-quote-mark">“</div><p>Make the complicated<br />feel manageable.</p><span className="about-rule" /><span className="about-caption">METHODRIDGE POINT OF VIEW&nbsp; / &nbsp;01</span><div className="about-geometry" aria-hidden="true"><i /><i /><i /></div></div>
          <div className="about-copy"><p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</p><h2 id="about-title">A steady hand for<br /><em>the work behind<br />your work.</em></h2><p>Methodridge is a small, specialized services business with a technical foundation and a practical point of view. We help independent professionals and small teams bring more order to the information, tools, and processes they rely on every day.</p><p>Our approach is attentive and straightforward: understand what’s getting in the way, find a sensible solution, and follow through with care.</p><a className="text-link" href="#approach">See how we work <Icon name="arrow" /></a></div>
        </div>
      </section>

      <section className="pricing-section" id="pricing" aria-labelledby="pricing-title"><div className="shell pricing-layout">
        <div className="pricing-heading"><p className="eyebrow eyebrow-pale"><span className="eyebrow-line" /> STRAIGHTFORWARD STARTING POINTS</p><h2 id="pricing-title">Clear scope.<br /><em>Clear expectations.</em></h2><p>Every business is a little different. These starting prices help you get a feel for the investment; we’ll confirm a quote once we understand the details.</p><ConsultationLink className="button button-sage" /></div>
        <div className="price-list">{pricing.map((item, index) => <div className="price-row" key={item.name}><span className="price-number">0{index + 1}</span><span className="price-name">{item.name}</span><span className="price-value">{item.price}</span><span className="price-note">{item.note}</span></div>)}<p className="price-footnote">Final pricing depends on project scope, complexity, and timing. Monthly support includes up to eight hours of agreed-upon services.</p></div>
      </div></section>

      <section className="faq-section section" aria-labelledby="faq-title"><div className="shell faq-layout"><div className="faq-heading"><p className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</p><h2 id="faq-title">A few things<br /><em>you might be wondering.</em></h2><p>Have another question? We’re happy to talk it through.</p><a className="text-link" href="#contact">Get in touch <Icon name="arrow" /></a></div>
        <div className="faq-list">
          <details><summary>What kinds of businesses do you work with?<span /></summary><p>We work with small businesses, independent professionals, consultants, contractors, and service-based teams looking for practical operational or technical support.</p></details>
          <details><summary>Do you work remotely?<span /></summary><p>Yes. Work is delivered remotely, with communication and file sharing arranged around the tools that work best for your business.</p></details>
          <details><summary>Can I hire you for one project or ongoing support?<span /></summary><p>Both are available. We can take on a clearly scoped one-time project or agree on ongoing monthly support for a set number of hours.</p></details>
          <details><summary>How does project pricing work?<span /></summary><p>Prices shown are starting points. After we understand the requirements, we’ll confirm the scope, timing, and quote before work begins.</p></details>
          <details><summary>What happens after I get in touch?<span /></summary><p>We’ll review your inquiry and follow up to learn more about what you need. From there, we’ll recommend a sensible next step and outline the work clearly.</p></details>
        </div>
      </div></section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="shell contact-inner"><div className="contact-copy"><p className="eyebrow eyebrow-pale"><span className="eyebrow-line" /> LET’S MAKE THINGS EASIER</p><h2 id="contact-title">Tell us what’s<br /><em>on your list.</em></h2><p>A question, a project, or a process that could use a second look. Start with a little context and we’ll take it from there.</p></div><div className="contact-card"><div className="contact-card-top"><span className="contact-icon"><Icon name="documents" /></span><span className="contact-card-label">A GOOD PLACE TO BEGIN</span></div><h3>Request a consultation</h3>
          {site.emailConfigured ? <><p>Send a note with a little about your business and what you’d like help with. We’ll be in touch soon.</p><a className="button button-dark contact-email" href={`mailto:${site.email}?subject=Methodridge%20consultation`}>Email {site.email} <Icon name="arrow" /></a></> : <><p>Our inquiry email is being set up. In the meantime, the address below is planned but not yet active.</p><div className="pending-email"><span>{site.email}</span><span className="pending-badge"><i /> PENDING</span></div><p className="contact-small">Please check back soon to request a consultation.</p></>}
        </div><div className="contact-stamp" aria-hidden="true">MR<br /><span>EST. FOR<br />WHAT’S NEXT</span></div></div></section>

      <footer className="site-footer"><div className="shell"><div className="footer-main"><div className="footer-brand"><Wordmark footer /><p>Business Operations &amp; Technology</p><p className="footer-tagline">{site.tagline}</p></div><div className="footer-nav"><span className="footer-label">EXPLORE</span><a href="#services">Services</a><a href="#approach">How it works</a><a href="#about">About</a><a href="#pricing">Starting prices</a></div><div className="footer-nav"><span className="footer-label">GET IN TOUCH</span><a href="#contact">Request a consultation</a><span className="footer-email">{site.email}{!site.emailConfigured && <small>Pending setup</small>}</span></div></div><div className="footer-bottom"><span>© {site.copyrightYear} Methodridge. All rights reserved.</span><span>Thoughtful work. Better systems.</span></div></div></footer>
    </main>
  );
}
