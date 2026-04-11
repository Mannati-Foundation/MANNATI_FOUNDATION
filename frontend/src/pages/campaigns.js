import React, { useState, useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const campaigns = [
  { id: 1, title: "Education for All Initiative", category: "Education", icon: "📚", color: "#1565C0", light: "#E3F2FD", image: "/Image/education1.webp", description: "Building schools and providing educational resources in underserved communities to ensure every child has access to quality education.", raised: 48000, goal: 75000 },
  { id: 2, title: "Mobile Health Clinics", category: "Healthcare", icon: "🏥", color: "#B71C1C", light: "#FFEBEE", image: "/Image/doctor1.webp", description: "Bringing essential healthcare services to remote areas through fully equipped mobile medical units and trained staff.", raised: 62000, goal: 90000 },
  { id: 3, title: "Reforestation Project", category: "Environment", icon: "🌳", color: "#1B5E20", light: "#E8F5E9", image: "/Image/plant4.webp", description: "Planting native trees and restoring degraded forest areas to combat climate change and preserve biodiversity.", raised: 31000, goal: 50000 },
  { id: 4, title: "Animal Rescue & Care", category: "Animal Welfare", icon: "🐾", color: "#4A148C", light: "#F3E5F5", image: "/Image/dog1.webp", description: "Rescuing, rehabilitating, and providing medical care for abandoned and injured animals while promoting adoption.", raised: 19000, goal: 40000 },
  { id: 5, title: "Disaster Relief Fund", category: "Emergency Aid", icon: "🆘", color: "#E65100", light: "#FFF3E0", image: "/Image/Didaster.webp", description: "Providing immediate emergency assistance including food, shelter, and medical aid to communities affected by natural disasters.", raised: 85000, goal: 100000 },
  { id: 6, title: "Women's Empowerment", category: "Social Impact", icon: "💪", color: "#880E4F", light: "#FCE4EC", image: "/Image/women.png", description: "Supporting women entrepreneurs through skills training, microfinance, and mentorship programs to achieve economic independence.", raised: 27000, goal: 60000 },
];

const stories = [
  { quote: "Thanks to the Clean Water campaign, our village now has access to safe drinking water. Our children are healthier and can focus on their education instead of walking miles for water.", author: "Maria Santos", role: "Village Representative, Guatemala", initials: "MS", color: "#388E3C" },
  { quote: "The mobile health clinic saved my daughter's life. When she fell critically ill, the medical team was there within hours. We are forever grateful for this life-changing program.", author: "James Okonkwo", role: "Father, Nigeria", initials: "JO", color: "#795548" },
  { quote: "Through the women's empowerment program, I learned new skills and started my own business. Now I can provide for my family and employ other women in my community.", author: "Priya Sharma", role: "Entrepreneur, India", initials: "PS", color: "#2E7D32" },
];

const globalStats = [
  { num: "50+", label: "Campaigns", icon: "🚀" },
  { num: "1.2M", label: "Lives Impacted", icon: "❤️" },
  { num: "80+", label: "Countries", icon: "🌍" },
  { num: "$5M+", label: "Funds Raised", icon: "💰" },
];

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
const Campaigns = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Education', 'Healthcare', 'Environment', 'Animal Welfare', 'Emergency Aid', 'Social Impact'];
  const filtered = activeFilter === 'All' ? campaigns : campaigns.filter(c => c.category === activeFilter);

  useEffect(() => {
    const onScroll = () => {
      const top = window.pageYOffset;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(top);
      setScrollPct((top / total) * 100);
      setShowTop(top > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) setVisible(p => ({ ...p, [e.target.dataset.reveal]: true }));
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [filtered]);

  const fmt = n => n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n}`;
  const pct = (r, g) => Math.round((r / g) * 100);

  return (
    <div style={{ fontFamily: "'Sora', 'Outfit', sans-serif", background: '#F8FAF8', color: '#1C2B1C', overflowX: 'hidden', minHeight: '100vh' }}>

      {/* ══════════ GLOBAL STYLES ══════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }


        /* ── Back to top ── */
        .btt {
          position: fixed; bottom: 24px; right: 24px; z-index: 999;
          width: 44px; height: 44px; border-radius: 14px;
          background: linear-gradient(135deg, #2E7D32, #66BB6A);
          color: #fff; border: none; cursor: pointer; font-size: 18px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 24px rgba(46,125,50,0.45);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .btt:hover { transform: translateY(-4px) scale(1.08); box-shadow: 0 12px 32px rgba(46,125,50,0.55); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh; position: relative; overflow: hidden;
          display: flex; flex-direction: column; justify-content: center;
          background: linear-gradient(160deg, #F0F7F0 0%, #E8F5E9 35%, #FFF8E1 70%, #F5F5F5 100%);
        }

        /* Geometric decorations */
        .hero-geo {
          position: absolute; pointer-events: none;
          border-radius: 50%; mix-blend-mode: multiply;
        }
        .hero-leaf {
          position: absolute; pointer-events: none;
          animation: leafSway 6s ease-in-out infinite;
          opacity: 0.12;
          font-size: 80px; line-height: 1;
          user-select: none;
        }
        @keyframes leafSway {
          0%,100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(5deg) scale(1.05); }
        }
        @keyframes floatUp {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        .hero-content {
          position: relative; z-index: 10;
          max-width: 1240px; margin: 0 auto;
          padding: 100px 32px 80px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 64px; align-items: center;
        }

        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(46,125,50,0.1); color: #2E7D32;
          padding: 7px 18px; border-radius: 50px;
          font-size: 11px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; margin-bottom: 24px;
          border: 1.5px solid rgba(46,125,50,0.2);
          width: fit-content;
          animation: fadeInUp 0.7s ease both;
        }

        .hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.6rem, 5.5vw, 5rem);
          font-weight: 900; line-height: 1.05; letter-spacing: -1px;
          color: #1C2B1C; margin-bottom: 20px;
          animation: fadeInUp 0.7s ease 0.15s both;
        }
        .hero-title em {
          font-style: italic;
          background: linear-gradient(135deg, #2E7D32, #66BB6A, #795548);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        .hero-desc {
          font-size: clamp(0.88rem, 1.5vw, 1rem);
          color: #4A5E4A; line-height: 1.8; margin-bottom: 36px;
          animation: fadeInUp 0.7s ease 0.3s both;
        }

        .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; animation: fadeInUp 0.7s ease 0.45s both; }

        /* Right side — featured card */
        .hero-featured {
          background: #fff; border-radius: 28px; overflow: hidden;
          box-shadow: 0 32px 80px rgba(46,125,50,0.14), 0 0 0 1px rgba(46,125,50,0.07);
          animation: fadeInRight 0.9s ease 0.3s both;
          position: relative;
        }
        @keyframes fadeInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }

        .hero-featured-img {
          width: 100%; height: 260px; object-fit: cover; object-position: top; display: block;
        }
        .hero-featured-body { padding: 28px; }
        .hero-featured-label {
          display: inline-flex; align-items: center; gap: 6px;
          background: #388E3C; color: #fff; padding: 5px 14px;
          border-radius: 50px; font-size: 10px; font-weight: 700;
          letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 14px;
        }
        .hero-featured-title { font-size: 1.1rem; font-weight: 800; color: #1C2B1C; margin-bottom: 10px; line-height: 1.3; }
        .hero-featured-desc { font-size: 0.8rem; color: #5E6E5E; line-height: 1.65; margin-bottom: 18px; }
        .hero-prog-track { height: 8px; background: #E8F5E9; border-radius: 50px; overflow: hidden; margin-bottom: 8px; }
        .hero-prog-fill {
          height: 100%; width: 73%; border-radius: 50px;
          background: linear-gradient(90deg, #2E7D32, #66BB6A);
          position: relative;
        }
        .hero-prog-fill::after {
          content: ''; position: absolute; right: -1px; top: 50%; transform: translateY(-50%);
          width: 14px; height: 14px; border-radius: 50%;
          background: #388E3C; border: 3px solid #fff;
          box-shadow: 0 0 8px rgba(56,142,60,0.6);
        }
        .hero-prog-meta { display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; }
        .hero-prog-raised { color: #388E3C; }
        .hero-prog-goal { color: #9E9E9E; }

        /* Floating stat pills on hero right */
        .hero-pill {
          position: absolute;
          background: #fff; border-radius: 16px; padding: 10px 16px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
          display: flex; align-items: center; gap: 10px;
          border: 1.5px solid rgba(46,125,50,0.1);
          animation: floatUp 4s ease-in-out infinite;
          z-index: 5;
          white-space: nowrap;
        }
        .pill-icon { font-size: 20px; }
        .pill-num { font-size: 0.95rem; font-weight: 800; color: #1C2B1C; }
        .pill-lbl { font-size: 0.65rem; color: #6E6E6E; font-weight: 500; }

        /* Stats row */
        .stats-row {
          background: linear-gradient(135deg, #2E7D32, #388E3C 40%, #795548 100%);
          padding: 0; position: relative; overflow: hidden;
        }
        .stats-row::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M0 20 L20 0 L40 20 L20 40Z'/%3E%3C/g%3E%3C/svg%3E");
        }
        .stats-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 32px;
          display: grid; grid-template-columns: repeat(4,1fr);
          position: relative; z-index: 2;
        }
        .stat-item {
          padding: 36px 20px; text-align: center; position: relative;
          transition: background 0.3s ease;
        }
        .stat-item:not(:last-child)::after {
          content: ''; position: absolute; right: 0; top: 25%; bottom: 25%;
          width: 1px; background: rgba(255,255,255,0.15);
        }
        .stat-item:hover { background: rgba(255,255,255,0.05); }
        .stat-icon { font-size: 24px; margin-bottom: 8px; display: block; }
        .stat-num { font-size: 2rem; font-weight: 800; color: #fff; display: block; line-height: 1; margin-bottom: 6px; font-family: 'Playfair Display', serif; }
        .stat-lbl { font-size: 0.75rem; color: rgba(255,255,255,0.7); font-weight: 500; letter-spacing: 0.5px; }

        /* ── Section shell ── */
        .sec { padding: 96px 32px; }
        .sec-inner { max-width: 1200px; margin: 0 auto; }

        .sec-head { text-align: center; margin-bottom: 60px; }
        .sec-chip {
          display: inline-block; padding: 5px 16px; border-radius: 50px;
          font-size: 10px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase;
          background: linear-gradient(135deg, rgba(46,125,50,0.1), rgba(121,85,72,0.08));
          color: #2E7D32; border: 1.5px solid rgba(46,125,50,0.2); margin-bottom: 14px;
        }
        .sec-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.6rem, 3.5vw, 2.6rem);
          font-weight: 900; color: #1C2B1C; margin-bottom: 14px;
          letter-spacing: -0.5px; line-height: 1.2;
        }
        .sec-title em {
          font-style: italic;
          background: linear-gradient(135deg, #2E7D32, #795548);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .sec-sub { font-size: clamp(0.82rem, 1.5vw, 0.95rem); color: #5E6E5E; max-width: 540px; margin: 0 auto; line-height: 1.75; }

        /* Ornament */
        .ornament { display: flex; align-items: center; gap: 12px; justify-content: center; margin-bottom: 14px; }
        .orn-line { height: 1.5px; width: 44px; }
        .orn-l { background: linear-gradient(90deg, transparent, rgba(46,125,50,0.4)); }
        .orn-r { background: linear-gradient(90deg, rgba(46,125,50,0.4), transparent); }
        .orn-dot { width: 6px; height: 6px; border-radius: 50%; background: #388E3C; }

        /* ── Filter tabs ── */
        .filters {
          display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;
          margin-bottom: 48px;
        }
        .filter-btn {
          padding: 8px 18px; border-radius: 50px; border: 1.5px solid;
          font-size: 0.78rem; font-weight: 700; cursor: pointer;
          transition: all 0.25s ease; letter-spacing: 0.3px;
        }
        .filter-btn.active {
          background: linear-gradient(135deg, #2E7D32, #66BB6A);
          color: #fff; border-color: transparent;
          box-shadow: 0 4px 16px rgba(46,125,50,0.3);
        }
        .filter-btn:not(.active) {
          background: #fff; color: #4A5E4A; border-color: rgba(46,125,50,0.2);
        }
        .filter-btn:not(.active):hover {
          background: rgba(46,125,50,0.06); border-color: rgba(46,125,50,0.4); color: #2E7D32;
          transform: translateY(-1px);
        }

        /* ── Campaign grid ── */
        .camp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .camp-card {
          background: #fff; border-radius: 24px; overflow: hidden;
          border: 1.5px solid rgba(46,125,50,0.08);
          box-shadow: 0 4px 24px rgba(46,125,50,0.07);
          display: flex; flex-direction: column;
          transition: all 0.45s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity: 0; transform: translateY(36px);
          cursor: pointer; position: relative;
        }
        .camp-card.vis { opacity: 1; transform: translateY(0); }
        .camp-card:hover {
          transform: translateY(-10px) scale(1.01);
          box-shadow: 0 28px 64px rgba(46,125,50,0.17);
          border-color: rgba(46,125,50,0.2);
        }

        .camp-img-wrap { position: relative; overflow: hidden; }
        .camp-img { width: 100%; height: 200px; object-fit: cover; object-position: top; display: block; transition: transform 0.6s ease; }
        .camp-card:hover .camp-img { transform: scale(1.08); }
        .camp-img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(28,43,28,0.45) 0%, transparent 55%); }

        .camp-cat {
          position: absolute; top: 14px; left: 14px;
          padding: 4px 12px; border-radius: 50px;
          font-size: 9px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .camp-icon-badge {
          position: absolute; bottom: 14px; right: 14px;
          width: 38px; height: 38px; border-radius: 12px;
          background: rgba(255,255,255,0.95); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; box-shadow: 0 4px 14px rgba(0,0,0,0.14);
          border: 1.5px solid rgba(255,255,255,0.8);
        }

        .camp-body { padding: 24px; flex: 1; display: flex; flex-direction: column; }

        .camp-title {
          font-size: 1rem; font-weight: 800; color: #1C2B1C;
          margin-bottom: 8px; line-height: 1.35;
        }
        .camp-desc {
          font-size: 0.79rem; color: #5E6E5E; line-height: 1.68;
          flex: 1; margin-bottom: 18px;
        }

        .camp-prog-wrap { margin-bottom: 16px; }
        .camp-prog-track { height: 6px; background: rgba(46,125,50,0.1); border-radius: 50px; overflow: hidden; margin-bottom: 7px; }
        .camp-prog-fill { height: 100%; border-radius: 50px; background: linear-gradient(90deg, #2E7D32, #66BB6A); transition: width 1.2s ease; }
        .camp-prog-meta { display: flex; justify-content: space-between; }
        .camp-prog-r { font-size: 0.71rem; font-weight: 700; color: #388E3C; }
        .camp-prog-p { font-size: 0.71rem; color: #9E9E9E; font-weight: 600; }

        .camp-btn {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          background: linear-gradient(135deg, #2E7D32, #66BB6A);
          color: #fff; border: none; padding: 12px 18px;
          border-radius: 14px; font-weight: 700; font-size: 0.79rem;
          cursor: pointer; transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(46,125,50,0.28);
          text-decoration: none; letter-spacing: 0.3px; width: 100%;
        }
        .camp-btn:hover { background: linear-gradient(135deg, #1B5E20, #2E7D32); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(46,125,50,0.38); }

        /* ── Stories ── */
        .stories-bg {
          background: linear-gradient(160deg, #1C2B1C 0%, #2E4A2E 40%, #3E2723 100%);
          position: relative; overflow: hidden;
        }
        .stories-mesh {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(46,125,50,0.2) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 30%, rgba(121,85,72,0.2) 0%, transparent 55%),
            radial-gradient(ellipse at 50% 90%, rgba(102,187,106,0.08) 0%, transparent 40%);
        }
        .stories-pattern {
          position: absolute; inset: 0; pointer-events: none; opacity: 0.04;
          background-image: repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 1px, transparent 40px),
                            repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 1px, transparent 40px);
        }

        .stories-head { text-align: center; margin-bottom: 56px; position: relative; z-index: 2; }
        .stories-chip {
          display: inline-block; padding: 5px 16px; border-radius: 50px;
          font-size: 10px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase;
          background: rgba(102,187,106,0.15); color: #A5D6A7;
          border: 1.5px solid rgba(102,187,106,0.25); margin-bottom: 14px;
        }
        .stories-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.6rem, 3.5vw, 2.6rem);
          font-weight: 900; color: #fff; margin-bottom: 14px;
          letter-spacing: -0.5px;
        }
        .stories-sub { font-size: clamp(0.82rem, 1.5vw, 0.95rem); color: rgba(165,214,167,0.8); max-width: 480px; margin: 0 auto; line-height: 1.75; }

        .stories-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 20px; position: relative; z-index: 2;
        }

        .story-card {
          background: rgba(255,255,255,0.06); border-radius: 24px; padding: 32px 26px;
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          transition: all 0.4s ease;
          opacity: 0; transform: translateY(28px);
          position: relative; overflow: hidden;
        }
        .story-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, #66BB6A, #795548);
        }
        .story-card.vis { opacity: 1; transform: translateY(0); }
        .story-card:hover { background: rgba(255,255,255,0.1); transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.25); }

        .story-qmark { font-family: 'Playfair Display', serif; font-size: 64px; line-height: 0.8; color: rgba(102,187,106,0.25); margin-bottom: 16px; display: block; }
        .story-quote { font-size: 0.82rem; line-height: 1.78; color: rgba(255,255,255,0.88); font-style: italic; margin-bottom: 24px; }

        .story-author { display: flex; align-items: center; gap: 14px; }
        .story-av {
          width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 0.88rem; color: #fff;
          border: 2px solid rgba(255,255,255,0.2);
        }
        .story-name { font-size: 0.82rem; font-weight: 700; color: #fff; }
        .story-role { font-size: 0.72rem; color: rgba(165,214,167,0.7); margin-top: 2px; }

        /* ── Impact numbers ── */
        .impact-bg {
          background: linear-gradient(135deg, #F5F5DC 0%, #F8FAF8 50%, #FFF9E6 100%);
          position: relative; overflow: hidden;
        }
        .impact-bg::before {
          content: ''; position: absolute; inset: 0; pointer-events: none;
          background: repeating-linear-gradient(-45deg, transparent, transparent 30px, rgba(46,125,50,0.025) 30px, rgba(46,125,50,0.025) 60px);
        }

        .impact-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; }

        .impact-card {
          background: #fff; border-radius: 22px; padding: 30px 20px; text-align: center;
          border: 1.5px solid rgba(46,125,50,0.08);
          box-shadow: 0 4px 20px rgba(46,125,50,0.07);
          transition: all 0.4s ease;
          opacity: 0; transform: translateY(28px);
          position: relative; overflow: hidden;
        }
        .impact-card::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #2E7D32, #66BB6A, #795548);
        }
        .impact-card.vis { opacity: 1; transform: translateY(0); }
        .impact-card:hover { transform: translateY(-8px); box-shadow: 0 18px 44px rgba(46,125,50,0.14); border-color: rgba(46,125,50,0.2); }

        .impact-icon-wrap {
          width: 60px; height: 60px; border-radius: 18px; margin: 0 auto 16px;
          background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
          display: flex; align-items: center; justify-content: center; font-size: 28px;
          border: 1.5px solid rgba(46,125,50,0.15);
          transition: transform 0.35s ease;
        }
        .impact-card:hover .impact-icon-wrap { transform: scale(1.1) rotate(-6deg); }
        .impact-stat { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 900; color: #2E7D32; margin-bottom: 6px; display: block; }
        .impact-title { font-size: 0.82rem; font-weight: 800; color: #1C2B1C; margin-bottom: 8px; }
        .impact-desc { font-size: 0.76rem; color: #5E6E5E; line-height: 1.65; }

        /* ── CTA ── */
        .cta-bg {
          background: linear-gradient(160deg, #F8FAF8 0%, #FEFEFE 100%);
          position: relative; overflow: hidden;
        }
        .cta-accent-l { position: absolute; left: -80px; top: 50%; transform: translateY(-50%); width: 320px; height: 320px; border-radius: 50%; background: radial-gradient(circle, rgba(46,125,50,0.07), transparent); pointer-events: none; }
        .cta-accent-r { position: absolute; right: -80px; top: 50%; transform: translateY(-50%); width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle, rgba(121,85,72,0.07), transparent); pointer-events: none; }

        .cta-box {
          background: #fff; border-radius: 32px; padding: 72px 56px; text-align: center;
          box-shadow: 0 24px 80px rgba(46,125,50,0.1), 0 0 0 1px rgba(46,125,50,0.06);
          position: relative; overflow: hidden; z-index: 2;
          max-width: 840px; margin: 0 auto;
        }
        .cta-box::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, #2E7D32, #66BB6A, #795548, #66BB6A, #2E7D32);
          background-size: 300% 100%; animation: shimmer 4s linear infinite;
        }
        @keyframes shimmer { 0% { background-position: 0% 0; } 100% { background-position: 300% 0; } }

        .cta-chip {
          display: inline-block; padding: 5px 16px; border-radius: 50px;
          font-size: 10px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase;
          background: linear-gradient(135deg, rgba(46,125,50,0.1), rgba(121,85,72,0.08));
          color: #2E7D32; border: 1.5px solid rgba(46,125,50,0.2); margin-bottom: 20px;
        }
        .cta-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900; color: #1C2B1C; margin-bottom: 14px;
          letter-spacing: -1px; line-height: 1.1;
        }
        .cta-title em {
          font-style: italic;
          background: linear-gradient(135deg, #2E7D32, #795548);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .cta-sub { font-size: clamp(0.85rem, 1.5vw, 0.97rem); color: #5E6E5E; margin-bottom: 40px; line-height: 1.8; max-width: 560px; margin-left: auto; margin-right: auto; }
        .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

        /* ── Shared buttons ── */
        .btn-green {
          display: inline-flex; align-items: center; gap: 8px;
          background: linear-gradient(135deg, #2E7D32, #66BB6A);
          color: #fff; border: none; padding: 14px 32px;
          border-radius: 50px; font-weight: 700; font-size: 0.86rem;
          cursor: pointer; transition: all 0.3s ease; text-decoration: none;
          box-shadow: 0 6px 22px rgba(46,125,50,0.3); letter-spacing: 0.3px;
        }
        .btn-green:hover { transform: translateY(-3px); box-shadow: 0 12px 36px rgba(46,125,50,0.42); background: linear-gradient(135deg, #1B5E20, #2E7D32); }

        .btn-brown {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: #795548;
          border: 2px solid #795548; padding: 13px 32px;
          border-radius: 50px; font-weight: 700; font-size: 0.86rem;
          cursor: pointer; transition: all 0.3s ease; text-decoration: none;
          letter-spacing: 0.3px;
        }
        .btn-brown:hover { background: #795548; color: #fff; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(121,85,72,0.3); }

        /* ── Reveal animation ── */
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .hero-content { grid-template-columns: 1fr; gap: 40px; padding: 80px 24px 60px; text-align: center; }
          .hero-tag { margin-left: auto; margin-right: auto; }
          .hero-btns { justify-content: center; }
          .hero-pill { display: none; }
          .hero-featured { max-width: 520px; margin: 0 auto; }
          .impact-grid { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 900px) {
          .stories-grid { grid-template-columns: 1fr 1fr; }
          .stats-inner { grid-template-columns: repeat(2,1fr); }
          .stat-item:nth-child(2)::after { display: none; }
        }
        @media (max-width: 700px) {
          .sec { padding: 64px 16px; }
          .camp-grid { grid-template-columns: 1fr; }
          .stories-grid { grid-template-columns: 1fr; }
          .impact-grid { grid-template-columns: repeat(2,1fr); gap: 14px; }
          .cta-box { padding: 48px 24px; }
          .cta-btns { flex-direction: column; align-items: center; }
          .btn-green, .btn-brown { width: 100%; max-width: 280px; justify-content: center; }
          .filters { gap: 6px; }
          .filter-btn { padding: 7px 14px; font-size: 0.72rem; }
        }
        @media (max-width: 480px) {
          .stats-inner { grid-template-columns: repeat(2,1fr); }
          .impact-grid { grid-template-columns: 1fr; }
          .hero-content { padding: 70px 16px 50px; }
        }
      `}</style>

      

      {/* ══════════ HERO ══════════ */}
      <section className="hero">
        {/* Background decoration */}
        <div className="hero-geo" style={{ width: 500, height: 500, top: '-150px', right: '-150px', background: 'radial-gradient(circle, rgba(46,125,50,0.08), transparent 70%)' }} />
        <div className="hero-geo" style={{ width: 350, height: 350, bottom: '-100px', left: '-100px', background: 'radial-gradient(circle, rgba(121,85,72,0.08), transparent 70%)' }} />
        <span className="hero-leaf" style={{ top: '15%', right: '8%', animationDelay: '0s' }}>🌿</span>
        <span className="hero-leaf" style={{ bottom: '20%', left: '5%', animationDelay: '2s', fontSize: '60px' }}>🍃</span>
        <span className="hero-leaf" style={{ top: '55%', right: '3%', animationDelay: '3.5s', fontSize: '50px' }}>🌱</span>

        <div className="hero-content">
          {/* LEFT */}
          <div>
            <div className="hero-tag">🎯 Active Campaigns</div>
            <h1 className="hero-title">
              Driving<br /><em>Change</em><br />Together
            </h1>
            <p className="hero-desc">
              Join our active campaigns making real impact in communities worldwide. Every contribution brings us closer to meaningful change — one life, one community at a time.
            </p>
            <div className="hero-btns">
              <a href="/getinvolved/donate" className="btn-green">💚 Support a Campaign</a>
              <a href="/getinvolved/volunteer" className="btn-brown">Start a Campaign ↗</a>
            </div>
          </div>

          {/* RIGHT — Featured campaign card */}
          <div style={{ position: 'relative' }}>
            {/* Floating pills */}
            <div className="hero-pill" style={{ top: -20, left: -20, animationDuration: '4s' }}>
              <span className="pill-icon">🌱</span>
              <div>
                <div className="pill-num">1.2M+</div>
                <div className="pill-lbl">Lives Impacted</div>
              </div>
            </div>
            <div className="hero-pill" style={{ bottom: 60, right: -24, animationDuration: '5s', animationDelay: '1s' }}>
              <span className="pill-icon">✅</span>
              <div>
                <div className="pill-num">50+</div>
                <div className="pill-lbl">Campaigns Active</div>
              </div>
            </div>

            <div className="hero-featured">
              <img src="/Image/clearwater1.webp" alt="Clean Water Initiative" className="hero-featured-img" />
              <div className="hero-featured-body">
                <div className="hero-featured-label">⭐ Featured Campaign</div>
                <div className="hero-featured-title">Clean Water for Rural Communities</div>
                <div className="hero-featured-desc">Providing access to clean, safe drinking water for remote villages across three continents. Already transformed 50+ communities.</div>
                <div className="hero-prog-track">
                  <div className="hero-prog-fill" />
                </div>
                <div className="hero-prog-meta">
                  <span className="hero-prog-raised">₹73,000 raised</span>
                  <span className="hero-prog-goal">73% · Goal ₹1,00,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ STATS BAR ══════════ */}
      <div className="stats-row">
        <div className="stats-inner">
          {globalStats.map((s, i) => (
            <div key={i} className="stat-item" data-reveal={`stat-${i}`}>
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-num">{s.num}</span>
              <span className="stat-lbl">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ ALL CAMPAIGNS ══════════ */}
      <section className="sec" style={{ background: 'linear-gradient(180deg, #F8FAF8, #FFFFFF)' }}>
        <div className="sec-inner">
          <div className="sec-head">
            <div className="ornament">
              <div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" />
            </div>
            <span className="sec-chip">All Campaigns</span>
            <h2 className="sec-title">Explore Our <em>Campaigns</em></h2>
            <p className="sec-sub">Diverse initiatives addressing critical issues across education, health, environment, and social welfare — find one that resonates with you.</p>
          </div>

          {/* Filter tabs */}
          <div className="filters">
            {filters.map(f => (
              <button key={f} className={`filter-btn ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
            ))}
          </div>

          <div className="camp-grid">
            {filtered.map((c, idx) => {
              const p = pct(c.raised, c.goal);
              const key = `camp-${c.id}`;
              return (
                <div
                  key={c.id}
                  className={`camp-card ${visible[key] ? 'vis' : ''}`}
                  data-reveal={key}
                  style={{ transitionDelay: `${(idx % 3) * 0.1}s` }}
                  onMouseEnter={() => setHoveredCard(c.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="camp-img-wrap">
                    <img src={c.image} alt={c.title} className="camp-img" />
                    <div className="camp-img-overlay" />
                    <span className="camp-cat" style={{ background: c.color }}>{c.category}</span>
                    <span className="camp-icon-badge">{c.icon}</span>
                  </div>
                  <div className="camp-body">
                    <h3 className="camp-title">{c.title}</h3>
                    <p className="camp-desc">{c.description}</p>
                    <div className="camp-prog-wrap">
                      <div className="camp-prog-track">
                        <div className="camp-prog-fill" style={{ width: `${p}%` }} />
                      </div>
                      <div className="camp-prog-meta">
                        <span className="camp-prog-r">{fmt(c.raised)} raised</span>
                        <span className="camp-prog-p">{p}% of {fmt(c.goal)}</span>
                      </div>
                    </div>
                    <a href="/getinvolved/donate" className="camp-btn">Support Now →</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ SUCCESS STORIES ══════════ */}
      <section className="sec stories-bg">
        <div className="stories-mesh" />
        <div className="stories-pattern" />
        <div className="sec-inner">
          <div className="stories-head">
            <span className="stories-chip">💬 Testimonials</span>
            <h2 className="stories-title">Success Stories</h2>
            <p className="stories-sub">Real impact, real people, real change. See how your contributions are transforming lives around the world.</p>
          </div>
          <div className="stories-grid">
            {stories.map((s, i) => (
              <div
                key={i}
                className={`story-card ${visible[`story-${i}`] ? 'vis' : ''}`}
                data-reveal={`story-${i}`}
                style={{ transitionDelay: `${i * 0.14}s` }}
              >
                <span className="story-qmark">"</span>
                <p className="story-quote">{s.quote}</p>
                <div className="story-author">
                  <div className="story-av" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}88)` }}>{s.initials}</div>
                  <div>
                    <div className="story-name">{s.author}</div>
                    <div className="story-role">{s.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ IMPACT NUMBERS ══════════ */}
      <section className="sec impact-bg">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="ornament">
              <div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" />
            </div>
            <span className="sec-chip">Our Impact</span>
            <h2 className="sec-title">Measuring <em>Real Change</em></h2>
            <p className="sec-sub">Numbers that tell the story of thousands of lives transformed through collective action and generosity.</p>
          </div>
          <div className="impact-grid">
            {[
              { icon: "🌳", stat: "1.2M kg", title: "Carbon Reduced", desc: "CO₂ removed from the atmosphere — equivalent to taking 260 cars off the road for a year." },
              { icon: "🌊", stat: "85 Tons", title: "Ocean Cleaned", desc: "Plastic waste removed from oceans and waterways, protecting marine life and ecosystems." },
              { icon: "🦋", stat: "25 Species", title: "Wildlife Protected", desc: "Endangered species protected and over 10,000 acres of critical habitat restored." },
              { icon: "⚡", stat: "150 Cities", title: "Clean Energy", desc: "Communities transitioned to renewable energy, reducing fossil fuel dependency globally." },
            ].map((item, i) => (
              <div
                key={i}
                className={`impact-card ${visible[`imp-${i}`] ? 'vis' : ''}`}
                data-reveal={`imp-${i}`}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="impact-icon-wrap">{item.icon}</div>
                <span className="impact-stat">{item.stat}</span>
                <div className="impact-title">{item.title}</div>
                <p className="impact-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="sec cta-bg">
        <div className="cta-accent-l" />
        <div className="cta-accent-r" />
        <div className="cta-box" data-reveal="cta" style={{ opacity: visible['cta'] ? 1 : 0, transform: visible['cta'] ? 'none' : 'translateY(32px)', transition: 'all 0.7s ease' }}>
          <span className="cta-chip"> Make a Difference</span>
          <h2 className="cta-title">Start Your <em>Impact</em> Today</h2>
          <p className="cta-sub">Every donation, no matter the size, creates meaningful change. Join thousands of supporters who are building a better world — one campaign at a time.</p>
          <div className="cta-btns">
            <a href="/getinvolved/donate" className="btn-green" style={{ padding: '15px 36px', fontSize: '0.9rem' }}> Make a Donation</a>
            <a href="/getinvolved/volunteer" className="btn-brown" style={{ padding: '14px 36px', fontSize: '0.9rem' }}>Start a Campaign ↗</a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Campaigns;