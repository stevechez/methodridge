import { pricing, services, site } from "@/lib/site";
import { MobileNavigation } from "./mobile-navigation";

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ServiceIcon({ name }: { name: string }) {
  const shared = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "sheets") return <svg {...shared}><rect x="9" y="7" width="30" height="34" rx="3" /><path d="M9 17h30M19 17v24m10-24v24M9 27h30M9 34h30" /><path d="M15 12h.01" strokeWidth="3" /></svg>;
  if (name === "documents") return <svg {...shared}><path d="M13 6h15l8 8v27H13a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" /><path d="M28 6v9h8M17 23h14m-14 7h14m-14 7h9" /></svg>;
  if (name === "workflow") return <svg {...shared}><rect x="6" y="8" width="14" height="12" rx="2" /><rect x="28" y="28" width="14" height="12" rx="2" /><path d="M20 14h5a5 5 0 0 1 5 5v9M28 34h-5a5 5 0 0 1-5-5v-9" /><path d="m27 25 3 3 3-3" /></svg>;
  return <svg {...shared}><path d="M7 25v-3a17 17 0 0 1 34 0v3" /><path d="M7 24h7v14h-3a4 4 0 0 1-4-4V24Zm34 0h-7v14h3a4 4 0 0 0 4-4V24ZM22 41h5" /></svg>;
}

