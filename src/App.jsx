import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';

// Helper component to auto-scroll window to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// --- SHARED DATA MATRIX ---
const PROJECT_DATA = {
  "kahf": {
    title: "KAHF SYSTEM",
    subtitle: "Visual Identity & Stationery Systems",
    year: "2026",
    client: "Kahf Developments",
    services: "Brand Strategy, Visual Identity, Print Design",
    industry: "Architecture & Structural Systems",
    tags: "BRAND IDENTITY / PRINT COLLATERAL / STATIONERY DESIGN",
    desc: "A bespoke tactile identity engineered for a modern architectural firm. Re-imagining the corporate design language through premium business card layouts, embossed letterheads, and unified brand books.",
    heroImg: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1600&auto=format&fit=crop",
    innerImages: [
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5e?q=80&w=1600&auto=format&fit=crop"
    ],
    narrative: {
      headline: "Structuring visual systems with architectural precision.",
      challenge: "Kahf requested a brand language that mirrors their structural design philosophy: permanent, modular, and extremely meticulous. The previous identity was fragmented and lacked tactile presence on physical paper substrates.",
      solution: "We designed a modular grid-based layout using bespoke typography. By printing on heavyweight, cotton-fiber papers with debossed detailing, we transformed their static digital assets into touchable corporate statements."
    }
  },
  "aeris": {
    title: "AERIS LABS",
    subtitle: "Editorial & Catalog Print Systems",
    year: "2026",
    client: "Aeris Laboratories",
    services: "Creative Direction, Editorial Design, Print Production",
    industry: "Biotech & Scientific Research",
    tags: "EDITORIAL DESIGN / BOOK FORMATS / VISUAL GUIDELINES",
    desc: "A minimalist brand book and typography system custom designed for a high-tech bio-science laboratory. Formulating clean grids, strict text hierarchies, and structural layouts printed on sustainable papers.",
    heroImg: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop",
    innerImages: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1600&auto=format&fit=crop"
    ],
    narrative: {
      headline: "Documenting biological science through pure typography.",
      challenge: "Aeris wanted their complex biotech publications to read as highly accessible yet intellectually rigorous brand portfolios. Standard science catalogs are cluttered and visually exhausting.",
      solution: "We deployed an editorial system centered on deep margins, single-column text blocks, and Archivo Narrow fonts. Stacking content with ample white space created a serene reading flow that highlights data tables as visual art."
    }
  },
  "sakaspace": {
    title: "SAKASPACE",
    subtitle: "Tactile Consumer Packaging Design",
    year: "2025",
    client: "Sakaspace Label",
    services: "Structural Packaging, Material Sourcing, Logo Design",
    industry: "High-End Capsule Fashion",
    tags: "PACKAGING DESIGN / RETAIL COLLATERAL / TYPOGRAPHY",
    desc: "A premium dark-themed consumer packaging collection deploying debossed structural cardboard boxes, custom canvas garment bags, and typographic hang tags for a capsule apparel label.",
    heroImg: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?q=80&w=1600&auto=format&fit=crop",
    innerImages: [
      "https://images.unsplash.com/photo-1612810806563-4cb5b638a356?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=1600&auto=format&fit=crop"
    ],
    narrative: {
      headline: "Crafting a touchable consumer unboxing journey.",
      challenge: "Sakaspace needed a retail packaging package that conveys premium luxury without plastic waste. Each touchpoint had to feel heavyweight and industrial, reflecting their raw, structural clothing fits.",
      solution: "We curated a packaging system using 100% recycled unbleached structural card stock, utilizing matte-black carbon coatings and heavy debossing. Graphic details were stripped to pure typography, letting the textures speak."
    }
  }
};

