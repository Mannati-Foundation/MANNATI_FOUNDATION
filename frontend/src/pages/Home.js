import React, { useState, useEffect } from 'react';

/* ─── DATA ─── */
const slideItems = [
  { image:'/Image/homeeducation.webp', title:'Education for All',   text:'Quality education to underprivileged children' },
  { image:'/Image/homehealrhcare.jpg', title:'Healthcare Access',   text:'Medical camps and health awareness programs' },
  { image:'/Image/homefood.jpg',       title:'Food Security',       text:'Community kitchens feeding those in need' },
  { image:'/Image/plant4.webp',        title:'Environmental Care',  text:'Tree plantation and waste management' },
  { image:'/Image/education1.webp',    title:'Skill Development',   text:'Empowering through vocational training' },
  { image:'/Image/women.png',          title:'Women Empowerment',   text:"Supporting women's rights and opportunities" },
];

const workCards = [
  { icon:'📚', title:'Education & Literacy',    color:'#1565C0', light:'rgba(21,101,192,.08)', description:'Through literacy programs, scholarships, and skill development, we empower children and adults with knowledge, opening doors to brighter futures.' },
  { icon:'🌍', title:'Civic Issues',            color:'#2E7D32', light:'rgba(46,125,50,.08)',  description:'Promoting cleanliness, awareness, and community participation to build safer, healthier, and more responsible neighborhoods for all citizens.' },
  { icon:'🌱', title:'Environment & Forests',   color:'#388E3C', light:'rgba(56,142,60,.08)',  description:'Tree plantations, waste management, and awareness drives to protect forests, conserve biodiversity, and encourage eco-friendly practices.' },
  { icon:'🏥', title:'Health & Family Welfare', color:'#6A1B9A', light:'rgba(106,27,154,.08)', description:'Healthcare access, maternal and child welfare, nutrition support, and awareness programs to strengthen families and build healthier communities.' },
  { icon:'🐾', title:'Animal Welfare',          color:'#795548', light:'rgba(121,85,72,.08)',  description:'Rescuing, feeding, and providing medical aid to stray and abandoned animals, spreading awareness about compassion towards all living beings.' },
  { icon:'👷', title:'Labour & Employment',     color:'#E65100', light:'rgba(230,81,0,.08)',   description:'Fair wages, safe workplaces, and skill development programs creating sustainable employment opportunities and financial independence.' },
];

const goals = [
  { icon:'🎓', title:'Education Access',    description:'50 learning centers providing education to 10,000+ children by 2025.' },
  { icon:'🍽️', title:'Food Security',       description:'Nutritious meals to 15,000+ people daily through community kitchens.' },
  { icon:'💪', title:'Women Empowerment',   description:'5,000+ women empowered through skill and financial literacy programs.' },
  { icon:'🌱', title:'Environmental Impact',description:'100,000+ trees planted across 200+ communities nationwide.' },
  { icon:'🤝', title:'Community Building',  description:'1,000+ local leaders trained to drive self-sustaining development.' },
  { icon:'🐾', title:'Animal Rescue',       description:'200+ stray animals fed and cared for through daily feeding programs.' },
];

