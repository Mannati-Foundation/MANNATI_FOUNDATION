import React, { useState, useEffect } from 'react';

/* ─── DATA ─── */
const programsData = [
  { title: "Education Excellence Fund", icon: "📚", color: "#2E7D32", id: "education", description: "Support our comprehensive and holistic preventive programs for educational development. Our initiatives focus on reaching every child in need, ensuring that everyone gets the education they deserve." },
  { title: "Community Development Initiative", icon: "🏘️", color: "#795548", id: "community", description: "Support sustainable and holistic preventive programs focused on community development. Growing opportunities to rural communities so that every family can live healthy and educated lives." },
  { title: "Healthcare Access Program", icon: "🏥", color: "#1565C0", id: "healthcare", description: "Support scholarships for healthcare services from local health and medical practitioners, and help them overcome the health challenges they face today." },
];

const impactAreas = [
  { icon: "🎓", title: "Education Development", stat: "2,500+", statLabel: "Members Sensitized", description: "Supporting educational infrastructure, teacher training programs, and scholarship initiatives to ensure quality education reaches underserved communities." },
  { icon: "💊", title: "Healthcare Access", stat: "50+", statLabel: "Communities Served", description: "Providing medical assistance, health awareness programs, and emergency healthcare support during crisis situations across multiple states." },
  { icon: "🌱", title: "Community Empowerment", stat: "3,200+", statLabel: "Teachers Trained", description: "Building capacity of local communities through skill development, awareness programs, and sustainable livelihood initiatives." },
];

const galleryImages = [
  { src: "/Image/IMG1.png", alt: "Community Training Session", label: "Community Training" },
  { src: "/Image/IMG2.png", alt: "Teacher Development Program", label: "Teacher Development" },
  { src: "/Image/IMG.png", alt: "Virtual Partnership Meeting", label: "Partnership Meeting" },
];

const milestones = [
  { num: "2,500+", label: "Community Members Sensitized", icon: "👥" },
  { num: "3,200+", label: "Government School Teachers Trained", icon: "🏫" },
  { num: "180", label: "Rural Teachers Trained in 2024", icon: "🌾" },
  { num: "45+", label: "Partner Organizations", icon: "🤝" },
];

