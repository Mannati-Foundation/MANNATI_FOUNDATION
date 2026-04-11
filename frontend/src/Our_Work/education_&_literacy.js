import React, { useState, useEffect } from 'react';

const EducationLiteracyPage = () => {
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

  const educationServices = [
    {
      id: 1,
      image: "/Imageourwork/edu1.jpg",
      icon: "🏫",
      number: "01",
      title: "Schools & Institutions",
      description: "We establish and support schools, colleges, and training centers — from early childhood learning to higher education — ensuring affordable and inclusive access for all."
    },
    {
      id: 2,
      image: "/Imageourwork/edu2.jpg",
      icon: "🎒",
      number: "02",
      title: "Free & Affordable Education",
      description: "We provide free or low-cost education to children from poor, disabled, and underprivileged backgrounds, giving them equal opportunities to grow and flourish."
    },
    {
      id: 3,
      image: "/Imageourwork/edu3.jpg",
      icon: "🏆",
      number: "03",
      title: "Scholarships & Financial Aid",
      description: "We offer scholarships, stipends, and financial assistance to deserving students, including support for higher studies in India and abroad."
    },
    {
      id: 4,
      image: "/Imageourwork/edu4.jpg",
      icon: "📦",
      number: "04",
      title: "Student Support Facilities",
      description: "We help students with travel, lodging, books, and learning materials to make their educational journey smooth, stress-free, and focused on success."
    },
    {
      id: 5,
      image: "/Imageourwork/env5.jpg",
      icon: "⚙️",
      number: "05",
      title: "Skill Development & Vocational Training",
      description: "We appoint qualified teachers and organize vocational training programs to equip youth with practical skills for employment and entrepreneurship."
    },
    {
      id: 6,
      image: "/Imageourwork/edu6.jpg",
      icon: "📚",
      number: "06",
      title: "Educational Publications",
      description: "We publish and distribute books, journals, newsletters, and study materials to spread knowledge and encourage continuous, lifelong learning."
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

    .elp {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ── HERO ─────────────────────────────── */
    .elp-hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width: 860px) {
      .elp-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* right image panel */
    .elp-hero-right {
      position: relative;
      overflow: hidden;
    }
    @media(max-width: 860px) { .elp-hero-right { height: 380px; order: -1; } }

    .elp-hero-right img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
    }
    .elp-hero-right-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(20,83,45,0.55) 0%, rgba(120,53,15,0.35) 100%);
    }
    .elp-hero-right-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .elp-hero-stat-card {
      position: absolute;
      bottom: 40px; left: 40px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 18px;
      padding: 22px 28px;
    }
    .elp-hero-stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 40px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .elp-hero-stat-lbl {
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.65); margin-top: 4px;
    }
    .elp-hero-badge {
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
    .elp-hero-left {
      background: var(--cream);
      display: flex; flex-direction: column;
      justify-content: center;
      padding: 80px 72px 80px 72px;
      position: relative;
    }
    @media(max-width: 860px) { .elp-hero-left { padding: 52px 28px; } }

    .elp-hero-ghost {
      position: absolute;
      font-family: 'Playfair Display', serif;
      font-size: 200px; font-weight: 900;
      color: rgba(20,83,45,0.05);
      top: -10px; left: -10px;
      line-height: 1; pointer-events: none;
      user-select: none;
    }

    .elp-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 22px; position: relative; z-index: 1;
    }
    .elp-kicker-line { width: 40px; height: 2px; background: var(--gold-l); }
    .elp-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--gold);
    }

    .elp-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(38px, 4.5vw, 68px);
      font-weight: 900; line-height: 1.08;
      letter-spacing: -0.025em;
      margin-bottom: 24px;
      position: relative; z-index: 1;
    }
    .elp-hero h1 .ln1 { display: block; color: var(--char); }
    .elp-hero h1 .ln2 { display: block; color: var(--green-m); font-style: italic; }

    .elp-hero-desc {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      max-width: 460px; margin-bottom: 36px;
      position: relative; z-index: 1;
    }

    .elp-hero-divider {
      display: flex; align-items: center; gap: 14px;
      position: relative; z-index: 1;
    }
    .elp-hero-divider-line {
      flex: 1; height: 1px;
      background: linear-gradient(90deg, var(--gold-l), transparent);
    }
    .elp-hero-divider span { font-size: 18px; color: var(--gold-l); }

    /* hero animation */
    @keyframes elpFadeUp {
      from { opacity: 0; transform: translateY(26px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .elp-hero-left > * {
      animation: elpFadeUp 0.8s ease both;
    }
    .elp-hero-left > *:nth-child(1){ animation-delay: 0.1s; }
    .elp-hero-left > *:nth-child(2){ animation-delay: 0.2s; }
    .elp-hero-left > *:nth-child(3){ animation-delay: 0.35s; }
    .elp-hero-left > *:nth-child(4){ animation-delay: 0.5s; }
    .elp-hero-left > *:nth-child(5){ animation-delay: 0.62s; }

    /* ── SHARED ───────────────────────────── */
    .elp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .elp-section   { padding: 88px 0; }

    .elp-reveal {
      opacity: 0; transform: translateY(26px);
      transition: opacity 0.65s ease, transform 0.65s ease;
    }
    .elp-reveal.in { opacity: 1; transform: translateY(0); }
    .elp-d1 { transition-delay: 0.06s; }
    .elp-d2 { transition-delay: 0.14s; }
    .elp-d3 { transition-delay: 0.22s; }
    .elp-d4 { transition-delay: 0.30s; }
    .elp-d5 { transition-delay: 0.38s; }
    .elp-d6 { transition-delay: 0.46s; }

    .elp-sec-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 14px;
    }
    .elp-sec-kicker-line { width: 36px; height: 2px; background: var(--gold-l); }
    .elp-sec-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--gold);
    }
    .elp-sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
    }
    .elp-sec-title .g  { color: var(--green-m); }
    .elp-sec-title .it { font-style: italic; }
    .elp-sec-lead {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 620px; margin-top: 12px;
    }

    /* ── SERVICES GRID ────────────────────── */
    .elp-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 24px;
      margin-top: 52px;
    }

    .elp-service-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 3px 18px rgba(0,0,0,0.05);
      transition: transform 0.35s ease, box-shadow 0.35s ease;
      position: relative;
    }
    .elp-service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 22px 52px rgba(0,0,0,0.11);
    }
    .elp-service-card::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold-l));
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
      z-index: 2;
    }
    .elp-service-card:hover::before { transform: scaleX(1); }

    .elp-service-thumb {
      position: relative;
      height: 210px; overflow: hidden;
    }
    .elp-service-thumb img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.6s ease;
    }
    .elp-service-card:hover .elp-service-thumb img { transform: scale(1.07); }

    .elp-service-num {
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
  
    .elp-service-thumb-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,61,34,0.4) 0%, transparent 50%);
    }

    .elp-service-body {
      padding: 26px 26px 28px;
    }
    .elp-service-title {
      font-family: 'Playfair Display', serif;
      font-size: 19px; font-weight: 700;
      color: var(--green); margin-bottom: 8px;
      line-height: 1.25;
    }
    .elp-service-divider {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, var(--gold-l), var(--green));
      border-radius: 2px; margin-bottom: 12px;
    }
    .elp-service-desc {
      font-size: 14px; color: var(--muted); line-height: 1.75;
    }

    /* ── BANNER ───────────────────────────── */
    .elp-banner {
      position: relative;
      overflow: hidden;
      border-radius: 28px;
      margin: 0 24px;
      height: 400px;
    }
    @media(max-width: 640px) { .elp-banner { height: 260px; margin: 0 16px; } }
    .elp-banner img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top;
      transition: transform 0.8s ease;
    }
    .elp-banner:hover img { transform: scale(1.03); }
    .elp-banner-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,61,34,0.65) 0%, rgba(120,53,15,0.4) 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .elp-banner-text {
      text-align: center; max-width: 600px; padding: 24px;
    }
    .elp-banner-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(26px, 4vw, 52px);
      font-weight: 900; font-style: italic;
      color: #fff; line-height: 1.15;
      margin-bottom: 12px;
      text-shadow: 0 4px 24px rgba(0,0,0,0.3);
    }
    .elp-banner-text h2 em { color: #fcd34d; font-style: normal; }
    .elp-banner-text p {
      font-size: 16px; color: rgba(255,255,255,0.75);
      font-weight: 300; line-height: 1.65;
    }

    /* ── CTA SPLIT ────────────────────────── */
    .elp-cta-section {
      background: var(--parch);
      position: relative; overflow: hidden;
    }
    .elp-cta-section::before {
      content: '';
      position: absolute; top: -1px; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--green), var(--gold-l), var(--green));
    }

    .elp-cta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    @media(max-width: 768px) {
      .elp-cta-grid { grid-template-columns: 1fr; gap: 40px; }
    }

    .elp-cta-img-wrap { position: relative; }
    .elp-cta-img {
      width: 100%; height: 440px;
      object-fit: cover; object-position: top;
      border-radius: 22px;
      box-shadow: 0 28px 64px rgba(0,0,0,0.14);
    }
    .elp-cta-img-badge {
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
    .elp-cta-img-badge-num {
      font-family: 'Playfair Display', serif;
      font-size: 22px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .elp-cta-img-badge-lbl {
      font-size: 9px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: rgba(255,255,255,0.7); text-align: center;
      margin-top: 2px;
    }

    .elp-cta-content {}
    .elp-cta-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 3.5vw, 46px);
      font-weight: 700; line-height: 1.12;
      letter-spacing: -0.02em; color: var(--char);
      margin-bottom: 20px;
    }
    .elp-cta-content h2 .g  { color: var(--green-m); }
    .elp-cta-content h2 .it { font-style: italic; }

    .elp-cta-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 18px 22px;
      border-radius: 0 12px 12px 0;
      margin-bottom: 20px;
    }
    .elp-cta-pullquote p {
      font-family: 'Playfair Display', serif;
      font-size: 17px; font-style: italic;
      color: var(--green); font-weight: 600;
      line-height: 1.55;
    }

    .elp-cta-content p {
      font-size: 16px; font-weight: 300;
      color: var(--muted); line-height: 1.85;
      margin-bottom: 14px;
    }

    .elp-cta-btns {
      display: flex; gap: 14px; flex-wrap: wrap;
      margin-top: 32px;
    }
    .elp-btn-primary {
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
    .elp-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(20,83,45,0.38); }
    .elp-btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--gold);
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 11px 28px; border-radius: 100px;
      border: 2px solid var(--gold);
      cursor: pointer; text-decoration: none;
      transition: all 0.3s ease;
    }
    .elp-btn-ghost:hover { background: var(--gold); color: #fff; transform: translateY(-3px); }
    .elp-btn-arr { transition: transform 0.3s; }
    .elp-btn-primary:hover .elp-btn-arr { transform: translateX(4px); }
    .elp-btn-ghost:hover  .elp-btn-arr { transform: rotate(45deg); }
  `;

  const rv = (key) => `elp-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="elp">

        {/* ── HERO ── */}
        <section className="elp-hero">
          {/* Left */}
          <div className="elp-hero-left">
            <div className="elp-hero-ghost" aria-hidden>E</div>

            <div className="elp-kicker">
              <div className="elp-kicker-line" />
              <span>What We Do</span>
            </div>

            <h1>
              <span className="ln1">Education &amp;</span>
              <span className="ln2">Literacy.</span>
            </h1>

            <p className="elp-hero-desc">
              At Mannati Foundation, we believe education is the most powerful tool to transform lives, uplift communities, and break the cycle of poverty. Our mission is to make quality learning accessible to every child — especially those from underprivileged backgrounds.
            </p>

            <div className="elp-hero-divider">
              <div className="elp-hero-divider-line" />
              <span>✦</span>
            </div>
          </div>

          {/* Right */}
          <div className="elp-hero-right">
            <img src="/Imageourwork/edu2.jpg" alt="Education and Literacy" />
            <div className="elp-hero-right-overlay" />
            <div className="elp-hero-right-dots" />
            <div className="elp-hero-badge"> Education for All</div>
            <div className="elp-hero-stat-card">
              <div className="elp-hero-stat-num">6+</div>
              <div className="elp-hero-stat-lbl">Active Programs</div>
            </div>
          </div>
        </section>

        {/* ── SERVICES SECTION ── */}
        <div className="elp-container">
          <section
            className="elp-section"
            data-reveal="svc-hdr"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, 'svc-hdr': true}));
            },{threshold:0.1}).observe(el)}
          >
            <div className={rv('svc-hdr')}>
              <div className="elp-sec-kicker">
                <div className="elp-sec-kicker-line" />
                <span>Our Programs</span>
              </div>
              <h2 className="elp-sec-title">
                How We <span className="g it">Empower</span> Learners
              </h2>
              <p className="elp-sec-lead">
                Through a range of targeted programs, we ensure every child has the tools, resources, and guidance to unlock their full potential.
              </p>
            </div>

            <div className="elp-services-grid">
              {educationServices.map((svc, i) => (
                <div
                  key={svc.id}
                  data-reveal={`svc-${i}`}
                  className={`elp-service-card elp-reveal elp-d${(i % 3) + 1} ${visible[`svc-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p, [`svc-${i}`]: true}));
                  },{threshold:0.1}).observe(el)}
                >
                  <div className="elp-service-thumb">
                    <img src={svc.image} alt={svc.title} />
                    <div className="elp-service-thumb-overlay" />
                    <div className="elp-service-num">{svc.number}</div>
                    
                  </div>
                  <div className="elp-service-body">
                    <h3 className="elp-service-title">{svc.title}</h3>
                    <div className="elp-service-divider" />
                    <p className="elp-service-desc">{svc.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── BANNER ── */}
        <section
          className={`elp-reveal ${visible['banner'] ? 'in' : ''}`}
          style={{padding:'0 0 80px'}}
          data-reveal="banner"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, banner: true}));
          },{threshold:0.1}).observe(el)}
        >
          <div className="elp-banner">
            <img src="/Imageourwork/edumiddle.jpg" alt="Education Programs in Action" />
            <div className="elp-banner-overlay">
              <div className="elp-banner-text">
                <h2>Knowledge is the<br /><em>Greatest Gift</em></h2>
                <p>Every lesson taught, every book given, every scholarship awarded — creates a ripple of change that lasts for generations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA SPLIT SECTION ── */}
        <section className="elp-cta-section">
          <div className="elp-container">
            <section
              className="elp-section"
              data-reveal="cta"
              ref={el => el && new IntersectionObserver(([e]) => {
                if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
              },{threshold:0.1}).observe(el)}
            >
              <div className="elp-cta-grid">

                {/* Image side */}
                <div
                  className={`elp-cta-img-wrap elp-reveal ${visible['cta'] ? 'in' : ''}`}
                >
                  <img src="/Imageourwork/edu7.jpg" alt="Bright Future Through Education" className="elp-cta-img" />
                  <div className="elp-cta-img-badge">
                    <div className="elp-cta-img-badge-num">100+</div>
                    <div className="elp-cta-img-badge-lbl">Children Reached</div>
                  </div>
                </div>

                {/* Text side */}
                <div
                  className={`elp-cta-content elp-reveal elp-d2 ${visible['cta'] ? 'in' : ''}`}
                >
                  <div className="elp-sec-kicker">
                    <div className="elp-sec-kicker-line" />
                    <span>Join Our Mission</span>
                  </div>
                  <h2>Together for a <span className="g it">Brighter</span><br />Tomorrow</h2>

                  <div className="elp-cta-pullquote">
                    <p>"Education is the first step toward lasting change — we are not just shaping young minds, we are shaping the future of communities."</p>
                  </div>

                  <p>At Mannati Foundation, we believe that supporting literacy and learning creates ripples that reach across generations. By investing in a child's education today, we are building the resilient, empowered communities of tomorrow.</p>

                  <p>Join us in our mission to ensure that every child has the opportunity to learn, grow, and succeed — because together, we can create a world where knowledge empowers and dreams come true.</p>

                  <div className="elp-cta-btns">
                    <a href="/getinvolved/donate" className="elp-btn-primary">
                      Support Education <span className="elp-btn-arr">→</span>
                    </a>
                    <a href="/getinvolved/volunteer" className="elp-btn-ghost">
                      Volunteer <span className="elp-btn-arr">↗</span>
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

export default EducationLiteracyPage;