const missionPoints = [
  'Quality education for children lacking access to proper schooling',
  'Healthcare services to remote and underserved communities',
  'Food security through community kitchens and nutrition programs',
  'Empowering women and marginalized groups through skills training',
  'Environmental conservation and sustainable living practices',
  'Building resilient, self-sustaining communities',
];

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  html { scroll-behavior:smooth; }
  img { display:block; }

  :root {
    --green-deep:#0D2B0D;
    --green-dark:#1B4D1B;
    --green-mid:#2E7D32;
    --green-bright:#4CAF50;
    --green-light:#A5D6A7;
    --brown-dark:#3E2723;
    --brown-mid:#6D4C41;
    --brown-light:#A1887F;
    --cream:#F7F5EE;
    --cream-dark:#EDE9D8;
    --white:#FFFFFF;
    --text-dark:#0D1A0D;
    --text-mid:#3A4A3A;
    --text-soft:#6A7A6A;
  }

  /* ── SCROLL PROGRESS ── */
  .scbar {
    position:fixed; top:0; left:0; height:3px; z-index:9999;
    pointer-events:none;
    background:linear-gradient(90deg,#0D2B0D,#2E7D32,#66BB6A,#A1887F);
    border-radius:0 3px 3px 0;
    box-shadow:0 0 10px rgba(46,125,50,.5);
    transition:width .1s linear;
  }

  /* ── BACK TO TOP ── */
  .btt {
    position:fixed; bottom:32px; right:32px; z-index:997;
    width:52px; height:52px; border-radius:18px; border:none; cursor:pointer;
    background:linear-gradient(145deg,#0D2B0D,#2E7D32);
    color:#fff; font-size:20px;
    display:flex; align-items:center; justify-content:center;
    box-shadow:0 8px 32px rgba(46,125,50,.5), inset 0 1px 0 rgba(255,255,255,.15);
    transition:all .4s cubic-bezier(.34,1.56,.64,1);
  }
  .btt:hover { transform:translateY(-6px) scale(1.12); box-shadow:0 16px 40px rgba(46,125,50,.6); }

  /* ══════════ LOADER ══════════ */
  .loader-wrap {
    position:fixed; inset:0; z-index:99999;
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    overflow:hidden;
    background:transparent;
    backdrop-filter:blur(0px);
  }

  /* blurred image backdrop — shows page content blurred behind loader */
  .loader-backdrop {
    position:absolute; inset:0; z-index:0;
    background:linear-gradient(145deg,
      rgba(10,20,10,.82) 0%,
      rgba(8,16,8,.75) 40%,
      rgba(18,10,6,.80) 100%
    );
    backdrop-filter:blur(28px) saturate(1.4) brightness(.6);
    -webkit-backdrop-filter:blur(28px) saturate(1.4) brightness(.6);
  }

  /* subtle noise over backdrop */
  .loader-noise {
    position:absolute; inset:0; z-index:1; pointer-events:none; opacity:.06;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* very subtle transparent blobs — tinted, NOT opaque */
  .loader-bg-blob-1 {
    position:absolute; width:600px; height:600px; border-radius:50%;
    top:-10%; left:-10%; z-index:2;
    background:radial-gradient(circle,rgba(102,187,106,.12) 0%, transparent 65%);
    filter:blur(90px);
    animation:blobFloat1 7s ease-in-out infinite;
  }
  .loader-bg-blob-2 {
    position:absolute; width:500px; height:500px; border-radius:50%;
    bottom:-10%; right:-5%; z-index:2;
    background:radial-gradient(circle,rgba(161,136,127,.1) 0%, transparent 65%);
    filter:blur(80px);
    animation:blobFloat2 8s ease-in-out infinite;
  }
  .loader-bg-blob-3 {
    position:absolute; width:350px; height:350px; border-radius:50%;
    top:30%; right:15%; z-index:2;
    background:radial-gradient(circle,rgba(76,175,80,.08) 0%, transparent 70%);
    filter:blur(70px);
    animation:blobFloat3 6s ease-in-out infinite;
  }
  @keyframes blobFloat1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(40px,30px) scale(1.05)} }
  @keyframes blobFloat2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-30px,-40px) scale(1.08)} }
  @keyframes blobFloat3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-30px) scale(0.95)} }

  /* frosted glass card in loader — more transparent */
  .loader-glass {
    position:relative; z-index:5;
    background:rgba(255,255,255,.06);
    backdrop-filter:blur(60px) saturate(2) brightness(1.1);
    -webkit-backdrop-filter:blur(60px) saturate(2) brightness(1.1);
    border:1px solid rgba(255,255,255,.12);
    border-radius:32px;
    padding:60px 72px;
    text-align:center;
    box-shadow:
      0 4px 60px rgba(0,0,0,.3),
      0 0 0 1px rgba(255,255,255,.04),
      inset 0 1px 0 rgba(255,255,255,.14),
      inset 0 -1px 0 rgba(0,0,0,.08);
    min-width:340px;
  }

  /* shimmer border on loader card */
  .loader-glass::before {
    content:'';
    position:absolute; inset:-1px; border-radius:33px; z-index:-1;
    background:linear-gradient(135deg,
      rgba(255,255,255,.3) 0%,
      rgba(46,125,50,.4) 25%,
      rgba(255,255,255,.1) 50%,
      rgba(109,76,65,.4) 75%,
      rgba(255,255,255,.3) 100%
    );
    background-size:400% 400%;
    animation:shimmerBorder 4s linear infinite;
    mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite:exclude;
    padding:1px;
  }
  @keyframes shimmerBorder { 0%{background-position:0% 50%} 100%{background-position:400% 50%} }

  /* floating leaf particles */
  .leaf-particle {
    position:absolute; pointer-events:none;
    font-size:16px; opacity:0;
    animation:leafFloat linear infinite;
  }
  @keyframes leafFloat {
    0%   { transform:translateY(110vh) rotate(0deg) scale(0.6); opacity:0; }
    5%   { opacity:.7; }
    90%  { opacity:.5; }
    100% { transform:translateY(-20px) rotate(720deg) scale(1); opacity:0; }
  }

  /* loader text reveal */
  .loader-brand {
    font-family:'Cormorant Garamond',serif;
    font-size:2.1rem; font-weight:700;
    color:#fff; letter-spacing:1px;
    margin-bottom:6px;
    animation:fadeUpIn .8s cubic-bezier(.4,0,.2,1) .4s both;
    text-shadow:0 2px 20px rgba(0,0,0,.3);
  }
  .loader-sub {
    font-family:'Plus Jakarta Sans',sans-serif;
    font-size:.68rem; font-weight:600;
    color:rgba(255,255,255,.55); letter-spacing:4px; text-transform:uppercase;
    animation:fadeUpIn .8s cubic-bezier(.4,0,.2,1) .6s both;
    margin-bottom:40px;
  }
  .loader-tagline {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1rem;
    color:rgba(255,255,255,.45);
    animation:fadeUpIn .8s cubic-bezier(.4,0,.2,1) .8s both;
    margin-bottom:48px;
  }

  /* loader progress */
  .loader-progress-wrap {
    width:220px; height:3px;
    background:rgba(255,255,255,.1); border-radius:3px;
    margin:0 auto 20px; overflow:hidden;
    animation:fadeUpIn .8s cubic-bezier(.4,0,.2,1) .9s both;
  }
  .loader-progress-fill {
    height:100%; border-radius:3px;
    background:linear-gradient(90deg,#2E7D32,#66BB6A,#A1887F);
    animation:progressFill 2s cubic-bezier(.4,0,.2,1) forwards;
    box-shadow:0 0 10px rgba(102,187,106,.8);
  }
  @keyframes progressFill { 0%{width:0%} 100%{width:100%} }
  .loader-pct {
    font-family:'DM Mono',monospace; font-size:.7rem;
    color:rgba(255,255,255,.4); letter-spacing:1px;
    animation:fadeUpIn .8s both .9s, countUp 2s forwards 0s;
  }

  /* spinning ring around card */
  .loader-ring {
    position:absolute; inset:-28px;
    border-radius:48px; pointer-events:none;
    border:1px solid rgba(255,255,255,.06);
    animation:spinRing 12s linear infinite;
  }
  .loader-ring::before {
    content:'';
    position:absolute; top:-3px; left:50%;
    transform:translateX(-50%);
    width:6px; height:6px; border-radius:50%;
    background:linear-gradient(135deg,#66BB6A,#fff);
    box-shadow:0 0 12px 4px rgba(102,187,106,.6);
  }
  @keyframes spinRing { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }

  /* dot grid inside loader */
  .loader-dots {
    position:absolute; inset:0; pointer-events:none;
    background-image:radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px);
    background-size:24px 24px;
    border-radius:32px;
    mask-image:radial-gradient(ellipse at center, black 40%, transparent 80%);
  }

  @keyframes fadeUpIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

  /* loader exit */
  .loader-exit {
    animation:loaderSlideOut .7s cubic-bezier(.76,0,.24,1) forwards;
  }
  @keyframes loaderSlideOut {
    0%  { opacity:1; transform:translateY(0) scale(1); }
    30% { transform:scale(.98); }
    100%{ opacity:0; transform:translateY(-100%) scale(.95); }
  }

  /* ══════════ PAGE WRAPPER ══════════ */
  .page-wrap {
    font-family:'Plus Jakarta Sans',sans-serif;
    background:var(--cream);
    color:var(--text-dark);
    overflow-x:hidden;
  }

  /* ══════════ HERO ══════════ */
  .hero { min-height:100vh; display:grid; grid-template-columns:55% 45%; overflow:hidden; }
  .hero-img { position:relative; overflow:hidden; background:#0A1A0A; }
  .hero-img-main { width:100%; height:100%; object-fit:cover; filter:brightness(.5) saturate(1.2); }
  .hero-overlay-1 { position:absolute; inset:0; background:linear-gradient(145deg,rgba(13,43,13,.4),rgba(46,125,50,.05) 50%,rgba(62,39,35,.4)); }
  .hero-overlay-2 { position:absolute; inset:0; background:radial-gradient(ellipse at center,transparent 35%,rgba(0,0,0,.55)); }

  /* noise grain */
  .hero-grain {
    position:absolute; inset:0; pointer-events:none; opacity:.04;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* floating tiles */
  .ftile { position:absolute; border-radius:18px; overflow:hidden;
    box-shadow:0 16px 48px rgba(0,0,0,.4); border:2px solid rgba(255,255,255,.9); }
  .ftile img { width:100%; height:100%; object-fit:cover; }

  /* stat pills */
  .spill {
    position:absolute;
    background:rgba(255,255,255,.92);
    backdrop-filter:blur(16px);
    border-radius:18px; padding:16px 22px;
    box-shadow:0 12px 40px rgba(0,0,0,.18), 0 0 0 1px rgba(46,125,50,.08);
    border:1px solid rgba(255,255,255,.9);
  }
  .spill-n { font-family:'Cormorant Garamond',serif; font-size:1.7rem; font-weight:700; color:#2E7D32; display:block; line-height:1; }
  .spill-l { font-size:.6rem; color:#6E7E6E; font-weight:700; white-space:nowrap; letter-spacing:.5px; text-transform:uppercase; margin-top:2px; }

  /* accent edge */
  .hero-edge { position:absolute; top:0; right:0; width:5px; height:100%;
    background:linear-gradient(180deg,#66BB6A,#2E7D32 50%,#A1887F); }

  /* hero right */
  .hero-text {
    background:linear-gradient(155deg,#F4F2E8 0%,#EDE9D2 55%,#F2F0E8 100%);
    display:flex; flex-direction:column; justify-content:center;
    padding:120px 72px 100px 76px; position:relative; overflow:hidden;
  }
  .hero-text::before {
    content:''; position:absolute; top:-100px; right:-100px;
    width:350px; height:350px; border-radius:50%;
    background:radial-gradient(circle,rgba(46,125,50,.07),transparent 70%);
  }
  .hero-text::after {
    content:''; position:absolute; bottom:-80px; left:-60px;
    width:260px; height:260px; border-radius:50%;
    background:radial-gradient(circle,rgba(109,76,65,.06),transparent 70%);
  }

  .h-tag { display:inline-flex; align-items:center; gap:10px; margin-bottom:32px; }
  .h-tag-badge {
    display:inline-flex; align-items:center; gap:7px;
    padding:6px 14px; border-radius:50px;
    background:rgba(46,125,50,.1); border:1px solid rgba(46,125,50,.2);
    font-size:9px; font-weight:800; letter-spacing:3px; text-transform:uppercase; color:#2E7D32;
  }
  .h-tag-dot { width:5px; height:5px; border-radius:50%; background:#2E7D32; animation:pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }

  .h-ttl {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(2.8rem,4.5vw,5.2rem); font-weight:700;
    line-height:.93; letter-spacing:-2px; color:#0A140A; margin-bottom:12px;
  }
  .h-ttl em {
    font-style:italic; display:block;
    background:linear-gradient(130deg,#1B5E20 0%,#2E7D32 40%,#795548 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  }

  .h-rule { display:flex; align-items:center; gap:12px; margin:24px 0 28px; }
  .h-rule-line { height:1px; width:48px; background:linear-gradient(90deg,#2E7D32,transparent); }
  .h-rule-dot { width:4px; height:4px; border-radius:50%; background:#795548; }
  .h-rule-dash { height:1px; flex:1; max-width:20px; background:rgba(46,125,50,.25); }

  .h-body {
    font-family:'Plus Jakarta Sans',sans-serif; font-size:.95rem;
    color:#4A5A3A; line-height:1.9; margin-bottom:44px; max-width:380px; font-weight:400;
  }

  .h-btns { display:flex; gap:14px; flex-wrap:wrap; margin-bottom:36px; }
  .btn-hero-primary {
    display:inline-flex; align-items:center; gap:10px;
    background:linear-gradient(135deg,#0D2B0D,#1B5E20 50%,#2E7D32);
    color:#fff; padding:16px 36px; border-radius:14px; border:none; cursor:pointer;
    font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:.88rem;
    letter-spacing:.3px; text-decoration:none;
    box-shadow:0 8px 32px rgba(13,43,13,.4), inset 0 1px 0 rgba(255,255,255,.15);
    transition:all .35s cubic-bezier(.4,0,.2,1);
  }
  .btn-hero-primary:hover { transform:translateY(-4px); box-shadow:0 18px 48px rgba(13,43,13,.5); }
  .btn-hero-secondary {
    display:inline-flex; align-items:center; gap:10px;
    background:transparent; color:#6D4C41;
    border:1.5px solid rgba(109,76,65,.35); padding:15px 30px; border-radius:14px; cursor:pointer;
    font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:.88rem;
    text-decoration:none; transition:all .35s ease;
  }
  .btn-hero-secondary:hover { background:#6D4C41; color:#fff; border-color:#6D4C41; transform:translateY(-4px); box-shadow:0 10px 28px rgba(109,76,65,.35); }

  .h-trust { display:flex; align-items:center; gap:20px; padding-top:28px; border-top:1px solid rgba(46,125,50,.12); }
  .h-trust-item { display:flex; align-items:center; gap:6px; font-size:.65rem; color:#6E7E6E; font-weight:700; letter-spacing:.5px; text-transform:uppercase; }
  .h-trust-icon { width:16px; height:16px; border-radius:50%; background:linear-gradient(135deg,#2E7D32,#66BB6A); display:flex; align-items:center; justify-content:center; font-size:8px; }

  /* ══════════ SECTIONS COMMON ══════════ */
  .sec { padding:110px 24px; }
  .si { max-width:1240px; margin:0 auto; }
  .sh { text-align:center; margin-bottom:80px; }

  .chip {
    display:inline-flex; align-items:center; gap:8px;
    padding:7px 18px; border-radius:50px;
    background:rgba(46,125,50,.07); border:1px solid rgba(46,125,50,.18);
    font-size:9px; font-weight:800; color:#1B5E20; letter-spacing:3px; text-transform:uppercase;
    margin-bottom:20px;
  }
  .chip-pulse { width:6px; height:6px; border-radius:50%; background:#2E7D32; animation:pulse 2s infinite; }

  .sec-title {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(2rem,4vw,3.4rem); font-weight:700; color:#0A140A;
    letter-spacing:-.5px; line-height:1.1; margin-bottom:18px;
  }
  .sec-title em {
    font-style:italic;
    background:linear-gradient(135deg,#1B5E20,#795548);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  }
  .sec-sub {
    font-size:.92rem; color:#5A6A5A; max-width:520px; margin:0 auto;
    line-height:1.85; font-family:'Plus Jakarta Sans',sans-serif; font-weight:400;
  }

  .orn { display:flex; align-items:center; gap:12px; justify-content:center; margin-bottom:18px; }
  .ol { height:1px; width:40px; }
  .ol-l { background:linear-gradient(90deg,transparent,rgba(46,125,50,.4)); }
  .ol-r { background:linear-gradient(90deg,rgba(46,125,50,.4),transparent); }
  .od { width:6px; height:6px; border-radius:50%; background:#2E7D32; }

  /* ══════════ IMPACT SLIDER ══════════ */
  .sl-sec {
    padding:110px 0; overflow:hidden;
    background:linear-gradient(160deg,#EFEDE0,#E8E5D0 40%,#EFEDE0);
    position:relative;
  }
  .sl-sec::before {
    content:''; position:absolute; inset:0; pointer-events:none;
    background:repeating-linear-gradient(-45deg,transparent,transparent 60px,rgba(46,125,50,.015) 60px,rgba(46,125,50,.015) 120px);
  }
  .sl-head { text-align:center; margin-bottom:64px; padding:0 24px; }
  .sl-wrap {
    overflow:hidden; position:relative;
    mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);
  }
  .sl-track { display:flex; gap:18px; width:max-content; animation:slideX 32s linear infinite; }
  @keyframes slideX { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  .sl-track:hover { animation-play-state:paused; }
  .sl-card {
    width:280px; height:210px; border-radius:22px; overflow:hidden; position:relative;
    flex-shrink:0; cursor:pointer;
    box-shadow:0 6px 28px rgba(0,0,0,.14), 0 0 0 1px rgba(255,255,255,.5);
    transition:transform .4s cubic-bezier(.4,0,.2,1), box-shadow .4s ease;
  }
  .sl-card:hover { transform:scale(1.06) translateY(-6px); box-shadow:0 28px 60px rgba(0,0,0,.25); }
  .sl-img { width:100%; height:100%; object-fit:cover; transition:transform .6s ease; }
  .sl-card:hover .sl-img { transform:scale(1.08); }
  .sl-ovr {
    position:absolute; inset:0;
    background:linear-gradient(to top,rgba(10,20,10,.9) 0%,rgba(10,20,10,.1) 55%,transparent);
    padding:16px; display:flex; flex-direction:column; justify-content:flex-end;
  }
  .sl-ttl { font-family:'Cormorant Garamond',serif; font-size:1rem; font-weight:700; color:#fff; margin-bottom:4px; }
  .sl-sub { font-size:.63rem; color:rgba(255,255,255,.65); font-family:'Plus Jakarta Sans',sans-serif; font-weight:400; }
  .sl-badge {
    position:absolute; top:12px; left:12px;
    background:linear-gradient(135deg,#0D2B0D,#2E7D32);
    border-radius:50px; padding:3px 11px;
    font-size:7.5px; font-weight:800; color:#fff; letter-spacing:2px; text-transform:uppercase;
    box-shadow:0 4px 12px rgba(46,125,50,.5);
  }

  /* ══════════ MISSION ══════════ */
  .ms-bg { background:#fff; position:relative; }
  .ms-bg::before {
    content:''; position:absolute; inset:0; pointer-events:none;
    background:repeating-linear-gradient(-45deg,transparent,transparent 60px,rgba(46,125,50,.006) 60px,rgba(46,125,50,.006) 120px);
  }
  .ms-grid { display:grid; grid-template-columns:1fr 1fr; gap:96px; align-items:center; }
  .ms-pt { display:flex; align-items:flex-start; gap:14px; margin-bottom:14px; }
  .ms-ck {
    width:22px; height:22px; border-radius:7px; flex-shrink:0;
    background:linear-gradient(135deg,#0D2B0D,#2E7D32);
    display:flex; align-items:center; justify-content:center;
    color:#fff; font-size:9px; font-weight:900;
    box-shadow:0 4px 12px rgba(46,125,50,.35); margin-top:2px;
  }
  .ms-pt-txt { font-size:.84rem; color:#2A3A2A; font-weight:500; line-height:1.75; }
  .ms-col { position:relative; height:540px; }
  .mc { position:absolute; border-radius:22px; overflow:hidden; box-shadow:0 24px 70px rgba(0,0,0,.14); }
  .mc img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
  .mc:hover img { transform:scale(1.05); }

  /* ══════════ DARK STATS ══════════ */
  .st-bg {
    background:linear-gradient(135deg,#071407 0%,#0D2B0D 35%,#1A1008 100%);
    position:relative; overflow:hidden; padding:96px 24px;
  }
  .st-mesh {
    position:absolute; inset:0; pointer-events:none;
    background:
      radial-gradient(ellipse at 10% 50%,rgba(46,125,50,.3),transparent 55%),
      radial-gradient(ellipse at 90% 30%,rgba(109,76,65,.22),transparent 55%),
      radial-gradient(ellipse at 50% 100%,rgba(46,125,50,.12),transparent 50%);
  }
  .st-grid-bg {
    position:absolute; inset:0; opacity:.025; pointer-events:none;
    background-image:
      repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 64px),
      repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 64px);
  }
  .st-inner { max-width:1240px; margin:0 auto; position:relative; z-index:2; }
  .st-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }
  .st-card {
    background:rgba(255,255,255,.055);
    border-radius:24px; padding:36px 22px; text-align:center;
    border:1px solid rgba(255,255,255,.07);
    backdrop-filter:blur(16px); transition:all .4s ease;
    position:relative; overflow:hidden;
  }
  .st-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:2px;
    background:linear-gradient(90deg,transparent,rgba(102,187,106,.6),transparent);
    opacity:0; transition:opacity .3s;
  }
  .st-card:hover { background:rgba(255,255,255,.09); transform:translateY(-8px); }
  .st-card:hover::before { opacity:1; }
  .st-ico { font-size:36px; display:block; margin-bottom:14px; }
  .st-num {
    font-family:'Cormorant Garamond',serif; font-size:3rem; font-weight:700;
    color:#fff; display:block; line-height:1;
  }
  .st-divider { width:28px; height:2px; border-radius:2px; background:linear-gradient(90deg,#66BB6A,#A1887F); margin:10px auto; }
  .st-lbl { font-size:.65rem; color:rgba(255,255,255,.55); font-weight:700; letter-spacing:.6px; text-transform:uppercase; }

  /* ══════════ GOALS ══════════ */
  .gl-bg { background:linear-gradient(160deg,#F5F4EC,#FAFAF7); }
  .gl-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
  .gl-card {
    background:#fff; border-radius:24px; padding:40px 30px;
    border:1px solid rgba(46,125,50,.07);
    box-shadow:0 2px 20px rgba(46,125,50,.05);
    transition:all .5s cubic-bezier(.175,.885,.32,1.275);
    position:relative; overflow:hidden;
  }
  .gl-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background:linear-gradient(90deg,#1B5E20,#66BB6A,#795548);
    transform:scaleX(0); transform-origin:left; transition:transform .4s ease;
  }
  .gl-card:hover { transform:translateY(-10px); box-shadow:0 32px 70px rgba(46,125,50,.14); }
  .gl-card:hover::before { transform:scaleX(1); }
  .gl-ico { font-size:44px; display:block; margin-bottom:18px; transition:transform .35s ease; }
  .gl-card:hover .gl-ico { transform:scale(1.15) rotate(-8deg); }
  .gl-ttl { font-family:'Cormorant Garamond',serif; font-size:1.1rem; font-weight:700; color:#0A140A; margin-bottom:12px; }
  .gl-desc { font-size:.78rem; color:#5A6A5A; line-height:1.8; font-family:'Plus Jakarta Sans',sans-serif; }

  /* ══════════ INTRO ══════════ */
  .in-bg { background:linear-gradient(155deg,#EFEDE0,#F5F4EC 55%,#ECE9D8); }
  .in-grid { display:grid; grid-template-columns:1fr 1fr; gap:96px; align-items:center; }
  .in-col { position:relative; height:460px; }

  /* ══════════ WORK ══════════ */
  .wk-bg { background:#fff; }
  .wk-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
  .wk-card {
    background:linear-gradient(145deg,#FAFAF7,#F6F5EE);
    border-radius:24px; padding:36px 28px;
    border:1px solid rgba(46,125,50,.07);
    box-shadow:0 2px 20px rgba(46,125,50,.04);
    transition:all .45s cubic-bezier(.175,.885,.32,1.275);
    position:relative; overflow:hidden;
  }
  .wk-card::after {
    content:''; position:absolute; bottom:0; left:0; right:0; height:2px;
    transform:scaleX(0); transform-origin:left; transition:transform .4s ease;
  }
  .wk-card:hover { transform:translateY(-8px); background:#fff; box-shadow:0 24px 60px rgba(46,125,50,.12); }
  .wk-card:hover::after { transform:scaleX(1); }
  .wk-ico-wrap {
    width:60px; height:60px; border-radius:18px; margin-bottom:20px;
    display:flex; align-items:center; justify-content:center; font-size:30px;
    border:1px solid; transition:transform .35s ease;
  }
  .wk-card:hover .wk-ico-wrap { transform:scale(1.1) rotate(-5deg); }
  .wk-ttl { font-family:'Cormorant Garamond',serif; font-size:1.05rem; font-weight:700; color:#0A140A; margin-bottom:10px; }
  .wk-desc { font-size:.77rem; color:#5A6A5A; line-height:1.8; font-family:'Plus Jakarta Sans',sans-serif; }

  /* ══════════ CTA ══════════ */
  .cta-sec {
    padding:110px 24px;
    background:linear-gradient(160deg,#F2F0E8,#FAFAF7 50%,#EDE9D8);
    position:relative; overflow:hidden;
  }
  .cta-box {
    background:#fff; border-radius:32px; padding:80px 60px; text-align:center;
    box-shadow:0 24px 100px rgba(46,125,50,.12), 0 0 0 1px rgba(46,125,50,.06);
    position:relative; overflow:hidden; z-index:2; max-width:820px; margin:0 auto;
  }
  .cta-box::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background:linear-gradient(90deg,#071407,#1B5E20,#66BB6A,#A1887F,#66BB6A,#1B5E20,#071407);
    background-size:400% 100%; animation:barShift 5s linear infinite;
  }
  @keyframes barShift { 0%{background-position:0%} 100%{background-position:400%} }
  .cta-ttl {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(2.2rem,5vw,3.8rem); font-weight:700; color:#0A140A;
    letter-spacing:-1px; line-height:1.05; margin-bottom:16px;
  }
  .cta-ttl em {
    font-style:italic;
    background:linear-gradient(135deg,#0D2B0D,#795548);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  }
  .cta-sub { font-size:.94rem; color:#5A6A5A; margin-bottom:40px; line-height:1.85; max-width:520px; margin-left:auto; margin-right:auto; font-family:'Plus Jakarta Sans',sans-serif; }
  .cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }

  /* ══════════ BUTTONS ══════════ */
  .btn {
    display:inline-flex; align-items:center; gap:8px; cursor:pointer;
    font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:.88rem;
    letter-spacing:.3px; text-decoration:none; transition:all .35s ease; border:none;
  }
  .btn-green {
    background:linear-gradient(135deg,#071407,#1B5E20 50%,#2E7D32);
    color:#fff; padding:15px 34px; border-radius:14px;
    box-shadow:0 8px 28px rgba(13,43,13,.4), inset 0 1px 0 rgba(255,255,255,.12);
  }
  .btn-green:hover { transform:translateY(-4px); box-shadow:0 18px 48px rgba(13,43,13,.5); }
  .btn-brown {
    background:transparent; color:#6D4C41;
    border:1.5px solid rgba(109,76,65,.4); padding:14px 30px; border-radius:14px;
  }
  .btn-brown:hover { background:#6D4C41; color:#fff; border-color:#6D4C41; transform:translateY(-4px); box-shadow:0 10px 28px rgba(109,76,65,.35); }

  /* ══════════ RESPONSIVE ══════════ */
  @media(max-width:1100px) {
    .hero { grid-template-columns:1fr; }
    .hero-img { height:60vh; min-height:380px; }
    .hero-text { padding:64px 36px; }
    .ms-grid,.in-grid { grid-template-columns:1fr; }
    .ms-col,.in-col { height:340px; }
    .gl-grid { grid-template-columns:1fr 1fr; }
    .wk-grid { grid-template-columns:1fr 1fr; }
    .st-grid { grid-template-columns:1fr 1fr; }
  }
  @media(max-width:768px) {
    .sec,.sl-sec,.st-bg,.cta-sec { padding:72px 18px; }
    .gl-grid,.wk-grid { grid-template-columns:1fr; }
    .cta-box { padding:52px 24px; }
    .cta-btns { flex-direction:column; align-items:center; }
    .btn { width:100%; max-width:290px; justify-content:center; }
    .hero-text { padding:44px 20px; }
    .h-btns { flex-direction:column; align-items:flex-start; }
    .loader-glass { padding:48px 36px; min-width:280px; }
    .loader-brand { font-size:1.7rem; }
  }
`;

/* ══════════════════════════════════════
   COMPONENT
══════════════════════════════════════ */
const MannatiFoundation = () => {
  const [phase,     setPhase]     = useState('logo');
  const [logoOut,   setLogoOut]   = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop,   setShowTop]   = useState(false);
  const [pct,       setPct]       = useState(0);

  /* Loader sequence */
  useEffect(() => {
    let n = 0;
    const timer = setInterval(() => {
      n = Math.min(n + Math.random() * 8 + 2, 100);
      setPct(Math.round(n));
      if (n >= 100) clearInterval(timer);
    }, 80);

    const t1 = setTimeout(() => setLogoOut(true),  2200);
    const t2 = setTimeout(() => setPhase('reveal'), 2800);
    const t3 = setTimeout(() => setPhase('done'),   3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearInterval(timer); };
  }, []);

  /* Scroll tracking */
  useEffect(() => {
    const fn = () => {
      const top   = window.pageYOffset;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? (top / total) * 100 : 0);
      setShowTop(top > 500);
    };
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* Leaf particles data */
  const leaves = ['🍃','🌿','🌱','🍀','🌾','🍂'];
  const leafParticles = Array.from({ length:14 }, (_,i) => ({
    id:i, emoji:leaves[i % leaves.length],
    left:`${5 + (i * 6.7) % 90}%`,
    delay:`${(i * 0.8) % 8}s`,
    duration:`${8 + (i * 1.3) % 7}s`,
    size:`${12 + (i * 2.1) % 12}px`,
  }));

  const showLoader = phase !== 'done';

  return (
    <>
      {/* GLOBAL CSS */}
      <style>{GLOBAL_CSS}</style>

      {/* ══ LOADER ══ */}
      {showLoader && (
        <div
          className={logoOut ? 'loader-wrap loader-exit' : 'loader-wrap'}
        >
          {/* pure blur backdrop — no solid bg color */}
          <div className="loader-backdrop" />
          <div className="loader-noise" />
          {/* animated blobs */}
          <div className="loader-bg-blob-1" />
          <div className="loader-bg-blob-2" />
          <div className="loader-bg-blob-3" />

          {/* floating leaf particles */}
          {leafParticles.map(lp => (
            <div
              key={lp.id}
              className="leaf-particle"
              style={{
                left:lp.left,
                bottom:'-30px',
                fontSize:lp.size,
                animationDelay:lp.delay,
                animationDuration:lp.duration,
              }}
            >
              {lp.emoji}
            </div>
          ))}

          {/* frosted glass card */}
          <div className="loader-glass">
            <div className="loader-ring" />
            <div className="loader-dots" />

            {/* brand text only — NO logo image */}
            <div style={{ marginBottom:28 }}>
              <div style={{
                width:64, height:64, borderRadius:20, margin:'0 auto 20px',
                background:'rgba(255,255,255,.08)',
                backdropFilter:'blur(12px)',
                border:'1px solid rgba(255,255,255,.15)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:28,
                boxShadow:'0 0 40px rgba(46,125,50,.4), inset 0 1px 0 rgba(255,255,255,.2)',
                animation:'fadeUpIn .8s ease .2s both',
              }}>
                🌿
              </div>
            </div>

            <div className="loader-brand">Mannati Foundation</div>
            <div className="loader-sub">NGO · Since 2025</div>
            <div className="loader-tagline">"Building Hope · Changing Lives"</div>

            <div className="loader-progress-wrap">
              <div className="loader-progress-fill" />
            </div>
            <div className="loader-pct">{pct}%</div>
          </div>

          <style>{`
            @keyframes fadeUpIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
          `}</style>
        </div>
      )}

      {/* ══ PAGE ══ */}
      <div
        className="page-wrap"
        style={{
          transition:'opacity .7s ease, transform .7s cubic-bezier(.76,0,.24,1)',
          opacity:    phase === 'logo' ? 0 : 1,
          transform:  phase === 'logo' ? 'translateY(24px)' : 'translateY(0)',
        }}
      >

        {/* ══ HERO ══ */}
        <section className="hero">
          <div className="hero-img">
            <img src="/Image/homehero1.webp" alt="Mannati Foundation" className="hero-img-main" />
            <div className="hero-overlay-1" />
            <div className="hero-overlay-2" />
            <div className="hero-grain" />
            <div className="hero-edge" />

           

            {/* stat pills */}
            <div className="spill" style={{ bottom:36, left:30 }}>
              <span className="spill-n">6+</span>
              <span className="spill-l">Cause Areas</span>
            </div>
            <div className="spill" style={{ top:36, right:30 }}>
              <span className="spill-n">100+</span>
              <span className="spill-l">Lives Impacted</span>
            </div>
          </div>

          {/* hero text */}
          <div className="hero-text">
            <div className="h-tag">
              <div className="h-tag-badge">
                <div className="h-tag-dot" />
                Mannati Foundation
              </div>
            </div>

            <h1 className="h-ttl">
              Building<br />
              <em>Hope,</em>
              Changing Lives
            </h1>

            <div className="h-rule">
              <div className="h-rule-line" />
              <div className="h-rule-dot" />
              <div className="h-rule-dash" />
            </div>

            <p className="h-body">
              Our foundation is dedicated to empowering communities, supporting education, healthcare, and spreading kindness where it's needed most — one life at a time.
            </p>

            <div className="h-btns">
              <a href="/getinvolved/donate"    className="btn-hero-primary"> Donate for a Cause</a>
              <a href="/getinvolved/volunteer" className="btn-hero-secondary"> Join as Volunteer</a>
            </div>

            <div className="h-trust">
              {[
                { icon:'✓', label:'Registered NGO' },
                { icon:'◎', label:'100% Transparent' },
                { icon:'♥', label:'Direct Impact' },
              ].map((t,i) => (
                <div key={i} className="h-trust-item">
                  <div className="h-trust-icon">{t.icon}</div>
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ SLIDER ══ */}
        <section className="sl-sec">
          <div className="sl-head">
            <div className="orn"><div className="ol ol-l"/><div className="od"/><div className="ol ol-r"/></div>
            <div className="chip"><div className="chip-pulse"/>Our Impact</div>
            <h2 className="sec-title">See Our Work <em>in Action</em></h2>
            <p className="sec-sub">Witness the transformative power of community support through our ongoing projects.</p>
          </div>
          <div className="sl-wrap">
            <div className="sl-track">
              {[...slideItems,...slideItems,...slideItems].map((item,i) => (
                <div key={i} className="sl-card">
                  <img src={item.image} alt={item.title} className="sl-img" />
                  <div className="sl-ovr">
                    <div className="sl-ttl">{item.title}</div>
                    <div className="sl-sub">{item.text}</div>
                  </div>
                  <div className="sl-badge">Live</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ MISSION ══ */}
        <section className="sec ms-bg">
          <div className="si">
            <div className="sh">
              <div className="orn"><div className="ol ol-l"/><div className="od"/><div className="ol ol-r"/></div>
              <div className="chip"><div className="chip-pulse"/>Our Mission</div>
              <h2 className="sec-title">Transforming Lives Through <em>Compassion</em></h2>
              <p className="sec-sub">Committed to sustainable change by addressing fundamental needs of education, healthcare, and community empowerment.</p>
            </div>
            <div className="ms-grid">
              <div>
                <p style={{ fontSize:'1rem', color:'#2A3A2A', lineHeight:1.9, marginBottom:30, fontWeight:500, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                  Our mission is to bridge the gap between privilege and need, creating pathways for underserved communities to access education, healthcare, and opportunities for growth.
                </p>
                <div style={{ marginBottom:36 }}>
                  {missionPoints.map((pt,i) => (
                    <div key={i} className="ms-pt">
                      <div className="ms-ck">✓</div>
                      <span className="ms-pt-txt">{pt}</span>
                    </div>
                  ))}
                </div>
                <a href="/about/mission" className="btn btn-green">Learn More About Our Mission </a>
              </div>
              <div className="ms-col">
                <div className="mc" style={{ width:295, height:215, top:0, left:0, border:'2.5px solid #66BB6A', transform:'rotate(-3.5deg)', zIndex:3 }}>
                  <img src="/Image/homedog2.webp" alt="Community" />
                </div>
                <div className="mc" style={{ width:265, height:195, bottom:60, right:0, border:'2.5px solid #A1887F', transform:'rotate(5deg)', zIndex:2 }}>
                  <img src="/Image/homefood2.jpeg" alt="Healthcare" />
                </div>
                <div className="mc" style={{ width:235, height:172, bottom:0, left:40, border:'2.5px solid #2E7D32', transform:'rotate(-2deg)', zIndex:1 }}>
                  <img src="/Image/homeplant1.jpg" alt="Environment" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ STATS ══ */}
        <div className="st-bg">
          <div className="st-mesh"/>
          <div className="st-grid-bg"/>
          <div className="st-inner">
            <div style={{ textAlign:'center', marginBottom:48 }}>
              <div className="chip" style={{ borderColor:'rgba(102,187,106,.25)', color:'rgba(102,187,106,.8)', background:'rgba(102,187,106,.08)' }}>
                <div className="chip-pulse" style={{ background:'#66BB6A' }}/>
                Our Numbers
              </div>
            </div>
            <div className="st-grid">
              {[
                { num:'10+',  label:'Lives Transformed', icon:'❤️' },
                { num:'5+',   label:'Communities Served', icon:'🌍' },
                { num:'100+', label:'Trees Planted', icon:'🌳' },
                { num:'100+', label:'Animals Rescued', icon:'🐾' },
              ].map((s,i) => (
                <div key={i} className="st-card">
                  <span className="st-ico">{s.icon}</span>
                  <span className="st-num">{s.num}</span>
                  <div className="st-divider"/>
                  <span className="st-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══ GOALS ══ */}
        <section className="sec gl-bg">
          <div className="si">
            <div className="sh">
              <div className="orn"><div className="ol ol-l"/><div className="od"/><div className="ol ol-r"/></div>
              <div className="chip"><div className="chip-pulse"/>Our Goals</div>
              <h2 className="sec-title">Building a <em>Better Tomorrow</em></h2>
              <p className="sec-sub">Strategic goals creating lasting impact through sustainable programs that address root causes of inequality.</p>
            </div>
            <div className="gl-grid">
              {goals.map((g,i) => (
                <div key={i} className="gl-card">
                  <span className="gl-ico">{g.icon}</span>
                  <div className="gl-ttl">{g.title}</div>
                  <p className="gl-desc">{g.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ QUICK INTRO ══ */}
        <section className="sec in-bg">
          <div className="si">
            <div className="in-grid">
              <div className="in-col">
                <div className="mc" style={{ width:278, height:205, top:0, left:0, border:'2.5px solid #A1887F', transform:'rotate(-5.5deg)', zIndex:3 }}>
                  <img src="/Image/homefood.jpg" alt="Food" />
                </div>
                <div className="mc" style={{ width:250, height:188, bottom:0, right:10, border:'2.5px solid #66BB6A', transform:'rotate(6deg)', zIndex:2 }}>
                  <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop" alt="Students" />
                </div>
              </div>
              <div>
                <div className="orn" style={{ justifyContent:'flex-start', marginBottom:10 }}>
                  <div className="ol ol-l"/><div className="od"/>
                </div>
                <div className="chip" style={{ marginBottom:18 }}><div className="chip-pulse"/>Who We Are</div>
                <h2 className="sec-title" style={{ textAlign:'left' }}>Quick <em>Intro</em></h2>
                <p style={{ fontSize:'.92rem', color:'#4A5A4A', lineHeight:1.9, marginBottom:18, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                  We are a non-profit organization devoted to creating meaningful change by providing education, healthcare, food, and empowerment opportunities to underserved communities. Our mission is rooted in compassion and equality.
                </p>
                <p style={{ fontSize:'.92rem', color:'#4A5A4A', lineHeight:1.9, marginBottom:36, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                  We work tirelessly to break cycles of poverty, promote self-reliance, and build stronger, more inclusive communities through collective action and sustainable programs.
                </p>
                <a href="/about" className="btn btn-green">Discover Our Story →</a>
              </div>
            </div>
          </div>
        </section>

        {/* ══ WORK AREAS ══ */}
        <section className="sec wk-bg">
          <div className="si">
            <div className="sh">
              <div className="orn"><div className="ol ol-l"/><div className="od"/><div className="ol ol-r"/></div>
              <div className="chip"><div className="chip-pulse"/>Our Work</div>
              <h2 className="sec-title">Our <em>Impact Areas</em></h2>
              <p className="sec-sub">Sustainable solutions addressing root causes of inequality, empowering communities to build their own futures.</p>
            </div>
            <div className="wk-grid">
              {workCards.map((card,i) => (
                <div key={i} className="wk-card" style={{ ['--card-color']: card.color }}>
                  <style>{`.wkc${i}::after{background:linear-gradient(90deg,${card.color},${card.color}44)}`}</style>
                  <div className={`wk-ico-wrap wkc${i}`} style={{ background:card.light, borderColor:`${card.color}20` }}>
                    {card.icon}
                  </div>
                  <div className="wk-ttl">{card.title}</div>
                  <p className="wk-desc">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ CTA ══ */}
        <section className="cta-sec">
          <div style={{ position:'absolute', left:'-80px', top:'50%', transform:'translateY(-50%)', width:340, height:340, borderRadius:'50%', background:'radial-gradient(circle,rgba(46,125,50,.07),transparent)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', right:'-80px', top:'50%', transform:'translateY(-50%)', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(109,76,65,.07),transparent)', pointerEvents:'none' }} />
          <div className="cta-box">
            <div style={{ marginBottom:24, fontSize:40 }}></div>
            <div className="chip" style={{ marginBottom:20 }}><div className="chip-pulse"/>Moving Forward</div>
            <h2 className="cta-ttl">Join Our <em>Mission</em></h2>

           <em className="cta-emphasis"><p className="cta-sub">
             No ATG or Tax Exemption Will Be Provided To Donors.
            </p></em>

            <p className="cta-sub">
              Every contribution, no matter how small, creates ripples of positive change. Together, we build a better tomorrow for communities across India.
            </p>
            <div className="cta-btns">
              <a href="/getinvolved/volunteer" className="btn btn-green"> Get Involved Today</a>
              <a href="/getinvolved/donate"    className="btn btn-brown"> Donate Now</a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default MannatiFoundation;