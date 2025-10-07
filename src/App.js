import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

/**
 * Tiny hash router (no extra deps)
 * Routes:
 *   "/"          -> Home
 *   "/etitles"   -> Electronic Titles Overview
 */
function useHashRoute() {
  const get = () => window.location.hash.replace("#", "") || "/";
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const onHash = () => setRoute(get());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const navigate = (to) => {
    if (!to.startsWith("/")) to = "/" + to;
    if (window.location.hash === "#" + to) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = to;
    }
  };
  return { route, navigate };
}

function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}


// ==================
// Inline SVG Icon Set
// ==================
const Icons = {
  IdCard: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5"></rect>
      <path d="M7.5 9.5h6.5"></path>
      <path d="M7.5 12.5h5"></path>
      <circle cx="17" cy="12" r="1.6"></circle>
    </svg>
  ),
  Car: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 13l2-5.5A2 2 0 0 1 6.82 6h10.36A2 2 0 0 1 19 7.5L21 13"></path>
      <path d="M5 17h14"></path>
      <circle cx="7" cy="17" r="1.7"></circle>
      <circle cx="17" cy="17" r="1.7"></circle>
      <path d="M3 13h18"></path>
    </svg>
  ),
  Calendar: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="4.5" width="18" height="16" rx="2"></rect>
      <path d="M16 3v4"></path>
      <path d="M8 3v4"></path>
      <path d="M3 9.5h18"></path>
      <path d="M8 14h4"></path>
    </svg>
  ),
  Document: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
      <path d="M14 3v5h5"></path>
      <path d="M9 13h6"></path>
      <path d="M9 17h4"></path>
    </svg>
  ),
  Clipboard: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="5" y="4" width="14" height="16" rx="2"></rect>
      <path d="M9 4.5h6a2 2 0 0 1 2 2V7"></path>
      <path d="M8 9.5h8"></path>
      <path d="M8 13h6"></path>
    </svg>
  ),
  Home: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 11.5l9-7 9 7"></path>
      <path d="M5 10.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8.5"></path>
      <path d="M10 21v-6h4v6"></path>
    </svg>
  ),
  Check: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 6l-11 11-5-5"></path>
    </svg>
  ),
  Shield: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 22s8-3 8-10V6l-8-4-8 4v6c0 7 8 10 8 10z"></path>
    </svg>
  ),
  Clock: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v6l4 2"></path>
    </svg>
  ),
};

/** =========================
 * Electronic Titles Overview
 * =========================*/
