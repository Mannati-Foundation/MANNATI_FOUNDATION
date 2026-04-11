import React, { useState, useEffect } from 'react';

const AboutPage = () => {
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

  const values = [
    { icon: "📖", title: "Education for All",        description: "We believe knowledge is the key to breaking cycles of poverty. Our programs focus on making education accessible, especially for first-generation learners." },
    { icon: "🐾", title: "Care with Compassion",     description: "From rescuing and feeding stray dogs to promoting kindness towards all animals, we stand for a community where every living being is valued." },
    { icon: "🙌", title: "Empowering Communities",   description: "We engage with local people, listen to their needs, and create opportunities that bring dignity, growth, and lasting self-reliance." },
    { icon: "✨", title: "Hope & Humanity",           description: "Every initiative we take is rooted in empathy and the belief that small actions, when multiplied, create transformative change." },
    { icon: "🤝", title: "Strengthening Networks",   description: "Building supportive systems where people uplift each other, creating resilient communities that grow stronger together." },
    { icon: "🌍", title: "Global Vision",             description: "While we work locally, we think globally. Our programs are designed to scale and adapt, creating worldwide networks of positive change." }
  ];

  const team = [
    { image: "/Image/manish_thakur.jpg", name: "Mr. Manish Kumar Thakur", role: "Managing Treasurer", initial: "M", bio: "A visionary leader who drives innovation across IT, infrastructure, and social welfare — blending technical expertise with business acumen to deliver real community impact." },
    { image: "/Image/aditi Thakur.jpg",  name: "Mrs. Aditi Kumari",        role: "Executive Treasurer", initial: "A", bio: "A dedicated changemaker who steers strategic operations, team growth, and community engagement with knowledge and compassion across all Foundation ventures." },
    { image: "/Image/Prakash.jpeg",                        name: "Mr. Prakash Kumar",         role: "Executive Treasurer", initial: "P", bio: "An experienced public health specialist who designs and implements our healthcare initiatives, bringing essential services to underserved communities." }
  ];

  const stats = [
    { number: "100+", label: "Lives Impacted",   },
    { number: "3+",   label: "States Reached",   },
    { number: "5+",   label: "Active Programs",  },
    { number: "98%",  label: "Success Rate",    }
  ];

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700;1,900&family=Jost:wght@300;400;500;600;700&display=swap');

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

    *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }

    .ap {
      font-family: 'Jost', sans-serif;
      background: var(--cream);
      color: var(--char);
      overflow-x: hidden;
    }

    /* ─── HERO ──────────────────────────────── */
    .ap-hero {
      min-height: 100vh;
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
    }
    @media(max-width:900px) {
      .ap-hero { grid-template-columns: 1fr; min-height: auto; }
    }

    /* left panel */
    .ap-hero-left {
      background: var(--cream);
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 80px 64px 80px 72px;
      position: relative;
      z-index: 2;
    }
    @media(max-width:900px) { .ap-hero-left { padding: 80px 28px 40px; } }

    .ap-hero-big-num {
      font-family: 'Playfair Display', serif;
      font-size: 220px;
      font-weight: 900;
      color: rgba(20,83,45,0.06);
      line-height: 1;
      position: absolute;
      top: -20px; left: -20px;
      pointer-events: none;
      user-select: none;
    }

    .ap-hero-kicker {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 28px;
    }
    .ap-hero-kicker-line { width: 40px; height: 2px; background: var(--gold-l); }
    .ap-hero-kicker span {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase;
      color: var(--gold);
    }

    .ap-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(44px, 5.5vw, 80px);
      font-weight: 900;
      line-height: 1.02;
      letter-spacing: -0.03em;
      margin-bottom: 28px;
      position: relative; z-index: 1;
    }
    .ap-hero h1 .ln1 { display: block; color: var(--char); }
    .ap-hero h1 .ln2 { display: block; color: var(--green-m); font-style: italic; }
    .ap-hero h1 .ln3 { display: block; color: var(--gold); }

    .ap-hero-desc {
      font-size: 17px; font-weight: 300;
      color: var(--muted); line-height: 1.8;
      max-width: 440px; margin-bottom: 40px;
      position: relative; z-index: 1;
    }

    .ap-hero-pill {
      display: inline-flex; align-items: center; gap: 10px;
      background: linear-gradient(135deg, var(--green), var(--green-m));
      color: #fff;
      font-size: 13px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 13px 30px; border-radius: 100px;
      text-decoration: none;
      box-shadow: 0 8px 24px rgba(20,83,45,0.28);
      transition: all 0.3s; position: relative; z-index: 1;
      width: fit-content;
    }
    .ap-hero-pill:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(20,83,45,0.38); }
    .ap-hero-pill .arr { transition: transform 0.3s; }
    .ap-hero-pill:hover .arr { transform: translateX(4px); }

    /* right panel */
    .ap-hero-right {
      position: relative;
      overflow: hidden;
    }
    @media(max-width:900px) { .ap-hero-right { height: 420px; } }

    .ap-hero-right-bg {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, #0f3d22, #1a6b3a 60%, #78350f);
    }
    .ap-hero-right-dots {
      position: absolute; inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .ap-hero-right-orb {
      position: absolute;
      width: 480px; height: 480px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(217,119,6,0.22) 0%, transparent 65%);
      bottom: -100px; right: -80px;
    }
    .ap-hero-img-stack {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      padding: 48px;
    }
    .ap-hero-img-main {
      width: 100%; height: 100%;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 32px 80px rgba(0,0,0,0.4);
      border: 3px solid rgba(252,211,77,0.3);
    }
    .ap-hero-img-overlay {
      position: absolute;
      bottom: 64px; left: 64px;
      background: rgba(255,255,255,0.08);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 16px;
      padding: 20px 24px;
      max-width: 240px;
    }
    .ap-hero-img-overlay-num {
      font-family: 'Playfair Display', serif;
      font-size: 36px; font-weight: 900;
      color: #fcd34d; line-height: 1;
    }
    .ap-hero-img-overlay-lbl {
      font-size: 12px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: rgba(255,255,255,0.6); margin-top: 4px;
    }

    /* hero animations */
    @keyframes apFadeUp {
      from { opacity:0; transform: translateY(28px); }
      to   { opacity:1; transform: translateY(0); }
    }
    .ap-hero-left > * {
      animation: apFadeUp 0.8s ease both;
    }
    .ap-hero-left > *:nth-child(1){ animation-delay:.1s; }
    .ap-hero-left > *:nth-child(2){ animation-delay:.2s; }
    .ap-hero-left > *:nth-child(3){ animation-delay:.35s; }
    .ap-hero-left > *:nth-child(4){ animation-delay:.5s; }
    .ap-hero-left > *:nth-child(5){ animation-delay:.65s; }

    /* ─── SHARED ──────────────────────────── */
    .ap-container { max-width: 1100px; margin:0 auto; padding:0 24px; }
    .ap-section   { padding: 96px 0; }

    .ap-reveal {
      opacity:0; transform:translateY(28px);
      transition: opacity .65s ease, transform .65s ease;
    }
    .ap-reveal.in { opacity:1; transform:translateY(0); }
    .ap-d1 { transition-delay:.06s; }
    .ap-d2 { transition-delay:.12s; }
    .ap-d3 { transition-delay:.18s; }
    .ap-d4 { transition-delay:.24s; }
    .ap-d5 { transition-delay:.30s; }
    .ap-d6 { transition-delay:.36s; }

    .ap-kicker {
      display:flex; align-items:center; gap:12px;
      margin-bottom:14px;
    }
    .ap-kicker-line { width:36px; height:2px; background:var(--gold-l); }
    .ap-kicker span {
      font-size:11px; font-weight:700;
      letter-spacing:.15em; text-transform:uppercase;
      color:var(--gold);
    }
    .ap-sec-title {
      font-family:'Playfair Display',serif;
      font-size:clamp(28px,4vw,52px);
      font-weight:700; line-height:1.12;
      letter-spacing:-0.02em;
      color:var(--char);
    }
    .ap-sec-title .g { color:var(--green-m); }
    .ap-sec-title .it { font-style:italic; }
    .ap-sec-lead {
      font-size:17px; font-weight:300;
      color:var(--muted); line-height:1.8;
      max-width:580px;
    }

    /* ─── MISSION ─────────────────────────── */
    .ap-mission-grid {
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:72px;
      align-items:center;
      margin-top:56px;
    }
    @media(max-width:768px){ .ap-mission-grid { grid-template-columns:1fr; gap:40px; } }

    .ap-mission-text p {
      font-size:16px; font-weight:300;
      color:var(--muted); line-height:1.85;
    }
    .ap-mission-text p + p { margin-top:18px; }

    .ap-mission-pullquote {
      background: var(--green-pal);
      border-left: 4px solid var(--green-m);
      padding: 20px 24px;
      border-radius: 0 12px 12px 0;
      margin: 24px 0;
    }
    .ap-mission-pullquote p {
      font-family:'Playfair Display',serif;
      font-size:18px; font-style:italic;
      color:var(--green); font-weight:600;
      line-height:1.5;
    }

    .ap-mission-img-wrap {
      position:relative;
    }
    .ap-mission-img {
      width:100%; height:480px;
      object-fit:cover; object-position:top;
      border-radius:24px;
      box-shadow:0 32px 72px rgba(0,0,0,0.14);
    }
    .ap-mission-img-cap {
      position:absolute;
      bottom:-24px; left:-24px;
      background: linear-gradient(135deg, var(--green), var(--green-m));
      color:#fff;
      padding:24px 28px;
      border-radius:16px;
      box-shadow:0 16px 40px rgba(20,83,45,0.3);
      max-width:260px;
    }
    .ap-mission-img-cap h4 {
      font-family:'Playfair Display',serif;
      font-size:17px; font-weight:700;
      margin-bottom:6px;
    }
    .ap-mission-img-cap p {
      font-size:13px; color:rgba(255,255,255,0.78); line-height:1.6;
    }

    /* ─── VALUES ──────────────────────────── */
    .ap-values-section { background:var(--parch); }

    .ap-values-grid {
      display:grid;
      grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
      gap:20px;
      margin-top:56px;
    }
    .ap-value-card {
      background:#fff;
      border:1px solid var(--border);
      border-radius:20px;
      padding:32px 28px;
      position:relative; overflow:hidden;
      box-shadow:0 2px 16px rgba(0,0,0,0.04);
      transition:transform .35s ease, box-shadow .35s ease;
    }
    .ap-value-card::before {
      content:'';
      position:absolute; top:0; left:0; right:0;
      height:3px;
      background:linear-gradient(90deg, var(--green), var(--gold-l));
      transform:scaleX(0); transform-origin:left;
      transition:transform .4s ease;
    }
    .ap-value-card:hover::before { transform:scaleX(1); }
    .ap-value-card:hover { transform:translateY(-6px); box-shadow:0 20px 48px rgba(0,0,0,0.09); }

    .ap-value-icon {
      width:56px; height:56px;
      background:var(--green-l);
      border-radius:16px;
      display:flex; align-items:center; justify-content:center;
      font-size:24px; margin-bottom:18px;
      border:1px solid rgba(20,83,45,0.15);
      transition:transform .3s;
    }
    .ap-value-card:hover .ap-value-icon { transform:scale(1.1) rotate(-5deg); }
    .ap-value-title {
      font-family:'Playfair Display',serif;
      font-size:19px; font-weight:700;
      color:var(--green); margin-bottom:8px;
    }
    .ap-value-divider {
      width:32px; height:2px;
      background:linear-gradient(90deg,var(--gold-l),var(--green));
      border-radius:2px; margin-bottom:12px;
    }
    .ap-value-desc {
      font-size:14px; color:var(--muted); line-height:1.75;
    }

    /* ─── TEAM ────────────────────────────── */
    .ap-team-grid {
      display:grid;
      grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
      gap:24px;
      margin-top:56px;
    }
    .ap-team-card {
      background:#fff;
      border:1px solid var(--border);
      border-radius:24px;
      overflow:hidden;
      box-shadow:0 4px 20px rgba(0,0,0,0.05);
      transition:transform .35s ease, box-shadow .35s ease;
    }
    .ap-team-card:hover {
      transform:translateY(-8px);
      box-shadow:0 24px 56px rgba(0,0,0,0.12);
    }
    .ap-team-photo {
      height:280px; position:relative; overflow:hidden;
    }
    .ap-team-photo img {
      width:100%; height:100%;
      object-fit:cover; object-position:top;
      transition:transform .6s ease;
    }
    .ap-team-card:hover .ap-team-photo img { transform:scale(1.06); }
    .ap-team-photo-fallback {
      width:100%; height:100%;
      background:linear-gradient(135deg,var(--green),var(--green-m));
      display:flex; align-items:center; justify-content:center;
    }
    .ap-team-initial {
      font-family:'Playfair Display',serif;
      font-size:96px; font-weight:900;
      color:rgba(255,255,255,0.15);
    }
    .ap-team-photo-overlay {
      position:absolute; bottom:0; left:0; right:0;
      background:linear-gradient(to top, rgba(15,61,34,.7) 0%, transparent 55%);
      padding:20px;
      display:flex; align-items:flex-end;
    }
    .ap-team-role-badge {
      display:inline-block;
      background:rgba(252,211,77,.15);
      border:1px solid rgba(252,211,77,.35);
      color:#fde68a;
      font-size:10px; font-weight:700;
      letter-spacing:.12em; text-transform:uppercase;
      padding:5px 14px; border-radius:100px;
    }
    .ap-team-body { padding:24px 26px; }
    .ap-team-name {
      font-family:'Playfair Display',serif;
      font-size:20px; font-weight:700;
      color:var(--green); margin-bottom:6px;
    }
    .ap-team-divider {
      width:32px; height:2px;
      background:linear-gradient(90deg,var(--gold-l),var(--green));
      border-radius:2px; margin-bottom:12px;
    }
    .ap-team-bio {
      font-size:14px; color:var(--muted); line-height:1.75;
    }

    /* ─── STATS ───────────────────────────── */
    .ap-stats {
      background:linear-gradient(135deg,#0f3d22 0%,#1a6b3a 55%,#78350f 100%);
      position:relative; overflow:hidden;
      padding:96px 24px;
    }
    .ap-stats::before {
      content:'';
      position:absolute; inset:0;
      background-image:radial-gradient(rgba(255,255,255,.04) 1px, transparent 1px);
      background-size:32px 32px;
    }
    .ap-stats-orb {
      position:absolute;
      width:600px; height:600px; border-radius:50%;
      background:radial-gradient(circle,rgba(217,119,6,.2),transparent 65%);
      top:-150px; right:-100px;
    }
    .ap-stats-orb2 {
      position:absolute;
      width:350px; height:350px; border-radius:50%;
      background:radial-gradient(circle,rgba(34,197,94,.1),transparent 65%);
      bottom:-80px; left:-60px;
    }
    .ap-stats-inner {
      max-width:1100px; margin:0 auto; position:relative; z-index:1;
    }
    .ap-stats-header { text-align:center; margin-bottom:64px; }
    .ap-stats-kicker {
      display:inline-block;
      background:rgba(255,255,255,.08);
      border:1px solid rgba(255,255,255,.15);
      color:#fde68a;
      font-size:11px; font-weight:700;
      letter-spacing:.15em; text-transform:uppercase;
      padding:7px 20px; border-radius:100px;
      margin-bottom:20px;
    }
    .ap-stats-title {
      font-family:'Playfair Display',serif;
      font-size:clamp(28px,4.5vw,54px);
      font-weight:700; color:#fff;
      line-height:1.1;
    }
    .ap-stats-title em { color:#fcd34d; font-style:italic; }

    .ap-stats-grid {
      display:grid;
      grid-template-columns:repeat(2,1fr);
      gap:20px;
    }
    @media(min-width:768px){ .ap-stats-grid { grid-template-columns:repeat(4,1fr); } }

    .ap-stat-card {
      background:rgba(255,255,255,.06);
      border:1px solid rgba(255,255,255,.1);
      border-radius:20px; padding:36px 24px;
      text-align:center;
      backdrop-filter:blur(8px);
      transition:all .35s ease;
    }
    .ap-stat-card:hover { background:rgba(255,255,255,.1); transform:translateY(-4px); }
    .ap-stat-icon { font-size:26px; margin-bottom:12px; }
    .ap-stat-num {
      font-family:'Playfair Display',serif;
      font-size:clamp(36px,5vw,56px);
      font-weight:900; color:#fcd34d;
      line-height:1; margin-bottom:8px;
      letter-spacing:-0.02em;
    }
    .ap-stat-lbl {
      font-size:12px; font-weight:600;
      letter-spacing:.1em; text-transform:uppercase;
      color:rgba(255,255,255,.55);
    }

    /* ─── CTA ─────────────────────────────── */
    .ap-cta {
      padding:96px 24px;
      background:var(--parch);
      position:relative; overflow:hidden;
      text-align:center;
    }
    .ap-cta::before {
      content:'';
      position:absolute; top:-1px; left:0; right:0;
      height:4px;
      background:linear-gradient(90deg,var(--green),var(--gold-l),var(--green));
    }
    .ap-cta-inner { max-width:760px; margin:0 auto; }

    .ap-cta h2 {
      font-family:'Playfair Display',serif;
      font-size:clamp(32px,5vw,64px);
      font-weight:900; line-height:1.05;
      letter-spacing:-0.03em;
      color:var(--char); margin-bottom:20px;
    }
    .ap-cta h2 em { color:var(--green-m); font-style:italic; }
    .ap-cta p {
      font-size:18px; font-weight:300;
      color:var(--muted); line-height:1.8;
      margin-bottom:48px;
    }
    .ap-cta-btns {
      display:flex; gap:16px; justify-content:center; flex-wrap:wrap;
    }
    .ap-btn-primary {
      display:inline-flex; align-items:center; gap:10px;
      background:linear-gradient(135deg,var(--green),var(--green-m));
      color:#fff; font-size:14px; font-weight:700;
      letter-spacing:.08em; text-transform:uppercase;
      padding:15px 36px; border-radius:100px;
      text-decoration:none; border:none; cursor:pointer;
      box-shadow:0 8px 24px rgba(20,83,45,.28);
      transition:all .3s ease;
    }
    .ap-btn-primary:hover { transform:translateY(-3px); box-shadow:0 14px 36px rgba(20,83,45,.38); }
    .ap-btn-ghost {
      display:inline-flex; align-items:center; gap:10px;
      background:transparent; color:var(--gold);
      font-size:14px; font-weight:700;
      letter-spacing:.08em; text-transform:uppercase;
      padding:13px 36px; border-radius:100px;
      border:2px solid var(--gold);
      text-decoration:none; cursor:pointer;
      transition:all .3s ease;
    }
    .ap-btn-ghost:hover { background:var(--gold); color:#fff; transform:translateY(-3px); }
  `;

  const rv = key => `ap-reveal${visible[key] ? ' in' : ''}`;

  return (
    <>
      <style>{css}</style>
      <div className="ap">

        {/* ─── HERO ─── */}
        <section className="ap-hero">
          {/* Left */}
          <div className="ap-hero-left">
            <div className="ap-hero-big-num" aria-hidden>01</div>

            <div className="ap-hero-kicker">
              <div className="ap-hero-kicker-line" />
              <span>Mannati Foundation</span>
            </div>

            <h1>
              <span className="ln1">Small Steps,</span>
              <span className="ln2">Big</span>
              <span className="ln3">Transformations.</span>
            </h1>

            <p className="ap-hero-desc">
              We are a dedicated team of changemakers committed to creating sustainable solutions that empower communities and build a better tomorrow for all.
            </p>

            <a href="/getinvolved/volunteer" className="ap-hero-pill">
              Get Involved <span className="arr">→</span>
            </a>
          </div>

          {/* Right */}
          <div className="ap-hero-right">
            <div className="ap-hero-right-bg" />
            <div className="ap-hero-right-dots" />
            <div className="ap-hero-right-orb" />
            <div className="ap-hero-img-stack">
              <img src="/Image/plant4.webp" alt="Community empowerment" className="ap-hero-img-main" />
              <div className="ap-hero-img-overlay">
                <div className="ap-hero-img-overlay-num">100+</div>
                <div className="ap-hero-img-overlay-lbl">Lives Transformed</div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── MISSION ─── */}
        <div className="ap-container">
          <section
            className="ap-section"
            data-reveal="mission"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, mission: true}));
            },{threshold:.1}).observe(el)}
          >
            <div className={rv('mission')}>
              <div className="ap-kicker">
                <div className="ap-kicker-line" />
                <span>Our Mission</span>
              </div>
              <h2 className="ap-sec-title">
                A World Where<br /><span className="g it">Everyone Thrives</span>
              </h2>
            </div>

            <div className="ap-mission-grid">
              <div
                data-reveal="mission-txt"
                className={`ap-mission-text ${rv('mission-txt')}`}
                ref={el => el && new IntersectionObserver(([e]) => {
                  if (e.isIntersecting) setVisible(p => ({...p,'mission-txt':true}));
                },{threshold:.1}).observe(el)}
              >
                <p>Founded with the belief that every individual deserves access to quality education, healthcare, and equal opportunities, Mannati Foundation works to bridge gaps in communities and build a sustainable future.</p>
                <div className="ap-mission-pullquote">
                  <p>"We design initiatives that address immediate needs while creating long-term capacity for growth, resilience, and self-reliance."</p>
                </div>
                <p>Our approach combines grassroots engagement with evidence-based solutions, ensuring every initiative delivers meaningful and measurable impact. By empowering local leaders and fostering sustainable programs, we create lasting change that continues to uplift communities for generations.</p>
              </div>

              <div
                data-reveal="mission-img"
                className={`ap-mission-img-wrap ${rv('mission-img')}`}
                style={{paddingBottom:'28px', paddingLeft:'28px'}}
                ref={el => el && new IntersectionObserver(([e]) => {
                  if (e.isIntersecting) setVisible(p => ({...p,'mission-img':true}));
                },{threshold:.1}).observe(el)}
              >
                <img src="/Image/vollenter.jpg" alt="Community empowerment" className="ap-mission-img" />
                <div className="ap-mission-img-cap">
                  <h4>Community Impact</h4>
                  <p>Working hand-in-hand with local communities to create sustainable change that lasts for generations.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ─── VALUES ─── */}
        <section className="ap-values-section">
          <div className="ap-container">
            <section
              className="ap-section"
              data-reveal="values"
              ref={el => el && new IntersectionObserver(([e]) => {
                if (e.isIntersecting) setVisible(p => ({...p, values: true}));
              },{threshold:.1}).observe(el)}
            >
              <div className={rv('values')}>
                <div className="ap-kicker">
                  <div className="ap-kicker-line" />
                  <span>Our Values</span>
                </div>
                <h2 className="ap-sec-title">
                  What <span className="g">Drives</span> Us
                </h2>
                <p className="ap-sec-lead" style={{marginTop:'12px'}}>
                  Our core values guide every decision we make and every program we implement, ensuring our work remains authentic, effective, and sustainable.
                </p>
              </div>

              <div className="ap-values-grid">
                {values.map((v, i) => (
                  <div
                    key={i}
                    data-reveal={`val-${i}`}
                    className={`ap-value-card ap-reveal ap-d${(i%3)+1} ${visible[`val-${i}`] ? 'in' : ''}`}
                    ref={el => el && new IntersectionObserver(([e]) => {
                      if (e.isIntersecting) setVisible(p => ({...p,[`val-${i}`]:true}));
                    },{threshold:.1}).observe(el)}
                  >
                    <div className="ap-value-icon">{v.icon}</div>
                    <h3 className="ap-value-title">{v.title}</h3>
                    <div className="ap-value-divider" />
                    <p className="ap-value-desc">{v.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>

        {/* ─── TEAM ─── */}
        <div className="ap-container">
          <section
            className="ap-section"
            data-reveal="team"
            ref={el => el && new IntersectionObserver(([e]) => {
              if (e.isIntersecting) setVisible(p => ({...p, team: true}));
            },{threshold:.1}).observe(el)}
          >
            <div className={rv('team')}>
              <div className="ap-kicker">
                <div className="ap-kicker-line" />
                <span>Our Team</span>
              </div>
              <h2 className="ap-sec-title">
                Meet the <span className="g it">Changemakers</span>
              </h2>
              <p className="ap-sec-lead" style={{marginTop:'12px'}}>
                Our diverse team brings together decades of experience in development, education, healthcare, and environmental conservation.
              </p>
            </div>

            <div className="ap-team-grid">
              {team.map((m, i) => (
                <div
                  key={i}
                  data-reveal={`tm-${i}`}
                  className={`ap-team-card ap-reveal ap-d${i+1} ${visible[`tm-${i}`] ? 'in' : ''}`}
                  ref={el => el && new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) setVisible(p => ({...p,[`tm-${i}`]:true}));
                  },{threshold:.1}).observe(el)}
                >
                  <div className="ap-team-photo">
                    {m.image ? (
                      <img src={m.image} alt={m.name} />
                    ) : (
                      <div className="ap-team-photo-fallback">
                        <span className="ap-team-initial">{m.initial}</span>
                      </div>
                    )}
                    <div className="ap-team-photo-overlay">
                      <span className="ap-team-role-badge">{m.role}</span>
                    </div>
                  </div>
                  <div className="ap-team-body">
                    <h3 className="ap-team-name">{m.name}</h3>
                    <div className="ap-team-divider" />
                    <p className="ap-team-bio">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ─── STATS ─── */}
        <section
          className="ap-stats"
          data-reveal="stats"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, stats: true}));
          },{threshold:.15}).observe(el)}
        >
          <div className="ap-stats-orb" />
          <div className="ap-stats-orb2" />
          <div className="ap-stats-inner">
            <div className={`ap-stats-header ap-reveal ${visible['stats'] ? 'in' : ''}`}>
              <div className="ap-stats-kicker">✦ Our Impact</div>
              <h2 className="ap-stats-title">By the <em>Numbers</em></h2>
            </div>
            <div className="ap-stats-grid">
              {stats.map((s, i) => (
                <div key={i} className={`ap-stat-card ap-reveal ap-d${i+1} ${visible['stats'] ? 'in' : ''}`}>
                  <div className="ap-stat-icon">{s.icon}</div>
                  <div className="ap-stat-num">{s.number}</div>
                  <div className="ap-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section
          className="ap-cta"
          data-reveal="cta"
          ref={el => el && new IntersectionObserver(([e]) => {
            if (e.isIntersecting) setVisible(p => ({...p, cta: true}));
          },{threshold:.2}).observe(el)}
        >
          <div className={`ap-cta-inner ap-reveal ${visible['cta'] ? 'in' : ''}`}>
            <h2>Be Part of<br /><em>the Change</em></h2>
            <p>
              Whether through volunteering, donating, or partnering with us,<br />
              there are many ways to join our mission of building a better world.
            </p>
            <div className="ap-cta-btns">
              <a href="/getinvolved/volunteer" className="ap-btn-primary">
                Get Involved Today →
              </a>
              <a href="/getinvolved/donate" className="ap-btn-ghost">
                Donate Now ↗
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AboutPage;