/* ─── COMPONENT ─── */
const PartnershipPage = () => {
  const [donateClicked, setDonateClicked] = useState({});
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const onScroll = () => {
      const top = window.pageYOffset;
      const total = document.documentElement.scrollHeight - window.innerHeight;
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
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleDonate = (id) => {
    setDonateClicked(p => ({ ...p, [id]: true }));
    window.open('/getinvolved/donate', '_blank');
    setTimeout(() => setDonateClicked(p => ({ ...p, [id]: false })), 3000);
  };

  const rev = (key, delay = 0) => ({
    'data-reveal': key,
    style: {
      opacity: visible[key] ? 1 : 0,
      transform: visible[key] ? 'none' : 'translateY(32px)',
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }
  });

  return (
    <div style={{ fontFamily: "'Sora','Outfit',sans-serif", background: '#F8FAF8', color: '#1C2B1C', overflowX: 'hidden' }}>

      {/* ══════════ STYLES ══════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}

        .scbar{position:fixed;top:0;left:0;height:3px;z-index:9999;pointer-events:none;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548);
          box-shadow:0 0 10px rgba(46,125,50,0.5);transition:width 0.08s linear;}

        .btt{position:fixed;bottom:24px;right:24px;z-index:999;
          width:44px;height:44px;border-radius:14px;border:none;cursor:pointer;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;font-size:18px;
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 6px 24px rgba(46,125,50,0.45);
          transition:all 0.3s cubic-bezier(0.34,1.56,0.64,1);}
        .btt:hover{transform:translateY(-4px) scale(1.08);}

        /* HERO */
        .hero{
          min-height:92vh;position:relative;overflow:hidden;
          display:flex;align-items:center;justify-content:center;
          background:linear-gradient(160deg,#F0F7F0 0%,#E8F5E9 30%,#FFF8E1 65%,#F5F5F0 100%);
          text-align:center;padding:80px 24px 60px;
        }
        .hero-mesh{
          position:absolute;inset:0;pointer-events:none;
          background:
            radial-gradient(ellipse at 15% 80%,rgba(46,125,50,0.1) 0%,transparent 50%),
            radial-gradient(ellipse at 85% 20%,rgba(121,85,72,0.08) 0%,transparent 50%);
        }
        .hero-leaf{position:absolute;pointer-events:none;user-select:none;opacity:0.09;font-size:80px;line-height:1;animation:leafSway 7s ease-in-out infinite;}
        @keyframes leafSway{0%,100%{transform:rotate(-6deg) scale(1);}50%{transform:rotate(6deg) scale(1.06);}}

        .hero-inner{position:relative;z-index:10;max-width:860px;margin:0 auto;}

        .hero-tag{
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(46,125,50,0.1);color:#2E7D32;
          padding:7px 20px;border-radius:50px;
          font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          margin-bottom:28px;border:1.5px solid rgba(46,125,50,0.2);
          animation:fadeInUp 0.7s ease both;
        }
        .hero-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2.4rem,6.5vw,5rem);
          font-weight:900;line-height:1.05;letter-spacing:-2px;color:#1C2B1C;
          margin-bottom:22px;
          animation:fadeInUp 0.7s ease 0.15s both;
        }
        .hero-title em{
          font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#66BB6A,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .hero-sub{
          font-size:clamp(0.88rem,1.7vw,1.05rem);color:#4A5E4A;line-height:1.8;
          max-width:660px;margin:0 auto 44px;
          animation:fadeInUp 0.7s ease 0.3s both;
        }
        .hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;animation:fadeInUp 0.7s ease 0.45s both;}

        /* Floating pill */
        .pill{
          position:absolute;background:#fff;border-radius:16px;padding:10px 18px;
          display:flex;align-items:center;gap:10px;z-index:5;
          box-shadow:0 8px 32px rgba(0,0,0,0.1);border:1.5px solid rgba(46,125,50,0.1);
          animation:floatPill 4s ease-in-out infinite;white-space:nowrap;
        }
        @keyframes floatPill{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
        .pill-icon{font-size:20px;}
        .pill-num{font-size:0.95rem;font-weight:800;color:#1C2B1C;}
        .pill-lbl{font-size:0.65rem;color:#6E6E6E;font-weight:500;}

        /* Milestone bar */
        .milestone-bar{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .milestone-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .milestone-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .milestone-inner{max-width:1100px;margin:0 auto;padding:64px 24px;position:relative;z-index:2;
          display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
        .milestone-card{
          background:rgba(255,255,255,0.07);border-radius:22px;padding:32px 20px;text-align:center;
          border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(12px);
          transition:all 0.35s ease;opacity:0;transform:translateY(24px);
          position:relative;overflow:hidden;
        }
        .milestone-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .milestone-card.vis{opacity:1;transform:translateY(0);}
        .milestone-card:hover{background:rgba(255,255,255,0.11);transform:translateY(-6px);}
        .milestone-card:hover::before{transform:scaleX(1);}
        .m-icon{font-size:28px;margin-bottom:10px;display:block;}
        .m-num{font-family:'Playfair Display',serif;font-size:2.2rem;font-weight:900;color:#fff;display:block;line-height:1;margin-bottom:6px;}
        .m-lbl{font-size:0.72rem;color:rgba(165,214,167,0.8);font-weight:600;letter-spacing:0.5px;line-height:1.4;}

        /* Shared section */
        .sec{padding:96px 24px;}
        .sec-inner{max-width:1200px;margin:0 auto;}
        .sec-head{text-align:center;margin-bottom:64px;}
        .sec-chip{display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:linear-gradient(135deg,rgba(46,125,50,0.1),rgba(121,85,72,0.07));
          color:#2E7D32;border:1.5px solid rgba(46,125,50,0.2);margin-bottom:14px;}
        .sec-title{font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.6rem,3.5vw,2.6rem);font-weight:900;color:#1C2B1C;
          margin-bottom:14px;letter-spacing:-0.5px;line-height:1.2;}
        .sec-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .sec-sub{font-size:clamp(0.82rem,1.5vw,0.95rem);color:#5E6E5E;max-width:580px;margin:0 auto;line-height:1.75;}

        .ornament{display:flex;align-items:center;gap:12px;justify-content:center;margin-bottom:14px;}
        .orn-line{height:1.5px;width:44px;}
        .orn-l{background:linear-gradient(90deg,transparent,rgba(46,125,50,0.4));}
        .orn-r{background:linear-gradient(90deg,rgba(46,125,50,0.4),transparent);}
        .orn-dot{width:6px;height:6px;border-radius:50%;background:#388E3C;}

        /* Story / content section */
        .content-bg{background:linear-gradient(160deg,#fff 0%,#F0F7F0 40%,#FAFAF5 100%);position:relative;overflow:hidden;}
        .content-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,0.02) 40px,rgba(46,125,50,0.02) 80px);}

        .content-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start;}

        .content-block{margin-bottom:40px;}
        .content-heading{
          font-family:'Playfair Display',serif;
          font-size:1.25rem;font-weight:800;color:#2E7D32;
          margin-bottom:12px;padding-bottom:12px;
          border-bottom:2px solid rgba(46,125,50,0.1);
          display:flex;align-items:center;gap:10px;
        }
        .content-text{font-size:0.88rem;color:#4A5E4A;line-height:1.85;}

        /* Sticky sidebar */
        .sidebar{position:sticky;top:100px;}
        .sidebar-card{
          background:#fff;border-radius:24px;overflow:hidden;
          box-shadow:0 16px 48px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          margin-bottom:20px;
        }
        .sidebar-card-top{background:linear-gradient(135deg,#2E7D32,#388E3C 50%,#795548);padding:24px 28px;}
        .sidebar-card-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:800;color:#fff;margin-bottom:4px;}
        .sidebar-card-sub{font-size:0.72rem;color:rgba(255,255,255,0.7);}
        .sidebar-card-body{padding:24px 28px;}
        .sidebar-stat{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid rgba(46,125,50,0.08);}
        .sidebar-stat:last-child{border-bottom:none;}
        .sidebar-stat-icon{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#E8F5E9,#C8E6C9);
          display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
        .sidebar-stat-num{font-size:1rem;font-weight:800;color:#2E7D32;}
        .sidebar-stat-lbl{font-size:0.7rem;color:#5E6E5E;}

        /* Gallery */
        .gallery-bg{background:linear-gradient(160deg,#F5F5DC 0%,#F8FAF8 50%,#FFF8E1 100%);position:relative;}
        .gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        .gallery-card{
          border-radius:22px;overflow:hidden;position:relative;
          box-shadow:0 8px 32px rgba(46,125,50,0.1);
          border:1.5px solid rgba(46,125,50,0.12);
          transition:all 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity:0;transform:translateY(28px);
        }
        .gallery-card.vis{opacity:1;transform:translateY(0);}
        .gallery-card:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 24px 60px rgba(46,125,50,0.18);}
        .gallery-img{width:100%;height:240px;object-fit:cover;object-position:top;display:block;transition:transform 0.5s ease;}
        .gallery-card:hover .gallery-img{transform:scale(1.06);}
        .gallery-label{
          position:absolute;bottom:0;left:0;right:0;padding:20px 18px 16px;
          background:linear-gradient(to top,rgba(28,43,28,0.85),transparent);
          color:#fff;font-size:0.78rem;font-weight:700;letter-spacing:0.5px;
        }

        /* Impact area cards */
        .impact-bg{background:linear-gradient(160deg,#FAFAF5 0%,#F0F7F0 50%,#FEFEFE 100%);position:relative;}
        .impact-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
        .impact-card{
          background:#fff;border-radius:24px;padding:36px 28px;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.4s ease;position:relative;overflow:hidden;
          opacity:0;transform:translateY(28px);
        }
        .impact-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;
          background:linear-gradient(180deg,#2E7D32,#66BB6A);transition:width 0.3s ease;}
        .impact-card.vis{opacity:1;transform:translateY(0);}
        .impact-card:hover{transform:translateY(-8px);box-shadow:0 20px 50px rgba(46,125,50,0.14);border-color:rgba(46,125,50,0.2);}
        .impact-card:hover::before{width:6px;}
        .impact-icon-wrap{width:52px;height:52px;border-radius:16px;margin-bottom:18px;
          background:linear-gradient(135deg,#E8F5E9,#C8E6C9);
          display:flex;align-items:center;justify-content:center;font-size:24px;
          border:1.5px solid rgba(46,125,50,0.15);transition:transform 0.3s ease;}
        .impact-card:hover .impact-icon-wrap{transform:scale(1.1) rotate(-5deg);}
        .impact-stat-num{font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:900;color:#2E7D32;display:block;line-height:1;}
        .impact-stat-lbl{font-size:0.68rem;font-weight:700;color:#66BB6A;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;display:block;}
        .impact-title{font-size:0.95rem;font-weight:800;color:#1C2B1C;margin-bottom:10px;}
        .impact-desc{font-size:0.79rem;color:#5E6E5E;line-height:1.72;}

        /* Programs */
        .programs-bg{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .programs-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .programs-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .programs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;position:relative;z-index:2;}

        .program-card{
          background:rgba(255,255,255,0.07);border-radius:24px;padding:36px 28px;
          border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(12px);
          display:flex;flex-direction:column;
          transition:all 0.4s ease;opacity:0;transform:translateY(28px);
          position:relative;overflow:hidden;
        }
        .program-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;
          background:linear-gradient(90deg,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .program-card.vis{opacity:1;transform:translateY(0);}
        .program-card:hover{background:rgba(255,255,255,0.12);transform:translateY(-8px);box-shadow:0 20px 50px rgba(0,0,0,0.25);}
        .program-card:hover::before{transform:scaleX(1);}
        .prog-icon{width:56px;height:56px;border-radius:18px;margin-bottom:20px;
          background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.15);
          display:flex;align-items:center;justify-content:center;font-size:26px;
          transition:transform 0.3s ease;}
        .program-card:hover .prog-icon{transform:scale(1.1) rotate(-5deg);}
        .prog-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:800;color:#fff;margin-bottom:12px;line-height:1.3;}
        .prog-desc{font-size:0.79rem;color:rgba(255,255,255,0.75);line-height:1.75;flex:1;margin-bottom:24px;}
        .prog-btn{
          display:flex;align-items:center;justify-content:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          color:#fff;border:none;padding:12px 20px;border-radius:12px;
          font-weight:700;font-size:0.79rem;cursor:pointer;
          transition:all 0.3s ease;box-shadow:0 4px 16px rgba(46,125,50,0.3);
          font-family:'Sora',sans-serif;letter-spacing:0.5px;
        }
        .prog-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(46,125,50,0.4);background:linear-gradient(135deg,#1B5E20,#2E7D32);}
        .prog-btn.redirecting{background:rgba(255,255,255,0.2);cursor:wait;}

        /* CTA split */
        .cta-bg{background:linear-gradient(160deg,#F8FAF8 0%,#FEFEFE 100%);position:relative;overflow:hidden;}
        .cta-blob-l{position:absolute;left:-100px;top:50%;transform:translateY(-50%);width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(46,125,50,0.07),transparent);pointer-events:none;}
        .cta-blob-r{position:absolute;right:-100px;top:50%;transform:translateY(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(121,85,72,0.07),transparent);pointer-events:none;}
        .cta-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center;}
        .cta-img{width:100%;height:400px;object-fit:cover;object-position:top;border-radius:24px;display:block;
          box-shadow:0 24px 60px rgba(46,125,50,0.15);}
        .cta-chip{display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:linear-gradient(135deg,rgba(46,125,50,0.1),rgba(121,85,72,0.07));
          color:#2E7D32;border:1.5px solid rgba(46,125,50,0.2);margin-bottom:18px;}
        .cta-title{font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.6rem,3.5vw,2.6rem);font-weight:900;color:#1C2B1C;
          margin-bottom:14px;letter-spacing:-0.5px;line-height:1.2;}
        .cta-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .cta-text{font-size:0.88rem;color:#4A5E4A;line-height:1.85;margin-bottom:32px;}

        /* Shared buttons */
        .btn-green{display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;border:none;
          padding:14px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(46,125,50,0.3);letter-spacing:0.3px;}
        .btn-green:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(46,125,50,0.42);background:linear-gradient(135deg,#1B5E20,#2E7D32);}
        .btn-brown{display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#795548;border:2px solid #795548;
          padding:13px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;}
        .btn-brown:hover{background:#795548;color:#fff;transform:translateY(-3px);box-shadow:0 8px 24px rgba(121,85,72,0.3);}

        @keyframes fadeInUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}

        /* Responsive */
        @media(max-width:1100px){
          .content-grid{grid-template-columns:1fr;gap:40px;}
          .sidebar{position:static;}
          .milestone-inner{grid-template-columns:repeat(2,1fr);}
          .impact-grid{grid-template-columns:1fr 1fr;}
          .programs-grid{grid-template-columns:1fr 1fr;}
          .cta-grid{grid-template-columns:1fr;gap:40px;}
        }
        @media(max-width:768px){
          .sec{padding:64px 16px;}
          .gallery-grid{grid-template-columns:1fr;}
          .impact-grid{grid-template-columns:1fr;}
          .programs-grid{grid-template-columns:1fr;}
          .hero-btns{flex-direction:column;align-items:center;}
          .btn-green,.btn-brown{width:100%;max-width:280px;justify-content:center;}
          .pill{display:none;}
        }
        @media(max-width:580px){
          .milestone-inner{grid-template-columns:1fr 1fr;gap:12px;padding:48px 16px;}
        }
      `}</style>

      

      {/* ══════════ HERO ══════════ */}
      <section className="hero">
        <div className="hero-mesh" />
        <span className="hero-leaf" style={{ top: '12%', right: '6%', animationDelay: '0s' }}>🌿</span>
        <span className="hero-leaf" style={{ bottom: '18%', left: '4%', animationDelay: '2s', fontSize: '60px' }}>🍃</span>
        <span className="hero-leaf" style={{ top: '55%', right: '2%', animationDelay: '3.5s', fontSize: '50px' }}>🌱</span>

        <div className="pill" style={{ top: '28%', left: '4%', animationDuration: '4s' }}>
          <span className="pill-icon">🤝</span>
          <div><div className="pill-num">45+</div><div className="pill-lbl">Partners</div></div>
        </div>
        <div className="pill" style={{ bottom: '32%', right: '3%', animationDuration: '5s', animationDelay: '1s' }}>
          <span className="pill-icon">🌍</span>
          <div><div className="pill-num">3,200+</div><div className="pill-lbl">Teachers Trained</div></div>
        </div>

        <div className="hero-inner">
          <div className="hero-tag"> Strategic Partnerships</div>
          <h1 className="hero-title">
            Mannati Foundation<br /><em>Partnership</em> Program
          </h1>
          <p className="hero-sub">
            Empowering communities through education, healthcare, and sustainable development. Together with our partners, we are building a stronger, more equitable India — one community at a time.
          </p>
          <div className="hero-btns">
            <a href="/contact" className="btn-green"> Become a Partner</a>
            <a href="/getinvolved/donate" className="btn-brown">Support Our Programs ↗</a>
          </div>
        </div>
      </section>

      {/* ══════════ MILESTONE BAR ══════════ */}
      <div className="milestone-bar">
        <div className="milestone-mesh" />
        <div className="milestone-pattern" />
        <div className="milestone-inner">
          {milestones.map((m, i) => (
            <div
              key={i}
              className={`milestone-card ${visible[`ms-${i}`] ? 'vis' : ''}`}
              data-reveal={`ms-${i}`}
              style={{ transitionDelay: `${i * 0.11}s` }}
            >
              <span className="m-icon">{m.icon}</span>
              <span className="m-num">{m.num}</span>
              <span className="m-lbl">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ CONTENT + SIDEBAR ══════════ */}
      <section className="sec content-bg">
        <div className="sec-inner">
          <div className="content-grid">
            {/* Left — story content */}
            <div>
              <div {...rev('c1')}>
                <span className="sec-chip" style={{ marginBottom: 20, display: 'inline-block' }}>Our Story</span>
                <h2 className="sec-title" style={{ marginBottom: 28 }}>Building Stronger<br /><em>Communities Together</em></h2>
              </div>

              <div className="content-block" {...rev('c2', 0.1)}>
                <div className="content-heading">🌐 Civil Society Network</div>
                <p className="content-text">To ensure all stakeholders and partners we work with have a strong community development and education focus embedded in their work, Mannati Foundations is partnering with leading organizations to strengthen the civil society network across India. Our foundation, in its quest for nation building, has been a valuable partner to various NGOs and community organizations.</p>
              </div>

              <div className="content-block" {...rev('c3', 0.15)}>
                <div className="content-heading">📊 Research & Training</div>
                <p className="content-text">This partnership with various organizations is enabling Mannati Foundations to produce path-breaking and enlightening research on target issues. We focus on developing master trainers who will ensure correct knowledge is imparted to community groups on various government laws and schemes. Through our training programs, more than 2,500 community members have been sensitized so far.</p>
              </div>

              <div className="content-block" {...rev('c4', 0.2)}>
                <div className="content-heading">🏫 Teacher Training & Schools</div>
                <p className="content-text">Under this partnership, a comprehensive training module for teachers "Safety and Security of Children in Schools" has been developed, which has been useful during training of 3,200 government school teachers across multiple states and training of 180 teachers in rural areas in 2024.</p>
              </div>

              <div className="content-block" {...rev('c5', 0.25)}>
                <div className="content-heading">💊 Healthcare & Emergency Response</div>
                <p className="content-text">Since the onset of COVID-19 pandemic, our foundation has been a key supporter of healthcare initiatives which has played an instrumental role in relief and adequate response to children in need during times of crisis in various states across the country. Under various partnerships, Mannati Foundations has been able to distribute healthcare kits to community centers and provide essential supplies including remote learning and telehealth services.</p>
              </div>
            </div>

            {/* Right — sticky sidebar */}
            <div className="sidebar" {...rev('sidebar', 0.2)}>
              <div className="sidebar-card">
                <div className="sidebar-card-top">
                  <div className="sidebar-card-title">Impact at a Glance</div>
                  <div className="sidebar-card-sub">Key achievements from our partnerships</div>
                </div>
                <div className="sidebar-card-body">
                  {[
                    { icon: "🏫", num: "3,200+", lbl: "Teachers Trained Across States" },
                    { icon: "👥", num: "2,500+", lbl: "Community Members Sensitized" },
                    { icon: "🌾", num: "180", lbl: "Rural Teachers Trained (2024)" },
                    { icon: "🤝", num: "45+", lbl: "Partner Organizations" },
                    { icon: "🏥", num: "50+", lbl: "Communities with Healthcare Access" },
                  ].map((s, i) => (
                    <div key={i} className="sidebar-stat">
                      <div className="sidebar-stat-icon">{s.icon}</div>
                      <div>
                        <div className="sidebar-stat-num">{s.num}</div>
                        <div className="sidebar-stat-lbl">{s.lbl}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: '#fff', borderRadius: 22, padding: '28px', border: '1.5px solid rgba(46,125,50,0.08)', boxShadow: '0 4px 24px rgba(46,125,50,0.07)', textAlign: 'center' }}>
                <div style={{ fontSize: 40, marginBottom: 14 }}>🤝</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.1rem', fontWeight: 800, color: '#1C2B1C', marginBottom: 10 }}>Partner With Us</div>
                <p style={{ fontSize: '0.79rem', color: '#5E6E5E', lineHeight: 1.7, marginBottom: 20 }}>Join our network and help build stronger communities across India.</p>
                <a href="/contact" className="btn-green" style={{ padding: '12px 26px', fontSize: '0.82rem', width: '100%', justifyContent: 'center', display: 'flex' }}>Become a Partner →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ GALLERY ══════════ */}
      <section className="sec gallery-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('gal-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">In Action</span>
            <h2 className="sec-title">Partnership <em>Moments</em></h2>
            <p className="sec-sub">A glimpse into our on-ground work — training sessions, community programs, and partnerships making real difference.</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className={`gallery-card ${visible[`gal-${i}`] ? 'vis' : ''}`}
                data-reveal={`gal-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <img src={img.src} alt={img.alt} className="gallery-img" />
                <div className="gallery-label">{img.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ IMPACT AREAS ══════════ */}
      <section className="sec impact-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('imp-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Impact Areas</span>
            <h2 className="sec-title">Partnership <em>Impact Areas</em></h2>
            <p className="sec-sub">Our partnerships create measurable change across three critical pillars that form the foundation of thriving communities.</p>
          </div>
          <div className="impact-grid">
            {impactAreas.map((area, i) => (
              <div
                key={i}
                className={`impact-card ${visible[`imp-${i}`] ? 'vis' : ''}`}
                data-reveal={`imp-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <div className="impact-icon-wrap">{area.icon}</div>
                <span className="impact-stat-num">{area.stat}</span>
                <span className="impact-stat-lbl">{area.statLabel}</span>
                <div className="impact-title">{area.title}</div>
                <p className="impact-desc">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PROGRAMS ══════════ */}
      <section className="sec programs-bg">
        <div className="programs-mesh" />
        <div className="programs-pattern" />
        <div className="sec-inner">
          <div className="sec-head" style={{ position: 'relative', zIndex: 2 }} {...rev('prog-head')}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 50, fontSize: 10, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', background: 'rgba(102,187,106,0.15)', color: '#A5D6A7', border: '1.5px solid rgba(102,187,106,0.25)', marginBottom: 14 }}>Support Programs</span>
            <h2 className="sec-title" style={{ color: '#fff' }}>Support Our Foundation <em style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Programs</em></h2>
            <p className="sec-sub" style={{ color: 'rgba(165,214,167,0.8)' }}>Choose a program that resonates with you and help us create lasting change in communities across India.</p>
          </div>
          <div className="programs-grid">
            {programsData.map((prog, i) => (
              <div
                key={i}
                className={`program-card ${visible[`prog-${i}`] ? 'vis' : ''}`}
                data-reveal={`prog-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <div className="prog-icon">{prog.icon}</div>
                <div className="prog-title">{prog.title}</div>
                <p className="prog-desc">{prog.description}</p>
                <button
                  className={`prog-btn ${donateClicked[prog.id] ? 'redirecting' : ''}`}
                  onClick={() => handleDonate(prog.id)}
                >
                  {donateClicked[prog.id] ? '⏳ Redirecting...' : 'Donate Now →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA SPLIT ══════════ */}
      <section className="sec cta-bg">
        <div className="cta-blob-l" />
        <div className="cta-blob-r" />
        <div className="sec-inner">
          <div className="cta-grid" {...rev('cta')}>
            <div>
              <img src="/Image/img5.jpg" alt="Mannati Foundation Partnership" className="cta-img" />
            </div>
            <div>
              <span className="cta-chip">Join Our Network</span>
              <h2 className="cta-title">Partner with <em>Mannati Foundation</em></h2>
              <p className="cta-text">
                Join hands with Mannati Foundation to drive meaningful change. Your partnership, no matter the scale, fuels our mission to transform lives and communities. Together, we can build a brighter, more equitable future for all.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href="/contact" className="btn-green"> Become a Partner Today</a>
                <a href="/getinvolved/donate" className="btn-brown">Donate ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PartnershipPage;