function ElectronicTitlesOverview({ onBack }) {
  useScrollReveal();
  return (
    <div>
      {/* Header */}
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <div className="logo">
            <img src={`${process.env.PUBLIC_URL}/dmv-logo.png`} alt="State DMV logo" loading="eager" />
            <span aria-label="site name">State DMV (Demo)</span>
          </div>
          <nav className="nav" aria-label="Primary">
            <a href="#/">Home</a>
            <a href="#/etitles" aria-current="page">Electronic Titles</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero hero--subpage" role="region" aria-label="Electronic Titles Overview">
        <div className="container">
          <h1>Electronic Titles Overview</h1>
          <p className="hero-subtext">Electronic titles are the legal equivalent of paper—faster, more secure, and less paperwork.</p>
          <div className="hero-cta">
            <a className="btn-primary" href="#/etitles#benefits">See key benefits</a>
            <button className="btn-secondary" onClick={onBack}>Back to Home</button>
          </div>
        </div>
      </section>

      <main className="container etitles-content">
        {/* What is an E-Title */}
        <section className="info-grid" id="what" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
          <article className="info-card" data-reveal style={{ ["--reveal-delay"]: "60ms" }}>
            <div className="info-icon"><Icons.Document /></div>
            <h3>What is an electronic title?</h3>
            <p>
              An electronic title (<strong>e-title</strong>) is a digital record of vehicle ownership maintained in the DMV’s systems,
              carrying the same legal status as a paper title. Many states now allow customers to choose
              an e-title or a paper title when a title is issued or updated.
            </p>
            <ul className="fancy-list compact">
              <li>E-titles are stored electronically by the DMV.</li>
              <li>If a lien exists, lien release is recorded electronically by the lienholder.</li>
              <li>You can request a printed title later if your state allows (usually for a fee).</li>
            </ul>
          </article>

          <article className="info-card" id="benefits" data-reveal style={{ ["--reveal-delay"]: "120ms" }}>
            <div className="info-icon"><Icons.Check /></div>
            <h3>Benefits</h3>
            <ul className="fancy-list">
              <li><strong>Less paper:</strong> No document to store or lose; reduces mailing needs.</li>
              <li><strong>Security:</strong> Lowers risk of fraud or tampering; DMV keeps the official record.</li>
              <li><strong>Speed:</strong> Faster updates and transfers between authorized parties.</li>
              <li><strong>Convenience:</strong> View status online; request a printed title later if needed.</li>
            </ul>
          </article>

          <article className="info-card" data-reveal style={{ ["--reveal-delay"]: "180ms" }}>
            <div className="info-icon"><Icons.Clock /></div>
            <h3>When can I choose?</h3>
            <p>
              Typically when you apply for a new title, transfer a title, or remove a lien, you can select
              <em> Electronic</em> or <em> Paper</em> as your preferred format at the branch, partner location, or via a participating provider.
            </p>
            <div className="timeline">
              <div className="timeline-item"><span className="dot" /> Submit application</div>
              <div className="timeline-item"><span className="dot" /> DMV verifies and issues e-title</div>
              <div className="timeline-item"><span className="dot" /> (If applicable) lien recorded/released electronically</div>
              <div className="timeline-item"><span className="dot" /> Confirmation available online</div>
            </div>
          </article>
        </section>

        {/* Who participates */}
        <section className="callout" id="participants" data-reveal style={{ ["--reveal-delay"]: "60ms" }}>
          <h2 className="section-title">Who participates?</h2>
          <div className="compare">
            <div className="compare-col">
              <h4 className="tag tag--good">Common Participants</h4>
              <ul>
                <li>Vehicle owners who opt into e-titles</li>
                <li>Dealers (often via approved service providers)</li>
                <li>Lienholders/banks (through ELT service providers)</li>
                <li>DMV and authorized partners</li>
              </ul>
            </div>
            <div className="compare-col">
              <h4 className="tag tag--neutral">Notes</h4>
              <ul>
                <li>Processes and eligibility vary by state.</li>
                <li>Dealers typically integrate via a Partial Service Provider (PSP/ELT provider).</li>
                <li>Lien releases are submitted electronically for e-titles.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How to choose / change format */}
        <section className="steps-card" id="choose" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
          <h2 className="section-title">How to choose or switch formats</h2>
          <ol className="steps">
            <li><strong>During a title transaction</strong> (new, transfer, or lien change), select <em>Electronic</em> or <em>Paper</em> as your preferred format.</li>
            <li><strong>If you have a lien:</strong> the title remains electronic until the lienholder releases it electronically; then you may request a paper copy if desired.</li>
            <li><strong>Need a printed copy later?</strong> Request a printed title (duplicate/replacement)—usually a small fee applies.</li>
          </ol>
        </section>

        {/* ELT section for lenders/dealers */}
        <section className="info-grid" id="elt" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
          <article className="info-card" data-reveal style={{ ["--reveal-delay"]: "60ms" }}>
            <div className="info-icon"><Icons.Shield /></div>
            <h3>Electronic Lien & Title (ELT) basics</h3>
            <p>
              ELT allows the DMV and lending institutions to exchange title and lien data electronically through
              approved service providers. Lienholders enroll with a provider and receive titles electronically rather than by mail.
            </p>
            <ul className="fancy-list compact">
              <li>Streamlines lien placement and releases</li>
              <li>Reduces delays and handling errors</li>
              <li>Requires participation via an approved service provider</li>
            </ul>
          </article>

          <article className="info-card" data-reveal style={{ ["--reveal-delay"]: "120ms" }}>
            <div className="info-icon"><Icons.IdCard /></div>
            <h3>For dealers & lenders</h3>
            <p>
              Dealers typically submit e-title transactions via a PSP/ELT provider. Lenders enroll with an approved provider
              and use their ELT ID in transactions. Check your state’s onboarding guide for provider lists and enrollment forms.
            </p>
            <div className="pill-grid">
              <span className="pill">Provider enrollment</span>
              <span className="pill">API/Portal access</span>
              <span className="pill">Training & FAQs</span>
            </div>
          </article>

          <article className="info-card" data-reveal style={{ ["--reveal-delay"]: "180ms" }}>
            <div className="info-icon"><Icons.Document /></div>
            <h3>Resources & forms</h3>
            <ul className="resource-list">
              <li><a href="#" aria-disabled="true">Electronic title customer handout (sample)</a></li>
              <li><a href="#" aria-disabled="true">Dealer e-title quick start (sample)</a></li>
              <li><a href="#" aria-disabled="true">ELT participating lenders (sample)</a></li>
              <li><a href="#" aria-disabled="true">Program requirements (sample)</a></li>
            </ul>
            <p className="muted small">Replace these links with your state’s official resources.</p>
          </article>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <details>
            <summary>Is an electronic title legally the same as a paper title?</summary>
            <p>Yes—e-titles are an official record of ownership maintained by the DMV. Many states recognize e-titles as a full legal equivalent to paper titles.</p>
          </details>
          <details>
            <summary>Can I request a paper title later?</summary>
            <p>Usually yes. Many states let you request a printed title (duplicate/replacement) for a fee, even if your title is electronic.</p>
          </details>
          <details>
            <summary>How are liens handled on an e-title?</summary>
            <p>For e-titles, lienholders submit lien placements and releases electronically through an approved provider. After release, you can often request a paper copy if needed.</p>
          </details>
          <details>
            <summary>Do all states offer e-titles?</summary>
            <p>Programs and timelines vary by state. Check your local DMV for availability, eligibility, and any effective dates.</p>
          </details>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-bottom">
            © {new Date().getFullYear()} State DMV (Demo) — Electronic Titles Overview
          </div>
        </div>
      </footer>
    </div>
  );
}



