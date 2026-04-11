import React, { useState, useEffect, useRef } from 'react';

const statsData = [
  { key: 'students',   icon: '👩‍🎓', number: 100, suffix:'+', label: 'Students Supported',   note: 'Academic Year 2023–24' },
  { key: 'teachers',   icon: '🧑‍🏫', number: 20,  suffix:'+', label: 'Teachers Trained',      note: 'Professional Development' },
  { key: 'healthcare', icon: '🩺',   number: 5,   suffix:'+', label: 'Healthcare Camps',      note: 'Rural & Urban Reach' },
  { key: 'skills',     icon: '🏅',   number: 100, suffix:'+', label: 'Skill Certifications',  note: 'Vocational Training' },
];

const initiatives = [
  { icon:'🎓', title:'Education Excellence',  color:'#1B5E20', accent:'rgba(27,94,32,.08)',   description:'Comprehensive programs to improve learning outcomes through teacher training, scholarships, and digital literacy initiatives.' },
  { icon:'🐾', title:'Animal Welfare',        color:'#4E342E', accent:'rgba(78,52,46,.08)',   description:'Street dog care including feeding drives, rescue operations, and vaccination campaigns across communities.' },
  { icon:'🛠️', title:'Skill Development',    color:'#E65100', accent:'rgba(230,81,0,.08)',   description:'Vocational training and entrepreneurship support to create sustainable livelihood opportunities for youth.' },
  { icon:'🌍', title:'Green Bihar',           color:'#2E7D32', accent:'rgba(46,125,50,.08)',  description:'Driving large-scale plantation programs and waste reduction to create a sustainable environment for future generations.' },
  { icon:'✊', title:'Women Empowerment',     color:'#6A1B9A', accent:'rgba(106,27,154,.08)', description:'Leadership development and economic independence through skill training, microfinance, and community advocacy.' },
  { icon:'🏘️', title:'Community Building',   color:'#1565C0', accent:'rgba(21,101,192,.08)', description:'Promoting cultural activities and collaborative social initiatives for holistic, community-driven development.' },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap');

*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
html { scroll-behavior:smooth; }
img { display:block; }

:root {
  --g-deep:   #071407;
  --g-dark:   #1B4D1B;
  --g-mid:    #2E7D32;
  --g-bright: #66BB6A;
  --g-soft:   #C8E6C9;
  --b-dark:   #3E2723;
  --b-mid:    #6D4C41;
  --b-light:  #A1887F;
  --cream:    #F7F5EE;
  --cream-d:  #EEEBDB;
  --white:    #FFFFFF;
  --ink:      #080F08;
  --ink-mid:  #2A3A2A;
  --ink-soft: #5A6A5A;
}

/* ── page ── */
.vp { font-family:'Plus Jakarta Sans',sans-serif; background:var(--cream); color:var(--ink); overflow-x:hidden; }

/* ── grain overlay ── */
.vp::before {
  content:''; pointer-events:none; position:fixed; inset:0; z-index:0;
  opacity:.032;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ══ HERO ══ */
.hero {
  position:relative; overflow:hidden;
  background:linear-gradient(160deg,#0A1A0A 0%,#0D2B0D 45%,#1A100A 100%);
  min-height:88vh;
  display:flex; flex-direction:column; justify-content:center; align-items:center;
  padding:120px 24px 100px;
  text-align:center;
}

/* animated mesh blobs */
.hero-blob-1 {
  position:absolute; width:700px; height:700px; border-radius:50%;
  top:-20%; left:-15%;
  background:radial-gradient(circle,rgba(46,125,50,.22) 0%,transparent 65%);
  filter:blur(100px); animation:hb1 9s ease-in-out infinite;
}
.hero-blob-2 {
  position:absolute; width:600px; height:600px; border-radius:50%;
  bottom:-15%; right:-12%;
  background:radial-gradient(circle,rgba(109,76,65,.18) 0%,transparent 65%);
  filter:blur(90px); animation:hb2 11s ease-in-out infinite;
}
.hero-blob-3 {
  position:absolute; width:400px; height:400px; border-radius:50%;
  top:40%; left:55%;
  background:radial-gradient(circle,rgba(102,187,106,.1) 0%,transparent 70%);
  filter:blur(80px); animation:hb3 7s ease-in-out infinite;
}
@keyframes hb1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(60px,40px) scale(1.07)} }
@keyframes hb2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-50px,-35px) scale(1.1)} }
@keyframes hb3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-30px,30px) scale(.92)} }

/* grid lines */
.hero-grid {
  position:absolute; inset:0; pointer-events:none; opacity:.04;
  background-image:
    repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 72px),
    repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 72px);
}

