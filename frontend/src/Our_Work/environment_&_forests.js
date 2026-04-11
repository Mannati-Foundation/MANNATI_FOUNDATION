import React, { useState, useEffect } from 'react';

const EnvironmentForestPage = () => {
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

  const environmentServices = [
    {
      id: 1,
      image: "/Imageourwork/env1.jpg",
      icon: "🌳",
      number: "01",
      title: "Afforestation & Reforestation",
      description: "We organize large-scale tree plantation drives and encourage communities to participate in restoring degraded lands and increasing green cover across regions."
    },
    {
      id: 2,
      image: "/Imageourwork/env2.jpg",
      icon: "🦋",
      number: "02",
      title: "Forest Conservation Programs",
      description: "We protect existing forests, wildlife habitats, and natural ecosystems by creating awareness and supporting active conservation initiatives."
    },
    {
      id: 3,
      image: "/Imageourwork/env3.jpg",
      icon: "💡",
      number: "03",
      title: "Community Awareness Campaigns",
      description: "We conduct educational workshops, eco-camps, and awareness drives to inspire people to adopt sustainable lifestyles and respect nature."
    },
    {
      id: 4,
      image: "/Imageourwork/env4.jpg",
      icon: "♻️",
      number: "04",
      title: "Clean & Green Initiatives",
      description: "We lead cleanliness drives, promote waste management practices, and encourage renewable energy to reduce environmental pollution."
    },
    {
      id: 5,
      image: "/Imageourwork/env5.jpg",
      icon: "💧",
      number: "05",
      title: "Water & Soil Conservation",
      description: "We support rainwater harvesting, watershed management, and soil protection programs to ensure the sustainability of our natural resources."
    },
    {
      id: 6,
      image: "/Imageourwork/env6.jpg",
      icon: "🌿",
      number: "06",
      title: "Eco-friendly Alternatives",
      description: "We promote biodegradable products, reduced plastic consumption, and green technologies that minimize environmental damage."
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

    .efp {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ── HERO ──────────────────────────────── */
    .efp-hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width: 860px) {
      .efp-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* right image panel */
    .efp-hero-right {
      position: relative;
      overflow: hidden;
    }
    @media(max-width: 860px) { .efp-hero-right { height: 380px; order: -1; } }

    .efp-hero-right img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
    }
    .efp-hero-right-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(20,83,45,0.6) 0%, rgba(120,53,15,0.35) 100%);
    }
    .efp-hero-right-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .efp-hero-stat-card {
      position: absolute;
      bottom: 40px; left: 40px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 18px;
      padding: 22px 28px;
    }
    .efp-hero-stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 40px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .efp-hero-stat-lbl {
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.65); margin-top: 4px;
    }
    .efp-hero-badge {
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
    .efp-hero-left {
      background: var(--cream);
      display: flex; flex-direction: column;
      justify-content: center;
      padding: 80px 72px 80px 72px;
      position: relative;
    }
    @media(max-width: 860px) { .efp-hero-left { padding: 52px 28px; } }

    .efp-hero-ghost {
      position: absolute;
      font-family: 'Playfair Display', serif;
      font-size: 200px; font-weight: 900;
      color: rgba(20,83,45,0.05);
      top: -10px; left: -10px;
      line-height: 1; pointer-events: none;
      user-select: none;
    }

    .efp-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 22px; position: relative; z-index: 1;
    }
    .efp-kicker-line { width: 40px; height: 2px; background: var(--gold-l); }
    .efp-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--gold);
    }

    .efp-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(38px, 4.5vw, 68px);
      font-weight: 900; line-height: 1.08;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      position: relative; z-index: 1;
    }
    .efp-hero h1 .ln1 { display: block; color: var(--char); }
    .efp-hero h1 .ln2 { display: block; color: var(--green-m); font-style: italic; }

    .efp-hero-desc {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      max-width: 460px; margin-bottom: 20px;
      position: relative; z-index: 1;
    }

    .efp-hero-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 16px 20px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 32px;
      position: relative; z-index: 1;
      max-width: 460px;
    }
    .efp-hero-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 15px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .efp-hero-divider {
      display: flex; align-items: center; gap: 14px;
      position: relative; z-index: 1;
    }
    .efp-hero-divider-line {
      flex: 1; height: 1px;
      background: linear-gradient(90deg, var(--gold-l), transparent);
    }
    .efp-hero-divider span { font-size: 18px; color: var(--gold-l); }

    /* hero animation */
    @keyframes efpFadeUp {
      from { opacity: 0; transform: translateY(26px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .efp-hero-left > * {
      animation: efpFadeUp 0.8s ease both;
    }
    .efp-hero-left > *:nth-child(1){ animation-delay: 0.1s; }
    .efp-hero-left > *:nth-child(2){ animation-delay: 0.2s; }
    .efp-hero-left > *:nth-child(3){ animation-delay: 0.35s; }
    .efp-hero-left > *:nth-child(4){ animation-delay: 0.5s; }
    .efp-hero-left > *:nth-child(5){ animation-delay: 0.62s; }
    .efp-hero-left > *:nth-child(6){ animation-delay: 0.74s; }

    /* ── SHARED ────────────────────────────── */
    .efp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .efp-section   { padding: 88px 0; }

    .efp-reveal {
      opacity: 0; transform: translateY(26px);
      transition: opacity 0.65s ease, transform 0.65s ease;
    }
    .efp-reveal.in { opacity: 1; transform: translateY(0); }
    .efp-d1 { transition-delay: 0.06s; }
    .efp-d2 { transition-delay: 0.14s; }
    .efp-d3 { transition-delay: 0.22s; }
    .efp-d4 { transition-delay: 0.30s; }
    .efp-d5 { transition-delay: 0.38s; }
    .efp-d6 { transition-delay: 0.46s; }

    .efp-sec-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 14px;
    }
    .efp-sec-kicker-line { width: 36px; height: 2px; background: var(--gold-l); }
    .efp-sec-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--gold);
    }
    .efp-sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
    }
    .efp-sec-title .g  { color: var(--green-m); }
    .efp-sec-title .it { font-style: italic; }
    .efp-sec-lead {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 620px; margin-top: 12px;
    }

    /* ── SERVICES GRID ─────────────────────── */
    .efp-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 24px;
      margin-top: 52px;
    }

    .efp-service-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 3px 18px rgba(0,0,0,0.05);
      transition: transform 0.35s ease, box-shadow 0.35s ease;
      position: relative;
    }
    .efp-service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 22px 52px rgba(0,0,0,0.11);
    }
    .efp-service-card::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold-l));
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
      z-index: 2;
    }
    .efp-service-card:hover::before { transform: scaleX(1); }

    .efp-service-thumb {
      position: relative;
      height: 210px; overflow: hidden;
    }
    .efp-service-thumb img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.6s ease;
    }
    .efp-service-card:hover .efp-service-thumb img { transform: scale(1.07); }

    .efp-service-num {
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
    .efp-service-icon-badge {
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
    .efp-service-thumb-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,61,34,0.4) 0%, transparent 50%);
    }

    .efp-service-body {
      padding: 26px 26px 28px;
    }
    .efp-service-title {
      font-family: 'Playfair Display', serif;
      font-size: 19px; font-weight: 700;
      color: var(--green); margin-bottom: 8px;
      line-height: 1.25;
    }
    .efp-service-divider {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, var(--gold-l), var(--green));
      border-radius: 2px; margin-bottom: 12px;
    }
    .efp-service-desc {
      font-size: 14px; color: var(--muted); line-height: 1.75;
    }

    /* ── BANNER ────────────────────────────── */
    .efp-banner {
      position: relative;
      overflow: hidden;
      border-radius: 28px;
      margin: 0 24px;
      height: 400px;
    }
    @media(max-width: 640px) { .efp-banner { height: 260px; margin: 0 16px; } }
    .efp-banner img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: center;
      transition: transform 0.8s ease;
    }
    .efp-banner:hover img { transform: scale(1.03); }
    .efp-banner-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,61,34,0.65) 0%, rgba(120,53,15,0.4) 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .efp-banner-text {
      text-align: center; max-width: 600px; padding: 24px;
    }
    .efp-banner-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(26px, 4vw, 52px);
      font-weight: 900; font-style: italic;
      color: #fff; line-height: 1.15;
      margin-bottom: 12px;
      text-shadow: 0 4px 24px rgba(0,0,0,0.3);
    }
    .efp-banner-text h2 em { color: #fcd34d; font-style: normal; }
    .efp-banner-text p {
      font-size: 16px; color: rgba(255,255,255,0.75);
      font-weight: 300; line-height: 1.65;
    }

    /* ── CTA SPLIT ─────────────────────────── */
    .efp-cta-section {
      background: var(--parch);
      position: relative; overflow: hidden;
    }
    .efp-cta-section::before {
      content: '';
      position: absolute; top: -1px; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--green), var(--gold-l), var(--green));
    }

    .efp-cta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    @media(max-width: 768px) {
      .efp-cta-grid { grid-template-columns: 1fr; gap: 40px; }
    }

    .efp-cta-img-wrap { position: relative; }
    .efp-cta-img {
      width: 100%; height: 440px;
      object-fit: cover; object-position: top;
      border-radius: 22px;
      box-shadow: 0 28px 64px rgba(0,0,0,0.14);
    }
    .efp-cta-img-badge {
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
    .efp-cta-img-badge-icon {
      font-size: 32px; line-height: 1;
    }
    .efp-cta-img-badge-lbl {
      font-size: 9px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: rgba(255,255,255,0.7); text-align: center;
      margin-top: 4px;
    }

    .efp-cta-content {}
    .efp-cta-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
      margin-bottom: 20px;
    }
    .efp-cta-content h2 .g  { color: var(--green-m); }
    .efp-cta-content h2 .it { font-style: italic; }

    .efp-cta-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 18px 22px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 20px;
    }
    .efp-cta-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 17px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .efp-cta-content p {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      margin-bottom: 14px;
    }

    .efp-cta-btns {
      display: flex; gap: 14px; flex-wrap: wrap;
      margin-top: 32px;
    }
    .efp-btn-primary {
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
    .efp-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(20,83,45,0.38); }
    .efp-btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--gold);
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 11px 28px; border-radius: 100px;
      border: 2px solid var(--gold);
      cursor: pointer; text-decoration: none;
      transition: all 0.3s ease;
    }
    .efp-btn-ghost:hover { background: var(--gold); color: #fff; transform: translateY(-3px); }
    .efp-btn-arr { transition: transform 0.3s; }
    .efp-btn-primary:hover .efp-btn-arr { transform: translateX(4px); }
    .efp-btn-ghost:hover  .efp-btn-arr { transform: rotate(45deg); }
  `;

  const rv = (key) => `efp-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="efp">

        {/* ── HERO ── */}
        <section className="efp-hero">
          {/* Left */}
          <div className="efp-hero-left">
            <div className="efp-hero-ghost" aria-hidden>N</div>

            <div className="efp-kicker">
              <div className="efp-kicker-line" />
              <span>What We Do</span>
            </div>

            <h1>
              <span className="ln1">Environment &amp;</span>
              <span className="ln2">Forest.</span>
            </h1>

            <p className="efp-hero-desc">
              At Mannati Foundation, we believe that protecting the environment and conserving forests is not just a responsibility — it is a commitment to future generations.
            </p>

            <div className="efp-hero-pullquote">
              <p>"A healthy planet ensures a healthier life for all, and our actions today will determine the sustainability of tomorrow."</p>
            </div>

            <div className="efp-hero-divider">
              <div className="efp-hero-divider-line" />
              <span>✦</span>
            </div>
          </div>

          {/* Right */}
          <div className="efp-hero-right">
            <img src="/Imageourwork/env1.jpg" alt="Environment and Forest Conservation" />
            <div className="efp-hero-right-overlay" />
            <div className="efp-hero-right-dots" />
            <div className="efp-hero-badge">🌍 Sustainable Future</div>
            <div className="efp-hero-stat-card">
              <div className="efp-hero-stat-num">6+</div>
              <div className="efp-hero-stat-lbl">Green Initiatives</div>
            </div>
          </div>
        </section>

        {/* ── SERVICES SECTION ── */}
        <div className="efp-container">
          <section
            className="efp-section"
            data-reveal="svc-hdr"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, 'svc-hdr': true}));
            },{threshold:0.1}).observe(el)}
          >
            <div className={rv('svc-hdr')}>
              <div className="efp-sec-kicker">
                <div className="efp-sec-kicker-line" />
                <span>Our Programs</span>
              </div>
              <h2 className="efp-sec-title">
                How We Protect <span className="g it">Nature</span>
              </h2>
              <p className="efp-sec-lead">
                Our mission goes beyond preservation. We restore green cover, conserve resources, and protect biodiversity through awareness, community action, and eco-friendly practices.
              </p>
            </div>

            <div className="efp-services-grid">
              {environmentServices.map((svc, i) => (
                <div
                  key={svc.id}
                  data-reveal={`svc-${i}`}
                  className={`efp-service-card efp-reveal efp-d${(i % 3) + 1} ${visible[`svc-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p, [`svc-${i}`]: true}));
                  },{threshold:0.1}).observe(el)}
                >
                  <div className="efp-service-thumb">
                    <img src={svc.image} alt={svc.title} />
                    <div className="efp-service-thumb-overlay" />
                    <div className="efp-service-num">{svc.number}</div>
                    <div className="efp-service-icon-badge">{svc.icon}</div>
                  </div>
                  <div className="efp-service-body">
                    <h3 className="efp-service-title">{svc.title}</h3>
                    <div className="efp-service-divider" />
                    <p className="efp-service-desc">{svc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── BANNER ── */}
        <section
          className={`efp-reveal ${visible['banner'] ? 'in' : ''}`}
          style={{padding:'0 0 80px'}}
          data-reveal="banner"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, banner: true}));
          },{threshold:0.1}).observe(el)}
        >
          <div className="efp-banner">
            <img src="/Imageourwork/envmiddle.webp" alt="Environmental Conservation in Action" />
            <div className="efp-banner-overlay">
              <div className="efp-banner-text">
                <h2>Restore, Conserve,<br /><em>Sustain</em></h2>
                <p>Every tree planted, every initiative launched — creates a greener tomorrow where people and nature thrive together in harmony.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA SPLIT SECTION ── */}
        <section className="efp-cta-section">
          <div className="efp-container">
            <section
              className="efp-section"
              data-reveal="cta"
              ref={el => el && new IntersectionObserver(([e]) => {
                if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
              },{threshold:0.1}).observe(el)}
            >
              <div className="efp-cta-grid">

                {/* Image side */}
                <div
                  className={`efp-cta-img-wrap efp-reveal ${visible['cta'] ? 'in' : ''}`}
                >
                  <img src="/Imageourwork/envlast.jpg" alt="Nature Conservation" className="efp-cta-img" />
                  <div className="efp-cta-img-badge">
                    <div className="efp-cta-img-badge-icon">🌲</div>
                    <div className="efp-cta-img-badge-lbl">Green Future</div>
                  </div>
                </div>

                {/* Text side */}
                <div
                  className={`efp-cta-content efp-reveal efp-d2 ${visible['cta'] ? 'in' : ''}`}
                >
                  <div className="efp-sec-kicker">
                    <div className="efp-sec-kicker-line" />
                    <span>Join Our Mission</span>
                  </div>
                  <h2>Protecting Nature,<br /><span className="g it">Preserving</span> Tomorrow</h2>

                  <div className="efp-cta-pullquote">
                    <p>"True progress lies in creating a balance between development and ecological preservation."</p>
                  </div>

                  <p>At <strong>Mannati Foundation</strong>, we are deeply committed to protecting nature, conserving forests, and fostering a sustainable environment for future generations. Through tree plantation drives, awareness campaigns, clean energy promotion, and community-led conservation projects, we safeguard biodiversity and restore our green cover.</p>

                  <p>Together, we can ensure a <strong>greener, healthier, and more resilient tomorrow</strong> — one where humans and nature thrive in harmony.</p>

                  <div className="efp-cta-btns">
                    <a href="/getinvolved/donate" className="efp-btn-primary">
                      Support Conservation <span className="efp-btn-arr">→</span>
                    </a>
                    <a href="/getinvolved/volunteer" className="efp-btn-ghost">
                      Volunteer <span className="efp-btn-arr">↗</span>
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

export default EnvironmentForestPage;