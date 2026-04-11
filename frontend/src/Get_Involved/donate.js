import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* ─── DATA ─── */
const donationAreas = [
  { id: 1, image: "/Image/education1.webp", icon: "📚", title: "Education", color: "#2E7D32", light: "#E8F5E9", description: "School supplies, tuition, and scholarships for underprivileged children." },
  { id: 2, image: "/Image/doctor1.webp", icon: "🏥", title: "Healthcare", color: "#1565C0", light: "#E3F2FD", description: "Free medical camps, medicines, and awareness programs for communities." },
  { id: 3, image: "/Image/women.png", icon: "👩‍🏫", title: "Women & Youth", color: "#E65100", light: "#FFF3E0", description: "Skill training, mentorship, and livelihood opportunities for women and youth." },
  { id: 4, image: "/Image/plant3.webp", icon: "🌿", title: "Environment", color: "#388E3C", light: "#F1F8E9", description: "Plantation drives, clean water initiatives, and sustainability programs." },
  { id: 5, image: "/Image/food1.webp", icon: "🍲", title: "Food & Relief", color: "#795548", light: "#EFEBE9", description: "Support for disaster-hit and undernourished communities in need." },
  { id: 6, image: "/Image/dog1.webp", icon: "🐾", title: "Animal Welfare", color: "#6A1B9A", light: "#F3E5F5", description: "Rescue, vaccination, sterilization, and adoption support for stray dogs." },
];

const waysToGive = [
  { icon: "💳", title: "One-Time Donation", accent: "#2E7D32", light: "#E8F5E9", description: "Make an immediate impact with your gift. Perfect for special occasions or when you want to contribute to a specific cause.", example: "Any amount welcome — every rupee counts!" },
  { icon: "🔄", title: "Monthly Giving", accent: "#795548", light: "#EFEBE9", description: "Join our Circle of Hope by supporting us every month. Sustainable funding helps us plan better, longer programs.", example: "₹500/month = ₹6,000 annual impact" },
  { icon: "👶", title: "Sponsor a Child", accent: "#1565C0", light: "#E3F2FD", description: "Directly change the life of someone in need. Get regular updates and build a personal connection with the family.", example: "₹2,000/month sponsors a child's education" },
];

const whyUs = [
  { icon: "📊", title: "100% Transparency", description: "Regular reports and updates on how your donation is used with complete financial transparency." },
  { icon: "🎯", title: "Direct Impact", description: "Funds go directly to communities and causes that need support — no middlemen, maximum impact." },
  { icon: "🌍", title: "Community of Changemakers", description: "You join thousands of people working together to create lasting positive change across India." },
];

const impactNumbers = [
  { num: "₹100", label: "Buys a child's school supplies" },
  { num: "₹500", label: "Provides medical aid to a patient"},
  { num: "₹1,000", label: "Sponsors meals for a family"},
  { num: "₹2,000", label: "Funds a child's education/month" },
];