.hero-inner { position:relative; z-index:2; max-width:760px; }

.hero-chip {
  display:inline-flex; align-items:center; gap:8px; margin-bottom:28px;
  padding:7px 18px; border-radius:50px;
  background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.12);
  backdrop-filter:blur(12px);
  font-size:9px; font-weight:800; letter-spacing:3.5px; text-transform:uppercase; color:rgba(255,255,255,.6);
  animation:fadeUp .8s ease .1s both;
}
.hero-chip-dot { width:5px; height:5px; border-radius:50%; background:#66BB6A; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }

.hero-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(3rem,7vw,6.5rem); font-weight:700; line-height:.92;
  letter-spacing:-3px; color:#fff; margin-bottom:18px;
  animation:fadeUp .9s ease .25s both;
}
.hero-title em {
  font-style:italic; display:block;
  background:linear-gradient(130deg,#66BB6A 10%,#A5D6A7 40%,#A1887F 90%);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}

.hero-rule { display:flex; align-items:center; justify-content:center; gap:12px; margin:28px 0; animation:fadeUp .8s ease .4s both; }
.hero-rule-line { height:1px; width:52px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.25)); }
.hero-rule-dot { width:4px; height:4px; border-radius:50%; background:rgba(255,255,255,.4); }

.hero-sub {
  font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(.95rem,1.8vw,1.12rem);
  color:rgba(255,255,255,.55); line-height:1.9; max-width:580px; margin:0 auto;
  font-weight:400; animation:fadeUp .8s ease .5s both;
}

/* decorative quote strip */
.hero-quote {
  margin-top:48px;
  display:inline-flex; align-items:center; gap:16px;
  padding:16px 28px; border-radius:20px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  backdrop-filter:blur(16px);
  animation:fadeUp .8s ease .65s both;
}
.hero-quote-mark { font-family:'Cormorant Garamond',serif; font-size:2.5rem; color:rgba(102,187,106,.5); line-height:1; }
.hero-quote-text { font-family:'Cormorant Garamond',serif; font-style:italic; font-size:1.02rem; color:rgba(255,255,255,.5); text-align:left; max-width:400px; }

