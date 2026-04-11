import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* ─── DATA ─── */
const whyData = [
  { icon: "🌍", title: "Community Impact", accent: "#2E7D32", light: "#E8F5E9", description: "Work directly with underprivileged communities and see the difference you make. Your efforts create tangible, positive changes in people's lives every single day." },
  { icon: "🎯", title: "Skill Development", accent: "#795548", light: "#EFEBE9", description: "Gain leadership, teamwork, and project management experience. Develop new skills while contributing to meaningful causes that matter." },
  { icon: "💡", title: "Meaningful Work", accent: "#1565C0", light: "#E3F2FD", description: "Contribute to education, healthcare, women empowerment, and the environment. Do work that truly matters beyond just a job." },
];

const areasData = [
  { image: "/Image/education1.webp", icon: "📚", title: "Teaching & Mentorship", color: "#2E7D32", light: "#E8F5E9", description: "Help children learn, guide students, and inspire young minds. Share your knowledge and watch children grow." },
  { image: "/Image/doctorvoll.jpg", icon: "🏥", title: "Health Support", color: "#1565C0", light: "#E3F2FD", description: "Assist in medical camps, awareness drives, and patient care. Bring healthcare to those who need it most." },
  { image: "/Image/women.png", icon: "👩‍🏫", title: "Women & Youth Programs", color: "#E65100", light: "#FFF3E0", description: "Conduct workshops, training, and leadership sessions. Empower the next generation of leaders." },
  { image: "/Image/plant3.webp", icon: "🌿", title: "Environmental Initiatives", color: "#388E3C", light: "#F1F8E9", description: "Join plantation drives, clean-up campaigns, and sustainability projects. Help protect our planet." },
  { image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=180&fit=crop", icon: "🎪", title: "Event Volunteering", color: "#795548", light: "#EFEBE9", description: "Support fundraisers, awareness events, and community celebrations. Help organize impactful gatherings." },
  { image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=180&fit=crop", icon: "💻", title: "Digital Volunteering", color: "#6A1B9A", light: "#F3E5F5", description: "Use your skills in content writing, social media, design, or fundraising from anywhere in the world." },
];

const steps = [
  { n: "01", title: "Fill Out the Form", desc: "Share your interests and availability. Let us know what areas you are passionate about helping." },
  { n: "02", title: "Attend Orientation", desc: "Learn about our mission, values, and work. Get to know the team and understand our approach." },
  { n: "03", title: "Start Volunteering", desc: "Get involved in projects that match your passion. Begin making a real difference in communities." },
  { n: "04", title: "Make an Impact", desc: "Watch your time and effort change lives. See the tangible results of your volunteer work." },
];

const stories = [
  { quote: "Volunteering with Mannati Foundation has been the most rewarding experience of my life. I got to teach kids, plant trees, and make lifelong friends.", author: "Aarti Sharma", role: "Teaching Volunteer, Delhi", initials: "AS", color: "#2E7D32" },
  { quote: "I realized that even a few hours a week can bring smiles to so many faces. The sense of fulfillment is absolutely priceless and beyond words.", author: "Ramesh Kumar", role: "Health Camp Volunteer, Mumbai", initials: "RK", color: "#795548" },
  { quote: "Being part of the environmental team changed how I see the world. Every tree we plant feels like a gift to the future generation.", author: "Priya Singh", role: "Environment Volunteer, Pune", initials: "PS", color: "#1565C0" },
];

/* ─── COMPONENT ─── */
const VolunteerPage = () => {
  const navigate = useNavigate();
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
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const rev = (key, delay = 0) => ({
    'data-reveal': key,
    style: {
      opacity: visible[key] ? 1 : 0,
      transform: visible[key] ? 'none' : 'translateY(32px)',
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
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
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548);transition:width 0.08s linear;}
        .btt{position:fixed;bottom:24px;right:24px;z-index:999;
          width:44px;height:44px;border-radius:14px;border:none;cursor:pointer;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;font-size:18px;
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 6px 24px rgba(46,125,50,0.45);
          transition:all 0.3s cubic-bezier(0.34,1.56,0.64,1);}
        .btt:hover{transform:translateY(-4px) scale(1.08);}

        /* ════════ HERO — ASYMMETRIC EDITORIAL ════════ */
        .hero{
          min-height:100vh; display:grid;
          grid-template-columns:55% 45%;
          background:#fff; overflow:hidden;
        }

        /* Left — full image collage */
        .hero-img-side{
          position:relative; overflow:hidden; background:#1C2B1C;
        }
        .hero-img-main{
          width:100%;height:100%;object-fit:cover;object-position:center;
          display:block;filter:brightness(0.75);
          transition:transform 8s ease;
        }
        .hero-img-side:hover .hero-img-main{transform:scale(1.04);}

        /* Image overlay gradient */
        .hero-img-overlay{
          position:absolute;inset:0;
          background:linear-gradient(160deg,rgba(28,43,28,0.3) 0%,rgba(46,125,50,0.15) 50%,rgba(121,85,72,0.25) 100%);
        }

        /* Floating image tiles on left side */
        .hero-tile{
          position:absolute;border-radius:16px;overflow:hidden;
          border:3px solid #fff;box-shadow:0 8px 32px rgba(0,0,0,0.25);
        }
        .hero-tile img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;}

        /* Stat overlay on image */
        .hero-img-stat{
          position:absolute;background:rgba(255,255,255,0.95);
          border-radius:16px;padding:14px 20px;
          box-shadow:0 8px 28px rgba(0,0,0,0.15);
          border:1.5px solid rgba(46,125,50,0.15);
        }
        .his-num{font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:900;color:#2E7D32;display:block;line-height:1;}
        .his-lbl{font-size:0.65rem;color:#5E6E5E;font-weight:600;white-space:nowrap;}

        /* Right — text panel */
        .hero-text-side{
          display:flex;flex-direction:column;justify-content:center;
          padding:80px 52px 80px 56px;
          background:linear-gradient(150deg,#FAFAF5 0%,#F5F5DC 100%);
        }
        .hero-eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:24px;}
        .hero-ey-line{height:2px;width:28px;background:#2E7D32;border-radius:2px;flex-shrink:0;}
        .hero-ey-text{font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#2E7D32;}

        .hero-title{
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2.2rem,3.8vw,3.8rem);
          font-weight:900;line-height:1.05;letter-spacing:-1px;
          color:#1C2B1C;margin-bottom:8px;
        }
        .hero-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}

        .hero-subtitle{
          font-family:'Playfair Display',serif;
          font-size:clamp(1rem,1.8vw,1.35rem);
          font-style:italic;color:#795548;margin-bottom:18px;font-weight:700;
        }

        .hero-divider{width:44px;height:3px;border-radius:2px;margin:0 0 20px;background:linear-gradient(90deg,#2E7D32,#66BB6A);}

        .hero-desc{font-size:clamp(0.83rem,1.3vw,0.93rem);color:#4A5E4A;line-height:1.82;margin-bottom:36px;max-width:400px;}

        .hero-btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:44px;}

        /* Volunteer perks row */
        .hero-perks{
          display:flex;flex-direction:column;gap:10px;
          padding-top:28px;border-top:1px solid rgba(46,125,50,0.12);
        }
        .hero-perk{display:flex;align-items:center;gap:12px;}
        .perk-check{width:22px;height:22px;border-radius:7px;flex-shrink:0;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          display:flex;align-items:center;justify-content:center;
          color:#fff;font-size:10px;font-weight:900;
          box-shadow:0 3px 10px rgba(46,125,50,0.3);}
        .perk-text{font-size:0.8rem;color:#2C3E2C;font-weight:500;}

        /* ════════ WHY SECTION ════════ */
        .why-bg{
          background:linear-gradient(160deg,#FAFAF5 0%,#F0F7F0 40%,#FEFEFE 100%);
          position:relative;
        }
        .why-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,0.018) 40px,rgba(46,125,50,0.018) 80px);}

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
        .sec-sub{font-size:clamp(0.82rem,1.5vw,0.95rem);color:#5E6E5E;max-width:540px;margin:0 auto;line-height:1.75;}

        .ornament{display:flex;align-items:center;gap:12px;justify-content:center;margin-bottom:14px;}
        .orn-line{height:1.5px;width:44px;}
        .orn-l{background:linear-gradient(90deg,transparent,rgba(46,125,50,0.4));}
        .orn-r{background:linear-gradient(90deg,rgba(46,125,50,0.4),transparent);}
        .orn-dot{width:6px;height:6px;border-radius:50%;background:#388E3C;}

        /* Why grid — horizontal cards */
        .why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
        .why-card{
          background:#fff;border-radius:24px;padding:36px 28px;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 24px rgba(46,125,50,0.07);
          transition:all 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity:0;transform:translateY(28px);
          position:relative;overflow:hidden;
        }
        .why-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;
          transform:scaleX(0);transform-origin:left;transition:transform 0.35s ease;}
        .why-card.vis{opacity:1;transform:translateY(0);}
        .why-card:hover{transform:translateY(-8px);box-shadow:0 24px 56px rgba(46,125,50,0.13);}
        .why-card:hover::after{transform:scaleX(1);}
        .why-icon{width:60px;height:60px;border-radius:18px;margin-bottom:20px;
          display:flex;align-items:center;justify-content:center;font-size:28px;
          border:1.5px solid;transition:transform 0.3s ease;}
        .why-card:hover .why-icon{transform:scale(1.1) rotate(-5deg);}
        .why-card-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:800;color:#1C2B1C;margin-bottom:10px;}
        .why-card-desc{font-size:0.79rem;color:#5E6E5E;line-height:1.72;}

        /* ════════ AREAS — masonry-like grid ════════ */
        .areas-bg{background:#fff;position:relative;}
        .areas-grid{
          display:grid;
          grid-template-columns:repeat(3,1fr);
          grid-auto-rows:auto;
          gap:20px;
        }
        .area-card{
          background:#fff;border-radius:22px;overflow:hidden;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 20px rgba(46,125,50,0.07);
          transition:all 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
          opacity:0;transform:translateY(28px);
        }
        .area-card.vis{opacity:1;transform:translateY(0);}
        .area-card:hover{transform:translateY(-8px) scale(1.01);box-shadow:0 24px 56px rgba(46,125,50,0.14);border-color:rgba(46,125,50,0.2);}
        .area-img-wrap{position:relative;overflow:hidden;}
        .area-img{width:100%;height:180px;object-fit:cover;object-position:top;display:block;transition:transform 0.5s ease;}
        .area-card:hover .area-img{transform:scale(1.07);}
        .area-img-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(28,43,28,0.4),transparent 55%);}
        .area-badge{position:absolute;top:12px;left:12px;padding:4px 12px;border-radius:50px;
          font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#fff;}
        .area-icon{position:absolute;bottom:12px;right:12px;
          width:34px;height:34px;border-radius:10px;
          background:rgba(255,255,255,0.92);backdrop-filter:blur(6px);
          display:flex;align-items:center;justify-content:center;font-size:17px;}
        .area-body{padding:20px 22px;}
        .area-title{font-size:0.92rem;font-weight:800;color:#1C2B1C;margin-bottom:7px;}
        .area-desc{font-size:0.77rem;color:#5E6E5E;line-height:1.7;}

        /* ════════ HOW TO JOIN — timeline ════════ */
        .join-bg{
          background:linear-gradient(160deg,#F5F5DC 0%,#F8FAF8 40%,#FFF8E1 100%);
          position:relative;overflow:hidden;
        }
        .join-bg::before{content:'';position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 80% 50%,rgba(46,125,50,0.05) 0%,transparent 60%);}

        .steps-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;position:relative;}

        /* Connector line */
        .steps-grid::before{
          content:'';position:absolute;top:36px;left:calc(12.5% + 10px);right:calc(12.5% + 10px);
          height:2px;background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548);
          z-index:0;border-radius:2px;
        }

        .step-card{
          background:#fff;border-radius:22px;padding:32px 22px;text-align:center;
          border:1.5px solid rgba(46,125,50,0.08);
          box-shadow:0 4px 20px rgba(46,125,50,0.07);
          transition:all 0.4s ease;opacity:0;transform:translateY(28px);
          position:relative;z-index:1;
        }
        .step-card.vis{opacity:1;transform:translateY(0);}
        .step-card:hover{transform:translateY(-6px);box-shadow:0 18px 44px rgba(46,125,50,0.12);}

        .step-num{
          width:52px;height:52px;border-radius:16px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          display:flex;align-items:center;justify-content:center;
          font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:900;color:#fff;
          margin:0 auto 18px;
          box-shadow:0 6px 18px rgba(46,125,50,0.3);
          border:3px solid #fff;
        }
        .step-title{font-size:0.88rem;font-weight:800;color:#1C2B1C;margin-bottom:8px;line-height:1.3;}
        .step-desc{font-size:0.75rem;color:#5E6E5E;line-height:1.68;}

        .join-cta{text-align:center;margin-top:56px;}

        /* ════════ STORIES — dark editorial ════════ */
        .stories-bg{
          background:linear-gradient(135deg,#1C2B1C 0%,#2E4A2E 40%,#3E2723 100%);
          position:relative;overflow:hidden;
        }
        .stories-mesh{position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,0.2) 0%,transparent 55%),
                     radial-gradient(ellipse at 80% 30%,rgba(121,85,72,0.2) 0%,transparent 55%);}
        .stories-pattern{position:absolute;inset:0;pointer-events:none;opacity:0.04;
          background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),
                           repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px);}
        .stories-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;position:relative;z-index:2;}

        .story-card{
          background:rgba(255,255,255,0.07);border-radius:22px;padding:30px 24px;
          border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(12px);
          transition:all 0.35s ease;opacity:0;transform:translateY(24px);
          position:relative;overflow:hidden;
        }
        .story-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,#66BB6A,#795548);
          transform:scaleX(0);transform-origin:left;transition:transform 0.4s ease;}
        .story-card.vis{opacity:1;transform:translateY(0);}
        .story-card:hover{background:rgba(255,255,255,0.1);transform:translateY(-5px);}
        .story-card:hover::before{transform:scaleX(1);}
        .story-qmark{font-family:'Playfair Display',serif;font-size:56px;line-height:0.8;
          color:rgba(102,187,106,0.2);display:block;margin-bottom:14px;}
        .story-quote{font-size:0.8rem;line-height:1.75;color:rgba(255,255,255,0.85);font-style:italic;margin-bottom:22px;}
        .story-author-row{display:flex;align-items:center;gap:12px;}
        .story-av{width:40px;height:40px;border-radius:12px;flex-shrink:0;
          display:flex;align-items:center;justify-content:center;
          font-weight:800;font-size:0.8rem;color:#fff;
          border:1.5px solid rgba(255,255,255,0.2);}
        .story-name{font-size:0.79rem;font-weight:700;color:#fff;}
        .story-role{font-size:0.68rem;color:rgba(165,214,167,0.7);margin-top:1px;}

        /* ════════ FINAL CTA ════════ */
        .cta-bg{background:linear-gradient(160deg,#F8FAF8 0%,#FEFEFE 100%);position:relative;overflow:hidden;}
        .cta-blob-l{position:absolute;left:-100px;top:50%;transform:translateY(-50%);width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(46,125,50,0.07),transparent);pointer-events:none;}
        .cta-blob-r{position:absolute;right:-100px;top:50%;transform:translateY(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(121,85,72,0.07),transparent);pointer-events:none;}
        .cta-box{
          background:#fff;border-radius:32px;padding:72px 56px;text-align:center;
          box-shadow:0 24px 80px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          position:relative;overflow:hidden;z-index:2;max-width:840px;margin:0 auto;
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
        .cta-sub{font-size:clamp(0.85rem,1.5vw,0.97rem);color:#5E6E5E;margin-bottom:24px;line-height:1.8;max-width:560px;margin-left:auto;margin-right:auto;}
        .cta-highlight{
          background:linear-gradient(135deg,rgba(46,125,50,0.06),rgba(121,85,72,0.04));
          border:1.5px solid rgba(46,125,50,0.12);border-left:3px solid #388E3C;
          border-radius:14px;padding:16px 24px;margin-bottom:36px;
          font-size:0.88rem;font-style:italic;color:#2C3E2C;max-width:500px;margin-left:auto;margin-right:auto;
        }
        .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}

        /* Buttons */
        .btn-green{display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;border:none;
          padding:14px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;
          box-shadow:0 6px 22px rgba(46,125,50,0.3);letter-spacing:0.3px;font-family:'Sora',sans-serif;}
        .btn-green:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(46,125,50,0.42);}
        .btn-brown{display:inline-flex;align-items:center;gap:8px;
          background:transparent;color:#795548;border:2px solid #795548;
          padding:13px 32px;border-radius:50px;font-weight:700;font-size:0.86rem;
          cursor:pointer;transition:all 0.3s ease;text-decoration:none;font-family:'Sora',sans-serif;}
        .btn-brown:hover{background:#795548;color:#fff;transform:translateY(-3px);box-shadow:0 8px 24px rgba(121,85,72,0.3);}

        /* Responsive */
        @media(max-width:1100px){
          .hero{grid-template-columns:1fr;}
          .hero-img-side{height:55vh;min-height:360px;}
          .hero-text-side{padding:56px 32px;}
          .why-grid{grid-template-columns:1fr 1fr;}
          .areas-grid{grid-template-columns:1fr 1fr;}
          .steps-grid{grid-template-columns:1fr 1fr;gap:16px;}
          .steps-grid::before{display:none;}
          .stories-grid{grid-template-columns:1fr 1fr;}
        }
        @media(max-width:768px){
          .sec{padding:64px 16px;}
          .hero-text-side{padding:40px 20px;}
          .why-grid{grid-template-columns:1fr;}
          .areas-grid{grid-template-columns:1fr;}
          .steps-grid{grid-template-columns:1fr 1fr;}
          .stories-grid{grid-template-columns:1fr;}
          .cta-box{padding:48px 24px;}
          .cta-btns{flex-direction:column;align-items:center;}
          .btn-green,.btn-brown{width:100%;max-width:280px;justify-content:center;}
          .hero-btns{flex-direction:column;align-items:flex-start;}
        }
        @media(max-width:480px){
          .steps-grid{grid-template-columns:1fr;}
          .hero-img-side{height:40vh;}
        }
      `}</style>

     

      {/* ══════════ HERO — ASYMMETRIC: image left, text right ══════════ */}
      <section className="hero">

        {/* LEFT — full bleed image + floating overlays */}
        <div className="hero-img-side">
          <img src="/Image/vollenter.jpg" alt="Volunteers in action" className="hero-img-main" />
          <div className="hero-img-overlay" />

          {/* Floating stat overlays */}
          <div className="hero-img-stat" style={{ bottom: 32, left: 32 }}>
            <span className="his-num">10K+</span>
            <span className="his-lbl">Active Volunteers</span>
          </div>
          <div className="hero-img-stat" style={{ top: 32, right: 32 }}>
            <span className="his-num">45</span>
            <span className="his-lbl">Countries Reached</span>
          </div>

          {/* Small image tile */}
          <div className="hero-tile" style={{ width: 140, height: 100, bottom: 120, right: 28 }}>
            <img src="/Image/vollfood.jpg" alt="Community service" />
          </div>
          <div className="hero-tile" style={{ width: 120, height: 88, top: 100, left: 24 }}>
            <img src="/Image/vollplant.jpg" alt="Tree planting" />
          </div>
        </div>

        {/* RIGHT — text */}
        <div className="hero-text-side">
          <div className="hero-eyebrow">
            <div className="hero-ey-line" />
            <span className="hero-ey-text">Mannati Foundation</span>
          </div>

          <h1 className="hero-title">
            Volunteer<br /><em>With Us</em>
          </h1>
          <div className="hero-subtitle">Be the Change You Want to See</div>
          <div className="hero-divider" />

          <p className="hero-desc">
            At Mannati Foundation, true change happens when people come together with passion and purpose. Our volunteers are the heart of our mission — bringing energy, skills, and kindness that transform lives every day.
          </p>

          <div className="hero-btns">
            <button className="btn-green" onClick={() => navigate('/volunteer-apply')}>Join Our Mission</button>
            <a href="#areas" className="btn-brown">See Areas ↓</a>
          </div>

          {/* Perks checklist */}
          <div className="hero-perks">
            {[
              'Flexible scheduling that fits your life',
              'Training & full support provided',
              'Certificate of volunteering',
              'Connect with like-minded changemakers',
            ].map((p, i) => (
              <div key={i} className="hero-perk">
                <div className="perk-check">✓</div>
                <span className="perk-text">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHY VOLUNTEER ══════════ */}
      <section className="sec why-bg">
        <div className="sec-inner">
          <div className="sec-head" {...rev('why-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Why Volunteer</span>
            <h2 className="sec-title">Why Volunteer <em>With Us?</em></h2>
            <p className="sec-sub">Volunteering with Mannati Foundation is more than giving back — it's growing, learning, and becoming part of something greater than yourself.</p>
          </div>
          <div className="why-grid">
            {whyData.map((w, i) => (
              <div
                key={i}
                className={`why-card ${visible[`why-${i}`] ? 'vis' : ''}`}
                data-reveal={`why-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <style>{`.wc-${i}::after{background:linear-gradient(90deg,${w.accent},${w.accent}88);}`}</style>
                <div className={`why-icon wc-${i}`} style={{ background: w.light, borderColor: `${w.accent}22` }}>{w.icon}</div>
                <div className="why-card-title">{w.title}</div>
                <p className="why-card-desc">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ AREAS TO HELP ══════════ */}
      <section className="sec areas-bg" id="areas">
        <div className="sec-inner">
          <div className="sec-head" {...rev('areas-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">Volunteer Areas</span>
            <h2 className="sec-title">Areas Where You <em>Can Help</em></h2>
            <p className="sec-sub">Choose the area that matches your passion. We have opportunities for every skill set and schedule.</p>
          </div>
          <div className="areas-grid">
            {areasData.map((area, i) => (
              <div
                key={i}
                className={`area-card ${visible[`area-${i}`] ? 'vis' : ''}`}
                data-reveal={`area-${i}`}
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                <div className="area-img-wrap">
                  <img src={area.image} alt={area.title} className="area-img" />
                  <div className="area-img-overlay" />
                  <span className="area-badge" style={{ background: area.color }}>{area.title}</span>
                  <div className="area-icon">{area.icon}</div>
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

      {/* ══════════ HOW TO JOIN — timeline steps ══════════ */}
      <section className="sec join-bg" id="volunteer-form">
        <div className="sec-inner">
          <div className="sec-head" {...rev('join-head')}>
            <div className="ornament"><div className="orn-line orn-l" /><div className="orn-dot" /><div className="orn-line orn-r" /></div>
            <span className="sec-chip">How to Join</span>
            <h2 className="sec-title">4 Simple Steps to <em>Get Started</em></h2>
            <p className="sec-sub">Joining our volunteer family is quick and easy. Here's how to begin your journey of impact.</p>
          </div>

          <div className="steps-grid">
            {steps.map((s, i) => (
              <div
                key={i}
                className={`step-card ${visible[`step-${i}`] ? 'vis' : ''}`}
                data-reveal={`step-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <div className="step-num">{s.n}</div>
                <div className="step-title">{s.title}</div>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="join-cta" {...rev('join-cta', 0.3)}>
            <button className="btn-green" style={{ padding: '15px 44px', fontSize: '0.92rem' }} onClick={() => navigate('/volunteer-apply')}>
               Become a Volunteer →
            </button>
          </div>
        </div>
      </section>

      {/* ══════════ VOLUNTEER STORIES ══════════ */}
      <section className="sec stories-bg">
        <div className="stories-mesh" />
        <div className="stories-pattern" />
        <div className="sec-inner">
          <div className="sec-head" style={{ position: 'relative', zIndex: 2 }} {...rev('stories-head')}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 50, fontSize: 10, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', background: 'rgba(102,187,106,0.15)', color: '#A5D6A7', border: '1.5px solid rgba(102,187,106,0.25)', marginBottom: 14 }}>Volunteer Stories</span>
            <h2 className="sec-title" style={{ color: '#fff' }}>What Our <em style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Volunteers Say</em></h2>
            <p className="sec-sub" style={{ color: 'rgba(165,214,167,0.8)' }}>Real words from real people who chose to make a difference.</p>
          </div>
          <div className="stories-grid">
            {stories.map((s, i) => (
              <div
                key={i}
                className={`story-card ${visible[`story-${i}`] ? 'vis' : ''}`}
                data-reveal={`story-${i}`}
                style={{ transitionDelay: `${i * 0.13}s` }}
              >
                <span className="story-qmark">"</span>
                <p className="story-quote">{s.quote}</p>
                <div className="story-author-row">
                  <div className="story-av" style={{ background: `linear-gradient(135deg,${s.color},${s.color}99)` }}>{s.initials}</div>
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

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="sec cta-bg">
        <div className="cta-blob-l" />
        <div className="cta-blob-r" />
        <div className="cta-box" {...rev('cta')}>
          <span className="sec-chip" style={{ marginBottom: 20, display: 'inline-block' }}>Join the Movement</span>
          <h2 className="cta-title">
            Be the Reason<br /><em>Someone Smiles</em>
          </h2>
          <p className="cta-sub">
            At Mannati Foundation, every helping hand brings us closer to a world filled with hope, kindness, and opportunity. Whether you are a student, professional, homemaker, or retiree — there is a place for you here.
          </p>
          <div className="cta-highlight">
            "Volunteer today and be the reason someone smiles tomorrow!"
          </div>
          <div className="cta-btns">
            <button className="btn-green" style={{ padding: '15px 40px', fontSize: '0.9rem' }} onClick={() => navigate('/volunteer-apply')}>
               Start Your Journey
            </button>
            <a href="/contact" className="btn-brown" style={{ padding: '14px 40px', fontSize: '0.9rem' }}> Contact Us</a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default VolunteerPage;