/* ─── COMPONENT ─── */
const DonatePage = () => {
  const navigate = useNavigate();
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState({});
  const [hoveredArea, setHoveredArea] = useState(null);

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

      {/* ══ STYLES ══ */}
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

        /* ── HERO — split layout ── */
        .hero{
          min-height:100vh;background:#fff;
          display:grid;grid-template-columns:1fr 1fr;overflow:hidden;
        }
        .hero-left{
          background:linear-gradient(150deg,#FAFAF5 0%,#F5F5DC 100%);
          display:flex;flex-direction:column;justify-content:center;
          padding:100px 56px 80px 64px;
          border-right:1px solid rgba(46,125,50,0.1);
        }
        .hero-eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:26px;}
        .hero-eyebrow-line{height:2px;width:28px;background:#2E7D32;border-radius:2px;flex-shrink:0;}
        .hero-eyebrow-text{font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#2E7D32;}
        .hero-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,3.8vw,3.4rem);
          font-weight:900;line-height:1.1;letter-spacing:-0.5px;color:#1C2B1C;margin-bottom:8px;
        }
        .hero-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .hero-divider{width:44px;height:3px;border-radius:2px;margin:18px 0;background:linear-gradient(90deg,#2E7D32,#66BB6A);}
        .hero-sub{font-size:clamp(0.84rem,1.3vw,0.94rem);color:#4A5E4A;line-height:1.82;margin-bottom:14px;max-width:420px;}
        .hero-quote{
          background:#fff;border-radius:14px;padding:16px 20px;margin-bottom:36px;
          border-left:3px solid #388E3C;
          box-shadow:0 2px 16px rgba(46,125,50,0.08);
        }
        .hero-quote-text{font-size:0.84rem;font-style:italic;color:#2C3E2C;line-height:1.7;}
        .hero-btns{display:flex;gap:12px;flex-wrap:wrap;}
        .hero-stats{
          display:flex;gap:0;margin-top:40px;padding-top:28px;
          border-top:1px solid rgba(46,125,50,0.12);
        }
        .hero-stat{display:flex;flex-direction:column;gap:3px;padding:0 22px;}
        .hero-stat:first-child{padding-left:0;}
        .hero-stat + .hero-stat{border-left:1px solid rgba(46,125,50,0.15);}
        .hero-stat-num{font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:900;color:#2E7D32;line-height:1;}
        .hero-stat-lbl{font-size:0.66rem;color:#5E6E5E;font-weight:600;letter-spacing:0.3px;}

        /* Hero right */
        .hero-right{
          background:#fff;display:flex;flex-direction:column;
          justify-content:center;align-items:center;padding:60px 48px;gap:16px;
        }

        /* QR sticky card */
        .qr-card{
          width:100%;max-width:360px;background:#fff;border-radius:24px;
          border:1.5px solid rgba(46,125,50,0.1);
          box-shadow:0 8px 40px rgba(46,125,50,0.1);overflow:hidden;
        }
        .qr-hd{
          background:linear-gradient(135deg,#2E7D32,#388E3C 55%,#795548);
          padding:20px 24px;display:flex;align-items:center;gap:12px;
        }
        .qr-hd-icon{width:38px;height:38px;border-radius:11px;background:rgba(255,255,255,0.18);
          display:flex;align-items:center;justify-content:center;font-size:18px;}
        .qr-hd-title{font-size:0.84rem;font-weight:700;color:#fff;}
        .qr-hd-sub{font-size:0.68rem;color:rgba(255,255,255,0.7);}
        .qr-body{padding:24px;text-align:center;}
        .qr-img-wrap{
          width:180px;height:180px;border-radius:16px;margin:0 auto 16px;
          border:2px solid rgba(46,125,50,0.15);overflow:hidden;
          box-shadow:0 6px 24px rgba(46,125,50,0.12);transition:transform 0.3s ease;
        }
        .qr-img-wrap:hover{transform:scale(1.04);}
        .qr-img{width:100%;height:100%;object-fit:cover;display:block;}
        .qr-apps{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:16px;}
        .qr-app{background:#F0F7F0;color:#2E7D32;border:1px solid rgba(46,125,50,0.18);
          border-radius:8px;padding:3px 9px;font-size:0.67rem;font-weight:700;}
        .qr-hint{
          background:linear-gradient(135deg,rgba(46,125,50,0.06),rgba(121,85,72,0.04));
          border:1.5px solid rgba(46,125,50,0.1);border-left:3px solid #388E3C;
          border-radius:12px;padding:12px 16px;
          font-size:0.73rem;color:#4A5E4A;line-height:1.6;margin-bottom:16px;text-align:left;
        }

        /* Impact amount pills */
        .impact-pills{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:360px;}
        .impact-pill{
          background:#fff;border-radius:14px;padding:14px 14px;
          border:1.5px solid rgba(46,125,50,0.1);
          box-shadow:0 2px 12px rgba(46,125,50,0.06);
          display:flex;align-items:center;gap:10px;
          transition:all 0.25s ease;
        }
        .impact-pill:hover{border-color:rgba(46,125,50,0.3);transform:translateY(-2px);box-shadow:0 6px 20px rgba(46,125,50,0.1);}
        .impact-pill-icon{font-size:18px;flex-shrink:0;}
        .impact-pill-num{font-family:'Playfair Display',serif;font-size:0.9rem;font-weight:900;color:#2E7D32;display:block;line-height:1;}
        .impact-pill-lbl{font-size:0.62rem;color:#5E6E5E;line-height:1.3;}

        /* ── Shared sections ── */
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
        .sec-sub{font-size:clamp(0.82rem,1.5vw,0.95rem);color:#5E6E5E;max-width:560px;margin:0 auto;line-height:1.75;}

        .ornament{display:flex;align-items:center;gap:12px;justify-content:center;margin-bottom:14px;}
        .orn-line{height:1.5px;width:44px;}
        .orn-l{background:linear-gradient(90deg,transparent,rgba(46,125,50,0.4));}
        .orn-r{background:linear-gradient(90deg,rgba(46,125,50,0.4),transparent);}
        .orn-dot{width:6px;height:6px;border-radius:50%;background:#388E3C;}

        /* Donation areas grid */
        .areas-bg{background:linear-gradient(160deg,#FAFAF5 0%,#F0F7F0 40%,#FEFEFE 100%);position:relative;}
        .areas-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,0.018) 40px,rgba(46,125,50,0.018) 80px);}

        .areas-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}

        .area-card{
          background:#fff;border-radius:22px;overflow:hidden;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.45s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity:0;transform:translateY(32px);
          cursor:default;
        }
        .area-card.vis{opacity:1;transform:translateY(0);}
        .area-card:hover{transform:translateY(-10px) scale(1.01);box-shadow:0 28px 64px rgba(46,125,50,0.15);border-color:rgba(46,125,50,0.2);}

        .area-img-wrap{position:relative;overflow:hidden;}
        .area-img{width:100%;height:180px;object-fit:cover;object-position:top;display:block;transition:transform 0.5s ease;}
        .area-card:hover .area-img{transform:scale(1.07);}
        .area-img-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(28,43,28,0.4),transparent 55%);}
        .area-badge{position:absolute;top:12px;left:12px;padding:4px 12px;border-radius:50px;
          font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#fff;}
        .area-icon-wrap{position:absolute;bottom:12px;right:12px;
          width:36px;height:36px;border-radius:11px;
          background:rgba(255,255,255,0.92);backdrop-filter:blur(6px);
          display:flex;align-items:center;justify-content:center;font-size:18px;
          border:1.5px solid rgba(255,255,255,0.7);}
        .area-body{padding:20px 22px;}
        .area-title{font-size:0.95rem;font-weight:800;color:#1C2B1C;margin-bottom:7px;}
        .area-desc{font-size:0.78rem;color:#5E6E5E;line-height:1.7;}

        /* Ways to give */
        .ways-bg{
          background:linear-gradient(160deg,#fff 0%,#F5F5DC 40%,#FAFAF5 100%);
          position:relative;
        }
        .ways-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}

        .way-card{
          background:#fff;border-radius:24px;padding:36px 28px;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.4s ease;opacity:0;transform:translateY(28px);
          position:relative;overflow:hidden;
        }
        .way-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;
          transform:scaleX(0);transform-origin:left;transition:transform 0.35s ease;}
        .way-card.vis{opacity:1;transform:translateY(0);}
        .way-card:hover{transform:translateY(-8px);box-shadow:0 24px 56px rgba(46,125,50,0.13);border-color:rgba(46,125,50,0.18);}
        .way-card:hover::before{transform:scaleX(1);}

        .way-icon{width:60px;height:60px;border-radius:18px;margin-bottom:20px;
          display:flex;align-items:center;justify-content:center;font-size:28px;
          transition:transform 0.3s ease;border:1.5px solid;}
        .way-card:hover .way-icon{transform:scale(1.1) rotate(-5deg);}
        .way-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:800;color:#1C2B1C;margin-bottom:10px;}
        .way-desc{font-size:0.79rem;color:#5E6E5E;line-height:1.72;margin-bottom:16px;}
        .way-example{
          border-radius:10px;padding:10px 14px;
          font-size:0.74rem;font-weight:700;
        }

        /* Why us */
        .why-bg{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .why-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .why-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;position:relative;z-index:2;}

        .why-card{
          background:rgba(255,255,255,0.07);border-radius:22px;padding:32px 24px;
          border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(12px);
          transition:all 0.35s ease;opacity:0;transform:translateY(24px);
          position:relative;overflow:hidden;text-align:center;
        }
        .why-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .why-card.vis{opacity:1;transform:translateY(0);}
        .why-card:hover{background:rgba(255,255,255,0.11);transform:translateY(-6px);}
        .why-card:hover::after{transform:scaleX(1);}
        .why-icon{width:56px;height:56px;border-radius:16px;margin:0 auto 18px;
          background:rgba(255,255,255,0.1);border:1.5px solid rgba(255,255,255,0.15);
          display:flex;align-items:center;justify-content:center;font-size:26px;
          transition:transform 0.3s ease;}
        .why-card:hover .why-icon{transform:scale(1.1) rotate(-5deg);}
        .why-title{font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:800;color:#fff;margin-bottom:10px;}
        .why-desc{font-size:0.78rem;color:rgba(255,255,255,0.75);line-height:1.72;}

        /* CTA */
        .cta-bg{background:linear-gradient(160deg,#F8FAF8 0%,#FEFEFE 100%);position:relative;overflow:hidden;}
        .cta-blob-l{position:absolute;left:-100px;top:50%;transform:translateY(-50%);width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(46,125,50,0.07),transparent);pointer-events:none;}
        .cta-blob-r{position:absolute;right:-100px;top:50%;transform:translateY(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(121,85,72,0.07),transparent);pointer-events:none;}
        .cta-box{
          background:#fff;border-radius:32px;padding:72px 56px;text-align:center;
          box-shadow:0 24px 80px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          position:relative;overflow:hidden;z-index:2;max-width:820px;margin:0 auto;
        }
        .cta-box::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32);
          background-size:300% 100%;animation:shimmer 4s linear infinite;}
        @keyframes shimmer{0%{background-position:0% 0;}100%{background-position:300% 0;}}
        .cta-title{font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.8rem,4vw,3rem);font-weight:900;color:#1C2B1C;
          margin-bottom:14px;letter-spacing:-1px;line-height:1.1;}
        .cta-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .cta-sub{font-size:clamp(0.85rem,1.5vw,0.97rem);color:#5E6E5E;margin-bottom:20px;line-height:1.8;max-width:560px;margin-left:auto;margin-right:auto;}
        .cta-note{
          background:linear-gradient(135deg,rgba(46,125,50,0.06),rgba(121,85,72,0.04));
          border:1.5px solid rgba(46,125,50,0.12);border-left:3px solid #388E3C;
          border-radius:14px;padding:18px 24px;margin-bottom:36px;max-width:560px;margin-left:auto;margin-right:auto;
          font-size:0.85rem;font-style:italic;color:#2C3E2C;line-height:1.72;
        }
        .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}

        /* Buttons */
        .btn-green{display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;border:none;
          padding:14px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(46,125,50,0.3);letter-spacing:0.3px;font-family:'Sora',sans-serif;}
        .btn-green:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(46,125,50,0.42);background:linear-gradient(135deg,#1B5E20,#2E7D32);}
        .btn-brown{display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#795548;border:2px solid #795548;
          padding:13px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;font-family:'Sora',sans-serif;}
        .btn-brown:hover{background:#795548;color:#fff;transform:translateY(-3px);box-shadow:0 8px 24px rgba(121,85,72,0.3);}
        .btn-submit{
          width:100%;padding:13px;border-radius:12px;border:none;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          color:#fff;font-family:'Sora',sans-serif;font-weight:700;font-size:0.82rem;
          cursor:pointer;transition:all 0.3s ease;letter-spacing:0.5px;
          box-shadow:0 6px 20px rgba(46,125,50,0.28);}
        .btn-submit:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(46,125,50,0.38);background:linear-gradient(135deg,#1B5E20,#2E7D32);}

        @keyframes fadeInUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}

        /* Responsive */
        @media(max-width:1100px){
          .hero{grid-template-columns:1fr;}
          .hero-left{padding:80px 32px 48px;border-right:none;border-bottom:1px solid rgba(46,125,50,0.1);}
          .hero-right{padding:40px 24px 60px;}
          .areas-grid{grid-template-columns:repeat(2,1fr);}
          .ways-grid{grid-template-columns:1fr;}
          .why-grid{grid-template-columns:1fr 1fr;}
        }
        @media(max-width:768px){
          .sec{padding:64px 16px;}
          .areas-grid{grid-template-columns:1fr;}
          .why-grid{grid-template-columns:1fr;}
          .hero-btns,.cta-btns{flex-direction:column;align-items:flex-start;}
          .btn-green,.btn-brown{width:100%;max-width:280px;justify-content:center;}
          .hero-left{padding:64px 20px 40px;}
          .cta-box{padding:48px 24px;}
          .impact-pills{grid-template-columns:1fr 1fr;}
        }
        @media(max-width:480px){
          .hero-stats{flex-wrap:wrap;gap:16px;}
          .hero-stat{border-left:none !important;padding:0;}
          .ways-grid{grid-template-columns:1fr;}
        }
      `}</style>

      

      {/* ══════════ HERO ══════════ */}
      <section className="hero">

        {/* LEFT */}
        <div className="hero-left">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Mannati Foundation</span>
          </div>

          <h1 className="hero-title">
            Your Gift Can<br /><em>Change a Life</em>
          </h1>

          <div className="hero-divider" />

          <p className="hero-sub">
            Every contribution brings hope to someone in need. When you donate, you are not just giving money —
          </p>

          <div className="hero-quote">
            <p className="hero-quote-text">No ATG or Tax Exemption Will Be Provided To Donors</p>
          </div>

          <div className="hero-btns">
            <a href="#donate" className="btn-green">Donate Now</a>
            <a href="/about" className="btn-brown">Learn More ↗</a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">1.2M+</span>
              <span className="hero-stat-lbl">Lives Impacted</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">98%</span>
              <span className="hero-stat-lbl">Fund Utilization</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">6</span>
              <span className="hero-stat-lbl">Cause Areas</span>
            </div>
          </div>
        </div>

        {/* RIGHT — QR + impact pills */}
        <div className="hero-right" id="donate">
          <div className="qr-card">
            <div className="qr-hd">
              <div className="qr-hd-icon">🎯</div>
              <div>
                <div className="qr-hd-title">Scan to Donate</div>
                <div className="qr-hd-sub">Secure UPI payment</div>
              </div>
            </div>
            <div className="qr-body">
              <div className="qr-img-wrap">
                <img src="/Image/QRcode.png" alt="UPI QR Code" className="qr-img" />
              </div>
              <div className="qr-apps">
                {['PhonePe', 'Google Pay', 'Paytm', 'BHIM'].map(a => (
                  <span key={a} className="qr-app">{a}</span>
                ))}
              </div>
              <div className="qr-hint">
                After payment, click the button below to submit your details for receipt and updates.
              </div>
              <button className="btn-submit" onClick={() => navigate('/donate-now')}>
                Submit Details After Payment →
              </button>
            </div>
          </div>

          {/* Impact amount pills */}
          <div className="impact-pills">
            {impactNumbers.map((n, i) => (
              <div key={i} className="impact-pill">
                <span className="impact-pill-icon">{n.icon}</span>
                <div>
                  <span className="impact-pill-num">{n.num}</span>
                  <span className="impact-pill-lbl">{n.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHERE YOUR DONATION GOES ══════════ */}
      <section className="sec areas-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('areas-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Your Impact</span>
            <h2 className="sec-title">Where Your <em>Donation Goes</em></h2>
            <p className="sec-sub">Every rupee you donate is directed to one of our six key impact areas, each transforming lives in meaningful ways.</p>
          </div>
          <div className="areas-grid">
            {donationAreas.map((area, i) => (
              <div
                key={area.id}
                className={`area-card ${visible[`area-${i}`] ? 'vis' : ''}`}
                data-reveal={`area-${i}`}
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
                onMouseEnter={() => setHoveredArea(area.id)}
                onMouseLeave={() => setHoveredArea(null)}
              >
                <div className="area-img-wrap">
                  <img src={area.image} alt={area.title} className="area-img" />
                  <div className="area-img-overlay" />
                  <span className="area-badge" style={{ background: area.color }}>{area.title}</span>
                  <div className="area-icon-wrap">{area.icon}</div>
                </div>
                <div className="area-body">
                  <div className="area-title">{area.title}</div>
                  <p className="area-desc">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WAYS TO GIVE ══════════ */}
      <section className="sec ways-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('ways-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Ways to Give</span>
            <h2 className="sec-title">Choose How to <em>Contribute</em></h2>
            <p className="sec-sub">Your generosity can change lives in more ways than one. Pick the giving method that works best for you.</p>
          </div>
          <div className="ways-grid">
            {waysToGive.map((way, i) => (
              <div
                key={way.id}
                className={`way-card ${visible[`way-${i}`] ? 'vis' : ''}`}
                data-reveal={`way-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <style>{`.way-${i}::before{background:linear-gradient(90deg,${way.accent},${way.accent}88);}`}</style>
                <div className={`way-icon way-${i}`} style={{ background: way.light, borderColor: `${way.accent}22` }}>
                  {way.icon}
                </div>
                <div className="way-title">{way.title}</div>
                <p className="way-desc">{way.description}</p>
                <div className="way-example" style={{ background: way.light, color: way.accent }}>
                  {way.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHY DONATE TO US ══════════ */}
      <section className="sec why-bg">
        <div className="why-mesh" />
        <div className="why-pattern" />
        <div className="sec-inner">
          <div className="sec-head" style={{ position: 'relative', zIndex: 2 }} {...rev('why-head')}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 50, fontSize: 10, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', background: 'rgba(102,187,106,0.15)', color: '#A5D6A7', border: '1.5px solid rgba(102,187,106,0.25)', marginBottom: 14 }}>Why Choose Us</span>
            <h2 className="sec-title" style={{ color: '#fff' }}>Why Donate to <em style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Mannati Foundation</em></h2>
            <p className="sec-sub" style={{ color: 'rgba(165,214,167,0.8)' }}>We are committed to making every rupee count — with transparency, direct impact, and community at the core.</p>
          </div>
          <div className="why-grid">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className={`why-card ${visible[`why-${i}`] ? 'vis' : ''}`}
                data-reveal={`why-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <div className="why-icon">{item.icon}</div>
                <div className="why-title">{item.title}</div>
                <p className="why-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="sec cta-bg">
        <div className="cta-blob-l" />
        <div className="cta-blob-r" />
        <div className="cta-box" {...rev('cta')}>
          <span className="sec-chip" style={{ marginBottom: 20, display: 'inline-block' }}>Together We Rise</span>
          <h2 className="cta-title">
            Together, We Can<br /><em>Create Change</em>
          </h2>
          <p className="cta-sub" style={{ marginBottom: 20 }}>
            Together, we can create a world filled with hope, kindness, and opportunity. Your donation today becomes someone's hope tomorrow.
          </p>
          <div className="cta-note">
            "Start Making a Difference Today — Scan the QR code above or click below to begin your journey of creating positive impact in communities across India."
          </div>
          <div className="cta-btns">
            <button className="btn-green" style={{ padding: '15px 36px', fontSize: '0.9rem' }} onClick={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })}>
              Donate Now
            </button>
            <a href="/contact" className="btn-brown" style={{ padding: '14px 36px', fontSize: '0.9rem' }}>
              Contact Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DonatePage;