import React, { useState, useEffect, useRef } from 'react';

/* ─── DATA ─── */
const wayCards = [
  {
    icon: "💰", title: "Donate", color: "#2E7D32", light: "#E8F5E9",
    desc: "Your donation is more than money — it's hope. Every contribution helps provide education, healthcare, and support to communities in need, creating meaningful change and brighter futures.",
    href: "/getinvolved/donate", cta: "Donate Now"
  },
  {
    icon: "🤝", title: "Volunteer", color: "#795548", light: "#EFEBE9",
    desc: "Lend your time and skills to create real impact. As a volunteer with Mannati Foundation, your efforts bring hope, support, and positive change to communities that need it most.",
    href: "/getinvolved/volunteer", cta: "Join Us"
  },
  {
    icon: "📢", title: "Fundraise", color: "#1565C0", light: "#E3F2FD",
    desc: "Turn your passion into action by starting a fundraising campaign or hosting an event. Your efforts raise vital support and awareness for meaningful causes around the world.",
    href: "/campaigns", cta: "Start Campaign"
  },
];

const volunteerPerks = [
  "Flexible scheduling that fits your lifestyle",
  "Training and full support provided",
  "Connect with like-minded changemakers",
  "Make a real impact in communities",
  "Gain valuable experience and skills",
  "Access to exclusive volunteer events",
];

const impactStats = [
  { num: "10K+", label: "Active Volunteers", icon: "" },
  { num: "24K", label: "Hours Contributed", icon: "" },
  { num: "45", label: "Countries Reached", icon: "" },
  { num: "98%", label: "Satisfaction Rate", icon: "" },
];

const teamMembers = [
  { name: "Pradeep Yadav", role: "Education Lead", initials: "PY", color: "#2E7D32" },
  { name: "Isha Singh", role: "Health Coordinator", initials: "IS", color: "#795548" },
  { name: "Shresth Gupta", role: "Community Manager", initials: "SG", color: "#1565C0" },
  { name: "Shubham Singh", role: "Tech Volunteer", initials: "SS", color: "#E65100" },
];