// --- 1. YOUR ORIGINAL PREMIUM DARK HOME PAGE ---
function PortfolioHome() {
  const mouseGlowRef = useRef(null);
  const heroTitleRef = useRef(null);
  const [activeClientImage, setActiveClientImage] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    gsap.fromTo(heroTitleRef.current, 
      { y: 160, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.8, ease: "power4.out", delay: 0.2 }
    );
  }, []);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX + 20, y: e.clientY + 20 });

    if (mouseGlowRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      gsap.to(mouseGlowRef.current, {
        x: x - 225,
        y: y - 225,
        duration: 1.2,
        ease: "power2.out"
      });
    }
  };

  return (
    <div onMouseMove={handleMouseMove} className="dark-theme-wrapper">
      {/* Premium background mesh & dot system */}
      <div className="home-bg-glow">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
        <div className="glow-sphere sphere-3"></div>
        <div ref={mouseGlowRef} className="glow-sphere mouse-interactive-glow"></div>
        <div className="grid-overlay"></div>
      </div>

      <section className="hero-section">
        <div className="hero-title-container">
          <h1 ref={heroTitleRef} className="hero-title">
            WE SHAPE<br />VISUAL ESSENCES<br />THAT RESONATE.
          </h1>
        </div>
        
        <div className="hero-footer">
          <div className="manifesto-block">
            <span className="section-label">[ STUDIO MISSION ]</span>
            <p>Operating at the convergence of high-end utility and striking aesthetics. We partner with forward-thinking enterprises to forge structural, permanent design languages.</p>
          </div>
          <div className="cta-block">
            <a href="#work" className="pill-button">EXPLORE PORTFOLIO &darr;</a>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="services-grid">
          <div className="services-label-col">
            <span className="section-label">[ WHAT WE DO ]</span>
            <p className="services-label-desc">An end-to-end partnership across the full brand lifecycle.</p>
          </div>
          <div className="services-rows-col">

            <div
              className={`service-row ${activeService === 'strategy' ? 'active' : ''}`}
              onMouseEnter={() => setActiveService('strategy')}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="service-row-header">
                <span className="service-index">01</span>
                <h3 className="service-title">Brand Strategy</h3>
                <span className="service-toggle">{activeService === 'strategy' ? '−' : '+'}</span>
              </div>
              <div className="service-row-body">
                <p className="service-description">We decode the competitive landscape and distill the truths of your brand into actionable frameworks that fuel growth at every business stage.</p>
                <div className="service-tags">
                  <span>Research & Insights</span>
                  <span>Brand Architecture</span>
                  <span>Brand Positioning</span>
                  <span>Naming & Verbal Identity</span>
                </div>
              </div>
            </div>

            <div
              className={`service-row ${activeService === 'identity' ? 'active' : ''}`}
              onMouseEnter={() => setActiveService('identity')}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="service-row-header">
                <span className="service-index">02</span>
                <h3 className="service-title">Visual Identity</h3>
                <span className="service-toggle">{activeService === 'identity' ? '−' : '+'}</span>
              </div>
              <div className="service-row-body">
                <p className="service-description">Forging distinctive design systems—from symbol to typography to color—that ensure cohesion across every medium and scale.</p>
                <div className="service-tags">
                  <span>Logo & Symbol Design</span>
                  <span>Typography Systems</span>
                  <span>Color Architecture</span>
                  <span>Brand Guidelines</span>
                </div>
              </div>
            </div>

            <div
              className={`service-row ${activeService === 'experience' ? 'active' : ''}`}
              onMouseEnter={() => setActiveService('experience')}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="service-row-header">
                <span className="service-index">03</span>
                <h3 className="service-title">Brand Experience</h3>
                <span className="service-toggle">{activeService === 'experience' ? '−' : '+'}</span>
              </div>
              <div className="service-row-body">
                <p className="service-description">Translating strategy into tangible, multi-sensory brand touchpoints—from packaging to spatial design to digital interfaces.</p>
                <div className="service-tags">
                  <span>Packaging Design</span>
                  <span>Editorial & Print</span>
                  <span>Digital Experience</span>
                  <span>Environmental Design</span>
                </div>
              </div>
            </div>

            <div
              className={`service-row ${activeService === 'communication' ? 'active' : ''}`}
              onMouseEnter={() => setActiveService('communication')}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="service-row-header">
                <span className="service-index">04</span>
                <h3 className="service-title">Brand Communication</h3>
                <span className="service-toggle">{activeService === 'communication' ? '−' : '+'}</span>
              </div>
              <div className="service-row-body">
                <p className="service-description">Orchestrating consistent storytelling across channels with art direction, campaign systems, and content frameworks that amplify brand resonance.</p>
                <div className="service-tags">
                  <span>Art Direction</span>
                  <span>Content Strategy</span>
                  <span>Campaign Design</span>
                  <span>Social Media Systems</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <main id="work" className="work-grid">
        <Link to="/project/kahf" className="work-item full-width-item">
          <div className="item-index"><span>01 / BRAND SYSTEM</span><span>©2026</span></div>
          <div className="image-reveal-wrapper">
            <img src={PROJECT_DATA.kahf.heroImg} className="work-image" alt="Kahf" />
          </div>
          <div className="work-meta">
            <div>
              <h3>KAHF SYSTEM</h3>
              <p className="project-tags">BRAND IDENTITY / PRINT COLLATERAL / STATIONERY DESIGN</p>
            </div>
            <span className="view-case-link">ENTER VIEW &rarr;</span>
          </div>
        </Link>

        <Link to="/project/aeris" className="work-item split-item">
          <div className="item-index"><span>02 / EDITORIAL PRINT</span><span>©2026</span></div>
          <div className="image-reveal-wrapper">
            <img src={PROJECT_DATA.aeris.heroImg} className="work-image" alt="Aeris" />
          </div>
          <div className="work-meta">
            <div>
              <h3>AERIS LABS</h3>
              <p className="project-tags">EDITORIAL DESIGN / BOOK FORMATS / VISUAL GUIDELINES</p>
            </div>
            <span className="view-case-link">ENTER VIEW &rarr;</span>
          </div>
        </Link>

        <Link to="/project/sakaspace" className="work-item split-item">
          <div className="item-index"><span>03 / PACKAGING</span><span>©2025</span></div>
          <div className="image-reveal-wrapper">
            <img src={PROJECT_DATA.sakaspace.heroImg} className="work-image" alt="Sakaspace" />
          </div>
          <div className="work-meta">
            <div>
              <h3>SAKASPACE</h3>
              <p className="project-tags">PACKAGING DESIGN / RETAIL COLLATERAL / TYPOGRAPHY</p>
            </div>
            <span className="view-case-link">ENTER VIEW &rarr;</span>
          </div>
        </Link>
      </main>

      <section className="client-section">
        <span className="section-label">[ SELECTED ROSTER ]</span>
        <div className="client-list">
          <div className="client-row" onMouseEnter={() => setActiveClientImage(PROJECT_DATA.kahf.heroImg)} onMouseLeave={() => setActiveClientImage(null)}>
            <span className="client-name">KAHF BRANDING</span><span className="client-industry">Corporate Collateral</span><span className="client-year">2026</span>
          </div>
          <div className="client-row" onMouseEnter={() => setActiveClientImage(PROJECT_DATA.aeris.heroImg)} onMouseLeave={() => setActiveClientImage(null)}>
            <span className="client-name">AERIS LABS</span><span className="client-industry">Editorial Print</span><span className="client-year">2026</span>
          </div>
          <div className="client-row" onMouseEnter={() => setActiveClientImage(PROJECT_DATA.sakaspace.heroImg)} onMouseLeave={() => setActiveClientImage(null)}>
            <span className="client-name">SAKASPACE PACKAGING</span><span className="client-industry">Consumer Packaging</span><span className="client-year">2025</span>
          </div>
        </div>

        {activeClientImage && (
          <div className="hover-image-preview" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}>
            <img src={activeClientImage} alt="Client Thumbnail" />
          </div>
        )}
      </section>
    </div>
  );
}