function HeroIllustration() {
  return (
    <>
    <svg className="hero-illustration hero-illustration-desktop" viewBox="0 0 720 485" aria-hidden="true">
      <defs>
        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#173440" floodOpacity=".09" /></filter>
      </defs>
      <g className="flow-lines" fill="none" stroke="#d8dfdc" strokeWidth="1.4">
        <path d="M152 95C236 95 233 190 307 216" /><path d="M170 192C234 192 250 216 305 233" /><path d="M145 300C228 300 250 277 305 254" /><path d="M172 385C242 385 250 292 308 269" />
        <path d="M410 240C462 218 462 86 516 86" /><path d="M411 247C468 230 477 188 516 188" /><path d="M411 254C468 260 475 294 516 294" /><path d="M409 262C465 283 471 394 516 394" />
        <path d="M491 86h17m-17 102h17m-17 106h17m-17 100h17" stroke="#aabbb3" />
      </g>

      <g className="input-fragments" filter="url(#soft-shadow)">
        <g transform="rotate(-8 93 91)"><rect x="45" y="61" width="95" height="62" rx="4" fill="#fff" stroke="#e3e8e5" /><path d="M55 75h75M55 86h24m8 0h18m8 0h23M55 98h15m8 0h21m8 0h24M55 110h32m8 0h37" stroke="#72a8d7" strokeWidth="2" opacity=".8" /><circle cx="60" cy="75" r="2" fill="#edb85e" /></g>
        <g transform="rotate(6 100 185)"><rect x="57" y="155" width="91" height="65" rx="4" fill="#fff" stroke="#e3e8e5" /><path d="M68 169h44m-44 10h64m-64 10h27m8 0h27m-62 10h57" stroke="#ed8475" strokeWidth="2" opacity=".8" /><rect x="122" y="164" width="14" height="11" rx="2" fill="#f8e1dc" /></g>
        <g transform="rotate(-4 94 295)"><rect x="46" y="264" width="97" height="63" rx="4" fill="#fff" stroke="#e3e8e5" /><rect x="58" y="276" width="17" height="18" rx="2" fill="#e6f0f7" /><rect x="80" y="276" width="17" height="18" rx="2" fill="#f8e1dc" /><rect x="102" y="276" width="17" height="18" rx="2" fill="#f8edda" /><path d="M58 304h68m-68 9h46" stroke="#cbd6d1" strokeWidth="2" /></g>
        <g transform="rotate(8 99 385)"><rect x="54" y="355" width="92" height="60" rx="4" fill="#fff" stroke="#e3e8e5" /><path d="m67 397 15-18 13 9 17-21 19 13" stroke="#5db8b1" strokeWidth="2.5" /><circle cx="82" cy="379" r="3" fill="#72a8d7" /><circle cx="112" cy="367" r="3" fill="#ed8475" /></g>
      </g>
      <g className="scattered-marks">
        <circle cx="189" cy="65" r="5" fill="#edb85e" /><rect x="214" y="119" width="9" height="9" rx="2" fill="#5db8b1" transform="rotate(20 214 119)" /><circle cx="201" cy="258" r="4" fill="#72a8d7" /><path d="m222 347 7-8 7 8-7 8z" fill="#ed8475" /><circle cx="185" cy="431" r="3" fill="#edb85e" />
      </g>

      <g className="methodridge-core" filter="url(#soft-shadow)"><circle cx="359" cy="244" r="64" fill="#173440" /><circle cx="359" cy="244" r="73" fill="none" stroke="#dbe5e0" strokeWidth="1" /><text x="359" y="259" textAnchor="middle" fill="#fff" fontFamily="Georgia,serif" fontSize="51" fontWeight="400">M</text><text x="359" y="326" textAnchor="middle" fill="#61756d" fontFamily="Arial,sans-serif" fontSize="8" letterSpacing="2.2">METHODRIDGE</text></g>

      <g className="organized-output" filter="url(#soft-shadow)">
        <g transform="translate(522 59)"><rect width="163" height="55" rx="5" fill="#fff" stroke="#e4e9e6" /><rect x="12" y="11" width="34" height="34" rx="4" fill="#e8f1f8" /><g transform="translate(18 16)" fill="none" stroke="#72a8d7" strokeWidth="1.4"><rect width="22" height="23" rx="2"/><path d="M0 7h22M7 7v16m8-16v16M0 14h22"/></g><text x="56" y="25" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Spreadsheets</text><text x="56" y="39" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">&amp; Data</text><circle cx="151" cy="28" r="3" fill="#72a8d7" /></g>
        <g transform="translate(522 161)"><rect width="163" height="55" rx="5" fill="#fff" stroke="#e4e9e6" /><rect x="12" y="11" width="34" height="34" rx="4" fill="#faeae7" /><g transform="translate(20 16)" fill="none" stroke="#ed8475" strokeWidth="1.4"><path d="M2 0h13l7 7v16H2z"/><path d="M15 0v7h7M6 12h12M6 16h12"/></g><text x="56" y="25" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Documents</text><text x="56" y="39" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">&amp; Reports</text><circle cx="151" cy="28" r="3" fill="#ed8475" /></g>
        <g transform="translate(522 263)"><rect width="163" height="55" rx="5" fill="#fff" stroke="#e4e9e6" /><rect x="12" y="11" width="34" height="34" rx="4" fill="#f9f0df" /><g transform="translate(18 17)" fill="none" stroke="#d8a247" strokeWidth="1.4"><rect x="0" y="1" width="11" height="10" rx="2"/><rect x="13" y="14" width="11" height="10" rx="2"/><path d="M11 6h4a3 3 0 0 1 3 3v5"/></g><text x="56" y="25" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Project</text><text x="56" y="39" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Organization</text><circle cx="151" cy="28" r="3" fill="#edb85e" /></g>
        <g transform="translate(522 365)"><rect width="163" height="55" rx="5" fill="#fff" stroke="#e4e9e6" /><rect x="12" y="11" width="34" height="34" rx="4" fill="#e5f3f1" /><g transform="translate(17 18)" fill="none" stroke="#4a9e98" strokeWidth="1.4"><rect x="0" y="0" width="10" height="9" rx="2"/><rect x="14" y="15" width="10" height="9" rx="2"/><path d="M10 4h3a4 4 0 0 1 4 4v7m-3 4h-2a4 4 0 0 1-4-4V9"/></g><text x="56" y="25" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Workflow</text><text x="56" y="39" fill="#173440" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="600">Automation</text><circle cx="151" cy="28" r="3" fill="#5db8b1" /></g>
      </g>

      <g className="diagram-labels" fill="#91a19a" fontFamily="Arial,sans-serif" fontSize="8" letterSpacing="1.5"><text x="52" y="35">SCATTERED INPUT</text><text x="532" y="35">WORK, IN GOOD ORDER</text></g>
    </svg>
    <svg className="hero-illustration hero-illustration-mobile" viewBox="0 0 360 440" aria-hidden="true">
      <g fill="none" stroke="#d8dfdc" strokeWidth="1.4"><path d="M56 72c8 27 69 25 104 48m70-48c-8 27-69 25-104 48M56 96c10 9 70 19 104 29m70-29c-10 9-70 19-104 29"/><path d="M180 190v31M47 221v15m133-15v15m133-15v15"/><path d="M47 236v120m88-120v120m90-120v120m88-120v120" stroke="#aabbb3"/></g>
      <g className="diagram-labels" fontFamily="Arial,sans-serif" fontSize="8" letterSpacing="1.2"><text x="16" y="20">SCATTERED INPUT</text><text x="16" y="232">WORK, IN GOOD ORDER</text></g>
      <g><rect x="17" y="34" width="77" height="49" rx="4" fill="#fff" stroke="#e3e8e5" transform="rotate(-5 17 34)"/><path d="M29 49h49M29 58h17m6 0h27M29 68h42" stroke="#72a8d7" strokeWidth="1.7"/><rect x="266" y="34" width="77" height="49" rx="4" fill="#fff" stroke="#e3e8e5" transform="rotate(5 266 34)"/><path d="M278 49h49m-49 9h41m-41 9h28" stroke="#ed8475" strokeWidth="1.7"/><rect x="17" y="98" width="77" height="49" rx="4" fill="#fff" stroke="#e3e8e5" transform="rotate(4 17 98)"/><rect x="29" y="110" width="12" height="12" rx="2" fill="#e6f0f7"/><rect x="46" y="110" width="12" height="12" rx="2" fill="#f8e1dc"/><path d="M29 130h50" stroke="#cbd6d1" strokeWidth="2"/><rect x="266" y="98" width="77" height="49" rx="4" fill="#fff" stroke="#e3e8e5" transform="rotate(-4 266 98)"/><path d="m278 133 11-15 10 8 14-19 17 12" stroke="#5db8b1" strokeWidth="2"/></g>
      <g><circle cx="180" cy="153" r="38" fill="#173440"/><circle cx="180" cy="153" r="44" fill="none" stroke="#dbe5e0"/><text x="180" y="164" textAnchor="middle" fill="#fff" fontFamily="Georgia,serif" fontSize="36">M</text><text x="180" y="208" textAnchor="middle" fill="#61756d" fontFamily="Arial,sans-serif" fontSize="7" letterSpacing="1.5">METHODRIDGE</text></g>
      <g fontFamily="Arial,sans-serif" fill="#173440" fontSize="9" fontWeight="600"><rect x="31" y="247" width="298" height="37" rx="4" fill="#fff" stroke="#e4e9e6"/><rect x="40" y="255" width="20" height="20" rx="3" fill="#e8f1f8"/><path d="M44 259h12v12H44zm0 4h12m-8 0v8m4-8v8" fill="none" stroke="#72a8d7"/><text x="71" y="270">Spreadsheets &amp; Data</text><circle cx="315" cy="265" r="3" fill="#72a8d7"/>
      <rect x="31" y="289" width="298" height="37" rx="4" fill="#fff" stroke="#e4e9e6"/><rect x="40" y="297" width="20" height="20" rx="3" fill="#faeae7"/><path d="M45 300h7l4 4v10h-11zm7 0v4h4m-8 4h6" fill="none" stroke="#ed8475"/><text x="71" y="312">Documents &amp; Reports</text><circle cx="315" cy="307" r="3" fill="#ed8475"/>
      <rect x="31" y="331" width="298" height="37" rx="4" fill="#fff" stroke="#e4e9e6"/><rect x="40" y="339" width="20" height="20" rx="3" fill="#f9f0df"/><rect x="44" y="343" width="6" height="6" rx="1" fill="none" stroke="#d8a247"/><rect x="51" y="349" width="6" height="6" rx="1" fill="none" stroke="#d8a247"/><path d="M50 346h3a2 2 0 0 1 2 2v1" fill="none" stroke="#d8a247"/><text x="71" y="354">Project Organization</text><circle cx="315" cy="349" r="3" fill="#edb85e"/>
      <rect x="31" y="373" width="298" height="37" rx="4" fill="#fff" stroke="#e4e9e6"/><rect x="40" y="381" width="20" height="20" rx="3" fill="#e5f3f1"/><rect x="43" y="384" width="6" height="6" rx="1" fill="none" stroke="#4a9e98"/><rect x="51" y="392" width="6" height="6" rx="1" fill="none" stroke="#4a9e98"/><path d="M49 387h2a2 2 0 0 1 2 2v3" fill="none" stroke="#4a9e98"/><text x="71" y="396">Workflow Automation</text><circle cx="315" cy="391" r="3" fill="#5db8b1"/></g>
    </svg>
    </>
  );
}

