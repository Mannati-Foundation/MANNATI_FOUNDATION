import React, { useState, useEffect } from 'react';

const API = process.env.REACT_APP_API_URL;

/* ─── DATA ─── */
const workAreas = [
  { icon:"🏛️", title:"Civic Issues",           color:"#2E7D32", light:"#E8F5E9",
    description:"Strengthening democracy and civic engagement through community organizing, policy advocacy, and citizen empowerment initiatives.",
    features:["Community awareness campaigns","Voter education and registration","Local government engagement","Policy research and advocacy","Civic leadership development"] },
  { icon:"📚", title:"Education & Literacy",    color:"#1565C0", light:"#E3F2FD",
    description:"Empowering communities through quality education, literacy programs, and skill development opportunities for all ages.",
    features:["Adult literacy programs","Digital skills training","Scholarship programs","Teacher training initiatives","Educational infrastructure support"] },
  { icon:"🌲", title:"Environment & Forest",    color:"#388E3C", light:"#F1F8E9",
    description:"Protecting our planet through conservation efforts, sustainable practices, and environmental awareness programs.",
    features:["Reforestation projects","Wildlife conservation","Sustainable agriculture training","Climate change education","Waste management solutions"] },
  { icon:"🏥", title:"Health & Family Welfare", color:"#6A1B9A", light:"#F3E5F5",
    description:"Ensuring access to quality healthcare and promoting family wellness through comprehensive health programs.",
    features:["Mobile health clinics","Maternal and child care","Mental health awareness","Nutrition programs","Health education workshops"] },
  { icon:"🐾", title:"Animal Welfare",          color:"#795548", light:"#EFEBE9",
    description:"Protecting and caring for animals through rescue operations, veterinary care, and advocacy for animal rights.",
    features:["Animal rescue and rehabilitation","Veterinary care services","Animal rights advocacy","Pet adoption programs","Wildlife protection initiatives"] },
];

const stats = [
  { num:"10+",  label:"Lives Transformed" },
  { num:"5+",   label:"Communities Served"},
  { num:"500+", label:"Trees Planted"  },
  { num:"100+", label:"Animals Rescued"  },
];

/* ─── SAFE IMAGE HELPER — backend untouched ─── */
const getImageUrl = (img) => {
  if (!img) return "/Image/placeholder.jpg";
  if (typeof img === "string" && img.startsWith("http")) return img;
  if (img.url && img.url.startsWith("http")) return img.url;
  if (img.path) return `${API}${img.path}`;
  return "/Image/placeholder.jpg";
};

