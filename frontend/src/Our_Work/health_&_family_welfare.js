import React, { useState, useEffect } from 'react';

const HealthFamilyWelfarePage = () => {
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting)
          setVisible(p => ({ ...p, [e.target.dataset.reveal]: true }));
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const healthServices = [
    {
      id: 1,
      image: "/Imageourwork/health2.jpg",
      icon: "🏥",
      number: "01",
      title: "Healthcare Services",
      description: "We provide free or low-cost medical check-ups, treatments, and health camps to ensure accessible healthcare for underprivileged communities."
    },
    {
      id: 2,
      image: "/Imageourwork/health3.jpg",
      icon: "👨‍👩‍👧‍👦",
      number: "02",
      title: "Family Welfare Programs",
      description: "We promote family planning, maternal and child health, and nutrition programs to support healthy families and reduce health disparities."
    },
    {
      id: 3,
      image: "/Imageourwork/health1.jpg",
      icon: "📢",
      number: "03",
      title: "Health Awareness Campaigns",
      description: "We conduct workshops and campaigns to educate communities on preventive healthcare, hygiene, and disease prevention."
    },
    {
      id: 4,
      image: "/Imageourwork/health4.jpg",
      icon: "🧠",
      number: "04",
      title: "Mental Health Support",
      description: "We offer counseling services and mental health awareness programs to address emotional well-being and reduce stigma."
    },
    {
      id: 5,
      image: "/Imageourwork/health5.jpg",
      icon: "🚑",
      number: "05",
      title: "Mobile Medical Units",
      description: "We deploy mobile medical units to reach remote areas, providing essential healthcare services to underserved populations."
    },
    {
      id: 6,
      image: "/Imageourwork/health6.jpg",
      icon: "🥗",
      number: "06",
      title: "Nutrition & Wellness",
      description: "We distribute nutritional supplements and promote wellness programs to improve overall health and combat malnutrition."
    }
  ];

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700;1,900&family=Jost:wght@300;400;500;600;700&display=swap');

    :root {
      --green:     #14532d;
      --green-m:   #166534;
      --green-l:   #22c55e1a;
      --green-pal: #e8f5ee;
      --gold:      #b45309;
      --gold-l:    #d97706;
      --amber:     #92400e;
      --cream:     #faf8f4;
      --parch:     #f5f0e8;
      --char:      #1c1917;
      --muted:     #78716c;
      --border:    rgba(20,83,45,0.11);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .hfwp {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ── HERO ──────────────────────────────── */
    .hfwp-hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width: 860px) {
      .hfwp-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* right image panel */
    .hfwp-hero-right {
      position: relative;
      overflow: hidden;
    }
    @media(max-width: 860px) { .hfwp-hero-right { height: 380px; order: -1; } }

    .hfwp-hero-right img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
    }
    .hfwp-hero-right-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(20,83,45,0.6) 0%, rgba(120,53,15,0.35) 100%);
    }
    .hfwp-hero-right-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .hfwp-hero-stat-card {
      position: absolute;
      bottom: 40px; left: 40px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 18px;
      padding: 22px 28px;
    }
    .hfwp-hero-stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 40px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .hfwp-hero-stat-lbl {
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.65); margin-top: 4px;
    }
    .hfwp-hero-badge {
      position: absolute;
      top: 36px; right: 36px;
      background: rgba(252,211,77,0.15);
      border: 1px solid rgba(252,211,77,0.35);
      border-radius: 100px;
      padding: 8px 18px;
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.14em; text-transform: uppercase;
      color: #fde68a;
    }

    /* left text panel */
    .hfwp-hero-left {
      background: var(--cream);
      display: flex; flex-direction: column;
      justify-content: center;
      padding: 80px 72px 80px 72px;
      position: relative;
    }
    @media(max-width: 860px) { .hfwp-hero-left { padding: 52px 28px; } }

    .hfwp-hero-ghost {
      position: absolute;
      font-family: 'Playfair Display', serif;
      font-size: 200px; font-weight: 900;
      color: rgba(20,83,45,0.05);
      top: -10px; left: -10px;
      line-height: 1; pointer-events: none;
      user-select: none;
    }

    .hfwp-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 22px; position: relative; z-index: 1;
    }
    .hfwp-kicker-line { width: 40px; height: 2px; background: var(--gold-l); }
    .hfwp-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--gold);
    }

    .hfwp-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(38px, 4.5vw, 68px);
      font-weight: 900; line-height: 1.08;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      position: relative; z-index: 1;
    }
    .hfwp-hero h1 .ln1 { display: block; color: var(--char); }
    .hfwp-hero h1 .ln2 { display: block; color: var(--green-m); font-style: italic; }

    .hfwp-hero-desc {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      max-width: 460px; margin-bottom: 20px;
      position: relative; z-index: 1;
    }

    .hfwp-hero-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 16px 20px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 32px;
      position: relative; z-index: 1;
      max-width: 460px;
    }
    .hfwp-hero-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 15px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .hfwp-hero-divider {
      display: flex; align-items: center; gap: 14px;
      position: relative; z-index: 1;
    }
    .hfwp-hero-divider-line {
      flex: 1; height: 1px;
      background: linear-gradient(90deg, var(--gold-l), transparent);
    }
    .hfwp-hero-divider span { font-size: 18px; color: var(--gold-l); }

    /* hero animation */
    @keyframes hfwpFadeUp {
      from { opacity: 0; transform: translateY(26px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .hfwp-hero-left > * {
      animation: hfwpFadeUp 0.8s ease both;
    }
    .hfwp-hero-left > *:nth-child(1){ animation-delay: 0.1s; }
    .hfwp-hero-left > *:nth-child(2){ animation-delay: 0.2s; }
    .hfwp-hero-left > *:nth-child(3){ animation-delay: 0.35s; }
    .hfwp-hero-left > *:nth-child(4){ animation-delay: 0.5s; }
    .hfwp-hero-left > *:nth-child(5){ animation-delay: 0.62s; }
    .hfwp-hero-left > *:nth-child(6){ animation-delay: 0.74s; }

    /* ── SHARED ────────────────────────────── */
    .hfwp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .hfwp-section   { padding: 88px 0; }

    .hfwp-reveal {
      opacity: 0; transform: translateY(26px);
      transition: opacity 0.65s ease, transform 0.65s ease;
    }
    .hfwp-reveal.in { opacity: 1; transform: translateY(0); }
    .hfwp-d1 { transition-delay: 0.06s; }
    .hfwp-d2 { transition-delay: 0.14s; }
    .hfwp-d3 { transition-delay: 0.22s; }
    .hfwp-d4 { transition-delay: 0.30s; }
    .hfwp-d5 { transition-delay: 0.38s; }
    .hfwp-d6 { transition-delay: 0.46s; }

    .hfwp-sec-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 14px;
    }
    .hfwp-sec-kicker-line { width: 36px; height: 2px; background: var(--gold-l); }
    .hfwp-sec-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--gold);
    }
    .hfwp-sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
    }
    .hfwp-sec-title .g  { color: var(--green-m); }
    .hfwp-sec-title .it { font-style: italic; }
    .hfwp-sec-lead {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 620px; margin-top: 12px;
    }

    /* ── SERVICES GRID ─────────────────────── */
    .hfwp-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 24px;
      margin-top: 52px;
    }

    .hfwp-service-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 3px 18px rgba(0,0,0,0.05);
      transition: transform 0.35s ease, box-shadow 0.35s ease;
      position: relative;
    }
    .hfwp-service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 22px 52px rgba(0,0,0,0.11);
    }
    .hfwp-service-card::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold-l));
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
      z-index: 2;
    }
    .hfwp-service-card:hover::before { transform: scaleX(1); }

    .hfwp-service-thumb {
      position: relative;
      height: 210px; overflow: hidden;
    }
    .hfwp-service-thumb img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.6s ease;
    }
    .hfwp-service-card:hover .hfwp-service-thumb img { transform: scale(1.07); }

    .hfwp-service-num {
      position: absolute;
      top: 16px; left: 16px;
      font-family: 'Playfair Display', serif;
      font-size: 13px; font-weight: 700;
      color: #fff;
      background: rgba(20,83,45,0.7);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 4px 12px; border-radius: 100px;
      letter-spacing: 0.08em;
    }
    .hfwp-service-icon-badge {
      position: absolute;
      bottom: 16px; right: 16px;
      width: 44px; height: 44px;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
    }
    .hfwp-service-thumb-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,61,34,0.4) 0%, transparent 50%);
    }

    .hfwp-service-body {
      padding: 26px 26px 28px;
    }
    .hfwp-service-title {
      font-family: 'Playfair Display', serif;
      font-size: 19px; font-weight: 700;
      color: var(--green); margin-bottom: 8px;
      line-height: 1.25;
    }
    .hfwp-service-divider {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, var(--gold-l), var(--green));
      border-radius: 2px; margin-bottom: 12px;
    }
    .hfwp-service-desc {
      font-size: 14px; color: var(--muted); line-height: 1.75;
    }

    /* ── BANNER ────────────────────────────── */
    .hfwp-banner {
      position: relative;
      overflow: hidden;
      border-radius: 28px;
      margin: 0 24px;
      height: 400px;
    }
    @media(max-width: 640px) { .hfwp-banner { height: 260px; margin: 0 16px; } }
    .hfwp-banner img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.8s ease;
    }
    .hfwp-banner:hover img { transform: scale(1.03); }
    .hfwp-banner-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,61,34,0.65) 0%, rgba(120,53,15,0.4) 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .hfwp-banner-text {
      text-align: center; max-width: 600px; padding: 24px;
    }
    .hfwp-banner-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(26px, 4vw, 52px);
      font-weight: 900; font-style: italic;
      color: #fff; line-height: 1.15;
      margin-bottom: 12px;
      text-shadow: 0 4px 24px rgba(0,0,0,0.3);
    }
    .hfwp-banner-text h2 em { color: #fcd34d; font-style: normal; }
    .hfwp-banner-text p {
      font-size: 16px; color: rgba(255,255,255,0.75);
      font-weight: 300; line-height: 1.65;
    }

    /* ── CTA SPLIT ─────────────────────────── */
    .hfwp-cta-section {
      background: var(--parch);
      position: relative; overflow: hidden;
    }
    .hfwp-cta-section::before {
      content: '';
      position: absolute; top: -1px; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--green), var(--gold-l), var(--green));
    }

    .hfwp-cta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    @media(max-width: 768px) {
      .hfwp-cta-grid { grid-template-columns: 1fr; gap: 40px; }
    }

    .hfwp-cta-img-wrap { position: relative; }
    .hfwp-cta-img {
      width: 100%; height: 440px;
      object-fit: cover; object-position: top;
      border-radius: 22px;
      box-shadow: 0 28px 64px rgba(0,0,0,0.14);
    }
    .hfwp-cta-img-badge {
      position: absolute;
      top: -20px; right: -20px;
      width: 100px; height: 100px;
      background: linear-gradient(135deg, var(--green), var(--green-m));
      border-radius: 50%;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      box-shadow: 0 12px 32px rgba(20,83,45,0.35);
      border: 3px solid #fff;
    }
    .hfwp-cta-img-badge-icon {
      font-size: 32px; line-height: 1;
    }
    .hfwp-cta-img-badge-lbl {
      font-size: 9px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: rgba(255,255,255,0.7); text-align: center;
      margin-top: 4px;
    }

    .hfwp-cta-content {}
    .hfwp-cta-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
      margin-bottom: 20px;
    }
    .hfwp-cta-content h2 .g  { color: var(--green-m); }
    .hfwp-cta-content h2 .it { font-style: italic; }

    .hfwp-cta-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 18px 22px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 20px;
    }
    .hfwp-cta-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 17px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .hfwp-cta-content p {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      margin-bottom: 14px;
    }

    .hfwp-cta-btns {
      display: flex; gap: 14px; flex-wrap: wrap;
      margin-top: 32px;
    }
    .hfwp-btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: linear-gradient(135deg, var(--green), var(--green-m));
      color: #fff;
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 13px 28px; border-radius: 100px;
      border: none; cursor: pointer; text-decoration: none;
      box-shadow: 0 8px 24px rgba(20,83,45,0.28);
      transition: all 0.3s ease;
    }
    .hfwp-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(20,83,45,0.38); }
    .hfwp-btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--gold);
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 11px 28px; border-radius: 100px;
      border: 2px solid var(--gold);
      cursor: pointer; text-decoration: none;
      transition: all 0.3s ease;
    }
    .hfwp-btn-ghost:hover { background: var(--gold); color: #fff; transform: translateY(-3px); }
    .hfwp-btn-arr { transition: transform 0.3s; }
    .hfwp-btn-primary:hover .hfwp-btn-arr { transform: translateX(4px); }
    .hfwp-btn-ghost:hover  .hfwp-btn-arr { transform: rotate(45deg); }
  `;

  const rv = (key) => `hfwp-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="hfwp">

        {/* ── HERO ── */}
        <section className="hfwp-hero">
          {/* Left */}
          <div className="hfwp-hero-left">
            <div className="hfwp-hero-ghost" aria-hidden>H</div>

            <div className="hfwp-kicker">
              <div className="hfwp-kicker-line" />
              <span>What We Do</span>
            </div>

            <h1>
              <span className="ln1">Health & Family</span>
              <span className="ln2">Welfare.</span>
            </h1>

            <p className="hfwp-hero-desc">
              At Mannati Foundation, we believe that access to quality healthcare is a fundamental right that transforms lives, empowers families, and strengthens entire communities.
            </p>

            <div className="hfwp-hero-pullquote">
              <p>"Good health is the foundation of progress — we are dedicated to making healthcare affordable, accessible, and inclusive for all."</p>
            </div>

            <div className="hfwp-hero-divider">
              <div className="hfwp-hero-divider-line" />
              <span>✦</span>
            </div>
          </div>

          {/* Right */}
          <div className="hfwp-hero-right">
            <img src="/Imageourwork/health2.jpg" alt="Health and Family Welfare" />
            <div className="hfwp-hero-right-overlay" />
            <div className="hfwp-hero-right-dots" />
            <div className="hfwp-hero-badge">💚 Healthcare for All</div>
            <div className="hfwp-hero-stat-card">
              <div className="hfwp-hero-stat-num">6+</div>
              <div className="hfwp-hero-stat-lbl">Health Programs</div>
            </div>
          </div>
        </section>

        {/* ── SERVICES SECTION ── */}
        <div className="hfwp-container">
          <section
            className="hfwp-section"
            data-reveal="svc-hdr"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, 'svc-hdr': true}));
            },{threshold:0.1}).observe(el)}
          >
            <div className={rv('svc-hdr')}>
              <div className="hfwp-sec-kicker">
                <div className="hfwp-sec-kicker-line" />
                <span>Our Programs</span>
              </div>
              <h2 className="hfwp-sec-title">
                How We Support <span className="g it">Health</span>
              </h2>
              <p className="hfwp-sec-lead">
                Our mission is to provide comprehensive health services, awareness programs, and family welfare initiatives that prioritize the needs of the underprivileged and vulnerable.
              </p>
            </div>

            <div className="hfwp-services-grid">
              {healthServices.map((svc, i) => (
                <div
                  key={svc.id}
                  data-reveal={`svc-${i}`}
                  className={`hfwp-service-card hfwp-reveal hfwp-d${(i % 3) + 1} ${visible[`svc-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p, [`svc-${i}`]: true}));
                  },{threshold:0.1}).observe(el)}
                >
                  <div className="hfwp-service-thumb">
                    <img src={svc.image} alt={svc.title} />
                    <div className="hfwp-service-thumb-overlay" />
                    <div className="hfwp-service-num">{svc.number}</div>
                    <div className="hfwp-service-icon-badge">{svc.icon}</div>
                  </div>
                  <div className="hfwp-service-body">
                    <h3 className="hfwp-service-title">{svc.title}</h3>
                    <div className="hfwp-service-divider" />
                    <p className="hfwp-service-desc">{svc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── BANNER ── */}
        <section
          className={`hfwp-reveal ${visible['banner'] ? 'in' : ''}`}
          style={{padding:'0 0 80px'}}
          data-reveal="banner"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, banner: true}));
          },{threshold:0.1}).observe(el)}
        >
          <div className="hfwp-banner">
            <img src="/Imageourwork/healthmiddle.jpg" alt="Health Programs in Action" />
            <div className="hfwp-banner-overlay">
              <div className="hfwp-banner-text">
                <h2>Wellness for<br /><em>Everyone</em></h2>
                <p>From free medical camps to mental health support — every initiative brings us closer to a healthier, stronger community where no one is left behind.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA SPLIT SECTION ── */}
        <section className="hfwp-cta-section">
          <div className="hfwp-container">
            <section
              className="hfwp-section"
              data-reveal="cta"
              ref={el => el && new IntersectionObserver(([e]) => {
                if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
              },{threshold:0.1}).observe(el)}
            >
              <div className="hfwp-cta-grid">

                {/* Image side */}
                <div
                  className={`hfwp-cta-img-wrap hfwp-reveal ${visible['cta'] ? 'in' : ''}`}
                >
                  <img src="/Imageourwork/healthlast.jpg" alt="Healthier Tomorrow" className="hfwp-cta-img" />
                  <div className="hfwp-cta-img-badge">
                    <div className="hfwp-cta-img-badge-icon">💪</div>
                    <div className="hfwp-cta-img-badge-lbl">Stronger Lives</div>
                  </div>
                </div>

                {/* Text side */}
                <div
                  className={`hfwp-cta-content hfwp-reveal hfwp-d2 ${visible['cta'] ? 'in' : ''}`}
                >
                  <div className="hfwp-sec-kicker">
                    <div className="hfwp-sec-kicker-line" />
                    <span>Join Our Mission</span>
                  </div>
                  <h2>Towards a <span className="g it">Healthier</span><br />Tomorrow</h2>

                  <div className="hfwp-cta-pullquote">
                    <p>"Good health and family welfare are the foundations of a stronger society — no one should be left behind."</p>
                  </div>

                  <p>At <strong>Mannati Foundation</strong>, we strive to ensure that healthcare access, awareness, and support reach every corner of our communities. From organizing free medical camps, maternal and child care programs, vaccination drives, and nutrition awareness campaigns to supporting mental well-being, we work tirelessly to build healthier futures.</p>

                  <p>Together, we can create a world where every individual lives with dignity, every family feels secure, and communities grow healthier and stronger — one life at a time.</p>

                  <div className="hfwp-cta-btns">
                    <a href="/getinvolved/donate" className="hfwp-btn-primary">
                      Support Healthcare <span className="hfwp-btn-arr">→</span>
                    </a>
                    <a href="/getinvolved/volunteer" className="hfwp-btn-ghost">
                      Volunteer <span className="hfwp-btn-arr">↗</span>
                    </a>
                  </div>
                </div>

              </div>
            </section>
          </div>
        </section>

      </div>
    </>
  );
};

export default HealthFamilyWelfarePage;