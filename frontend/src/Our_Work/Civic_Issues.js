import React, { useState, useEffect } from 'react';

const CivicIssuesPage = () => {
  const [visible, setVisible] = useState({});

  const civicServices = [
    {
      id: 1,
      image: "/Imageourwork/civic1.jpg",
      
      title: "Cleanliness & Sanitation",
      description: "We organize cleanliness drives, awareness campaigns, and waste management programs to ensure healthier and hygienic surroundings for everyone."
    },
    {
      id: 2,
      image: "/Imageourwork/civic2.jpg",
      icon: "🚦",
      title: "Traffic & Road Safety",
      description: "We conduct workshops and campaigns on safe driving, traffic rules, and pedestrian safety, aiming to reduce accidents and promote road discipline."
    },
    {
      id: 3,
      image: "/Imageourwork/civic3.jpg",
      icon: "🏗️",
      title: "Public Infrastructure Support",
      description: "We work with local communities to improve access to clean water, sanitation, lighting, and public amenities for a better quality of life."
    },
    {
      id: 4,
      image: "/Imageourwork/civic4.jpg",
      icon: "⚖️",
      title: "Anti-Corruption Awareness",
      description: "We encourage transparency, honesty, and accountability through awareness drives and public discussions, empowering citizens to stand against corruption."
    },
    {
      id: 5,
      image: "/Imageourwork/civic5.jpg",
      icon: "🌿",
      title: "Urban Development & Sustainability",
      description: "We promote eco-friendly practices, green spaces, and sustainable solutions to make cities more livable for future generations."
    },
    {
      id: 6,
      image: "/Imageourwork/civic6.jpg",
      icon: "🗳️",
      title: "Citizen Rights & Duties",
      description: "We spread awareness about fundamental rights and responsibilities, encouraging active public participation to strengthen democracy."
    }
  ];

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) setVisible(p => ({ ...p, [e.target.dataset.reveal]: true }));
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Jost:wght@300;400;500;600;700&display=swap');

    :root {
      --green:    #14532d;
      --green-m:  #166534;
      --green-l:  #22c55e1a;
      --green-pal:#e8f5ee;
      --gold:     #b45309;
      --gold-l:   #d97706;
      --amber:    #92400e;
      --cream:    #faf8f4;
      --parch:    #f5f0e8;
      --char:     #1c1917;
      --muted:    #78716c;
      --border:   rgba(20,83,45,0.11);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .cip {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ── HERO ───────────────────────────────── */
    .cip-hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width:860px) {
      .cip-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* left — dark panel */
    .cip-hero-left {
      background: linear-gradient(135deg, #0f3d22 0%, #1a6b3a 65%, #78350f 100%);
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 96px 64px 96px 72px;
      overflow: hidden;
    }
    @media(max-width:860px) { .cip-hero-left { padding: 72px 28px 48px; } }

    .cip-hero-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px);
      background-size: 30px 30px;
    }
    .cip-hero-orb {
      position: absolute;
      width: 500px; height: 500px; border-radius: 50%;
      background: radial-gradient(circle, rgba(217,119,6,0.2) 0%, transparent 65%);
      bottom: -120px; left: -80px;
    }
    .cip-hero-orb2 {
      position: absolute;
      width: 280px; height: 280px; border-radius: 50%;
      background: radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 65%);
      top: -60px; right: -40px;
    }

    .cip-hero-eyebrow {
      position: relative; z-index: 1;
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 28px;
    }
    .cip-hero-eyebrow-line { width: 40px; height: 2px; background: rgba(252,211,77,0.6); }
    .cip-hero-eyebrow span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: #fde68a;
    }

    .cip-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(42px, 5.5vw, 80px);
      font-weight: 900;
      line-height: 1.02; letter-spacing: -0.03em;
      position: relative; z-index: 1;
      margin-bottom: 28px;
    }
    .cip-hero h1 .ln1 { display: block; color: #fff; }
    .cip-hero h1 .ln2 { display: block; color: #fcd34d; font-style: italic; }

    .cip-hero-desc {
      font-size: 16px; font-weight: 300;
      color: rgba(255,255,255,0.7);
      line-height: 1.8; max-width: 440px;
      margin-bottom: 40px;
      position: relative; z-index: 1;
    }

    .cip-hero-tags {
      display: flex; gap: 10px; flex-wrap: wrap;
      position: relative; z-index: 1;
    }
    .cip-hero-tag {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.15);
      color: rgba(255,255,255,0.8);
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.06em;
      padding: 7px 14px; border-radius: 100px;
      backdrop-filter: blur(6px);
    }

    /* right — image */
    .cip-hero-right {
      position: relative; overflow: hidden;
    }
    @media(max-width:860px) { .cip-hero-right { height: 380px; } }

    .cip-hero-right img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.8s ease;
    }
    .cip-hero-right:hover img { transform: scale(1.04); }
    .cip-hero-right-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to right, rgba(15,61,34,0.35) 0%, transparent 50%);
    }
    .cip-hero-right-badge {
      position: absolute; bottom: 36px; left: 36px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 16px; padding: 18px 22px;
    }
    .cip-hero-right-badge-num {
      font-family: 'Playfair Display', serif;
      font-size: 34px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .cip-hero-right-badge-lbl {
      font-size: 11px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.6); margin-top: 4px;
    }

    /* hero entrance */
    @keyframes cipFadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .cip-hero-left > * {
      animation: cipFadeUp 0.8s ease both;
    }
    .cip-hero-left > *:nth-child(2){ animation-delay: 0.1s; }
    .cip-hero-left > *:nth-child(3){ animation-delay: 0.25s; }
    .cip-hero-left > *:nth-child(4){ animation-delay: 0.4s; }
    .cip-hero-left > *:nth-child(5){ animation-delay: 0.55s; }

    /* ── LAYOUT ─────────────────────────────── */
    .cip-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .cip-section   { padding: 96px 0; }

    .cip-reveal {
      opacity: 0; transform: translateY(28px);
      transition: opacity .65s ease, transform .65s ease;
    }
    .cip-reveal.in { opacity: 1; transform: translateY(0); }
    .cip-d1 { transition-delay: .06s; }
    .cip-d2 { transition-delay: .13s; }
    .cip-d3 { transition-delay: .20s; }
    .cip-d4 { transition-delay: .27s; }
    .cip-d5 { transition-delay: .34s; }
    .cip-d6 { transition-delay: .41s; }

    .cip-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 14px;
    }
    .cip-kicker-line { width: 36px; height: 2px; background: var(--gold-l); }
    .cip-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--gold);
    }
    .cip-sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 4vw, 48px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
    }
    .cip-sec-title .g  { color: var(--green-m); }
    .cip-sec-title .it { font-style: italic; }
    .cip-sec-lead {
      font-size: 17px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 640px;
    }

    /* ── INTRO BAND ─────────────────────────── */
    .cip-intro-band {
      background: var(--parch);
      border-top: 4px solid transparent;
      border-image: linear-gradient(90deg, var(--green), var(--gold-l)) 1;
      padding: 56px 0;
    }
    .cip-intro-inner {
      max-width: 1100px; margin: 0 auto; padding: 0 24px;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 64px; align-items: center;
    }
    @media(max-width:768px){ .cip-intro-inner { grid-template-columns: 1fr; gap: 32px; } }

    .cip-intro-text p {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
    }
    .cip-intro-text p + p { margin-top: 16px; }
    .cip-intro-text strong { color: var(--char); font-weight: 600; }
    .cip-intro-text em { color: var(--green-m); font-style: italic; }

    .cip-intro-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 20px 24px; border-radius: 0 12px 12px 0;
      margin: 24px 0;
    }
    .cip-intro-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 17px; font-style: italic;
      color: var(--green); font-weight: 600; line-height: 1.55;
    }

    .cip-intro-stats {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .cip-intro-stat {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 16px; padding: 24px 20px;
      text-align: center;
      box-shadow: 0 2px 16px rgba(0,0,0,0.04);
      transition: transform .3s, box-shadow .3s;
    }
    .cip-intro-stat:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.09); }
    .cip-intro-stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 38px; font-weight: 900;
      color: var(--green); line-height: 1;
      margin-bottom: 6px;
    }
    .cip-intro-stat-lbl {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: var(--muted);
    }

    /* ── SERVICES GRID ──────────────────────── */
    .cip-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
      margin-top: 56px;
    }

    .cip-service-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      transition: transform .35s ease, box-shadow .35s ease;
      position: relative;
    }
    .cip-service-card::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold-l));
      transform: scaleX(0); transform-origin: left;
      transition: transform .4s ease;
      z-index: 2;
    }
    .cip-service-card:hover::before { transform: scaleX(1); }
    .cip-service-card:hover { transform: translateY(-7px); box-shadow: 0 24px 56px rgba(0,0,0,0.11); }

    .cip-service-thumb {
      position: relative; height: 220px; overflow: hidden;
    }
    .cip-service-thumb img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform .6s ease;
    }
    .cip-service-card:hover .cip-service-thumb img { transform: scale(1.07); }
    .cip-service-thumb-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,61,34,0.65) 0%, transparent 55%);
    }
    .cip-service-num {
      position: absolute; top: 16px; left: 16px; z-index: 1;
      font-family: 'Playfair Display', serif;
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fde68a; padding: 5px 12px; border-radius: 100px;
    }
  

    .cip-service-body { padding: 24px 26px 28px; }
    .cip-service-title {
      font-family: 'Playfair Display', serif;
      font-size: 20px; font-weight: 700;
      color: var(--green); margin-bottom: 8px; line-height: 1.25;
    }
    .cip-service-divider {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, var(--gold-l), var(--green));
      border-radius: 2px; margin-bottom: 12px;
    }
    .cip-service-desc {
      font-size: 14px; color: var(--muted); line-height: 1.75;
    }

    /* ── MID BANNER ─────────────────────────── */
    .cip-mid-banner {
      position: relative; overflow: hidden;
      margin: 0;
    }
    .cip-mid-banner img {
      width: 100%; height: 440px;
      object-fit: cover; object-position: center;
      display: block;
    }
    .cip-mid-banner-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,61,34,0.82) 0%, rgba(120,53,15,0.55) 60%, transparent 100%);
      display: flex; align-items: center;
      padding: 0 72px;
    }
    @media(max-width:640px){ .cip-mid-banner-overlay { padding: 0 28px; } }
    .cip-mid-banner-content { max-width: 540px; }
    .cip-mid-banner-tag {
      display: inline-block;
      background: rgba(252,211,77,0.15);
      border: 1px solid rgba(252,211,77,0.35);
      color: #fde68a;
      font-size: 10px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      padding: 6px 16px; border-radius: 100px;
      margin-bottom: 20px;
    }
    .cip-mid-banner-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 4vw, 52px);
      font-weight: 700; font-style: italic;
      color: #fff; line-height: 1.15;
      margin-bottom: 16px;
    }
    .cip-mid-banner-content h2 em { color: #fcd34d; font-style: normal; }
    .cip-mid-banner-content p {
      font-size: 16px; font-weight: 300;
      color: rgba(255,255,255,0.75); line-height: 1.75;
    }

    /* ── CLOSING CTA ────────────────────────── */
    .cip-cta {
      background: linear-gradient(135deg, #0f3d22, #1a6b3a 60%, #78350f);
      position: relative; overflow: hidden;
      padding: 96px 24px;
    }
    .cip-cta::before {
      content: '';
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 30px 30px;
    }
    .cip-cta-orb {
      position: absolute;
      width: 500px; height: 500px; border-radius: 50%;
      background: radial-gradient(circle, rgba(217,119,6,0.2), transparent 65%);
      top: -120px; right: -80px;
    }
    .cip-cta-inner {
      max-width: 1100px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 72px; align-items: center;
      position: relative; z-index: 1;
    }
    @media(max-width:860px){ .cip-cta-inner { grid-template-columns: 1fr; gap: 40px; } }

    .cip-cta-text .cip-kicker span { color: #fde68a; }
    .cip-cta-text .cip-kicker-line  { background: rgba(252,211,77,0.5); }
    .cip-cta-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(30px, 4vw, 52px);
      font-weight: 700; color: #fff;
      line-height: 1.1; letter-spacing: -0.02em;
      margin-bottom: 20px;
    }
    .cip-cta-title em { color: #fcd34d; font-style: italic; }
    .cip-cta-body {
      font-size: 16px; font-weight: 300;
      color: rgba(255,255,255,0.7); line-height: 1.8;
      margin-bottom: 36px;
    }
    .cip-cta-btn {
      display: inline-flex; align-items: center; gap: 10px;
      background: linear-gradient(135deg, var(--gold), var(--gold-l));
      color: #fff; font-size: 14px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 15px 36px; border-radius: 100px;
      text-decoration: none; border: none; cursor: pointer;
      box-shadow: 0 8px 24px rgba(180,83,9,0.35);
      transition: all .3s ease;
    }
    .cip-cta-btn:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(180,83,9,0.45); }
    .cip-cta-btn .arr { transition: transform .3s; }
    .cip-cta-btn:hover .arr { transform: translateX(4px); }

    .cip-cta-img-wrap { position: relative; }
    .cip-cta-img {
      width: 100%; height: 420px;
      object-fit: cover; object-position: top;
      border-radius: 20px;
      box-shadow: 0 32px 72px rgba(0,0,0,0.4);
      border: 3px solid rgba(252,211,77,0.2);
    }
    .cip-cta-img-caption {
      position: absolute; bottom: -20px; right: -20px;
      background: linear-gradient(135deg, var(--gold), var(--gold-l));
      color: #fff; border-radius: 14px;
      padding: 18px 22px; max-width: 200px;
      box-shadow: 0 12px 32px rgba(180,83,9,0.35);
    }
    .cip-cta-img-caption p {
      font-size: 13px; font-weight: 400; line-height: 1.55;
    }
    .cip-cta-img-caption strong {
      font-family: 'Playfair Display', serif;
      font-size: 16px; font-weight: 700;
      display: block; margin-bottom: 4px;
    }
  `;

  const rv = (key) => `cip-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="cip">

        {/* ── HERO ── */}
        <section className="cip-hero">
          {/* Left dark panel */}
          <div className="cip-hero-left">
            <div className="cip-hero-dots" />
            <div className="cip-hero-orb" />
            <div className="cip-hero-orb2" />

            <div className="cip-hero-eyebrow">
              <div className="cip-hero-eyebrow-line" />
              <span>Mannati Foundation · Our Work</span>
            </div>

            <h1>
              <span className="ln1">Civic</span>
              <span className="ln2">Issues.</span>
            </h1>

            <p className="cip-hero-desc">
              Building cleaner, safer, and more responsible communities — where citizens take pride in their environment and actively participate in its improvement.
            </p>

            <div className="cip-hero-tags">
              {[" Cleanliness", " Road Safety", " Sustainability", " Rights & Duties"].map((t, i) => (
                <span key={i} className="cip-hero-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div className="cip-hero-right">
            <img src="/Imageourwork/civic.jpg" alt="Civic Issues" />
            <div className="cip-hero-right-overlay" />
            <div className="cip-hero-right-badge">
              <div className="cip-hero-right-badge-num">6</div>
              <div className="cip-hero-right-badge-lbl">Active Programs</div>
            </div>
          </div>
        </section>

        {/* ── INTRO BAND ── */}
        <div className="cip-intro-band">
          <div
            className={`cip-intro-inner ${rv('intro')}`}
            data-reveal="intro"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, intro: true}));
            }, {threshold:.1}).observe(el)}
          >
            <div className="cip-intro-text">
              <div className="cip-kicker">
                <div className="cip-kicker-line" />
                <span>Who We Are</span>
              </div>
              <h2 className="cip-sec-title" style={{marginBottom:'20px'}}>
                Civic Responsibility<br />
                <span className="g it">Starts with Us</span>
              </h2>
              <p>
                At <strong>Mannati Foundation</strong>, we strongly believe that civic responsibility begins with each of us. Every individual has the power to contribute to positive change, and when we act together, we can transform our surroundings for the better.
              </p>
              <div className="cip-intro-pullquote">
                <p>"Our vision is to build cleaner, safer, and more responsible communities where citizens take pride in their environment."</p>
              </div>
              <p>
                We focus not only on identifying civic problems such as waste management, sanitation, and public safety, but also on <em>inspiring action and solutions</em> that make a lasting difference.
              </p>
            </div>

            <div className="cip-intro-stats">
              {[
                { num: "6+", lbl: "Programs Running" },
                { num: "50+", lbl: "Communities Reached" },
                { num: "1K+", lbl: "Volunteers Engaged" },
                { num: "10+", lbl: "Civic Drives Held" }
              ].map((s, i) => (
                <div key={i} className="cip-intro-stat">
                  <div className="cip-intro-stat-num">{s.num}</div>
                  <div className="cip-intro-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── SERVICES ── */}
        <div className="cip-container">
          <section
            className="cip-section"
            data-reveal="svc-hdr"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, 'svc-hdr': true}));
            }, {threshold:.1}).observe(el)}
          >
            <div className={rv('svc-hdr')}>
              <div className="cip-kicker">
                <div className="cip-kicker-line" />
                <span>What We Do</span>
              </div>
              <h2 className="cip-sec-title">
                Our Civic <span className="g">Programs</span>
              </h2>
              <p className="cip-sec-lead" style={{marginTop:'12px'}}>
                Six focused initiatives that address the most pressing civic challenges facing our communities today.
              </p>
            </div>

            <div className="cip-services-grid">
              {civicServices.map((svc, i) => (
                <div
                  key={svc.id}
                  data-reveal={`svc-${i}`}
                  className={`cip-service-card cip-reveal cip-d${(i % 3) + 1} ${visible[`svc-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p, [`svc-${i}`]: true}));
                  }, {threshold:.1}).observe(el)}
                >
                  <div className="cip-service-thumb">
                    <img src={svc.image} alt={svc.title} />
                    <div className="cip-service-thumb-overlay" />
                    <span className="cip-service-num">0{svc.id}</span>
                    <div className="cip-service-icon-badge">{svc.icon}</div>
                  </div>
                  <div className="cip-service-body">
                    <h3 className="cip-service-title">{svc.title}</h3>
                    <div className="cip-service-divider" />
                    <p className="cip-service-desc">{svc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── MID BANNER ── */}
        <div
          className={`cip-mid-banner ${rv('mid')}`}
          data-reveal="mid"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, mid: true}));
          }, {threshold:.15}).observe(el)}
        >
          <img src="/Imageourwork/civicmiddle.jpg" alt="Civic Programs in Action" />
          <div className="cip-mid-banner-overlay">
            <div className="cip-mid-banner-content">
              <div className="cip-mid-banner-tag">✦ In the Field</div>
              <h2>Action that <em>Transforms</em><br />Communities</h2>
              <p>
                From awareness campaigns to on-ground drives, every initiative is designed to create visible, lasting impact in the communities we serve.
              </p>
            </div>
          </div>
        </div>

        {/* ── CLOSING CTA ── */}
        <section
          className="cip-cta"
          data-reveal="cta"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
          }, {threshold:.1}).observe(el)}
        >
          <div className="cip-cta-orb" />
          <div className={`cip-cta-inner ${rv('cta')}`}>
            <div className="cip-cta-text">
              <div className="cip-kicker">
                <div className="cip-kicker-line" />
                <span>Join the Movement</span>
              </div>
              <h2 className="cip-cta-title">
                Building Civic<br /><em>Responsibility Together</em>
              </h2>
              <p className="cip-cta-body">
                Meaningful change starts with collective responsibility. By working together, we can create cleaner surroundings, safer neighborhoods, and communities that thrive on respect and accountability.<br /><br />
                Our goal is not only to highlight challenges but to inspire solutions — encouraging citizens to take part in shaping a society where responsibility, awareness, and action go hand in hand.
              </p>
              <a href="/getinvolved/volunteer" className="cip-cta-btn">
                Get Involved <span className="arr">→</span>
              </a>
            </div>

            <div className="cip-cta-img-wrap">
              <img src="/Imageourwork/civiclast.jpg" alt="Building Civic Responsibility" className="cip-cta-img" />
              <div className="cip-cta-img-caption">
                <strong>Together We Rise</strong>
                <p>Every act of civic participation creates a stronger, more accountable community.</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CivicIssuesPage;