/* ─── GALLERY CARD — fully inline styles so nothing can fail ─── */
const GalleryCard = ({ event, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const [imgHovered, setImgHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#ffffff',
        borderRadius: 24,
        overflow: 'hidden',
        border: `1.5px solid ${hovered ? 'rgba(46,125,50,0.3)' : 'rgba(46,125,50,0.1)'}`,
        boxShadow: hovered
          ? '0 24px 60px rgba(46,125,50,0.18), 0 4px 20px rgba(0,0,0,0.08)'
          : '0 4px 24px rgba(46,125,50,0.09), 0 1px 6px rgba(0,0,0,0.05)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Sora','Outfit',sans-serif",
      }}
    >
      {/* ── Cover Image ── */}
      <div
        onClick={() => onOpen(event)}
        onMouseEnter={() => setImgHovered(true)}
        onMouseLeave={() => setImgHovered(false)}
        style={{
          position: 'relative',
          height: 230,
          overflow: 'hidden',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        <img
          src={getImageUrl(event.images?.[0])}
          alt={event.title}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top',
            display: 'block',
            transform: imgHovered ? 'scale(1.07)' : 'scale(1)',
            transition: 'transform 0.5s ease',
          }}
        />

        {/* Gradient overlay — always visible so photo count shows */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(15,30,15,0.82) 0%, rgba(15,30,15,0.1) 50%, transparent 100%)',
        }} />

        {/* Top-left: photo count badge */}
        <div style={{
          position: 'absolute', top: 14, left: 14,
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: 50, padding: '4px 12px',
          fontSize: 11, fontWeight: 700, color: '#fff',
          display: 'flex', alignItems: 'center', gap: 5,
          letterSpacing: '0.3px',
        }}>
          📷 {event.images.length} {event.images.length === 1 ? 'Photo' : 'Photos'}
        </div>

        {/* Top-right: green event badge */}
        <div style={{
          position: 'absolute', top: 14, right: 14,
          background: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
          borderRadius: 50, padding: '4px 12px',
          fontSize: 10, fontWeight: 800, color: '#fff',
          letterSpacing: '1px', textTransform: 'uppercase',
        }}>
          Event
        </div>

        {/* Bottom: title + hover pill */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '20px 18px 16px',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          gap: 10,
        }}>
          <div style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.05rem', fontWeight: 800,
            color: '#fff', lineHeight: 1.25,
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            flex: 1,
          }}>
            {event.title}
          </div>
          <div style={{
            background: imgHovered ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.12)',
            border: '1.5px solid rgba(255,255,255,0.5)',
            borderRadius: 50, padding: '5px 13px',
            fontSize: 11, fontWeight: 700, color: '#fff',
            backdropFilter: 'blur(6px)',
            transition: 'background 0.25s ease',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            👁 Open
          </div>
        </div>
      </div>

      {/* ── Card Body ── */}
      <div style={{ padding: '20px 22px 22px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Meta row */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: '#F0F7F0', border: '1px solid rgba(46,125,50,0.15)',
            borderRadius: 8, padding: '4px 10px',
            fontSize: 12, fontWeight: 600, color: '#2E7D32',
          }}>
            📍 {event.location || '—'}
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: '#FFF8E1', border: '1px solid rgba(121,85,72,0.15)',
            borderRadius: 8, padding: '4px 10px',
            fontSize: 12, fontWeight: 600, color: '#795548',
          }}>
            📅 {event.date || '—'}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 13, color: '#5E6E5E', lineHeight: 1.72,
          flex: 1, margin: 0,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {event.description || 'No description available.'}
        </p>

        {/* Divider */}
        <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(46,125,50,0.12),transparent)', margin: '4px 0' }} />

        {/* CTA Button */}
        <button
          onClick={() => onOpen(event)}
          style={{
            width: '100%', padding: '12px 16px',
            borderRadius: 12, border: 'none',
            background: 'linear-gradient(135deg,#2E7D32,#388E3C 60%,#66BB6A)',
            color: '#fff',
            fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 13,
            cursor: 'pointer', letterSpacing: '0.3px',
            boxShadow: '0 4px 16px rgba(46,125,50,0.28)',
            transition: 'all 0.3s ease',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(46,125,50,0.38)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(46,125,50,0.28)'; }}
        >
           View Full Gallery &nbsp;({event.images.length} {event.images.length === 1 ? 'Photo' : 'Photos'}) →
        </button>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
const OurWorkPage = () => {
  const [galleryEvents, setGalleryEvents]   = useState([]);
  const [loading,       setLoading]         = useState(true);
  const [selectedEvent, setSelectedEvent]   = useState(null);
  const [currentImgIdx, setCurrentImgIdx]   = useState(0);
  const [scrollPct,     setScrollPct]       = useState(0);
  const [showTop,       setShowTop]         = useState(false);

  /* scroll progress */
  useEffect(() => {
    const fn = () => {
      const t = window.pageYOffset;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? (t / h) * 100 : 0);
      setShowTop(t > 400);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* gallery API — backend logic completely preserved */
  useEffect(() => {
    fetch(`${API}/api/gallery/all`)
      .then(r => r.json())
      .then(data => { setGalleryEvents(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  /* modal helpers — all original logic preserved */
  const openGallery  = (ev) => { setSelectedEvent(ev); setCurrentImgIdx(0); document.body.style.overflow = "hidden"; };
  const closeGallery = ()   => { setSelectedEvent(null); document.body.style.overflow = "auto"; };
  const nextImage    = (e)  => { if(e) e.stopPropagation(); if(selectedEvent) setCurrentImgIdx(p => (p+1) % selectedEvent.images.length); };
  const prevImage    = (e)  => { if(e) e.stopPropagation(); if(selectedEvent) setCurrentImgIdx(p => (p - 1 + selectedEvent.images.length) % selectedEvent.images.length); };

  /* keyboard nav — original logic preserved */
  useEffect(() => {
    const fn = (e) => {
      if (!selectedEvent) return;
      if (e.key === "Escape")      closeGallery();
      if (e.key === "ArrowRight")  nextImage();
      if (e.key === "ArrowLeft")   prevImage();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [selectedEvent]);

  /* ─── shared styles ─── */
  const S = {
    page:    { fontFamily:"'Sora','Outfit',sans-serif", background:"#F8FAF8", color:"#1C2B1C", overflowX:"hidden" },
    scbar:   { position:"fixed", top:0, left:0, height:3, zIndex:9999, pointerEvents:"none", background:"linear-gradient(90deg,#2E7D32,#66BB6A,#795548)", transition:"width .08s linear" },
    btt:     { position:"fixed", bottom:24, right:24, zIndex:999, width:44, height:44, borderRadius:14, border:"none", cursor:"pointer", background:"linear-gradient(135deg,#2E7D32,#66BB6A)", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 24px rgba(46,125,50,.45)" },
    chip:    { display:"inline-block", padding:"5px 16px", borderRadius:50, fontSize:10, fontWeight:700, letterSpacing:"2.5px", textTransform:"uppercase", background:"linear-gradient(135deg,rgba(46,125,50,.1),rgba(121,85,72,.07))", color:"#2E7D32", border:"1.5px solid rgba(46,125,50,.2)", marginBottom:14 },
    secTitle:{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.6rem,3.5vw,2.6rem)", fontWeight:900, color:"#1C2B1C", marginBottom:14, letterSpacing:"-.5px", lineHeight:1.2 },
    secSub:  { fontSize:"clamp(.82rem,1.5vw,.95rem)", color:"#5E6E5E", maxWidth:560, margin:"0 auto", lineHeight:1.75 },
  };

  return (
    <div style={S.page}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }

        /* ── HERO ── */
        .hero { min-height:100vh; display:grid; grid-template-columns:1fr 1fr; background:#fff; overflow:hidden; }
        .hero-img-side { position:relative; overflow:hidden; background:#1C2B1C; }
        .hero-img-main { width:100%; height:100%; object-fit:cover; display:block; filter:brightness(.72); }
        .hero-ovl { position:absolute; inset:0; background:linear-gradient(160deg,rgba(28,43,28,.25),rgba(46,125,50,.12) 50%,rgba(121,85,72,.22)); }
        .h-tile { position:absolute; border-radius:16px; overflow:hidden; border:3px solid #fff; box-shadow:0 8px 28px rgba(0,0,0,.22); }
        .h-tile img { width:100%; height:100%; object-fit:cover; display:block; }
        .h-pill { position:absolute; background:rgba(255,255,255,.96); border-radius:14px; padding:12px 18px; box-shadow:0 6px 24px rgba(0,0,0,.12); border:1.5px solid rgba(46,125,50,.12); }
        .h-pill-n { font-family:'Playfair Display',serif; font-size:1.3rem; font-weight:900; color:#2E7D32; display:block; line-height:1; }
        .h-pill-l { font-size:.63rem; color:#5E6E5E; font-weight:600; white-space:nowrap; }
        .hero-right { background:linear-gradient(150deg,#FAFAF5,#F5F5DC); display:flex; flex-direction:column; justify-content:center; padding:100px 56px 80px 60px; }
        .h-eyebrow { display:flex; align-items:center; gap:10px; margin-bottom:24px; }
        .h-ey-line { height:2px; width:28px; background:#2E7D32; border-radius:2px; flex-shrink:0; }
        .h-ey-txt { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:#2E7D32; }
        .h-title { font-family:'Playfair Display',serif; font-size:clamp(2.2rem,3.8vw,4rem); font-weight:900; line-height:1; letter-spacing:-1.5px; color:#1C2B1C; margin-bottom:8px; }
        .h-title em { font-style:italic; background:linear-gradient(135deg,#2E7D32,#795548); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .h-div { width:44px; height:3px; border-radius:2px; margin:18px 0; background:linear-gradient(90deg,#2E7D32,#66BB6A); }
        .h-sub { font-size:clamp(.84rem,1.3vw,.95rem); color:#4A5E4A; line-height:1.82; margin-bottom:36px; max-width:420px; }
        .h-areas { display:flex; flex-direction:column; gap:10px; padding-top:28px; border-top:1px solid rgba(46,125,50,.12); }
        .h-area { display:flex; align-items:center; gap:12px; }
        .h-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }
        .h-albl { font-size:.8rem; color:#2C3E2C; font-weight:600; }

        /* ── GAL section wrapper ── */
        .gal-section { padding:96px 24px; background:linear-gradient(160deg,#FAFAF5,#F0F7F0 40%,#fff); position:relative; }
        .gal-section::before { content:''; position:absolute; inset:0; pointer-events:none; background:repeating-linear-gradient(-45deg,transparent,transparent 40px,rgba(46,125,50,.015) 40px,rgba(46,125,50,.015) 80px); }
        .gal-inner { max-width:1200px; margin:0 auto; }
        .gal-head { text-align:center; margin-bottom:56px; position:relative; z-index:1; }
        .orn { display:flex; align-items:center; gap:12px; justify-content:center; margin-bottom:14px; }
        .orn-l { height:1.5px; width:44px; background:linear-gradient(90deg,transparent,rgba(46,125,50,.4)); }
        .orn-r { height:1.5px; width:44px; background:linear-gradient(90deg,rgba(46,125,50,.4),transparent); }
        .orn-d { width:6px; height:6px; border-radius:50%; background:#388E3C; }
        .gal-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; position:relative; z-index:1; }

        /* ── AREAS ── */
        .areas-sec { padding:96px 24px; background:#fff; }
        .areas-inn { max-width:1200px; margin:0 auto; }
        .areas-head { text-align:center; margin-bottom:64px; }
        .areas-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
        .area-card { background:#fff; border-radius:24px; padding:36px 28px; border:1.5px solid rgba(46,125,50,.08); box-shadow:0 4px 24px rgba(46,125,50,.07); transition:all .45s cubic-bezier(.175,.885,.32,1.275); position:relative; overflow:hidden; }
        .area-card:hover { transform:translateY(-8px) scale(1.01); box-shadow:0 24px 56px rgba(46,125,50,.13); }
        .area-icon { width:64px; height:64px; border-radius:20px; margin-bottom:20px; display:flex; align-items:center; justify-content:center; font-size:30px; border:1.5px solid; transition:transform .3s ease; }
        .area-card:hover .area-icon { transform:scale(1.1) rotate(-5deg); }
        .area-title { font-family:'Playfair Display',serif; font-size:1.05rem; font-weight:800; color:#1C2B1C; margin-bottom:10px; }
        .area-desc { font-size:.78rem; color:#5E6E5E; line-height:1.72; margin-bottom:16px; }
        .area-feats { list-style:none; display:flex; flex-direction:column; gap:7px; }
        .area-feat { display:flex; align-items:flex-start; gap:8px; font-size:.75rem; color:#2C3E2C; font-weight:500; }
        .feat-ck { width:18px; height:18px; border-radius:6px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:9px; font-weight:900; color:#fff; margin-top:1px; }

        /* ── STATS ── */
        .stats-sec { padding:80px 24px; background:linear-gradient(135deg,#1C2B1C,#2E4A2E 40%,#3E2723); position:relative; overflow:hidden; }
        .stats-mesh { position:absolute; inset:0; pointer-events:none; background:radial-gradient(ellipse at 20% 50%,rgba(46,125,50,.2),transparent 55%),radial-gradient(ellipse at 80% 30%,rgba(121,85,72,.2),transparent 55%); }
        .stats-pat { position:absolute; inset:0; pointer-events:none; opacity:.04; background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 44px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 44px); }
        .stats-inn { max-width:1200px; margin:0 auto; position:relative; z-index:2; }
        .stats-head { text-align:center; margin-bottom:48px; }
        .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
        .stat-card { background:rgba(255,255,255,.07); border-radius:22px; padding:36px 20px; text-align:center; border:1px solid rgba(255,255,255,.1); backdrop-filter:blur(12px); transition:all .35s ease; }
        .stat-card:hover { background:rgba(255,255,255,.11); transform:translateY(-6px); }
        .stat-ico { font-size:32px; display:block; margin-bottom:12px; }
        .stat-num { font-family:'Playfair Display',serif; font-size:2.8rem; font-weight:900; color:#fff; display:block; line-height:1; }
        .stat-lbl { font-size:.72rem; color:rgba(255,255,255,.7); font-weight:600; letter-spacing:.5px; margin-top:6px; text-transform:uppercase; }

        /* ── CTA ── */
        .cta-sec { padding:96px 24px; background:linear-gradient(160deg,#F8FAF8,#FEFEFE); position:relative; overflow:hidden; }
        .cta-blob { position:absolute; border-radius:50%; pointer-events:none; }
        .cta-box { background:#fff; border-radius:32px; padding:72px 56px; text-align:center; box-shadow:0 24px 80px rgba(46,125,50,.1),0 0 0 1px rgba(46,125,50,.06); position:relative; overflow:hidden; z-index:2; max-width:820px; margin:0 auto; }
        .cta-box::before { content:''; position:absolute; top:0; left:0; right:0; height:4px; background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32); background-size:300% 100%; animation:barSh 4s linear infinite; }
        @keyframes barSh { 0%{background-position:0%} 100%{background-position:300%} }
        .cta-title { font-family:'Playfair Display',serif; font-size:clamp(1.8rem,4vw,3rem); font-weight:900; color:#1C2B1C; margin-bottom:14px; letter-spacing:-1px; line-height:1.1; }
        .cta-title em { font-style:italic; background:linear-gradient(135deg,#2E7D32,#795548); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .cta-sub { font-size:clamp(.85rem,1.5vw,.97rem); color:#5E6E5E; margin-bottom:36px; line-height:1.8; max-width:560px; margin-left:auto; margin-right:auto; }
        .cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
        .btn-g { display:inline-flex; align-items:center; gap:8px; background:linear-gradient(135deg,#2E7D32,#66BB6A); color:#fff; border:none; padding:14px 36px; border-radius:50px; font-weight:700; font-size:.9rem; cursor:pointer; transition:all .3s ease; text-decoration:none; box-shadow:0 6px 22px rgba(46,125,50,.3); font-family:'Sora',sans-serif; }
        .btn-g:hover { transform:translateY(-3px); box-shadow:0 12px 36px rgba(46,125,50,.42); }
        .btn-b { display:inline-flex; align-items:center; gap:8px; background:transparent; color:#795548; border:2px solid #795548; padding:13px 36px; border-radius:50px; font-weight:700; font-size:.9rem; cursor:pointer; transition:all .3s ease; text-decoration:none; font-family:'Sora',sans-serif; }
        .btn-b:hover { background:#795548; color:#fff; transform:translateY(-3px); box-shadow:0 8px 24px rgba(121,85,72,.3); }

        /* ── MODAL ── */
        .modal-ov { position:fixed; inset:0; z-index:9000; background:rgba(0,0,0,.95); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px; animation:mFade .25s ease; }
        @keyframes mFade { from{opacity:0} to{opacity:1} }
        .modal-hd { position:absolute; top:0; left:0; right:0; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; z-index:10; }
        .modal-info { background:rgba(0,0,0,.6); backdrop-filter:blur(8px); border-radius:12px; padding:10px 18px; border:1px solid rgba(255,255,255,.1); }
        .modal-ttl { font-family:'Playfair Display',serif; font-size:.9rem; font-weight:800; color:#fff; }
        .modal-ctr { font-size:.68rem; color:rgba(255,255,255,.55); margin-top:2px; }
        .modal-x { width:44px; height:44px; border-radius:14px; border:none; cursor:pointer; background:rgba(255,255,255,.1); color:#fff; font-size:20px; display:flex; align-items:center; justify-content:center; transition:all .25s ease; backdrop-filter:blur(8px); border:1px solid rgba(255,255,255,.15); }
        .modal-x:hover { background:rgba(255,255,255,.2); transform:scale(1.08); }
        .modal-img-area { width:100%; max-width:900px; max-height:82vh; display:flex; align-items:center; justify-content:center; position:relative; }
        .modal-img { max-width:100%; max-height:80vh; object-fit:contain; border-radius:12px; box-shadow:0 20px 60px rgba(0,0,0,.5); }
        .modal-arr { position:absolute; top:50%; transform:translateY(-50%); width:52px; height:52px; border-radius:16px; border:none; cursor:pointer; background:rgba(255,255,255,.1); backdrop-filter:blur(8px); color:#fff; font-size:26px; display:flex; align-items:center; justify-content:center; transition:all .25s ease; border:1px solid rgba(255,255,255,.18); }
        .modal-arr:hover { background:rgba(255,255,255,.22); }
        .modal-dots { position:absolute; bottom:20px; display:flex; gap:8px; }
        .modal-dot { height:6px; border-radius:3px; border:none; cursor:pointer; background:rgba(255,255,255,.3); transition:all .3s ease; }
        .modal-dot.act { background:#66BB6A; width:24px; }
        .modal-dot:not(.act) { width:6px; }
        .modal-dot:hover:not(.act) { background:rgba(255,255,255,.6); }

        /* ── LOADING SKELETON ── */
        @keyframes skPulse { 0%,100%{opacity:.5} 50%{opacity:1} }
        .sk-card { background:#fff; border-radius:24px; overflow:hidden; border:1.5px solid rgba(46,125,50,.08); box-shadow:0 4px 20px rgba(46,125,50,.07); }
        .sk-img { height:230px; background:linear-gradient(135deg,#E8F5E9,#F0F7F0); animation:skPulse 1.5s ease infinite; }
        .sk-body { padding:20px 22px; display:flex; flex-direction:column; gap:10px; }
        .sk-line { border-radius:6px; background:linear-gradient(90deg,#E8F5E9,#F0F7F0,#E8F5E9); animation:skPulse 1.5s ease infinite; }

        /* ── RESPONSIVE ── */
        @media(max-width:1100px){
          .hero { grid-template-columns:1fr; }
          .hero-img-side { height:55vh; min-height:340px; }
          .hero-right { padding:56px 32px; }
          .gal-grid { grid-template-columns:1fr 1fr; }
          .areas-grid { grid-template-columns:1fr 1fr; }
          .stats-grid { grid-template-columns:1fr 1fr; }
        }
        @media(max-width:768px){
          .gal-section,.areas-sec,.cta-sec { padding:64px 16px; }
          .gal-grid { grid-template-columns:1fr; }
          .areas-grid { grid-template-columns:1fr; }
          .stats-grid { grid-template-columns:1fr 1fr; }
          .cta-box { padding:48px 24px; }
          .cta-btns { flex-direction:column; align-items:center; }
          .btn-g,.btn-b { width:100%; max-width:280px; justify-content:center; }
          .hero-right { padding:40px 20px; }
        }
        @media(max-width:480px){
          .stats-grid { grid-template-columns:1fr 1fr; }
          .stats-sec { padding:60px 16px; }
        }
      `}</style>

   

      {/* ══════════ HERO ══════════ */}
      <section className="hero">
        <div className="hero-img-side">
          <img src="/Image/ourworkdoctor.webp" alt="Our work" className="hero-img-main" />
          <div className="hero-ovl" />
          <div className="h-tile" style={{ width:130, height:96, bottom:120, right:24 }}>
            <img src="/Image/ourworkdog.jpeg" alt="Animal welfare" />
          </div>
          <div className="h-tile" style={{ width:120, height:88, top:100, left:20 }}>
            <img src="/Image/ourworkfood.webp" alt="Food" />
          </div>
          <div className="h-pill" style={{ bottom:28, left:28 }}>
            <span className="h-pill-n">5+</span>
            <span className="h-pill-l">Focus Areas</span>
          </div>
          <div className="h-pill" style={{ top:28, right:28 }}>
            <span className="h-pill-n">100+</span>
            <span className="h-pill-l">Lives Changed</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="h-eyebrow">
            <div className="h-ey-line" />
            <span className="h-ey-txt">Mannati Foundation</span>
          </div>
          <h1 className="h-title">Our Work,<br />Our <em>Impact</em></h1>
          <div className="h-div" />
          <p className="h-sub">
            Discover how we're creating lasting change across five key areas that matter most to communities in need — from education and health to environment and animal welfare.
          </p>
          <div className="h-areas">
            {workAreas.map((a, i) => (
              <div key={i} className="h-area">
                <div className="h-dot" style={{ background: a.color }} />
                <span className="h-albl">{a.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALLERY SECTION ══════════ */}
      <section className="gal-section">
        <div className="gal-inner">

          <div className="gal-head">
            <div className="orn"><div className="orn-l"/><div className="orn-d"/><div className="orn-r"/></div>
            <span style={S.chip}>Social Activities</span>
            <h2 style={{ ...S.secTitle, display:'block' }}>
              Field Work &amp;{' '}
              <em style={{ fontStyle:'italic', background:'linear-gradient(135deg,#2E7D32,#795548)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Stories
              </em>
            </h2>
            <p style={S.secSub}>
              A glimpse into our recent events. Click any card to explore full photo stories from the ground.
            </p>
          </div>

          {/* ── SKELETON LOADERS while fetching ── */}
          {loading && (
            <div className="gal-grid">
              {[0,1,2].map(i => (
                <div key={i} className="sk-card">
                  <div className="sk-img" />
                  <div className="sk-body">
                    <div className="sk-line" style={{ height:20, width:'70%' }} />
                    <div className="sk-line" style={{ height:14, width:'50%' }} />
                    <div className="sk-line" style={{ height:14, width:'90%' }} />
                    <div className="sk-line" style={{ height:14, width:'80%' }} />
                    <div className="sk-line" style={{ height:42, width:'100%', borderRadius:12 }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── NO EVENTS STATE ── */}
          {!loading && galleryEvents.length === 0 && (
            <div style={{ textAlign:'center', padding:'64px 24px', background:'#fff', borderRadius:24, border:'1.5px dashed rgba(46,125,50,.2)' }}>
              <span style={{ fontSize:48, display:'block', marginBottom:14, opacity:.4 }}>🖼️</span>
              <p style={{ fontSize:'.9rem', color:'#5E6E5E' }}>No events found. Check back soon!</p>
            </div>
          )}

          {/* ── GALLERY CARDS — each fully inline-styled via GalleryCard component ── */}
          {!loading && galleryEvents.length > 0 && (
            <div className="gal-grid">
              {galleryEvents.map((event) => (
                <GalleryCard key={event._id} event={event} onOpen={openGallery} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════ WORK AREAS ══════════ */}
      <section className="areas-sec">
        <div className="areas-inn">
          <div className="areas-head">
            <div className="orn"><div className="orn-l"/><div className="orn-d"/><div className="orn-r"/></div>
            <span style={S.chip}>Our Focus Areas</span>
            <h2 style={{ ...S.secTitle, display:'block' }}>
              Making a{' '}
              <em style={{ fontStyle:'italic', background:'linear-gradient(135deg,#2E7D32,#795548)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Difference
              </em>
            </h2>
            <p style={S.secSub}>
              Through dedicated programs and community partnerships, we address the most pressing challenges facing society today.
            </p>
          </div>
          <div className="areas-grid">
            {workAreas.map((area, i) => (
              <div key={i} className="area-card">
                <div className="area-icon" style={{ background:area.light, borderColor:`${area.color}22` }}>
                  {area.icon}
                </div>
                <div className="area-title">{area.title}</div>
                <p className="area-desc">{area.description}</p>
                <ul className="area-feats">
                  {area.features.map((f, fi) => (
                    <li key={fi} className="area-feat">
                      <div className="feat-ck" style={{ background:`linear-gradient(135deg,${area.color},${area.color}99)` }}>✓</div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="stats-sec">
        <div className="stats-mesh" /><div className="stats-pat" />
        <div className="stats-inn">
          <div className="stats-head">
            <span style={{ display:'inline-block', padding:'5px 16px', borderRadius:50, fontSize:10, fontWeight:700, letterSpacing:'2.5px', textTransform:'uppercase', background:'rgba(102,187,106,.15)', color:'#A5D6A7', border:'1.5px solid rgba(102,187,106,.25)', marginBottom:14 }}>
              By The Numbers
            </span>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,3.5vw,2.6rem)', fontWeight:900, color:'#fff', letterSpacing:'-.5px', lineHeight:1.2 }}>
              Impact{' '}
              <em style={{ fontStyle:'italic', background:'linear-gradient(135deg,#66BB6A,#A5D6A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                By Numbers
              </em>
            </h2>
          </div>
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-ico">{s.icon}</span>
                <span className="stat-num">{s.num}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="cta-sec">
        <div className="cta-blob" style={{ left:'-100px', top:'50%', transform:'translateY(-50%)', width:360, height:360, background:'radial-gradient(circle,rgba(46,125,50,.07),transparent)' }} />
        <div className="cta-blob" style={{ right:'-100px', top:'50%', transform:'translateY(-50%)', width:300, height:300, background:'radial-gradient(circle,rgba(121,85,72,.07),transparent)' }} />
        <div className="cta-box">
          <span style={{ ...S.chip, display:'inline-block', marginBottom:20 }}>Join Our Mission</span>
          <h2 className="cta-title">Be Part of the <em>Change</em></h2>
          <p className="cta-sub">
            Every contribution, no matter how small, creates ripples of positive change. Together, we can build a better tomorrow for communities across India.
          </p>
          <div className="cta-btns">
            <a href="/getinvolved/donate"    className="btn-g"> Donate Now</a>
            <a href="/getinvolved/volunteer" className="btn-b"> Volunteer With Us</a>
          </div>
        </div>
      </section>

      {/* ══════════ MODAL — all original logic preserved ══════════ */}
      {selectedEvent && (
        <div className="modal-ov" onClick={closeGallery}>
          <div className="modal-hd">
            <div className="modal-info">
              <div className="modal-ttl">{selectedEvent.title}</div>
              <div className="modal-ctr">Image {currentImgIdx + 1} of {selectedEvent.images.length}</div>
            </div>
            <button className="modal-x" onClick={closeGallery}>✕</button>
          </div>

          <div className="modal-img-area" onClick={e => e.stopPropagation()}>
            <button className="modal-arr" style={{ left:12 }} onClick={prevImage}>‹</button>
            <img
              src={getImageUrl(selectedEvent.images?.[currentImgIdx])}
              alt={`${selectedEvent.title} ${currentImgIdx + 1}`}
              className="modal-img"
            />
            <button className="modal-arr" style={{ right:12 }} onClick={nextImage}>›</button>
          </div>

          <div className="modal-dots">
            {selectedEvent.images.map((_, idx) => (
              <button
                key={idx}
                className={`modal-dot ${idx === currentImgIdx ? 'act' : ''}`}
                onClick={e => { e.stopPropagation(); setCurrentImgIdx(idx); }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OurWorkPage;