/* scroll indicator */
.hero-scroll {
  position:absolute; bottom:36px; left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:6px; z-index:2;
  opacity:.4; animation:fadeIn 1s ease 1.2s both;
}
.hero-scroll-line { width:1px; height:40px; background:linear-gradient(180deg,rgba(255,255,255,.6),transparent); animation:scrollPulse 2s ease-in-out infinite; }
@keyframes scrollPulse { 0%,100%{transform:scaleY(1);opacity:.4} 50%{transform:scaleY(.5);opacity:.8} }
.hero-scroll-text { font-size:8px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:#fff; }

@keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn { from{opacity:0} to{opacity:.4} }

/* ══ MAIN CONTENT ══ */
.main { max-width:1280px; margin:0 auto; padding:0 28px 120px; position:relative; z-index:1; }

/* ── vision + stats grid ── */
.vs-grid { display:grid; grid-template-columns:1.15fr 1fr; gap:28px; margin-top:-60px; }

/* vision card */
.vision-card {
  background:#fff; border-radius:28px;
  padding:52px 52px;
  border:1px solid rgba(46,125,50,.07);
  box-shadow:0 4px 40px rgba(0,0,0,.07), 0 0 0 1px rgba(255,255,255,.8);
  position:relative; overflow:hidden;
}
.vision-card::before {
  content:''; position:absolute; top:0; left:0; right:0; height:3px;
  background:linear-gradient(90deg,#071407,#1B5E20,#66BB6A,#A1887F);
}
.vision-card-watermark {
  position:absolute; bottom:-20px; right:-10px;
  font-size:9rem; opacity:.025; line-height:1; pointer-events:none;
  font-family:'Cormorant Garamond',serif; font-weight:700; color:#2E7D32;
}

.vc-label { display:flex; align-items:center; gap:10px; margin-bottom:24px; }
.vc-label-bar { width:32px; height:3px; border-radius:2px; background:linear-gradient(90deg,#1B5E20,#66BB6A); }
.vc-label-text { font-size:9px; font-weight:800; letter-spacing:3.5px; text-transform:uppercase; color:#2E7D32; }

.vc-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(1.8rem,3vw,2.6rem); font-weight:700;
  color:var(--ink); line-height:1.1; letter-spacing:-.5px; margin-bottom:28px;
}

.vc-body {
  font-size:.93rem; color:var(--ink-soft); line-height:1.9;
  font-family:'Plus Jakarta Sans',sans-serif; font-weight:400; margin-bottom:20px;
}
.vc-body strong { color:var(--ink-mid); font-weight:700; }

.vc-pullquote {
  margin-top:28px; padding:24px 28px;
  background:linear-gradient(135deg,#F4F2E8,#EDEBDB);
  border-left:3px solid #A1887F; border-radius:0 16px 16px 0;
  font-family:'Cormorant Garamond',serif; font-style:italic;
  font-size:1.05rem; color:var(--ink-mid); line-height:1.7;
}
.vc-pullquote::before { content:'"'; font-size:2rem; color:#A1887F; line-height:0; vertical-align:-.5rem; margin-right:4px; }

/* stats bento */
.stats-bento { display:grid; grid-template-columns:1fr 1fr; gap:14px; }

.stat-card {
  background:#fff; border-radius:22px; padding:28px 20px;
  border:1px solid rgba(46,125,50,.07);
  box-shadow:0 2px 20px rgba(0,0,0,.05);
  text-align:center; cursor:default;
  transition:all .4s cubic-bezier(.175,.885,.32,1.275);
  position:relative; overflow:hidden;
}
.stat-card::before {
  content:''; position:absolute; inset:0;
  background:linear-gradient(145deg,rgba(46,125,50,.04),transparent);
  opacity:0; transition:opacity .3s;
}
.stat-card:hover { transform:translateY(-8px); box-shadow:0 20px 48px rgba(46,125,50,.14); border-color:rgba(46,125,50,.18); }
.stat-card:hover::before { opacity:1; }

.stat-icon { font-size:2.2rem; display:block; margin-bottom:12px; transition:transform .35s ease; }
.stat-card:hover .stat-icon { transform:scale(1.2) rotate(-8deg); }

.stat-num {
  font-family:'Cormorant Garamond',serif; font-size:3rem; font-weight:700;
  color:var(--ink); display:block; line-height:1;
}
.stat-num span { color:#2E7D32; }

.stat-divider { width:20px; height:2px; background:linear-gradient(90deg,#2E7D32,#A1887F); border-radius:2px; margin:8px auto; }
.stat-label { font-size:.65rem; font-weight:800; color:var(--ink-soft); text-transform:uppercase; letter-spacing:.6px; line-height:1.3; margin-bottom:4px; }
.stat-note { font-size:.6rem; color:#9AAA9A; font-weight:500; font-family:'DM Mono',monospace; }

/* ── section header ── */
.sec-header { text-align:center; margin:100px 0 64px; }

.sec-chip {
  display:inline-flex; align-items:center; gap:8px; margin-bottom:18px;
  padding:7px 18px; border-radius:50px;
  background:rgba(46,125,50,.07); border:1px solid rgba(46,125,50,.18);
  font-size:9px; font-weight:800; letter-spacing:3px; text-transform:uppercase; color:#1B5E20;
}
.sec-chip-dot { width:5px; height:5px; border-radius:50%; background:#2E7D32; animation:pulse 2s infinite; }

.sec-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(2.2rem,4.5vw,3.8rem); font-weight:700;
  color:var(--ink); line-height:1.05; letter-spacing:-1px; margin-bottom:14px;
}
.sec-title em {
  font-style:italic;
  background:linear-gradient(130deg,#1B5E20,#795548);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}
.sec-sub { font-size:.92rem; color:var(--ink-soft); max-width:500px; margin:0 auto; line-height:1.85; }

.sec-orn { display:flex; align-items:center; gap:10px; justify-content:center; margin-bottom:18px; }
.sec-ol { height:1px; width:44px; }
.sec-ol-l { background:linear-gradient(90deg,transparent,rgba(46,125,50,.4)); }
.sec-ol-r { background:linear-gradient(90deg,rgba(46,125,50,.4),transparent); }
.sec-od { width:6px; height:6px; border-radius:50%; background:#2E7D32; }

/* ── initiatives grid ── */
.init-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }

.init-card {
  background:#fff; border-radius:24px; padding:38px 30px;
  border:1px solid rgba(46,125,50,.06);
  box-shadow:0 2px 20px rgba(0,0,0,.04);
  transition:all .45s cubic-bezier(.175,.885,.32,1.275);
  position:relative; overflow:hidden; cursor:default;
}
.init-card::after {
  content:''; position:absolute; bottom:0; left:0; right:0; height:3px;
  transform:scaleX(0); transform-origin:left; transition:transform .4s ease;
}
.init-card:hover { transform:translateY(-10px); box-shadow:0 32px 72px rgba(0,0,0,.1); }
.init-card:hover::after { transform:scaleX(1); }

.init-card-bg {
  position:absolute; inset:0; opacity:0; transition:opacity .4s;
  background:linear-gradient(145deg,var(--card-accent),transparent 60%);
}
.init-card:hover .init-card-bg { opacity:1; }

.init-ico-wrap {
  width:62px; height:62px; border-radius:20px; margin-bottom:22px;
  display:flex; align-items:center; justify-content:center; font-size:30px;
  border:1px solid; transition:transform .35s cubic-bezier(.34,1.56,.64,1);
  position:relative; z-index:1;
}
.init-card:hover .init-ico-wrap { transform:scale(1.1) rotate(-6deg); }

.init-title {
  font-family:'Cormorant Garamond',serif; font-size:1.15rem; font-weight:700;
  color:var(--ink); margin-bottom:12px; position:relative; z-index:1;
}
.init-desc { font-size:.78rem; color:var(--ink-soft); line-height:1.82; position:relative; z-index:1; }

/* number badge on card corner */
.init-num {
  position:absolute; top:22px; right:24px;
  font-family:'DM Mono',monospace; font-size:.65rem; font-weight:500;
  color:rgba(0,0,0,.08); letter-spacing:1px;
}

/* ── CTA ── */
.cta-wrap { margin-top:96px; position:relative; }

.cta-box {
  background:linear-gradient(145deg,#071407 0%,#0D2B0D 40%,#1A100A 100%);
  border-radius:36px; padding:96px 64px;
  text-align:center; overflow:hidden; position:relative;
  box-shadow:0 32px 100px rgba(7,20,7,.4);
}

.cta-mesh-1 { position:absolute; width:500px; height:500px; border-radius:50%; top:-20%; right:-10%; background:radial-gradient(circle,rgba(46,125,50,.25),transparent 65%); filter:blur(90px); }
.cta-mesh-2 { position:absolute; width:400px; height:400px; border-radius:50%; bottom:-20%; left:-8%; background:radial-gradient(circle,rgba(109,76,65,.2),transparent 65%); filter:blur(80px); }
.cta-grid { position:absolute; inset:0; opacity:.025; background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 64px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 64px); }

.cta-inner { position:relative; z-index:2; }

.cta-chip {
  display:inline-flex; align-items:center; gap:8px; margin-bottom:24px;
  padding:7px 18px; border-radius:50px;
  background:rgba(102,187,106,.1); border:1px solid rgba(102,187,106,.2);
  font-size:9px; font-weight:800; letter-spacing:3px; text-transform:uppercase; color:rgba(102,187,106,.8);
}

.cta-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(2.4rem,5.5vw,4.6rem); font-weight:700;
  color:#fff; line-height:.95; letter-spacing:-2px; margin-bottom:20px;
}
.cta-title em {
  font-style:italic; display:block;
  background:linear-gradient(130deg,#66BB6A,#A5D6A7 50%,#A1887F);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}

.cta-sub { font-size:.95rem; color:rgba(255,255,255,.45); line-height:1.85; max-width:500px; margin:0 auto 44px; }

.cta-btn {
  display:inline-flex; align-items:center; gap:10px;
  background:linear-gradient(135deg,#1B5E20,#2E7D32 55%,#43A047);
  color:#fff; padding:18px 44px; border-radius:16px; border:none; cursor:pointer;
  font-family:'Plus Jakarta Sans',sans-serif; font-weight:800; font-size:.92rem; letter-spacing:.3px;
  text-decoration:none;
  box-shadow:0 10px 36px rgba(27,94,32,.55), inset 0 1px 0 rgba(255,255,255,.15);
  transition:all .4s cubic-bezier(.34,1.56,.64,1);
}
.cta-btn:hover { transform:translateY(-5px) scale(1.03); box-shadow:0 22px 54px rgba(27,94,32,.65); }

/* ── responsive ── */
@media(max-width:1100px) {
  .vs-grid { grid-template-columns:1fr; }
  .init-grid { grid-template-columns:1fr 1fr; }
  .vs-grid { margin-top:-40px; }
}
@media(max-width:768px) {
  .main { padding:0 18px 80px; }
  .vision-card { padding:36px 28px; }
  .init-grid { grid-template-columns:1fr; }
  .stats-bento { gap:10px; }
  .cta-box { padding:64px 28px; }
  .hero { min-height:75vh; padding:100px 20px 80px; }
  .hero-quote { flex-direction:column; gap:8px; text-align:center; }
}
`;

const VisionPage = () => {
  const [animatedStats, setAnimatedStats] = useState({ students:0, teachers:0, healthcare:0, skills:0 });
  const [started, setStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) { setStarted(true); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    statsData.forEach(stat => {
      let current = 0;
      const steps = 60;
      const step = stat.number / steps;
      const timer = setInterval(() => {
        current = Math.min(current + step, stat.number);
        setAnimatedStats(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
        if (current >= stat.number) clearInterval(timer);
      }, 32);
    });
  }, [started]);

  return (
    <div className="vp">
      <style>{CSS}</style>

      {/* ══ HERO ══ */}
      <header className="hero">
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />
        <div className="hero-blob-3" />
        <div className="hero-grid" />

        <div className="hero-inner">
          <div className="hero-chip">
            <div className="hero-chip-dot" />
            Mannati Foundation · Our Purpose
          </div>

          <h1 className="hero-title">
            Vision for a<br />
            <em>Better Tomorrow</em>
          </h1>

          <div className="hero-rule">
            <div className="hero-rule-line" />
            <div className="hero-rule-dot" />
            <div className="hero-rule-line" style={{ transform:'scaleX(-1)' }} />
          </div>

          <p className="hero-sub">
            At Mannati Foundation, we believe in sustainable impact — not just providing aid, but building ecosystems of growth, dignity, and lasting change.
          </p>

          <div className="hero-quote">
            
            <div className="hero-quote-text">
              A just and equitable society where every individual can learn, grow, and thrive with dignity.
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">Scroll</span>
        </div>
      </header>

      {/* ══ MAIN ══ */}
      <main className="main">

        {/* Vision + Stats */}
        <div className="vs-grid">

          {/* Vision card */}
          <div className="vision-card">
            <div className="vision-card-watermark">Vision</div>
            <div className="vc-label">
              <div className="vc-label-bar" />
              <span className="vc-label-text">Our Vision</span>
            </div>
            <h2 className="vc-title">Building Inclusive &amp; Empowered Communities</h2>
            <p className="vc-body">
              Mannati Foundation is dedicated to creating meaningful, lasting change through{' '}
              <strong>education, healthcare, environmental protection, and animal welfare</strong>.
            </p>
            <p className="vc-body">
              We work across literacy, youth development, and rural upliftment — ensuring equal opportunities through collaboration with local stakeholders and government bodies.
            </p>
            <div className="vc-pullquote">
              Our vision is a just and equitable society where every individual can learn, grow, and thrive with dignity.
            </div>
          </div>

          {/* Stats bento */}
          <div className="stats-bento" ref={statsRef}>
            {statsData.map((stat, i) => (
              <div key={i} className="stat-card">
                <span className="stat-icon">{stat.icon}</span>
                <span className="stat-num">
                  {animatedStats[stat.key]}<span>{stat.suffix}</span>
                </span>
                <div className="stat-divider" />
                <div className="stat-label">{stat.label}</div>
                <div className="stat-note">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Initiatives */}
        <div className="sec-header">
          <div className="sec-orn">
            <div className="sec-ol sec-ol-l" /><div className="sec-od" /><div className="sec-ol sec-ol-r" />
          </div>
          <div className="sec-chip"><div className="sec-chip-dot" />What We Do</div>
          <h2 className="sec-title">Core <em>Initiatives</em></h2>
          <p className="sec-sub">Six pillars of action creating ripples of positive change across communities.</p>
        </div>

        <div className="init-grid">
          {initiatives.map((item, i) => (
            <div
              key={i}
              className="init-card"
              style={{ '--card-accent': item.accent }}
            >
              <style>{`.ic${i}::after{background:linear-gradient(90deg,${item.color},${item.color}55)}`}</style>
              <div className={`init-card-bg ic${i}`} />
              <div className="init-num">0{i + 1}</div>
              <div
                className={`init-ico-wrap ic${i}`}
                style={{ background: item.accent, borderColor:`${item.color}20` }}
              >
                {item.icon}
              </div>
              <div className="init-title">{item.title}</div>
              <p className="init-desc">{item.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="cta-wrap">
          <div className="cta-box">
            <div className="cta-mesh-1" />
            <div className="cta-mesh-2" />
            <div className="cta-grid" />
            <div className="cta-inner">
              <div className="cta-chip">
                <div className="sec-chip-dot" />
                Moving Forward Together
              </div>
              <h2 className="cta-title">
                Ready to Make a<br />
                <em>Real Difference?</em>
              </h2>
              <p className="cta-sub">
                Join our network of volunteers and donors. Every contribution brings us closer to a more equitable, compassionate society.
              </p>
              <a href="/getinvolved" className="cta-btn">
                 Get Involved Today
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VisionPage;