/* ─── COMPONENT ─── */
const GetInvolved = () => {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState({});
  const [hoveredWay, setHoveredWay] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interests: '', availability: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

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

  const handleInput = e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  const rev = key => ({
    'data-reveal': key,
    style: {
      opacity: visible[key] ? 1 : 0,
      transform: visible[key] ? 'none' : 'translateY(32px)',
      transition: 'opacity 0.65s ease, transform 0.65s ease'
    }
  });

  return (
    <div style={{ fontFamily: "'Sora','Outfit',sans-serif", background: '#F8FAF8', color: '#1C2B1C', overflowX: 'hidden' }}>

      {/* ══════════ GLOBAL STYLES ══════════ */}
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
        .btt:hover{transform:translateY(-4px) scale(1.08);box-shadow:0 12px 32px rgba(46,125,50,0.55);}

        /* Hero */
        .hero{
          min-height:100vh;position:relative;overflow:hidden;
          display:flex;align-items:center;justify-content:center;
          background:linear-gradient(160deg,#F0F7F0 0%,#E8F5E9 30%,#FFF8E1 65%,#F5F5F0 100%);
          text-align:center;padding:80px 24px;
        }
        .hero-mesh{
          position:absolute;inset:0;pointer-events:none;
          background:
            radial-gradient(ellipse at 15% 80%,rgba(46,125,50,0.1) 0%,transparent 50%),
            radial-gradient(ellipse at 85% 20%,rgba(121,85,72,0.08) 0%,transparent 50%),
            radial-gradient(ellipse at 50% 50%,rgba(102,187,106,0.05) 0%,transparent 60%);
        }
        .hero-leaf{
          position:absolute;pointer-events:none;user-select:none;
          opacity:0.1;font-size:80px;line-height:1;
          animation:leafSway 7s ease-in-out infinite;
        }
        @keyframes leafSway{0%,100%{transform:rotate(-6deg) scale(1);}50%{transform:rotate(6deg) scale(1.06);}}
        @keyframes floatPill{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}

        .hero-inner{position:relative;z-index:10;max-width:820px;margin:0 auto;}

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
          font-size:clamp(2.6rem,7vw,5.5rem);
          font-weight:900;line-height:1.0;letter-spacing:-2px;color:#1C2B1C;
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
          max-width:620px;margin:0 auto 44px;
          animation:fadeInUp 0.7s ease 0.3s both;
        }
        .hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;animation:fadeInUp 0.7s ease 0.45s both;}

        /* Floating pills in hero */
        .pill{
          position:absolute;background:#fff;border-radius:16px;padding:10px 18px;
          display:flex;align-items:center;gap:10px;z-index:5;
          box-shadow:0 8px 32px rgba(0,0,0,0.1);border:1.5px solid rgba(46,125,50,0.1);
          animation:floatPill 4s ease-in-out infinite;white-space:nowrap;
        }
        .pill-icon{font-size:20px;}
        .pill-num{font-size:0.95rem;font-weight:800;color:#1C2B1C;}
        .pill-lbl{font-size:0.65rem;color:#6E6E6E;font-weight:500;}

        .arrow-bounce{
          width:24px;height:24px;border-right:2px solid #4A5E4A;border-bottom:2px solid #4A5E4A;
          transform:rotate(45deg);animation:arrowBounce 1.5s ease-in-out infinite;
        }
        @keyframes arrowBounce{0%,100%{transform:rotate(45deg) translateY(0);}50%{transform:rotate(45deg) translateY(5px);}}

        /* Ways section */
        .ways-bg{
          background:linear-gradient(160deg,#FAFAF5 0%,#F0F7F0 40%,#FFF8E1 100%);
          position:relative;overflow:hidden;
        }
        .ways-bg::before{
          content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,0.02) 40px,rgba(46,125,50,0.02) 80px);
        }

        .sec{padding:96px 24px;}
        .sec-inner{max-width:1200px;margin:0 auto;}

        .sec-head{text-align:center;margin-bottom:64px;}
        .sec-chip{
          display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:linear-gradient(135deg,rgba(46,125,50,0.1),rgba(121,85,72,0.07));
          color:#2E7D32;border:1.5px solid rgba(46,125,50,0.2);margin-bottom:14px;
        }
        .sec-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.6rem,3.5vw,2.6rem);
          font-weight:900;color:#1C2B1C;margin-bottom:14px;letter-spacing:-0.5px;line-height:1.2;
        }
        .sec-title em{
          font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .sec-sub{font-size:clamp(0.82rem,1.5vw,0.95rem);color:#5E6E5E;max-width:560px;margin:0 auto;line-height:1.75;}

        .ornament{display:flex;align-items:center;gap:12px;justify-content:center;margin-bottom:14px;}
        .orn-line{height:1.5px;width:44px;}
        .orn-l{background:linear-gradient(90deg,transparent,rgba(46,125,50,0.4));}
        .orn-r{background:linear-gradient(90deg,rgba(46,125,50,0.4),transparent);}
        .orn-dot{width:6px;height:6px;border-radius:50%;background:#388E3C;}

        /* Way cards */
        .ways-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}

        .way-card{
          background:#fff;border-radius:28px;padding:44px 32px;text-align:center;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.45s cubic-bezier(0.175,0.885,0.32,1.275);
          position:relative;overflow:hidden;
          opacity:0;transform:translateY(36px);
        }
        .way-card.vis{opacity:1;transform:translateY(0);}
        .way-card::before{
          content:'';position:absolute;top:0;left:0;right:0;height:4px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;
          transition:transform 0.4s ease;
        }
        .way-card:hover{transform:translateY(-10px) scale(1.02);box-shadow:0 28px 70px rgba(46,125,50,0.16);border-color:rgba(46,125,50,0.2);}
        .way-card:hover::before{transform:scaleX(1);}

        .way-icon-wrap{
          width:80px;height:80px;border-radius:24px;margin:0 auto 24px;
          display:flex;align-items:center;justify-content:center;font-size:36px;
          transition:transform 0.3s ease;
        }
        .way-card:hover .way-icon-wrap{transform:scale(1.1) rotate(-5deg);}

        .way-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:1.4rem;font-weight:800;margin-bottom:8px;
          position:relative;padding-bottom:16px;
        }
        .way-title::after{
          content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);
          width:36px;height:3px;border-radius:2px;
          background:linear-gradient(90deg,#2E7D32,#795548);
        }
        .way-desc{font-size:0.82rem;color:#5E6E5E;line-height:1.75;margin:18px 0 28px;}

        /* Volunteer split section */
        .vol-bg{
          background:linear-gradient(160deg,#fff 0%,#F5F5DC 40%,#FAFAF5 100%);
          position:relative;overflow:hidden;
        }
        .vol-bg::after{
          content:'';position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 80% 50%,rgba(46,125,50,0.06) 0%,transparent 55%);
        }

        .vol-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center;}

        .vol-perk{
          display:flex;align-items:center;gap:14px;padding:12px 0;
          border-bottom:1px solid rgba(46,125,50,0.08);
          transition:all 0.25s ease;
        }
        .vol-perk:last-child{border-bottom:none;}
        .vol-perk:hover{padding-left:6px;}
        .vol-check{
          width:26px;height:26px;border-radius:8px;flex-shrink:0;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          display:flex;align-items:center;justify-content:center;
          color:#fff;font-size:12px;font-weight:800;
          box-shadow:0 3px 10px rgba(46,125,50,0.3);
        }
        .vol-perk-text{font-size:0.88rem;color:#2C3E2C;font-weight:500;line-height:1.4;}

        /* Form card */
        .form-card{
          background:#fff;border-radius:28px;
          box-shadow:0 20px 60px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          overflow:hidden;position:relative;z-index:2;
        }
        .form-card-top{
          background:linear-gradient(135deg,#2E7D32,#388E3C 50%,#795548);
          padding:32px 36px;
        }
        .form-card-title{font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:800;color:#fff;margin-bottom:4px;}
        .form-card-sub{font-size:0.78rem;color:rgba(255,255,255,0.75);}
        .form-body{padding:32px 36px;}

        .form-group{margin-bottom:18px;}
        .form-label{display:block;font-size:0.75rem;font-weight:700;color:#2E7D32;letter-spacing:1px;text-transform:uppercase;margin-bottom:7px;}
        .form-input{
          width:100%;padding:12px 16px;border-radius:12px;
          border:1.5px solid rgba(46,125,50,0.15);background:#F8FAF8;
          font-family:'Sora',sans-serif;font-size:0.84rem;color:#1C2B1C;
          transition:all 0.25s ease;outline:none;
        }
        .form-input:focus{border-color:#388E3C;background:#fff;box-shadow:0 0 0 3px rgba(46,125,50,0.1);}
        .form-input::placeholder{color:#9E9E9E;}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}

        .form-select{
          width:100%;padding:12px 16px;border-radius:12px;
          border:1.5px solid rgba(46,125,50,0.15);background:#F8FAF8;
          font-family:'Sora',sans-serif;font-size:0.84rem;color:#1C2B1C;
          transition:all 0.25s ease;outline:none;cursor:pointer;
          appearance:none;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23388E3C' stroke-width='2' fill='none'/%3E%3C/svg%3E");
          background-repeat:no-repeat;background-position:right 14px center;padding-right:36px;
        }
        .form-select:focus{border-color:#388E3C;background-color:#fff;box-shadow:0 0 0 3px rgba(46,125,50,0.1);}

        .form-textarea{resize:vertical;min-height:90px;}

        /* Success state */
        .form-success{
          text-align:center;padding:48px 32px;
        }
        .form-success-icon{font-size:56px;margin-bottom:16px;display:block;}
        .form-success-title{font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;color:#2E7D32;margin-bottom:8px;}
        .form-success-sub{font-size:0.85rem;color:#5E6E5E;line-height:1.7;}

        /* Impact stats bar */
        .impact-bar{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .impact-mesh{
          position:absolute;inset:0;pointer-events:none;
          background:
            radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
            radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);
        }
        .impact-pattern{
          position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);
        }
        .impact-inner{max-width:1100px;margin:0 auto;padding:72px 24px;position:relative;z-index:2;}
        .impact-head{text-align:center;margin-bottom:56px;}
        .impact-chip{
          display:inline-block;padding:5px 16px;border-radius:50px;
          font-size:10px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;
          background:rgba(102,187,106,0.15);color:#A5D6A7;
          border:1.5px solid rgba(102,187,106,0.25);margin-bottom:14px;
        }
        .impact-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.6rem,3.5vw,2.4rem);
          font-weight:900;color:#fff;letter-spacing:-0.5px;
        }

        .impact-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}

        .impact-card{
          background:rgba(255,255,255,0.07);border-radius:22px;padding:32px 20px;text-align:center;
          border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(12px);
          transition:all 0.35s ease;
          opacity:0;transform:translateY(24px);
          position:relative;overflow:hidden;
        }
        .impact-card::before{
          content:'';position:absolute;top:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;
        }
        .impact-card.vis{opacity:1;transform:translateY(0);}
        .impact-card:hover{background:rgba(255,255,255,0.11);transform:translateY(-6px);box-shadow:0 16px 40px rgba(0,0,0,0.2);}
        .impact-card:hover::before{transform:scaleX(1);}

        .impact-icon{font-size:28px;margin-bottom:12px;display:block;}
        .impact-num{
          font-family:'Playfair Display',serif;
          font-size:2.4rem;font-weight:900;color:#fff;display:block;line-height:1;margin-bottom:8px;
        }
        .impact-lbl{font-size:0.75rem;color:rgba(165,214,167,0.8);font-weight:600;letter-spacing:0.5px;}

        /* Community / CTA */
        .cta-bg{
          background:linear-gradient(160deg,#F8FAF8 0%,#FEFEFE 100%);
          position:relative;overflow:hidden;
        }
        .cta-blob-l{position:absolute;left:-100px;top:50%;transform:translateY(-50%);width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(46,125,50,0.07),transparent);pointer-events:none;}
        .cta-blob-r{position:absolute;right:-100px;top:50%;transform:translateY(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(121,85,72,0.07),transparent);pointer-events:none;}

        .cta-box{
          background:#fff;border-radius:32px;padding:72px 56px;text-align:center;
          box-shadow:0 24px 80px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          position:relative;overflow:hidden;z-index:2;max-width:860px;margin:0 auto;
        }
        .cta-box::before{
          content:'';position:absolute;top:0;left:0;right:0;height:4px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32);
          background-size:300% 100%;animation:shimmer 4s linear infinite;
        }
        @keyframes shimmer{0%{background-position:0% 0;}100%{background-position:300% 0;}}

        .cta-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.8rem,4vw,3rem);font-weight:900;color:#1C2B1C;
          margin-bottom:14px;letter-spacing:-1px;line-height:1.1;
        }
        .cta-title em{
          font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .cta-sub{font-size:clamp(0.85rem,1.5vw,0.97rem);color:#5E6E5E;margin-bottom:44px;line-height:1.8;max-width:580px;margin-left:auto;margin-right:auto;}
        .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}

        /* Team row */
        .team-row{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin-top:48px;}
        .team-pill{
          display:flex;align-items:center;gap:10px;
          background:#fff;border:1.5px solid rgba(46,125,50,0.12);
          border-radius:50px;padding:8px 18px 8px 8px;
          box-shadow:0 4px 16px rgba(46,125,50,0.07);
          transition:all 0.3s ease;
        }
        .team-pill:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(46,125,50,0.14);border-color:rgba(46,125,50,0.25);}
        .team-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.78rem;color:#fff;flex-shrink:0;}
        .team-name{font-size:0.8rem;font-weight:700;color:#1C2B1C;}
        .team-role{font-size:0.68rem;color:#5E6E5E;}

        /* Shared buttons */
        .btn-green{
          display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          color:#fff;border:none;padding:14px 32px;
          border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(46,125,50,0.3);letter-spacing:0.3px;
        }
        .btn-green:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(46,125,50,0.42);background:linear-gradient(135deg,#1B5E20,#2E7D32);}

        .btn-brown{
          display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#795548;
          border:2px solid #795548;padding:13px 32px;
          border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
        }
        .btn-brown:hover{background:#795548;color:#fff;transform:translateY(-3px);box-shadow:0 8px 24px rgba(121,85,72,0.3);}

        .btn-submit{
          width:100%;padding:14px;border-radius:14px;border:none;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          color:#fff;font-family:'Sora',sans-serif;font-weight:700;font-size:0.88rem;
          cursor:pointer;transition:all 0.3s ease;letter-spacing:0.5px;
          box-shadow:0 6px 20px rgba(46,125,50,0.3);margin-top:8px;
        }
        .btn-submit:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(46,125,50,0.4);background:linear-gradient(135deg,#1B5E20,#2E7D32);}

        /* Animations */
        @keyframes fadeInUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}

        /* Responsive */
        @media(max-width:1100px){
          .ways-grid{grid-template-columns:1fr 1fr;}
          .vol-grid{grid-template-columns:1fr;gap:40px;}
          .impact-grid{grid-template-columns:repeat(2,1fr);}
        }
        @media(max-width:768px){
          .sec{padding:64px 16px;}
          .ways-grid{grid-template-columns:1fr;}
          .form-row{grid-template-columns:1fr;}
          .impact-grid{grid-template-columns:repeat(2,1fr);gap:14px;}
          .cta-box{padding:48px 24px;}
          .cta-btns{flex-direction:column;align-items:center;}
          .btn-green,.btn-brown{width:100%;max-width:280px;justify-content:center;}
          .pill{display:none;}
        }
        @media(max-width:480px){
          .impact-grid{grid-template-columns:1fr;}
          .hero-title{letter-spacing:-1px;}
          .form-card-top,.form-body{padding:24px;}
        }
      `}</style>

      

      {/* ══════════ HERO ══════════ */}
      <section className="hero">
        <div className="hero-mesh" />
        <span className="hero-leaf" style={{ top: '12%', right: '6%', animationDelay: '0s' }}>🌿</span>
        <span className="hero-leaf" style={{ bottom: '18%', left: '4%', animationDelay: '2s', fontSize: '60px' }}>🍃</span>
        <span className="hero-leaf" style={{ top: '50%', right: '2%', animationDelay: '3.5s', fontSize: '50px' }}>🌱</span>

        {/* Floating pills */}
        <div className="pill" style={{ top: '25%', left: '5%', animationDuration: '4s' }}>
          <span className="pill-icon">🙌</span>
          <div><div className="pill-num">100</div><div className="pill-lbl">Volunteers</div></div>
        </div>
        <div className="pill" style={{ bottom: '30%', right: '4%', animationDuration: '5s', animationDelay: '1s' }}>
          <span className="pill-icon">🌍</span>
          <div><div className="pill-num">1</div><div className="pill-lbl">Countries</div></div>
        </div>
        <div className="pill" style={{ top: '60%', left: '3%', animationDuration: '6s', animationDelay: '2s' }}>
          <span className="pill-icon">❤️</span>
          <div><div className="pill-num">10K</div><div className="pill-lbl">Lives Impacted</div></div>
        </div>

        <div className="hero-inner">
          <div className="hero-tag"> Join the Movement</div>
          <h1 className="hero-title">
            Get <em>Involved,</em><br />Make a<br /><em>Difference</em>
          </h1>
          <p className="hero-sub">
            Together we can transform lives, empower dreams, and strengthen communities with compassion and care. At Mannati Foundation, every contribution — time, talent, or resources — brings us closer to lasting positive change.
          </p>
          <div className="hero-btns">
            <a href="/getinvolved/donate" className="btn-green"> Donate Now</a>
            <a href="/getinvolved/volunteer" className="btn-brown">Volunteer with Us ↗</a>
          </div>
        </div>

       
      </section>

      {/* ══════════ WAYS TO HELP ══════════ */}
      <section className="sec ways-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('ways-head')}>
            <div className="ornament">
              <div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" />
            </div>
            <span className="sec-chip">Ways to Help</span>
            <h2 className="sec-title">How You Can <em>Contribute</em></h2>
            <p className="sec-sub">Choose the role that fits your heart. Through donations, service, advocacy, or spreading our vision, your involvement becomes a powerful step toward a brighter future.</p>
          </div>

          <div className="ways-grid">
            {wayCards.map((w, i) => (
              <div
                key={i}
                className={`way-card ${visible[`way-${i}`] ? 'vis' : ''}`}
                data-reveal={`way-${i}`}
                style={{ transitionDelay: `${i * 0.12}s` }}
                onMouseEnter={() => setHoveredWay(i)}
                onMouseLeave={() => setHoveredWay(null)}
              >
                <div className="way-icon-wrap" style={{ background: w.light, border: `1.5px solid ${w.color}22` }}>
                  <span style={{ fontSize: '36px' }}>{w.icon}</span>
                </div>
                <h3 className="way-title" style={{ color: w.color }}>{w.title}</h3>
                <p className="way-desc">{w.desc}</p>
                <a href={w.href} className="btn-green" style={{ display: 'inline-flex', padding: '11px 26px', fontSize: '0.8rem' }}>
                  {w.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ VOLUNTEER FORM SPLIT ══════════ */}
      <section className="sec vol-bg">
        <div className="sec-inner">
          <div className="vol-grid">
            {/* Left — Info */}
            <div {...rev('vol-info')}>
              <span className="sec-chip">Join Us</span>
              <h2 className="sec-title" style={{ marginTop: 14 }}>
                Become a <em>Volunteer</em>
              </h2>
              <p style={{ fontSize: '0.88rem', color: '#5E6E5E', lineHeight: 1.8, marginBottom: 28 }}>
                Become part of a global network of changemakers. Our volunteers are the heart of our organization, bringing passion, skills, and dedication to every project.
              </p>

              <div>
                {volunteerPerks.map((p, i) => (
                  <div key={i} className="vol-perk" style={{ transitionDelay: `${i * 0.06}s` }}>
                    <div className="vol-check">✓</div>
                    <span className="vol-perk-text">{p}</span>
                  </div>
                ))}
              </div>

              {/* Team members */}
              <div style={{ marginTop: 36 }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#2E7D32', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 14 }}>Meet Some of Our Volunteers</p>
                <div className="team-row" style={{ justifyContent: 'flex-start', marginTop: 0 }}>
                  {teamMembers.map((m, i) => (
                    <div key={i} className="team-pill">
                      <div className="team-av" style={{ background: `linear-gradient(135deg,${m.color},${m.color}99)` }}>{m.initials}</div>
                      <div>
                        <div className="team-name">{m.name}</div>
                        <div className="team-role">{m.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — CTA Card */}
            <div className="form-card" {...rev('vol-form')}>
              <div className="form-card-top">
                <div className="form-card-title">Volunteer Application</div>
                <div className="form-card-sub">Ready to make a difference? Join our global volunteer community today</div>
              </div>
              <div className="form-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '56px 36px', textAlign: 'center', gap: 24 }}>
                <span style={{ fontSize: 64 }}>🤝</span>
                <div>
                  <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: '1.4rem', fontWeight: 800, color: '#1C2B1C', marginBottom: 10 }}>Join Our Volunteer Team</div>
                  <p style={{ fontSize: '0.85rem', color: '#5E6E5E', lineHeight: 1.75, maxWidth: 300, margin: '0 auto' }}>
                    Become part of a global network of changemakers. Fill out our volunteer form and we'll reach out within 48 hours.
                  </p>
                </div>
                <a href="/getinvolved/volunteer" className="btn-green" style={{ padding: '15px 40px', fontSize: '0.9rem', marginTop: 8 }}>
                   Apply to Volunteer →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ IMPACT STATS ══════════ */}
      <section className="impact-bar">
        <div className="impact-mesh" />
        <div className="impact-pattern" />
        <div className="impact-inner">
          <div className="impact-head" {...rev('imp-head')}>
            <span className="impact-chip">Our Volunteer Impact</span>
            <h2 className="impact-title">Numbers That <em style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Speak</em></h2>
          </div>
          <div className="impact-grid">
            {impactStats.map((s, i) => (
              <div
                key={i}
                className={`impact-card ${visible[`icard-${i}`] ? 'vis' : ''}`}
                data-reveal={`icard-${i}`}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <span className="impact-icon">{s.icon}</span>
                <span className="impact-num">{s.num}</span>
                <span className="impact-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA / COMMUNITY ══════════ */}
      <section className="sec cta-bg">
        <div className="cta-blob-l" />
        <div className="cta-blob-r" />
        <div className="cta-box" {...rev('cta')}>
          <span className="sec-chip">Join Our Community</span>
          <h2 className="cta-title" style={{ marginTop: 14 }}>
            Be Part of the<br /><em>Mannati Family</em>
          </h2>
          <p className="cta-sub" style={{ marginBottom: 40 }}>
            Stay connected with changemakers worldwide. Discover our latest initiatives, volunteer opportunities, and meaningful ways to contribute toward building brighter futures together.
          </p>
          <div className="cta-btns">
            <a href="/getinvolved/volunteer" className="btn-green" style={{ padding: '15px 36px', fontSize: '0.9rem' }}>Join as a Volunteer</a>
            <a href="/getinvolved/donate" className="btn-brown" style={{ padding: '14px 36px', fontSize: '0.9rem' }}>Donate Now</a>
          </div>

          {/* Community member pills */}
          <div className="team-row">
            {teamMembers.map((m, i) => (
              <div key={i} className="team-pill">
                <div className="team-av" style={{ background: `linear-gradient(135deg,${m.color},${m.color}99)` }}>{m.initials}</div>
                <div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default GetInvolved;