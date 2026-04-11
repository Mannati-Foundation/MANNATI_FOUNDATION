import React, { useState, useEffect } from 'react';

/* ─── DATA ─── */
const supportAreas = [
  { id: 1, icon: "📚", title: "Free Education & Coaching", color: "#2E7D32", light: "#E8F5E9", description: "Provide free education and coaching to underprivileged students, giving them the foundation for a brighter future." },
  { id: 2, icon: "🏥", title: "Healthcare Camps", color: "#1565C0", light: "#E3F2FD", description: "Offer healthcare camps and medical support in rural & slum areas where medical facilities are scarce." },
  { id: 3, icon: "🍲", title: "Food & Essential Supplies", color: "#795548", light: "#EFEBE9", description: "Distribute food, clothes, and essential supplies to needy families struggling with basic necessities." },
  { id: 4, icon: "👩‍🏫", title: "Women & Youth Empowerment", color: "#E65100", light: "#FFF3E0", description: "Empower women and youth with skill training & employment opportunities for sustainable livelihoods." },
  { id: 5, icon: "🐾", title: "Rescue Dogs", color: "#6A1B9A", light: "#F3E5F5", description: "Provide safe shelter and care to abandoned and stray dogs. Distribute daily meals and clean water to hungry strays." },
];

const helpWays = [
  { id: 1, icon: "💵", title: "Donate", accent: "#2E7D32", description: "Any amount helps us reach more lives. Every rupee counts towards creating positive change." },
  { id: 2, icon: "🤝", title: "Sponsor a Child", accent: "#795548", description: "Support a child's education and future. Be the reason someone achieves their dreams." },
  { id: 3, icon: "🎁", title: "In-kind Support", accent: "#1565C0", description: "Books, clothes, medicines, or resources are always welcome and deeply appreciated." },
  { id: 4, icon: "📢", title: "Spread the Word", accent: "#E65100", description: "Share our mission with your friends & family. Help us reach more hearts and hands." },
];