/** ===== Home ===== */
function Home({ onGoEtitles }) {
  useScrollReveal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const carouselSlides = [
    {
      title: "Save a Trip!",
      text: "Complete your transactions online through MyDMV.",
      button: "Log in or register for a MyDMV account",
      image: `${process.env.PUBLIC_URL}/slide1.jpeg`,
      onClick: null,
    },
    {
      title: "E-Titling: Faster, Safer",
      text: "Enjoy reduced paperwork and enhanced efficiency with electronic titles.",
      button: "Learn the benefits of E-Title vs paper",
      image: `${process.env.PUBLIC_URL}/slide2.jpg`,
      onClick: onGoEtitles, // << navigate to new page
    },
    {
      title: "Get Your Sticker Quicker!",
      text: "Renew at a kiosk and print your registration sticker the same day.",
      button: "Find a kiosk near you",
      image: `${process.env.PUBLIC_URL}/slide3.png`,
      onClick: null,
    },
  ];

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const id = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, prefersReducedMotion, carouselSlides.length]);

  const goToSlide = (i) => setCurrentSlide((i + carouselSlides.length) % carouselSlides.length);
  const next = () => goToSlide(currentSlide + 1);
  const prev = () => goToSlide(currentSlide - 1);

  // Botcopy injection (your new bot)
  useEffect(() => {
    const CONTAINER_ID = "botcopy-embedder-d7lcfheammjct";
    const BOT_ID = "68dd6e0fc95958483dc98a4e";
    if (document.getElementById(CONTAINER_ID)) return;
    const botDiv = document.createElement("div");
    botDiv.id = CONTAINER_ID;
    botDiv.className = "botcopy-embedder-d7lcfheammjct";
    botDiv.setAttribute("data-botId", BOT_ID);
    document.body.appendChild(botDiv);
    const s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = "https://widget.botcopy.com/js/injection.js";
    document.getElementById(CONTAINER_ID).appendChild(s);
    return () => {
      const el = document.getElementById(CONTAINER_ID);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    };
  }, []);

  // Scroll reveal
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const services = [
    { title: "Renew Driver's License", Icon: Icons.IdCard },
    { title: "Register a Vehicle", Icon: Icons.Car },
    { title: "Schedule an Appointment", Icon: Icons.Calendar },
    { title: "Check Title Status", Icon: Icons.Document },
    { title: "View Your Driving Record", Icon: Icons.Clipboard },
    { title: "Update Address", Icon: Icons.Home },
  ];

  const carouselRegionId = "announcement-carousel";

  return (
    <div>
      {/* Announcement Bar */}
      <div className="announcement-bar" role="status" aria-live="polite" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
        <div className="container">
          <span className="badge">Notice</span>
          System maintenance Friday 8:00–10:00 PM local time. Some services may be unavailable.
        </div>
      </div>

      {/* Header */}
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <div className="logo" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
            <img src={`${process.env.PUBLIC_URL}/dmv-logo.png`} alt="State DMV logo" loading="eager" />
            <span aria-label="site name">State DMV (Demo)</span>
          </div>
          <nav className="nav" aria-label="Primary" data-reveal style={{ ["--reveal-delay"]: "80ms" }}>
            <a href="#/">Home</a>
            <a href="#/etitles">Electronic Titles</a>
            <a href="#">Licenses</a>
            <a href="#">Registrations</a>
            <a href="#">Appointments</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" role="region" aria-label="Welcome">
        <div className="container">
          <h1 data-reveal style={{ ["--reveal-delay"]: "0ms" }}>Welcome to Your State DMV (Demo)</h1>
          <p className="hero-subtext" data-reveal style={{ ["--reveal-delay"]: "80ms" }}>
            Your one-stop portal for driver services and vehicle registration.
          </p>
          <form
            className="search-bar"
            role="search"
            onSubmit={(e) => e.preventDefault()}
            data-reveal
            style={{ ["--reveal-delay"]: "140ms" }}
          >
            <label className="hidden" htmlFor="site-search">Search DMV services</label>
            <input id="site-search" type="search" placeholder="Search DMV services" />
            <button type="submit" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103 10.5a7.5 7.5 0 0013.65 6.15z" />
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band" data-reveal style={{ ["--reveal-delay"]: "60ms" }}>
        <div className="container cta-band-inner">
          <div className="cta-text">
            <h2>Skip the line with MyDMV</h2>
            <p>Renew registrations, manage licenses, and check status online—fast and secure.</p>
          </div>
          <div className="cta-actions">
            <a className="btn-primary" href="#" role="button">Create a MyDMV Account</a>
            <a className="btn-secondary" href="#" role="button">Sign In</a>
          </div>
        </div>
      </section>

      {/* Carousel */}
      <section
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Announcements"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        data-reveal
        style={{ ["--reveal-delay"]: "0ms" }}
      >
        <div className="carousel-inner" id={carouselRegionId}>
          {carouselSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`carousel-slide ${idx === currentSlide ? "active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${carouselSlides.length}`}
            >
              <div className="container carousel-slide-inner">
                <div className="carousel-text">
                  <h2>{slide.title}</h2>
                  <p>{slide.text}</p>
                  <button
                    className="btn-primary"
                    type="button"
                    onClick={slide.onClick || undefined}
                    aria-label={slide.onClick ? "Learn more about electronic titles" : undefined}
                  >
                    {slide.button}
                  </button>
                </div>
                <div className="carousel-image">
                  <img src={slide.image} alt={slide.title} loading="lazy" width="640" height="360" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-controls" aria-hidden="false">
          <button type="button" className="carousel-control" onClick={prev} aria-label="Previous slide">‹</button>
          <button type="button" className="carousel-control" onClick={next} aria-label="Next slide">›</button>
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Slide buttons">
          {carouselSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              className="carousel-dot"
              role="tab"
              aria-selected={i === currentSlide}
              aria-current={i === currentSlide ? "true" : undefined}
              aria-controls={carouselRegionId}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
      </section>

      {/* Why MyDMV */}
      <section className="why-section" aria-label="Why MyDMV" data-reveal style={{ ["--reveal-delay"]: "0ms" }}>
        <div className="container">
          <h2 className="section-title">Why choose MyDMV?</h2>
          <div className="why-grid">
            <article className="why-card" data-reveal style={{ ["--reveal-delay"]: "60ms" }}>
              <div className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6l-11 11-5-5"/></svg>
              </div>
              <h3>Fast & Convenient</h3>
              <p>Most transactions can be completed online in minutes.</p>
            </article>
            <article className="why-card" data-reveal style={{ ["--reveal-delay"]: "120ms" }}>
              <div className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22M1 12h22"/></svg>
              </div>
              <h3>Secure by Design</h3>
              <p>Protected with modern security practices and encryption.</p>
            </article>
            <article className="why-card" data-reveal style={{ ["--reveal-delay"]: "180ms" }}>
              <div className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/></svg>
              </div>
              <h3>Available 24/7</h3>
              <p>Access services anytime, anywhere—no office visit needed.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" aria-label="Popular services">
        <div className="container">
          <div className="services-grid">
            {services.map(({ title, Icon }, idx) => (
              <article className="card" key={idx} data-reveal style={{ ["--reveal-delay"]: `${80 + idx * 60}ms` }}>
                <div className="card-icon" aria-hidden="true"><Icon /></div>
                <h3>{title}</h3>
                <p>Start here to {title.toLowerCase()}.</p>
                <button className="card-btn" type="button" aria-label={`Start ${title}`}>Start</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-columns" data-reveal>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#/">Home</a></li>
                <li><a href="#">Licenses</a></li>
                <li><a href="#">Registrations</a></li>
                <li><a href="#">Appointments</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul>
                <li>123 DMV Way</li>
                <li>Capital City, ST 12345</li>
                <li>(800) 555-1234</li>
                <li><a href="mailto:info@dmv.example.gov">info@dmv.example.gov</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
                <li><a href="#">Accessibility</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">© {new Date().getFullYear()} State DMV (Demo) — For demonstration purposes only.</div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const { route, navigate } = useHashRoute();
  return route === "/etitles"
    ? <ElectronicTitlesOverview onBack={() => navigate("/")} />
    : <Home onGoEtitles={() => navigate("/etitles")} />;
}
