import React, { useState, useEffect } from 'react';

const AnimalWelfarePage = () => {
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

  const welfareServices = [
    {
      id: 1,
      image: "/Imageourwork/animalShelter.jpg",
      icon: "🏠",
      number: "01",
      title: "Animal Shelters",
      description: "Establishing shelters for stray, abandoned, and injured animals to provide food, care, and medical support in safe environments."
    },
    {
      id: 2,
      image: "/Imageourwork/vcare.jpg",
      icon: "🩺",
      number: "02",
      title: "Veterinary Care",
      description: "Organizing free veterinary health camps, vaccinations, and sterilization programs for pets and street animals."
    },
    {
      id: 3,
      image: "/Imageourwork/widlifeprotection.jpg",
      icon: "🦁",
      number: "03",
      title: "Wildlife Protection",
      description: "Supporting conservation efforts for endangered species, preventing illegal hunting, and safeguarding natural habitats."
    },
    {
      id: 4,
      image: "/Imageourwork/feedingpro.jpg",
      icon: "🍖",
      number: "04",
      title: "Feeding Programs",
      description: "Arranging community-driven feeding initiatives to ensure no stray animal goes hungry — providing nutrition and care."
    },
    {
      id: 5,
      image: "/Imageourwork/awareness.jpg",
      icon: "📢",
      number: "05",
      title: "Awareness Campaigns",
      description: "Educating communities on animal rights, responsible pet ownership, and the importance of biodiversity."
    },
    {
      id: 6,
      image: "/Imageourwork/animal_welfare.jpg",
      icon: "🐾",
      number: "06",
      title: "Rescue & Rehabilitation",
      description: "Rescuing mistreated, trafficked, or circus animals and rehabilitating them in safe, caring environments."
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

    .awp {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ── HERO ──────────────────────────────── */
    .awp-hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width: 860px) {
      .awp-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* right image panel */
    .awp-hero-right {
      position: relative;
      overflow: hidden;
    }
    @media(max-width: 860px) { .awp-hero-right { height: 380px; order: -1; } }

    .awp-hero-right img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: center;
    }
    .awp-hero-right-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(20,83,45,0.6) 0%, rgba(120,53,15,0.35) 100%);
    }
    .awp-hero-right-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .awp-hero-stat-card {
      position: absolute;
      bottom: 40px; left: 40px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 18px;
      padding: 22px 28px;
    }
    .awp-hero-stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 40px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .awp-hero-stat-lbl {
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.65); margin-top: 4px;
    }
    .awp-hero-badge {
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
    .awp-hero-left {
      background: var(--cream);
      display: flex; flex-direction: column;
      justify-content: center;
      padding: 80px 72px 80px 72px;
      position: relative;
    }
    @media(max-width: 860px) { .awp-hero-left { padding: 52px 28px; } }

    .awp-hero-ghost {
      position: absolute;
      font-family: 'Playfair Display', serif;
      font-size: 200px; font-weight: 900;
      color: rgba(20,83,45,0.05);
      top: -10px; left: -10px;
      line-height: 1; pointer-events: none;
      user-select: none;
    }

    .awp-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 22px; position: relative; z-index: 1;
    }
    .awp-kicker-line { width: 40px; height: 2px; background: var(--gold-l); }
    .awp-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--gold);
    }

    .awp-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(38px, 4.5vw, 68px);
      font-weight: 900; line-height: 1.08;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      position: relative; z-index: 1;
    }
    .awp-hero h1 .ln1 { display: block; color: var(--char); }
    .awp-hero h1 .ln2 { display: block; color: var(--green-m); font-style: italic; }

    .awp-hero-desc {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      max-width: 460px; margin-bottom: 20px;
      position: relative; z-index: 1;
    }

    .awp-hero-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 16px 20px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 32px;
      position: relative; z-index: 1;
      max-width: 460px;
    }
    .awp-hero-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 15px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .awp-hero-divider {
      display: flex; align-items: center; gap: 14px;
      position: relative; z-index: 1;
    }
    .awp-hero-divider-line {
      flex: 1; height: 1px;
      background: linear-gradient(90deg, var(--gold-l), transparent);
    }
    .awp-hero-divider span { font-size: 18px; color: var(--gold-l); }

    /* hero animation */
    @keyframes awpFadeUp {
      from { opacity: 0; transform: translateY(26px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .awp-hero-left > * {
      animation: awpFadeUp 0.8s ease both;
    }
    .awp-hero-left > *:nth-child(1){ animation-delay: 0.1s; }
    .awp-hero-left > *:nth-child(2){ animation-delay: 0.2s; }
    .awp-hero-left > *:nth-child(3){ animation-delay: 0.35s; }
    .awp-hero-left > *:nth-child(4){ animation-delay: 0.5s; }
    .awp-hero-left > *:nth-child(5){ animation-delay: 0.62s; }
    .awp-hero-left > *:nth-child(6){ animation-delay: 0.74s; }

    /* ── SHARED ────────────────────────────── */
    .awp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .awp-section   { padding: 88px 0; }

    .awp-reveal {
      opacity: 0; transform: translateY(26px);
      transition: opacity 0.65s ease, transform 0.65s ease;
    }
    .awp-reveal.in { opacity: 1; transform: translateY(0); }
    .awp-d1 { transition-delay: 0.06s; }
    .awp-d2 { transition-delay: 0.14s; }
    .awp-d3 { transition-delay: 0.22s; }
    .awp-d4 { transition-delay: 0.30s; }
    .awp-d5 { transition-delay: 0.38s; }
    .awp-d6 { transition-delay: 0.46s; }

    .awp-sec-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 14px;
    }
    .awp-sec-kicker-line { width: 36px; height: 2px; background: var(--gold-l); }
    .awp-sec-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--gold);
    }
    .awp-sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
    }
    .awp-sec-title .g  { color: var(--green-m); }
    .awp-sec-title .it { font-style: italic; }
    .awp-sec-lead {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 620px; margin-top: 12px;
    }

    /* ── SERVICES GRID ─────────────────────── */
    .awp-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 24px;
      margin-top: 52px;
    }

    .awp-service-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 3px 18px rgba(0,0,0,0.05);
      transition: transform 0.35s ease, box-shadow 0.35s ease;
      position: relative;
    }
    .awp-service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 22px 52px rgba(0,0,0,0.11);
    }
    .awp-service-card::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold-l));
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
      z-index: 2;
    }
    .awp-service-card:hover::before { transform: scaleX(1); }

    .awp-service-thumb {
      position: relative;
      height: 210px; overflow: hidden;
    }
    .awp-service-thumb img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: center;
      transition: transform 0.6s ease;
    }
    .awp-service-card:hover .awp-service-thumb img { transform: scale(1.07); }

    .awp-service-num {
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
    .awp-service-icon-badge {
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
    .awp-service-thumb-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,61,34,0.4) 0%, transparent 50%);
    }

    .awp-service-body {
      padding: 26px 26px 28px;
    }
    .awp-service-title {
      font-family: 'Playfair Display', serif;
      font-size: 19px; font-weight: 700;
      color: var(--green); margin-bottom: 8px;
      line-height: 1.25;
    }
    .awp-service-divider {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, var(--gold-l), var(--green));
      border-radius: 2px; margin-bottom: 12px;
    }
    .awp-service-desc {
      font-size: 14px; color: var(--muted); line-height: 1.75;
    }

    /* ── BANNER ────────────────────────────── */
    .awp-banner {
      position: relative;
      overflow: hidden;
      border-radius: 28px;
      margin: 0 24px;
      height: 400px;
    }
    @media(max-width: 640px) { .awp-banner { height: 260px; margin: 0 16px; } }
    .awp-banner img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: center;
      transition: transform 0.8s ease;
    }
    .awp-banner:hover img { transform: scale(1.03); }
    .awp-banner-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,61,34,0.65) 0%, rgba(120,53,15,0.4) 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .awp-banner-text {
      text-align: center; max-width: 600px; padding: 24px;
    }
    .awp-banner-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(26px, 4vw, 52px);
      font-weight: 900; font-style: italic;
      color: #fff; line-height: 1.15;
      margin-bottom: 12px;
      text-shadow: 0 4px 24px rgba(0,0,0,0.3);
    }
    .awp-banner-text h2 em { color: #fcd34d; font-style: normal; }
    .awp-banner-text p {
      font-size: 16px; color: rgba(255,255,255,0.75);
      font-weight: 300; line-height: 1.65;
    }

    /* ── CTA SPLIT ─────────────────────────── */
    .awp-cta-section {
      background: var(--parch);
      position: relative; overflow: hidden;
    }
    .awp-cta-section::before {
      content: '';
      position: absolute; top: -1px; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--green), var(--gold-l), var(--green));
    }

    .awp-cta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    @media(max-width: 768px) {
      .awp-cta-grid { grid-template-columns: 1fr; gap: 40px; }
    }

    .awp-cta-img-wrap { position: relative; }
    .awp-cta-img {
      width: 100%; height: 440px;
      object-fit: cover; object-position: center;
      border-radius: 22px;
      box-shadow: 0 28px 64px rgba(0,0,0,0.14);
    }
    .awp-cta-img-badge {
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
    .awp-cta-img-badge-icon {
      font-size: 32px; line-height: 1;
    }
    .awp-cta-img-badge-lbl {
      font-size: 9px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: rgba(255,255,255,0.7); text-align: center;
      margin-top: 4px;
    }

    .awp-cta-content {}
    .awp-cta-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
      margin-bottom: 20px;
    }
    .awp-cta-content h2 .g  { color: var(--green-m); }
    .awp-cta-content h2 .it { font-style: italic; }

    .awp-cta-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 18px 22px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 20px;
    }
    .awp-cta-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 17px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .awp-cta-content p {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      margin-bottom: 14px;
    }

    .awp-cta-btns {
      display: flex; gap: 14px; flex-wrap: wrap;
      margin-top: 32px;
    }
    .awp-btn-primary {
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
    .awp-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(20,83,45,0.38); }
    .awp-btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--gold);
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 11px 28px; border-radius: 100px;
      border: 2px solid var(--gold);
      cursor: pointer; text-decoration: none;
      transition: all 0.3s ease;
    }
    .awp-btn-ghost:hover { background: var(--gold); color: #fff; transform: translateY(-3px); }
    .awp-btn-arr { transition: transform 0.3s; }
    .awp-btn-primary:hover .awp-btn-arr { transform: translateX(4px); }
    .awp-btn-ghost:hover  .awp-btn-arr { transform: rotate(45deg); }
  `;

  const rv = (key) => `awp-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="awp">

        {/* ── HERO ── */}
        <section className="awp-hero">
          {/* Left */}
          <div className="awp-hero-left">
            <div className="awp-hero-ghost" aria-hidden>A</div>

            <div className="awp-kicker">
              <div className="awp-kicker-line" />
              <span>What We Do</span>
            </div>

            <h1>
              <span className="ln1">Animal</span>
              <span className="ln2">Welfare.</span>
            </h1>

            <p className="awp-hero-desc">
              At Mannati Foundation, we are committed to protecting and caring for animals by providing shelter, medical care, and promoting compassion through community-driven initiatives and awareness campaigns.
            </p>

            <div className="awp-hero-pullquote">
              <p>"Every life deserves compassion and care — from stray animals to endangered wildlife."</p>
            </div>

            <div className="awp-hero-divider">
              <div className="awp-hero-divider-line" />
              <span>✦</span>
            </div>
          </div>

          {/* Right */}
          <div className="awp-hero-right">
            <img src="/Imageourwork/animalShelter.jpg" alt="Animal Welfare" />
            <div className="awp-hero-right-overlay" />
            <div className="awp-hero-right-dots" />
            <div className="awp-hero-badge">🐾 Compassionate Care</div>
            <div className="awp-hero-stat-card">
              <div className="awp-hero-stat-num">6+</div>
              <div className="awp-hero-stat-lbl">Care Programs</div>
            </div>
          </div>
        </section>

        {/* ── SERVICES SECTION ── */}
        <div className="awp-container">
          <section
            className="awp-section"
            data-reveal="svc-hdr"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, 'svc-hdr': true}));
            },{threshold:0.1}).observe(el)}
          >
            <div className={rv('svc-hdr')}>
              <div className="awp-sec-kicker">
                <div className="awp-sec-kicker-line" />
                <span>Our Programs</span>
              </div>
              <h2 className="awp-sec-title">
                How We Protect <span className="g it">Animals</span>
              </h2>
              <p className="awp-sec-lead">
                Our dedicated efforts focus on ensuring the well-being of stray, abandoned, and injured animals through comprehensive programs that include veterinary care, feeding initiatives, and wildlife protection.
              </p>
            </div>

            <div className="awp-services-grid">
              {welfareServices.map((svc, i) => (
                <div
                  key={svc.id}
                  data-reveal={`svc-${i}`}
                  className={`awp-service-card awp-reveal awp-d${(i % 3) + 1} ${visible[`svc-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p, [`svc-${i}`]: true}));
                  },{threshold:0.1}).observe(el)}
                >
                  <div className="awp-service-thumb">
                    <img src={svc.image} alt={svc.title} />
                    <div className="awp-service-thumb-overlay" />
                    <div className="awp-service-num">{svc.number}</div>
                    <div className="awp-service-icon-badge">{svc.icon}</div>
                  </div>
                  <div className="awp-service-body">
                    <h3 className="awp-service-title">{svc.title}</h3>
                    <div className="awp-service-divider" />
                    <p className="awp-service-desc">{svc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── BANNER ── */}
        <section
          className={`awp-reveal ${visible['banner'] ? 'in' : ''}`}
          style={{padding:'0 0 80px'}}
          data-reveal="banner"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, banner: true}));
          },{threshold:0.1}).observe(el)}
        >
          <div className="awp-banner">
            <img src="/Imageourwork/awareness.jpg" alt="Animal Welfare Initiatives" />
            <div className="awp-banner-overlay">
              <div className="awp-banner-text">
                <h2>Compassion in <em>Action</em></h2>
                <p>Every rescue, every shelter, every voice raised for animal rights — creates a kinder world where all beings are treated with dignity and respect.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA SPLIT SECTION ── */}
        <section className="awp-cta-section">
          <div className="awp-container">
            <section
              className="awp-section"
              data-reveal="cta"
              ref={el => el && new IntersectionObserver(([e]) => {
                if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
              },{threshold:0.1}).observe(el)}
            >
              <div className="awp-cta-grid">

                {/* Image side */}
                <div
                  className={`awp-cta-img-wrap awp-reveal ${visible['cta'] ? 'in' : ''}`}
                >
                  <img src="/Imageourwork/feedingpro.jpg" alt="Animal Care" className="awp-cta-img" />
                  <div className="awp-cta-img-badge">
                    <div className="awp-cta-img-badge-icon">❤️</div>
                    <div className="awp-cta-img-badge-lbl">Care & Love</div>
                  </div>
                </div>

                {/* Text side */}
                <div
                  className={`awp-cta-content awp-reveal awp-d2 ${visible['cta'] ? 'in' : ''}`}
                >
                  <div className="awp-sec-kicker">
                    <div className="awp-sec-kicker-line" />
                    <span>Join Our Mission</span>
                  </div>
                  <h2>Make a <span className="g it">Difference</span><br />Today</h2>

                  <div className="awp-cta-pullquote">
                    <p>"With your support, we can continue to provide shelter, medical care, and a voice for animals in need."</p>
                  </div>

                  <p>At <strong>Mannati Foundation</strong>, we believe every life deserves compassion and care. We work tirelessly to raise awareness about animal rights, advocate against cruelty, and foster a culture of empathy and responsibility towards all living beings.</p>

                  <p>Join us in our mission to create a world where animals are treated with the respect and care they deserve. Together, we can turn compassion into action and build a kinder future for all creatures.</p>

                  <div className="awp-cta-btns">
                    <a href="/getinvolved/donate" className="awp-btn-primary">
                      Support Animal Welfare <span className="awp-btn-arr">→</span>
                    </a>
                    <a href="/getinvolved/volunteer" className="awp-btn-ghost">
                      Volunteer <span className="awp-btn-arr">↗</span>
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

export default AnimalWelfarePage;