/* ─── COMPONENT ─── */
const FundraisingCampaignPage = () => {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState({});
  const [qrHovered, setQrHovered] = useState(false);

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

        /* HERO — clean split layout, no animations */
        .hero{
          min-height:100vh; background:#fff;
          display:grid; grid-template-columns:1fr 1fr;
          overflow:hidden;
        }

        /* Left — cream text side */
        .hero-left{
          background:linear-gradient(150deg,#FAFAF5 0%,#F5F5DC 100%);
          display:flex; flex-direction:column; justify-content:center;
          padding:100px 56px 80px 64px;
          border-right:1px solid rgba(46,125,50,0.1);
        }
        .hero-eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:26px;}
        .hero-eyebrow-line{height:2px;width:28px;background:#2E7D32;border-radius:2px;flex-shrink:0;}
        .hero-eyebrow-text{font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#2E7D32;}

        .hero-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,3.8vw,3.4rem);
          font-weight:900;line-height:1.1;letter-spacing:-0.5px;
          color:#1C2B1C;margin-bottom:8px;
        }
        .hero-title em{
          font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .hero-divider{width:44px;height:3px;border-radius:2px;margin:18px 0;background:linear-gradient(90deg,#2E7D32,#66BB6A);}
        .hero-sub{font-size:clamp(0.84rem,1.3vw,0.94rem);color:#4A5E4A;line-height:1.82;margin-bottom:34px;max-width:400px;}
        .hero-btns{display:flex;gap:12px;flex-wrap:wrap;}

        .hero-stats{
          display:flex;gap:0;margin-top:44px;padding-top:28px;
          border-top:1px solid rgba(46,125,50,0.12);
        }
        .hero-stat{display:flex;flex-direction:column;gap:3px;padding:0 24px;}
        .hero-stat:first-child{padding-left:0;}
        .hero-stat + .hero-stat{border-left:1px solid rgba(46,125,50,0.15);}
        .hero-stat-num{font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:900;color:#2E7D32;line-height:1;}
        .hero-stat-lbl{font-size:0.66rem;color:#5E6E5E;font-weight:600;letter-spacing:0.3px;}

        /* Right — white card side */
        .hero-right{
          background:#fff;display:flex;flex-direction:column;
          justify-content:center;align-items:center;
          padding:60px 48px;gap:16px;
        }

        /* Impact card */
        .hero-card{
          width:100%;max-width:380px;background:#fff;border-radius:22px;
          border:1.5px solid rgba(46,125,50,0.1);
          box-shadow:0 6px 32px rgba(46,125,50,0.08);overflow:hidden;
        }
        .hero-card-hd{
          background:linear-gradient(135deg,#2E7D32,#388E3C 55%,#795548);
          padding:18px 22px;display:flex;align-items:center;gap:12px;
        }
        .hero-card-hd-icon{width:38px;height:38px;border-radius:11px;background:rgba(255,255,255,0.18);
          display:flex;align-items:center;justify-content:center;font-size:18px;}
        .hero-card-hd-title{font-size:0.84rem;font-weight:700;color:#fff;}
        .hero-card-hd-sub{font-size:0.67rem;color:rgba(255,255,255,0.7);}
        .hero-card-body{padding:4px 0;}

        .hero-row{
          display:flex;align-items:center;gap:13px;
          padding:13px 20px;border-bottom:1px solid rgba(46,125,50,0.06);
        }
        .hero-row:last-child{border-bottom:none;}
        .hero-row-icon{width:36px;height:36px;border-radius:10px;flex-shrink:0;
          display:flex;align-items:center;justify-content:center;font-size:17px;}
        .hero-row-title{font-size:0.78rem;font-weight:700;color:#1C2B1C;}
        .hero-row-sub{font-size:0.68rem;color:#5E6E5E;margin-top:1px;}
        .hero-row-badge{margin-left:auto;border-radius:8px;padding:3px 9px;
          font-size:0.66rem;font-weight:700;white-space:nowrap;flex-shrink:0;}

        /* Two mini stat cards */
        .hero-mini-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;max-width:380px;}
        .hero-mini{
          background:#F8FAF8;border-radius:16px;padding:18px 16px;text-align:center;
          border:1.5px solid rgba(46,125,50,0.08);
        }
        .hero-mini-icon{font-size:22px;display:block;margin-bottom:6px;}
        .hero-mini-num{font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:900;color:#2E7D32;display:block;}
        .hero-mini-lbl{font-size:0.64rem;color:#5E6E5E;font-weight:600;}

        /* About bar */
        .about-bar{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .about-bar-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .about-bar-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .about-inner{max-width:960px;margin:0 auto;padding:72px 24px;position:relative;z-index:2;text-align:center;}
        .about-chip{display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:rgba(102,187,106,0.15);color:#A5D6A7;
          border:1.5px solid rgba(102,187,106,0.25);margin-bottom:20px;}
        .about-title{font-family:'Playfair Display',serif;
          font-size:clamp(1.5rem,3vw,2.2rem);font-weight:900;color:#fff;
          margin-bottom:20px;letter-spacing:-0.5px;}
        .about-text{font-size:clamp(0.85rem,1.6vw,1rem);color:rgba(165,214,167,0.85);line-height:1.85;max-width:720px;margin:0 auto;}
        .about-text strong{color:#A5D6A7;}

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
        .sec-sub{font-size:clamp(0.82rem,1.5vw,0.95rem);color:#5E6E5E;max-width:560px;margin:0 auto;line-height:1.75;}

        .ornament{display:flex;align-items:center;gap:12px;justify-content:center;margin-bottom:14px;}
        .orn-line{height:1.5px;width:44px;}
        .orn-l{background:linear-gradient(90deg,transparent,rgba(46,125,50,0.4));}
        .orn-r{background:linear-gradient(90deg,rgba(46,125,50,0.4),transparent);}
        .orn-dot{width:6px;height:6px;border-radius:50%;background:#388E3C;}

        /* Support area cards */
        .support-bg{background:linear-gradient(160deg,#FAFAF5 0%,#F0F7F0 40%,#FEFEFE 100%);position:relative;}
        .support-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,0.018) 40px,rgba(46,125,50,0.018) 80px);}

        .support-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px;}

        .support-card{
          background:#fff;border-radius:24px;padding:36px 28px;text-align:center;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.45s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity:0;transform:translateY(32px);position:relative;overflow:hidden;
        }
        .support-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .support-card.vis{opacity:1;transform:translateY(0);}
        .support-card:hover{transform:translateY(-10px) scale(1.01);box-shadow:0 28px 64px rgba(46,125,50,0.14);border-color:rgba(46,125,50,0.2);}
        .support-card:hover::after{transform:scaleX(1);}

        .support-icon{width:72px;height:72px;border-radius:22px;margin:0 auto 20px;
          display:flex;align-items:center;justify-content:center;font-size:32px;
          transition:transform 0.3s ease;border:1.5px solid;}
        .support-card:hover .support-icon{transform:scale(1.1) rotate(-6deg);}
        .support-title{font-size:0.98rem;font-weight:800;color:#1C2B1C;margin-bottom:10px;}
        .support-desc{font-size:0.8rem;color:#5E6E5E;line-height:1.72;}

        /* Help ways */
        .help-bg{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .help-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .help-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .help-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;position:relative;z-index:2;}

        .help-card{
          background:rgba(255,255,255,0.07);border-radius:24px;padding:36px 24px;text-align:center;
          border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(12px);
          transition:all 0.4s ease;opacity:0;transform:translateY(28px);
          position:relative;overflow:hidden;
        }
        .help-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .help-card.vis{opacity:1;transform:translateY(0);}
        .help-card:hover{background:rgba(255,255,255,0.12);transform:translateY(-8px);box-shadow:0 20px 50px rgba(0,0,0,0.2);}
        .help-card:hover::before{transform:scaleX(1);}
        .help-icon{width:64px;height:64px;border-radius:20px;margin:0 auto 18px;
          display:flex;align-items:center;justify-content:center;font-size:30px;
          background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.15);
          transition:transform 0.3s ease;}
        .help-card:hover .help-icon{transform:scale(1.1) rotate(-5deg);}
        .help-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:800;color:#fff;margin-bottom:10px;}
        .help-desc{font-size:0.78rem;color:rgba(255,255,255,0.75);line-height:1.72;}

        /* Donation section */
        .donate-bg{
          background:linear-gradient(160deg,#F5F5DC 0%,#F8FAF8 40%,#FFF8E1 100%);
          position:relative;overflow:hidden;
        }
        .donate-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 30% 50%,rgba(46,125,50,0.06) 0%,transparent 55%),
                     radial-gradient(ellipse at 70% 50%,rgba(121,85,72,0.05) 0%,transparent 55%);}

        .donate-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start;}

        /* QR card */
        .qr-card{
          background:#fff;border-radius:28px;overflow:hidden;
          box-shadow:0 20px 60px rgba(46,125,50,0.12),0 0 0 1px rgba(46,125,50,0.07);
          position:relative;
        }
        .qr-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32);
          background-size:300% 100%;animation:shimmer 4s linear infinite;}
        @keyframes shimmer{0%{background-position:0% 0;}100%{background-position:300% 0;}}

        .qr-top{background:linear-gradient(135deg,#2E7D32,#388E3C 50%,#795548);padding:28px 32px;}
        .qr-top-title{font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:800;color:#fff;margin-bottom:4px;}
        .qr-top-sub{font-size:0.72rem;color:rgba(255,255,255,0.7);}

        .qr-body{padding:32px;}
        .qr-img-wrap{
          width:200px;height:200px;border-radius:20px;margin:0 auto 20px;
          border:3px solid rgba(46,125,50,0.2);overflow:hidden;
          box-shadow:0 8px 32px rgba(46,125,50,0.15);
          transition:transform 0.3s ease;
        }
        .qr-img-wrap:hover{transform:scale(1.04);}
        .qr-img{width:100%;height:100%;object-fit:cover;display:block;}
        .qr-upi{text-align:center;margin-bottom:20px;}
        .qr-upi-label{font-size:0.7rem;font-weight:700;color:#2E7D32;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px;}
        .qr-upi-apps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;}
        .upi-badge{background:#F0F7F0;color:#2E7D32;border:1px solid rgba(46,125,50,0.2);
          border-radius:8px;padding:4px 10px;font-size:0.68rem;font-weight:700;}
        .qr-hint{
          background:linear-gradient(135deg,rgba(46,125,50,0.06),rgba(121,85,72,0.04));
          border:1.5px solid rgba(46,125,50,0.12);border-radius:14px;
          padding:14px 18px;font-size:0.76rem;color:#4A5E4A;line-height:1.65;margin-bottom:20px;
          border-left:3px solid #388E3C;
        }

        /* Right side info */
        .donate-info{position:sticky;top:100px;}
        .donate-info-title{font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.5rem,3vw,2.2rem);font-weight:900;color:#1C2B1C;
          margin-bottom:14px;letter-spacing:-0.5px;line-height:1.2;}
        .donate-info-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .donate-info-sub{font-size:0.88rem;color:#4A5E4A;line-height:1.85;margin-bottom:28px;}

        .donate-steps{margin-bottom:32px;}
        .donate-step{display:flex;align-items:flex-start;gap:16px;padding:16px 0;border-bottom:1px solid rgba(46,125,50,0.08);}
        .donate-step:last-child{border-bottom:none;}
        .step-num{width:36px;height:36px;border-radius:12px;flex-shrink:0;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          display:flex;align-items:center;justify-content:center;
          font-weight:800;font-size:0.82rem;color:#fff;
          box-shadow:0 4px 12px rgba(46,125,50,0.3);}
        .step-text{font-size:0.85rem;color:#2C3E2C;font-weight:500;line-height:1.5;padding-top:6px;}
        .step-text strong{color:#1C2B1C;font-weight:700;}

        /* Quote card */
        .quote-card{
          background:#fff;border-radius:22px;padding:28px 28px;
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          border:1.5px solid rgba(46,125,50,0.08);
          position:relative;overflow:hidden;
        }
        .quote-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;
          background:linear-gradient(180deg,#2E7D32,#66BB6A);}
        .quote-mark{font-family:'Playfair Display',serif;font-size:60px;
          line-height:0.8;color:rgba(46,125,50,0.15);margin-bottom:12px;display:block;}
        .quote-text{font-size:0.88rem;font-style:italic;color:#2C3E2C;line-height:1.75;margin-bottom:12px;}
        .quote-attr{font-size:0.74rem;font-weight:700;color:#795548;letter-spacing:0.5px;}

        /* CTA final */
        .cta-bg{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .cta-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .cta-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .cta-inner{max-width:800px;margin:0 auto;padding:88px 24px;text-align:center;position:relative;z-index:2;}
        .cta-chip{display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:rgba(102,187,106,0.15);color:#A5D6A7;
          border:1.5px solid rgba(102,187,106,0.25);margin-bottom:20px;}
        .cta-title{font-family:'Playfair Display',serif;
          font-size:clamp(1.6rem,4vw,3rem);font-weight:900;color:#fff;
          margin-bottom:16px;letter-spacing:-1px;line-height:1.1;}
        .cta-title em{font-style:italic;
          background:linear-gradient(135deg,#66BB6A,#A5D6A7);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .cta-sub{font-size:clamp(0.85rem,1.6vw,1rem);color:rgba(165,214,167,0.85);margin-bottom:44px;line-height:1.8;max-width:560px;margin-left:auto;margin-right:auto;}
        .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}

        /* Shared buttons */
        .btn-green{display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;border:none;
          padding:14px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(46,125,50,0.3);letter-spacing:0.3px;font-family:'Sora',sans-serif;}
        .btn-green:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(46,125,50,0.42);background:linear-gradient(135deg,#1B5E20,#2E7D32);}
        .btn-white{display:inline-flex;align-items:center;gap:8px;
          background:#fff;color:#2E7D32;border:none;
          padding:14px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(0,0,0,0.12);letter-spacing:0.3px;font-family:'Sora',sans-serif;}
        .btn-white:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(0,0,0,0.2);background:#F0F7F0;}
        .btn-brown{display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#795548;border:2px solid #795548;
          padding:13px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;font-family:'Sora',sans-serif;}
        .btn-brown:hover{background:#795548;color:#fff;transform:translateY(-3px);box-shadow:0 8px 24px rgba(121,85,72,0.3);}
        .btn-outline-white{display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#fff;border:2px solid rgba(255,255,255,0.45);
          padding:13px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;font-family:'Sora',sans-serif;
          backdrop-filter:blur(8px);}
        .btn-outline-white:hover{background:rgba(255,255,255,0.12);border-color:#fff;transform:translateY(-3px);}

        @keyframes fadeInUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}

        /* Responsive */
        @media(max-width:1100px){
          .hero{grid-template-columns:1fr;}
          .hero-left{padding:80px 32px 48px;border-right:none;border-bottom:1px solid rgba(46,125,50,0.1);}
          .hero-right{padding:40px 24px 60px;}
          .donate-grid{grid-template-columns:1fr;gap:40px;}
          .donate-info{position:static;}
          .help-grid{grid-template-columns:repeat(2,1fr);}
        }
        @media(max-width:768px){
          .sec{padding:64px 16px;}
          .support-grid{grid-template-columns:1fr;}
          .help-grid{grid-template-columns:1fr 1fr;}
          .hero-btns,.cta-btns{flex-direction:column;align-items:flex-start;}
          .btn-green,.btn-brown,.btn-white,.btn-outline-white{width:100%;max-width:280px;justify-content:center;}
          .hero-left{padding:64px 20px 40px;}
          .hero-stats{gap:0;}
          .hero-stat{padding:0 16px;}
        }
        @media(max-width:480px){
          .help-grid{grid-template-columns:1fr;}
          .hero-mini-row{grid-template-columns:1fr 1fr;}
        }
      `}</style>

      

      {/* ══════════ HERO ══════════ */}
      <section className="hero">

        {/* LEFT — Text */}
        <div className="hero-left">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Fundraising Campaign</span>
          </div>

          <h1 className="hero-title">
            Change Lives<br />with Your<br /><em>Generosity</em>
          </h1>

          <div className="hero-divider" />

          <p className="hero-sub">
            Building a society where no child is deprived of education, no family sleeps hungry, and no life is left behind. Every rupee you give creates lasting positive change.
          </p>

          <div className="hero-btns">
            <a href="/getinvolved/donate" className="btn-green"> Donate Now</a>
            <a href="/about" className="btn-brown">Learn More ↗</a>
          </div>

          {/* Inline stats */}
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">1.2M+</span>
              <span className="hero-stat-lbl">Lives Touched</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">2,500+</span>
              <span className="hero-stat-lbl">Students Supported</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">45+</span>
              <span className="hero-stat-lbl">Partners</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Visual cards */}
        <div className="hero-right">

          {/* Impact card */}
          <div className="hero-card">
            <div className="hero-card-hd">
              <div className="hero-card-hd-icon">🎯</div>
              <div>
                <div className="hero-card-hd-title">Where Your Money Goes</div>
                <div className="hero-card-hd-sub">Direct community impact</div>
              </div>
            </div>
            <div className="hero-card-body">
              {[
                { icon: "📚", bg: "#E8F5E9", title: "Free Education", sub: "Students & coaching", badge: "2,500+", badgeBg: "#E8F5E9", badgeColor: "#2E7D32" },
                { icon: "🏥", bg: "#E3F2FD", title: "Healthcare Camps", sub: "Rural & slum areas", badge: "50+ Camps", badgeBg: "#E3F2FD", badgeColor: "#1565C0" },
                { icon: "🍲", bg: "#EFEBE9", title: "Food & Supplies", sub: "Needy families", badge: "Daily", badgeBg: "#EFEBE9", badgeColor: "#795548" },
                { icon: "👩‍🏫", bg: "#FFF3E0", title: "Women Empowerment", sub: "Skills & employment", badge: "Active", badgeBg: "#FFF3E0", badgeColor: "#E65100" },
              ].map((r, i) => (
                <div key={i} className="hero-row">
                  <div className="hero-row-icon" style={{ background: r.bg }}>{r.icon}</div>
                  <div>
                    <div className="hero-row-title">{r.title}</div>
                    <div className="hero-row-sub">{r.sub}</div>
                  </div>
                  <span className="hero-row-badge" style={{ background: r.badgeBg, color: r.badgeColor }}>{r.badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Two mini cards */}
          <div className="hero-mini-row">
            <div className="hero-mini">
              <span className="hero-mini-icon">🐾</span>
              <span className="hero-mini-num">500+</span>
              <span className="hero-mini-lbl">Dogs Rescued</span>
            </div>
            <div className="hero-mini">
              <span className="hero-mini-icon">💚</span>
              <span className="hero-mini-num">98%</span>
              <span className="hero-mini-lbl">Fund Utilization</span>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════ ABOUT BAR ══════════ */}
      <div className="about-bar">
        <div className="about-bar-mesh" />
        <div className="about-bar-pattern" />
        <div className="about-inner" {...rev('about')}>
          <span className="about-chip"> About Us</span>
          <h2 className="about-title">What is Mannati Foundation?</h2>
          <p className="about-text">
            Mannati Foundation is a registered trust dedicated to uplifting underprivileged communities through <strong>education, healthcare, skill development, and social welfare programs</strong>. Our mission is to bring hope, dignity, and opportunities to those who need it most — one community at a time.
          </p>
        </div>
      </div>

      {/* ══════════ WHY WE NEED SUPPORT ══════════ */}
      <section className="sec support-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('sup-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Why Support Us</span>
            <h2 className="sec-title">What Your <em>Donation Achieves</em></h2>
            <p className="sec-sub">Every day, thousands of children, women, and families struggle without access to basic necessities. With your contribution, we can change that.</p>
          </div>
          <div className="support-grid">
            {supportAreas.map((area, i) => (
              <div
                key={area.id}
                className={`support-card ${visible[`sup-${i}`] ? 'vis' : ''}`}
                data-reveal={`sup-${i}`}
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                <div className="support-icon" style={{ background: area.light, borderColor: `${area.color}22` }}>
                  <span style={{ fontSize: 32 }}>{area.icon}</span>
                </div>
                <div className="support-title">{area.title}</div>
                <p className="support-desc">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HOW YOU CAN HELP ══════════ */}
      <section className="sec help-bg">
        <div className="help-mesh" />
        <div className="help-pattern" />
        <div className="sec-inner">
          <div className="sec-head" style={{ position: 'relative', zIndex: 2 }} {...rev('help-head')}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 50, fontSize: 10, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', background: 'rgba(102,187,106,0.15)', color: '#A5D6A7', border: '1.5px solid rgba(102,187,106,0.25)', marginBottom: 14 }}>Ways to Give</span>
            <h2 className="sec-title" style={{ color: '#fff' }}>How You Can <em style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Help</em></h2>
            <p className="sec-sub" style={{ color: 'rgba(165,214,167,0.8)' }}>Your generosity can change lives. Choose how you want to make a difference today.</p>
          </div>
          <div className="help-grid">
            {helpWays.map((way, i) => (
              <div
                key={way.id}
                className={`help-card ${visible[`help-${i}`] ? 'vis' : ''}`}
                data-reveal={`help-${i}`}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <style>{`.help-card-${i}::before{background:linear-gradient(90deg,${way.accent},${way.accent}88);}`}</style>
                <div className="help-icon">{way.icon}</div>
                <div className="help-title">{way.title}</div>
                <p className="help-desc">{way.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DONATION / QR ══════════ */}
      <section className="sec donate-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('don-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Donate Now</span>
            <h2 className="sec-title">Join Hands with <em>Mannati Foundation</em></h2>
            <p className="sec-sub">Scan the QR code below or click the donate button to make your contribution instantly and securely.</p>
          </div>

          <div className="donate-grid" {...rev('don-grid')}>
            {/* Left — QR Card */}
            <div className="qr-card">
              <div className="qr-top">
                <div className="qr-top-title"> Scan to Donate</div>
                <div className="qr-top-sub">Works with all UPI payment apps</div>
              </div>
              <div className="qr-body">
                <div
                  className="qr-img-wrap"
                  onMouseEnter={() => setQrHovered(true)}
                  onMouseLeave={() => setQrHovered(false)}
                  style={{ transform: qrHovered ? 'scale(1.06)' : 'scale(1)' }}
                >
                  <img src="/Image/QRcode.png" alt="UPI QR Code" className="qr-img" />
                </div>

                <div className="qr-upi">
                  <div className="qr-upi-label">Accepted via</div>
                  <div className="qr-upi-apps">
                    {['PhonePe', 'Google Pay', 'Paytm', 'BHIM'].map(app => (
                      <span key={app} className="upi-badge">{app}</span>
                    ))}
                  </div>
                </div>

                <div className="qr-hint">
                   After making payment, please submit your details using the button below for your receipt and donation updates.
                </div>

                <a
                  href="/donate-now"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green"
                  style={{ width: '100%', justifyContent: 'center', display: 'flex', borderRadius: 14, padding: '13px 20px' }}
                >
                  Submit Details After Payment
                </a>
              </div>
            </div>

            {/* Right — Sticky info */}
            <div className="donate-info">
              <span className="sec-chip" style={{ marginBottom: 16, display: 'inline-block' }}>Simple Steps</span>
              <h3 className="donate-info-title">How to <em>Donate</em></h3>
              <p className="donate-info-sub">Making a donation is quick, easy, and secure. Follow these simple steps to contribute to our cause and make a lasting impact.</p>

              <div className="donate-steps">
                {[
                  { n: '01', text: <><strong>Scan the QR code</strong> using any UPI app on your smartphone.</> },
                  { n: '02', text: <><strong>Enter the amount</strong> you wish to donate — every rupee counts.</> },
                  { n: '03', text: <><strong>Complete the payment</strong> securely through your UPI app.</> },
                  { n: '04', text: <><strong>Submit your details</strong> using our form to receive your receipt and updates.</> },
                ].map((step, i) => (
                  <div key={i} className="donate-step">
                    <div className="step-num">{step.n}</div>
                    <div className="step-text">{step.text}</div>
                  </div>
                ))}
              </div>

              <div className="quote-card" style={{ marginBottom: 24 }}>
                
                <p className="quote-text">The best way to find yourself is to lose yourself in the service of others.</p>
                <div className="quote-attr">— Mahatma Gandhi</div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="/getinvolved/donate" className="btn-green" style={{ padding: '12px 24px', fontSize: '0.82rem' }}>Donate Online →</a>
                <a href="/contact" className="btn-brown" style={{ padding: '11px 24px', fontSize: '0.82rem' }}> Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="cta-bg">
        <div className="cta-mesh" />
        <div className="cta-pattern" />
        <div className="cta-inner" {...rev('cta')}>
          <span className="cta-chip"> Be the Change</span>
          <h2 className="cta-title">
            Donate Today.<br /><em>Change Forever.</em>
          </h2>
          <p className="cta-sub">
            Every contribution, no matter how small, creates ripples of positive change. Join thousands of compassionate hearts who are already making a difference in communities across India.
          </p>
          <div className="cta-btns">
            <a href="/getinvolved/donate" className="btn-white"> Make a Donation</a>
            <a href="/contact" className="btn-outline-white"> Contact Us</a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FundraisingCampaignPage;