function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="Methodridge home">methodridge</a>;
}

function ConsultationLink({ className = "button button-primary" }: { className?: string }) {
  return <a className={className} href="#contact">Discuss your project <Arrow /></a>;
}

function SectionLinks() {
  return (
    <>
      <a href="#services">Services</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Wordmark />
          <nav aria-label="Main navigation" className="main-nav">
            <SectionLinks />
          </nav>
          <ConsultationLink className="button button-primary header-cta" />
          <MobileNavigation>
            <SectionLinks />
            <ConsultationLink />
          </MobileNavigation>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> BUSINESS OPERATIONS &amp; TECHNOLOGY SUPPORT</p>
            <h1 id="hero-title">Less busywork.<br /><em>Better business</em><br />operations.</h1>
            <p className="hero-description">We organize spreadsheets, documents, projects and everyday technology so you can focus on running your business.</p>
            <div className="hero-actions"><ConsultationLink /><a className="text-cta" href="#services">Explore our services <Arrow /></a></div>
          </div>
          <div className="hero-art" role="img" aria-label="Methodridge turns scattered information into organized spreadsheets, documents, project tools, and workflows.">
            <HeroIllustration />
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title" tabIndex={-1}>
          <div className="shell">
            <div className="section-heading"><p className="eyebrow"><span /> METHODRIDGE SERVICES</p><h2 id="services-title">The work behind <em>better work.</em></h2></div>
            <div className="service-grid">{services.map((service) => <article className={`service-item accent-${service.accent}`} key={service.number}>
              <div className="service-icon"><ServiceIcon name={service.icon} /></div><h3>{service.title}</h3><p>{service.description}</p>
            </article>)}</div>
          </div>
        </section>

        <section className="approach-section" id="how-it-works" aria-labelledby="approach-title" tabIndex={-1}><div className="shell approach-layout">
          <div className="approach-heading"><p className="eyebrow"><span /> HOW IT WORKS</p><h2 id="approach-title">A clear path from<br /><em>first conversation to done.</em></h2><p>Simple, collaborative, and shaped around what your business needs right now.</p></div>
          <div className="steps"><article className="step"><span>01</span><div><h3>Tell us what you need</h3><p>Share what’s taking too much time, causing friction, or needs a more organized approach.</p></div></article><article className="step"><span>02</span><div><h3>Receive a clear plan</h3><p>We’ll talk through the scope, agree on a practical next step, and provide a straightforward quote.</p></div></article><article className="step"><span>03</span><div><h3>Get it done</h3><p>We get to work, keep you in the loop, and deliver something useful that fits how you operate.</p></div></article></div>
        </div></section>

        <section className="about-section section-space" id="about" aria-labelledby="about-title" tabIndex={-1}><div className="shell about-layout">
          <div className="about-art" aria-hidden="true"><span>MR</span><div><i /><i /><i /></div><small>CLARITY IN THE DETAILS</small></div>
          <div className="about-copy"><p className="eyebrow"><span /> ABOUT METHODRIDGE</p><h2 id="about-title">A steady hand for<br /><em>the work behind your work.</em></h2><p>Methodridge is a small, specialized services business with a technical foundation and a practical point of view. We help independent professionals and small teams bring more order to the information, tools, and processes they rely on every day.</p><p>Our approach is attentive and straightforward: understand what’s getting in the way, find a sensible solution, and follow through with care.</p><a className="text-cta inline-cta" href="#how-it-works">How we work <Arrow /></a></div>
        </div></section>

        <section className="pricing-section section-space" id="pricing" aria-labelledby="pricing-title"><div className="shell pricing-layout">
          <div className="pricing-heading"><p className="eyebrow"><span /> STARTING PRICES</p><h2 id="pricing-title">Clear scope.<br /><em>Clear expectations.</em></h2><p>Every business is a little different. These starting prices help you get a feel for the investment; we’ll confirm a quote once we understand the details.</p><ConsultationLink /></div>
          <div className="price-list">{pricing.map((item, index) => <div className="price-row" key={item.name}><span className="price-number">0{index + 1}</span><span className="price-name">{item.name}</span><span className="price-value">{item.price}</span><span className="price-note">{item.note}</span></div>)}<p className="price-footnote">Final pricing depends on project scope, complexity, and timing. Monthly support includes up to eight hours of agreed-upon services.</p></div>
        </div></section>

        <section className="faq-section section-space" aria-labelledby="faq-title"><div className="shell faq-layout"><div className="faq-heading"><p className="eyebrow"><span /> GOOD TO KNOW</p><h2 id="faq-title">A few things<br /><em>you might be wondering.</em></h2><p>Have another question? We’re happy to talk it through.</p><a className="text-cta inline-cta" href="#contact">Get in touch <Arrow /></a></div>
          <div className="faq-list"><details><summary>What kinds of businesses do you work with?<span /></summary><p>We work with small businesses, independent professionals, consultants, contractors, and service-based teams looking for practical operational or technical support.</p></details><details><summary>Do you work remotely?<span /></summary><p>Yes. Work is delivered remotely, with communication and file sharing arranged around the tools that work best for your business.</p></details><details><summary>Can I hire you for one project or ongoing support?<span /></summary><p>Both are available. We can take on a clearly scoped one-time project or agree on ongoing monthly support for a set number of hours.</p></details><details><summary>How does project pricing work?<span /></summary><p>Prices shown are starting points. After we understand the requirements, we’ll confirm the scope, timing, and quote before work begins.</p></details><details><summary>What happens after I get in touch?<span /></summary><p>We’ll review your inquiry and follow up to learn more about what you need. From there, we’ll recommend a sensible next step and outline the work clearly.</p></details></div>
        </div></section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}><div className="shell contact-layout"><div className="contact-copy"><p className="eyebrow"><span /> START A CONVERSATION</p><h2 id="contact-title">Tell us what’s<br /><em>on your list.</em></h2><p>A question, a project, or a process that could use a second look. Start with a little context and we’ll take it from there.</p></div><div className="contact-card"><span className="contact-kicker">DISCUSS YOUR PROJECT</span><h3>What would make work easier?</h3>{site.emailConfigured ? <><p>Send a note with a little about your business and what you’d like help with.</p><a className="button button-primary contact-email" href={`mailto:${site.email}?subject=Methodridge%20project%20inquiry`}>Email {site.email} <Arrow /></a></> : <><p>Our inquiry email is being set up. The address below is planned but not yet active.</p><div className="pending-email"><span>{site.email}</span><span><i /> PENDING</span></div><p className="contact-note">Please check back soon to request a consultation.</p></>}</div></div></section>
      </main>

      <footer className="site-footer"><div className="shell"><div className="footer-main"><div><Wordmark /><p className="footer-business">Business Operations &amp; Technology</p><p className="footer-tagline">{site.tagline}</p></div><div className="footer-nav"><span>EXPLORE</span><a href="#services">Services</a><a href="#how-it-works">How It Works</a><a href="#about">About</a><a href="#pricing">Starting prices</a></div><div className="footer-nav"><span>GET IN TOUCH</span><a href="#contact">Discuss your project</a><span className="footer-email">{site.email}<small>Pending setup</small></span></div></div><div className="footer-bottom"><span>© {site.copyrightYear} Methodridge. All rights reserved.</span><span>Helping Small Businesses Work Smarter.</span></div></div></footer>
    </>
  );
}