// --- 2. YOUR NEW LIGHT-THEMED EDITORIAL ABOUT PAGE ---
function AboutPage() {
  const [activeJob, setActiveJob] = useState("strategist");
  const triggerRef = useRef(null);
  const logoWRef = useRef(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const logoW = logoWRef.current;
    if (!trigger || !logoW) return;

    const quickToX = gsap.quickTo(logoW, "x", { duration: 0.8, ease: "power3.out" });
    const quickToY = gsap.quickTo(logoW, "y", { duration: 0.8, ease: "power3.out" });
    const quickToRotY = gsap.quickTo(logoW, "rotationY", { duration: 0.8, ease: "power3.out" });
    const quickToRotX = gsap.quickTo(logoW, "rotationX", { duration: 0.8, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const rect = trigger.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      // Magnetic strength weighting
      const xVal = deltaX * 0.35;
      const yVal = deltaY * 0.35;

      // Tilt distortion mapping
      const rotXVal = -deltaY * 0.08;
      const rotYVal = deltaX * 0.08;

      quickToX(xVal);
      quickToY(yVal);
      quickToRotX(rotXVal);
      quickToRotY(rotYVal);
    };

    const handleMouseLeave = () => {
      // Elastic physics snap-back
      gsap.to(logoW, {
        x: 0,
        y: 0,
        rotationX: 0,
        rotationY: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.3)"
      });
    };

    trigger.addEventListener("mousemove", handleMouseMove);
    trigger.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      trigger.removeEventListener("mousemove", handleMouseMove);
      trigger.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="about-page-wrapper">
      <section className="about-intro-section">
        <div className="about-intro-grid">
          <div className="left-photo-card">
            <div ref={triggerRef} className="photo-placeholder-box">
              <div ref={logoWRef} className="logo-3d-wrapper">
                {[...Array(30)].map((_, i) => {
                  const isFace = i === 29;
                  const depth = (i - 29) * 1.5;
                  const shade = Math.round(40 + (i * 90) / 29);
                  return (
                    <span
                      key={i}
                      className="logo-3d-layer"
                      style={{
                        transform: `translate(-50%, -50%) translateZ(${depth}px)`,
                        color: isFace ? '#111111' : `rgb(${shade}, ${shade}, ${shade})`,
                        textShadow: i === 0 ? '0 20px 45px rgba(0, 0, 0, 0.35)' : 'none'
                      }}
                    >
                      W
                    </span>
                  );
                })}
              </div>
            </div>
            <p className="photo-caption-subtext">Hover over the box to experience the magnetic weight of W.</p>
          </div>
          <div className="right-statement-card">
            <h2 className="statement-header-text">
              We are an interdisciplinary team of researchers, brand strategists, and brand designers who work side by side with you to strengthen your brand's viability at every stage of your business lifecycle.
            </h2>
            <div className="statement-split-body">
              <p>Help your brand grow and draw closer to stakeholders' aspirational relevance through a perceptive understanding of truth and culture, resonant strategy, and meaningful brand experience implementation.</p>
              <p>Others may easily copy your product features, mimic your communication approach, or even outspend your marketing budget. However, replicating a coherent brand experience is a far more challenging endeavor.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-manifesto-section">
        <div className="manifesto-grid">
          <div className="label-col">WE ARE 'W' BUT YOU CAN CALL US DOUBLE U, WE, WAY :)</div>
          <div className="content-col">
            <p className="large-manifesto-para">
              Our company was designed to be an environment for open creation, which means you are invited to play with it, to personalize it. The logo is made up of different letters from a set of typographical marks, meaning that our name can be pronounced as creatively as you like.
            </p>
          </div>
        </div>
      </section>

      <section className="marquee-strip-section">
        <div className="marquee-wrapper">
          <div className="marquee-content">
            <span>FEATURED IN</span>
            <span>A Matter of Design by Manual Jakarta \</span>
            <span>Amazing Layout Design by Dopress Books \</span>
            <span>Creative Talk in Asia Vol. 3 \</span>
            <span>High On Design by WIX \</span>
          </div>
          <div className="marquee-content" aria-hidden="true">
            <span>FEATURED IN</span>
            <span>A Matter of Design by Manual Jakarta \</span>
            <span>Amazing Layout Design by Dopress Books \</span>
            <span>Creative Talk in Asia Vol. 3 \</span>
            <span>High On Design by WIX \</span>
          </div>
        </div>
      </section>

      <section className="careers-accordion-section">
        <div className="careers-wrapper-grid">
          <div className="careers-label-col">OPEN POSITIONS</div>
          <div className="careers-interactive-box">
            <div className="accordion-left-links">
              <div className={`accordion-row ${activeJob === 'strategist' ? 'active' : ''}`} onMouseEnter={() => setActiveJob('strategist')}>
                <h2>\ Brand Strategist</h2>
              </div>
              <div className={`accordion-row ${activeJob === 'analyst' ? 'active' : ''}`} onMouseEnter={() => setActiveJob('analyst')}>
                <h2>\ Brand Analyst</h2>
              </div>
              <div className={`accordion-row ${activeJob === 'designer' ? 'active' : ''}`} onMouseEnter={() => setActiveJob('designer')}>
                <h2>\ Brand Designer</h2>
              </div>
            </div>
            <div className="accordion-right-pane">
              {activeJob === 'strategist' && <p className="accordion-fade-in">W is a place where we aspire to always build brands with positive impact. You will dive right into our projects, developing brand identity plans.</p>}
              {activeJob === 'analyst' && <p className="accordion-fade-in">Conducting thorough landscape research, dissecting competitive market vectors, tracking user engagement data streams.</p>}
              {activeJob === 'designer' && <p className="accordion-fade-in">Working in the brand development projects at W means having a total business owner attitude—not just a designer.</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- 3. PROJECT DETAIL PAGE VIEW ---
function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECT_DATA[id];
  if (!project) return <div className="subpage-container" style={{color: '#fff', paddingTop: '12rem'}}>Project not found.</div>;

  return (
    <div className="project-detail-view">
      {/* 1. HERO COVER */}
      <div className="detail-hero-wrapper">
        <img src={project.heroImg} alt={project.title} className="detail-hero-img" />
        <div className="detail-hero-overlay">
          <div className="detail-hero-text">
            <span className="section-label">[ CASE STUDY ]</span>
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-subtitle">{project.subtitle}</p>
          </div>
        </div>
      </div>

      {/* 2. PROJECT METADATA BAR */}
      <section className="detail-meta-section">
        <div className="detail-meta-grid">
          <div className="meta-left-col">
            <h2 className="meta-headline">{project.narrative.headline}</h2>
          </div>
          <div className="meta-right-col">
            <div className="meta-spec-table">
              <div className="meta-spec-row">
                <span className="spec-label">CLIENT</span>
                <span className="spec-value">{project.client}</span>
              </div>
              <div className="meta-spec-row">
                <span className="spec-label">SERVICES</span>
                <span className="spec-value">{project.services}</span>
              </div>
              <div className="meta-spec-row">
                <span className="spec-label">YEAR</span>
                <span className="spec-value">{project.year}</span>
              </div>
              <div className="meta-spec-row">
                <span className="spec-label">INDUSTRY</span>
                <span className="spec-value">{project.industry}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CASE STATEMENT DESCRIPTION */}
      <section className="detail-narrative-section">
        <div className="narrative-grid">
          <div className="narrative-col">
            <span className="section-label">[ THE CHALLENGE ]</span>
            <p className="narrative-body">{project.narrative.challenge}</p>
          </div>
          <div className="narrative-col">
            <span className="section-label">[ THE SOLUTION ]</span>
            <p className="narrative-body">{project.narrative.solution}</p>
          </div>
        </div>
      </section>

      {/* 4. ASYMMETRICAL IMAGE GRID */}
      <section className="detail-image-gallery">
        <div className="gallery-grid">
          {project.innerImages.map((img, idx) => (
            <div key={idx} className="gallery-image-wrapper">
              <img src={img} alt={`${project.title} collateral ${idx + 1}`} className="gallery-img" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOOTER LINK */}
      <footer className="detail-footer">
        <Link to="/" className="pill-button back-to-work-btn">
          &larr; BACK TO WORK
        </Link>
      </footer>
    </div>
  );
}

// --- INNER WRAPPER TO PROVIDE LOCATION CONTEXT ---
function AppContent() {
  const cursorRef = useRef(null);
  const preloaderRef = useRef(null);
  const preloaderLogoRef = useRef(null);
  const [time, setTime] = useState('');
  const location = useLocation();

  const isAboutPage = location.pathname === '/about';

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toTimeString().split(' ')[0] + " GMT+7");
    };
    const interval = setInterval(updateClock, 1000);
    updateClock();

    const moveCursor = (e) => {
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.08, ease: "power2.out" });
    };
    window.addEventListener('mousemove', moveCursor);

    const tl = gsap.timeline();
    tl.fromTo(preloaderLogoRef.current, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power4.out" })
      .to(preloaderLogoRef.current, { scale: 1.4, opacity: 0, duration: 0.5, ease: "power4.inOut", delay: 0.3 })
      .to(preloaderRef.current, { y: "-100%", duration: 0.7, ease: "power4.inOut" });

    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <div ref={cursorRef} className="custom-cursor"></div>

      <div ref={preloaderRef} className="preloader-curtain">
        <h1 ref={preloaderLogoRef} className="preloader-logo">W.</h1>
      </div>

      <header className={`site-header ${isAboutPage ? 'light-nav' : 'dark-nav'}`}>
        <nav className="nav-grid">
          <Link to="/" className="logo">W.</Link>
          <div className="nav-links">
            <Link to="/about">About</Link>
            <Link to="/">Work</Link>
          </div>
          <div className="time-widget">
            <span className="contact-label-tag">CONTACT</span>
            {time}
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </>
  );
}

// --- MAIN ENGINE WRAPPER ROOT ---
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}