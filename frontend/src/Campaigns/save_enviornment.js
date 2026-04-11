import React, { useState, useEffect, useRef } from 'react';

const SaveEnvironmentPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [buttonClicks, setButtonClicks] = useState({});
  const [visibleCards, setVisibleCards] = useState({});
  const [counters, setCounters] = useState({ trees: 0, co2: 0, campaigns: 0 });
  const [countersStarted, setCountersStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
      setShowBackToTop(scrollTop > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!statsRef.current || countersStarted) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setCountersStarted(true); animateCounters(); }
    }, { threshold: 0.3 });
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [countersStarted]);

  const animateCounters = () => {
    const targets = { trees: 1000, co2: 10000, campaigns: 5 };
    const steps = 60; let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setCounters({ trees: Math.floor(eased * targets.trees), co2: Math.floor(eased * targets.co2), campaigns: Math.floor(eased * targets.campaigns) });
      if (step >= steps) clearInterval(timer);
    }, 2000 / steps);
  };

  useEffect(() => {
    const cards = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setVisibleCards(prev => ({ ...prev, [e.target.dataset.reveal]: true })); });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    cards.forEach(c => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const handleButtonClick = (id) => {
    setButtonClicks(prev => ({ ...prev, [id]: true }));
    setTimeout(() => setButtonClicks(prev => ({ ...prev, [id]: false })), 2000);
  };

  const campaignData = [
    { id: 1, image: "/Image/plant3.webp", badge: "Active", badgeColor: "#16a34a", title: "Forest Conservation Initiative", description: "Protecting ancient forests and planting new trees to combat deforestation. Every tree planted helps restore biodiversity and reduce carbon emissions.", progress: 75 },
    { id: 2, image: "/Image/ganga.webp", badge: "Urgent", badgeColor: "#dc2626", title: "Ganga Cleanup Project", description: "Removing plastic waste from our oceans and preventing marine pollution. Join us in protecting marine life and preserving ocean ecosystems.", progress: 45 },
    { id: 3, image: "/Image/Rewnable.jpg", badge: "New", badgeColor: "#2563eb", title: "Renewable Energy Transition", description: "Supporting communities in adopting solar and wind energy solutions. Help us build a sustainable future powered by clean energy.", progress: 30 },
    { id: 4, image: "/Image/plant4.webp", badge: "Featured", badgeColor: "#ea580c", title: "Wildlife Protection Program", description: "Safeguarding endangered species and their natural habitats. Your support helps protect biodiversity and preserve wildlife for future generations.", progress: 60 },
    { id: 5, image: "/Image/plant3.webp", badge: "Growing", badgeColor: "#15803d", title: "Sustainable Agriculture", description: "Promoting eco-friendly farming practices and supporting local farmers. Together we can create sustainable food systems that protect our environment.", progress: 85 },
    { id: 6, image: "/Image/plant4.webp", badge: "Critical", badgeColor: "#b91c1c", title: "Climate Action Network", description: "Building awareness and taking action against climate change. Join our global network of activists working towards a carbon-neutral future.", progress: 55 },
  ];

  const impactData = [
    { icon: "🌳", title: "Carbon Reduction", stat: "1M kg", description: "CO₂ removed from the atmosphere, equivalent to taking 260 cars off the road for a year." },
    { icon: "🌊", title: "Ocean Conservation", stat: "20 Tons", description: "Of plastic waste removed from oceans and waterways, protecting marine life and ecosystems." },
    { icon: "🦋", title: "Biodiversity", stat: "5 Species", description: "Endangered species protected and over 10,000 acres of critical habitat restored." },
    { icon: "⚡", title: "Clean Energy", stat: "10 Cities", description: "Communities transitioned to renewable energy, reducing fossil fuel dependency." },
  ];

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: '#f0fdf4', color: '#1a2e1a', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        

      

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 45%, #bbf7d0 100%);
          display: flex; align-items: center; justify-content: center;
          text-align: center; padding: 60px 20px;
          position: relative; overflow: hidden;
        }
        .hero::before {
          content: ''; position: absolute; inset: 0;
          background:
            radial-gradient(circle at 15% 80%, #86efac33 0%, transparent 50%),
            radial-gradient(circle at 85% 20%, #4ade8033 0%, transparent 50%);
          pointer-events: none;
        }

        .orb {
          position: absolute; border-radius: 50%;
          background: radial-gradient(circle, #4ade8044, #16a34a11);
          animation: floatOrb 7s ease-in-out infinite; pointer-events: none;
        }
        @keyframes floatOrb {
          0%,100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-18px) scale(1.04); }
        }

        .hero-inner { position: relative; z-index: 10; max-width: 720px; margin: 0 auto; width: 100%; }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #fff; color: #16a34a;
          padding: 7px 18px; border-radius: 50px;
          font-weight: 700; font-size: 11px; letter-spacing: 2px;
          text-transform: uppercase; margin-bottom: 22px;
          border: 2px solid #bbf7d0; box-shadow: 0 3px 14px #16a34a1a;
          animation: fadeDown 0.7s ease both;
        }

        .hero-title {
          font-size: clamp(2.2rem, 6.5vw, 4.2rem);
          font-weight: 900; line-height: 1.0; letter-spacing: -2px;
          background: linear-gradient(135deg, #14532d, #16a34a, #22c55e, #4ade80);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          margin-bottom: 16px;
          animation: fadeUp 0.7s ease 0.2s both;
        }

        .hero-sub {
          font-size: clamp(0.85rem, 1.8vw, 1rem);
          color: #4b6b4b; line-height: 1.7; max-width: 500px;
          margin: 0 auto 40px; font-weight: 400;
          animation: fadeUp 0.7s ease 0.35s both;
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px; max-width: 580px; margin: 0 auto;
          animation: fadeUp 0.7s ease 0.5s both;
        }

        .stat-card {
          background: #fff; border: 2px solid #dcfce7;
          border-radius: 16px; padding: 18px 12px; text-align: center;
          box-shadow: 0 3px 14px #16a34a0d;
          transition: all 0.3s ease; position: relative; overflow: hidden;
        }
        .stat-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #16a34a, #4ade80);
        }
        .stat-card:hover { transform: translateY(-5px); box-shadow: 0 10px 28px #16a34a1e; border-color: #86efac; }
        .stat-num { font-size: 1.55rem; font-weight: 900; color: #16a34a; line-height: 1; }
        .stat-label { font-size: 0.7rem; color: #4b6b4b; font-weight: 600; margin-top: 5px; }

        /* ── Shared section ── */
        .section { padding: 72px 20px; }
        .section-inner { max-width: 1180px; margin: 0 auto; }

        .section-head { text-align: center; margin-bottom: 48px; }

        .leaf-divider {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; margin-bottom: 10px;
        }
        .leaf-line { height: 2px; width: 44px; }
        .leaf-line-l { background: linear-gradient(90deg, transparent, #86efac); }
        .leaf-line-r { background: linear-gradient(90deg, #86efac, transparent); }
        .leaf-icon { font-size: 15px; }

        .section-label {
          display: inline-block; background: #dcfce7; color: #16a34a;
          padding: 4px 13px; border-radius: 50px; font-size: 10px;
          font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
          margin-bottom: 10px; border: 1px solid #bbf7d0;
        }

        .section-title {
          font-size: clamp(1.35rem, 3.5vw, 2.1rem);
          font-weight: 900; color: #15803d; margin-bottom: 10px;
          letter-spacing: -0.5px; line-height: 1.25;
        }

        .section-sub {
          font-size: clamp(0.8rem, 1.6vw, 0.9rem);
          color: #4b6b4b; max-width: 500px; margin: 0 auto; line-height: 1.65;
        }

        /* ── Campaign ── */
        .campaigns-bg { background: linear-gradient(180deg, #f0fdf4, #fff); }

        .campaigns-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
          gap: 20px;
        }

        .campaign-card {
          background: #fff; border-radius: 20px; overflow: hidden;
          border: 1.5px solid #dcfce7;
          box-shadow: 0 3px 16px #16a34a0a;
          display: flex; flex-direction: column;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0; transform: translateY(32px);
        }
        .campaign-card.visible { opacity: 1; transform: translateY(0); }
        .campaign-card:hover {
          transform: translateY(-8px) scale(1.008);
          box-shadow: 0 18px 44px #16a34a1e;
          border-color: #86efac;
        }

        .card-img-wrap { position: relative; overflow: hidden; }
        .card-img {
          width: 100%; height: 185px; object-fit: cover; object-position: top;
          transition: transform 0.5s ease; display: block;
        }
        .campaign-card:hover .card-img { transform: scale(1.06); }

        .card-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, #052e1640 0%, transparent 55%);
        }

        .card-badge {
          position: absolute; top: 10px; left: 10px;
          padding: 3px 10px; border-radius: 50px;
          font-size: 9px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; color: #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,0.18);
        }

        .card-body { padding: 20px; flex: 1; display: flex; flex-direction: column; }

        .card-title {
          font-size: 0.95rem; font-weight: 800; color: #15803d;
          margin-bottom: 7px; line-height: 1.35;
        }

        .card-desc {
          font-size: 0.78rem; color: #4b6b4b; line-height: 1.65;
          flex: 1; margin-bottom: 16px;
        }

        .progress-wrap { margin-bottom: 16px; }
        .progress-header { display: flex; justify-content: space-between; margin-bottom: 6px; }
        .progress-label { font-size: 0.7rem; font-weight: 600; color: #4b6b4b; }
        .progress-pct { font-size: 0.75rem; font-weight: 800; color: #16a34a; }
        .progress-track { height: 6px; background: #dcfce7; border-radius: 100px; overflow: hidden; }
        .progress-fill {
          height: 100%; border-radius: 100px;
          background: linear-gradient(90deg, #15803d, #22c55e, #4ade80);
          transition: width 1.5s cubic-bezier(0.25, 1, 0.5, 1);
          position: relative;
        }
        .progress-fill::after {
          content: ''; position: absolute; right: -1px; top: 50%;
          transform: translateY(-50%);
          width: 11px; height: 11px; border-radius: 50%;
          background: #16a34a; border: 2px solid #fff;
          box-shadow: 0 0 5px #16a34a88;
        }

        .card-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

        .btn-donate {
          background: linear-gradient(135deg, #16a34a, #15803d);
          color: #fff; border: none; padding: 10px 12px;
          border-radius: 11px; font-weight: 700; font-size: 0.76rem;
          cursor: pointer; transition: all 0.3s ease;
          box-shadow: 0 3px 10px #16a34a33;
        }
        .btn-donate:hover { transform: translateY(-2px); box-shadow: 0 6px 18px #16a34a44; background: linear-gradient(135deg, #15803d, #14532d); }

        .btn-learn {
          background: transparent; color: #16a34a;
          border: 1.5px solid #16a34a; padding: 10px 12px;
          border-radius: 11px; font-weight: 700; font-size: 0.76rem;
          cursor: pointer; transition: all 0.3s ease;
        }
        .btn-learn:hover { background: #16a34a; color: #fff; transform: translateY(-2px); }

        /* ── Impact ── */
        .impact-bg {
          background: linear-gradient(135deg, #dcfce7, #f0fdf4, #dcfce7);
          position: relative;
        }
        .impact-bg::before {
          content: ''; position: absolute; inset: 0;
          background: repeating-linear-gradient(
            -45deg, transparent, transparent 34px,
            #16a34a06 34px, #16a34a06 68px
          ); pointer-events: none;
        }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px; position: relative;
        }

        .impact-card {
          background: #fff; border-radius: 20px; padding: 26px 18px;
          text-align: center; border: 1.5px solid #dcfce7;
          box-shadow: 0 3px 14px #16a34a0a;
          transition: all 0.4s ease;
          opacity: 0; transform: translateY(26px);
        }
        .impact-card.visible { opacity: 1; transform: translateY(0); }
        .impact-card:hover { transform: translateY(-8px); box-shadow: 0 16px 36px #16a34a1e; border-color: #86efac; }

        .impact-icon {
          width: 54px; height: 54px; border-radius: 16px;
          background: linear-gradient(135deg, #dcfce7, #bbf7d0);
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; margin: 0 auto 12px;
          border: 1.5px solid #86efac;
          transition: transform 0.3s ease;
        }
        .impact-card:hover .impact-icon { transform: scale(1.1) rotate(-5deg); }

        .impact-stat { font-size: 1.35rem; font-weight: 900; color: #16a34a; margin-bottom: 4px; }
        .impact-title { font-size: 0.8rem; font-weight: 800; color: #15803d; margin-bottom: 7px; }
        .impact-desc { font-size: 0.74rem; color: #4b6b4b; line-height: 1.6; }

        /* ── CTA ── */
        .cta-section {
          padding: 80px 20px;
          background: linear-gradient(135deg, #14532d 0%, #15803d 45%, #16a34a 80%, #22c55e 100%);
          text-align: center; position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }

        .cta-ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.09);
          animation: pulseCta 4s ease-in-out infinite;
        }
        @keyframes pulseCta {
          0%,100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.04); opacity: 0.8; }
        }

        .cta-inner { position: relative; z-index: 10; max-width: 650px; margin: 0 auto; }

        .cta-label {
          display: inline-block; background: rgba(255,255,255,0.12);
          color: #bbf7d0; padding: 5px 16px; border-radius: 50px;
          font-size: 10px; font-weight: 700; letter-spacing: 2.5px;
          text-transform: uppercase; margin-bottom: 16px;
          border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(8px);
        }

        .cta-title {
          font-size: clamp(1.5rem, 4vw, 2.6rem);
          font-weight: 900; color: #fff; margin-bottom: 14px;
          letter-spacing: -0.8px; line-height: 1.15;
        }

        .cta-sub {
          font-size: clamp(0.8rem, 1.6vw, 0.95rem);
          color: #bbf7d0; max-width: 520px;
          margin: 0 auto 40px; line-height: 1.7;
        }

        .cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

        .cta-btn-primary {
          background: #fff; color: #16a34a; border: none;
          padding: 13px 32px; border-radius: 100px;
          font-weight: 800; font-size: 0.88rem; cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 22px rgba(0,0,0,0.12);
        }
        .cta-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.22); background: #f0fdf4; }

        .cta-btn-secondary {
          background: transparent; color: #fff;
          border: 2px solid rgba(255,255,255,0.45);
          padding: 13px 32px; border-radius: 100px;
          font-weight: 700; font-size: 0.88rem; cursor: pointer;
          transition: all 0.3s ease; backdrop-filter: blur(8px);
        }
        .cta-btn-secondary:hover { background: rgba(255,255,255,0.12); border-color: #fff; transform: translateY(-3px); }

        /* ── Animations ── */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .impact-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .section { padding: 56px 16px; }
          .campaigns-grid { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
          .orb { display: none; }
          .hero-title { letter-spacing: -1px; }
        }
        @media (max-width: 600px) {
          .campaigns-grid { grid-template-columns: 1fr; }
          .stats-row { grid-template-columns: 1fr; max-width: 260px; }
          .impact-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .card-btns { grid-template-columns: 1fr; }
          .cta-btns { flex-direction: column; align-items: center; }
          .cta-btn-primary, .cta-btn-secondary { width: 100%; max-width: 280px; text-align: center; }
        }
        @media (max-width: 400px) {
          .impact-grid { grid-template-columns: 1fr; }
          .hero { padding: 48px 14px; }
        }
      `}</style>

      

     

      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="orb" style={{ width: 260, height: 260, top: '8%', left: '-4%', animationDelay: '0s' }} />
        <div className="orb" style={{ width: 170, height: 170, bottom: '12%', right: '-2%', animationDelay: '2s' }} />
        <div className="orb" style={{ width: 110, height: 110, top: '55%', left: '8%', animationDelay: '4s' }} />
        <div className="orb" style={{ width: 85, height: 85, top: '18%', right: '12%', animationDelay: '1s' }} />

        <div className="hero-inner">
          <div className="hero-badge">🌱 Environmental Action</div>
          <h1 className="hero-title">Save Our<br />Planet</h1>
          <p className="hero-sub">
            Join our mission to protect and preserve the environment for future generations.
            Together, we can make a lasting impact on climate change and conservation.
          </p>

          <div className="stats-row" ref={statsRef}>
            <div className="stat-card">
              <div className="stat-num">{counters.trees.toLocaleString()}K+</div>
              <div className="stat-label">🌳 Trees Planted</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{counters.co2.toLocaleString()}K</div>
              <div className="stat-label">💨 CO₂ Reduced (kg)</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{counters.campaigns}</div>
              <div className="stat-label">🚀 Active Campaigns</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CAMPAIGNS ─── */}
      <section className="section campaigns-bg">
        <div className="section-inner">
          <div className="section-head">
            <div className="leaf-divider">
              <div className="leaf-line leaf-line-l" />
              <span className="leaf-icon">🌿</span>
              <div className="leaf-line leaf-line-r" />
            </div>
            <span className="section-label">Our Campaigns</span>
            <h2 className="section-title">Active Environmental Campaigns</h2>
            <p className="section-sub">
              Discover our ongoing environmental initiatives and join the movement to create positive change for our planet.
            </p>
          </div>

          <div className="campaigns-grid">
            {campaignData.map((campaign, idx) => (
              <div
                key={campaign.id}
                className={`campaign-card ${visibleCards[`camp-${campaign.id}`] ? 'visible' : ''}`}
                data-reveal={`camp-${campaign.id}`}
                style={{ transitionDelay: `${(idx % 3) * 0.08}s` }}
              >
                <div className="card-img-wrap">
                  <img src={campaign.image} alt={campaign.title} className="card-img" />
                  <div className="card-img-overlay" />
                  <span className="card-badge" style={{ background: campaign.badgeColor }}>{campaign.badge}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{campaign.title}</h3>
                  <p className="card-desc">{campaign.description}</p>
                  <div className="progress-wrap">
                    <div className="progress-header">
                      <span className="progress-label">Campaign Progress</span>
                      <span className="progress-pct">{campaign.progress}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${campaign.progress}%` }} />
                    </div>
                  </div>
                  <div className="card-btns">
                    <button
                      className="btn-donate"
                      onClick={() => { handleButtonClick(`donate-${campaign.id}`); window.open('/getinvolved/donate', '_blank'); }}
                    >
                      {buttonClicks[`donate-${campaign.id}`] ? '⏳ Opening...' : '💚 Donate Now'}
                    </button>
                    <button className="btn-learn" onClick={() => window.open('/about', '_blank')}>
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── IMPACT ─── */}
      <section className="section impact-bg">
        <div className="section-inner">
          <div className="section-head">
            <div className="leaf-divider">
              <div className="leaf-line leaf-line-l" />
              <span className="leaf-icon">🌍</span>
              <div className="leaf-line leaf-line-r" />
            </div>
            <span className="section-label">Real Impact</span>
            <h2 className="section-title">Our Environmental Impact</h2>
            <p className="section-sub">
              See how our campaigns are making a real difference in protecting and restoring our planet's ecosystems.
            </p>
          </div>

          <div className="impact-grid">
            {impactData.map((impact, index) => (
              <div
                key={index}
                className={`impact-card ${visibleCards[`impact-${index}`] ? 'visible' : ''}`}
                data-reveal={`impact-${index}`}
                style={{ transitionDelay: `${index * 0.12}s` }}
              >
                <div className="impact-icon">{impact.icon}</div>
                <div className="impact-stat">{impact.stat}</div>
                <div className="impact-title">{impact.title}</div>
                <p className="impact-desc">{impact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta-section">
        <div className="cta-ring" style={{ width: 240, height: 240, top: '-60px', left: '-60px' }} />
        <div className="cta-ring" style={{ width: 380, height: 380, bottom: '-110px', right: '-70px', animationDelay: '2s' }} />
        <div className="cta-ring" style={{ width: 160, height: 160, top: '25%', right: '8%', animationDelay: '1s' }} />

        <div className="cta-inner">
          <span className="cta-label">🌱 Take Action Now</span>
          <h2 className="cta-title">Join the Environmental Movement</h2>
          <p className="cta-sub">
            Every action counts in the fight against climate change. Whether you donate, volunteer, or spread awareness,
            you can make a meaningful difference in protecting our planet.
          </p>
          <div className="cta-btns">
            <button className="cta-btn-primary" onClick={() => window.open('/getinvolved/donate', '_blank')}>
              💚 Start Supporting Today
            </button>
            <button className="cta-btn-secondary" onClick={() => window.open('/Get_Involved/volunteer.html', '_blank')}>
              🤝 Become a Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SaveEnvironmentPage;