import React, { useState, useEffect, useCallback } from 'react';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

.nav-root {
  position:sticky; top:0; width:100%; z-index:9999;
  font-family:'Plus Jakarta Sans',sans-serif;
}

/* ── NAV BAR ── */
.nav-bar {
  width:100%; background:#fff;
  border-bottom:2.5px solid #2E7D32;
  transition:box-shadow .3s ease;
}
.nav-bar.scrolled { box-shadow:0 6px 40px rgba(46,125,50,.15); border-bottom-width:3px; }

.nav-inner {
  max-width:1380px; margin:0 auto; padding:0 32px;
  display:flex; align-items:center; justify-content:space-between;
  height:70px; gap:12px;
}

/* ── LOGO ── */
.nav-logo {
  display:flex; align-items:center; gap:12px; text-decoration:none;
  flex-shrink:0; z-index:60; transition:transform .3s cubic-bezier(.34,1.56,.64,1);
}
.nav-logo:hover { transform:scale(1.03); }
.nav-logo img { height:50px; width:auto; object-fit:contain; }
.nav-logo-text {
  font-family:'Cormorant Garamond',serif; font-size:1.42rem; font-weight:700;
  color:#1B4D1B; letter-spacing:-.2px; line-height:1; white-space:nowrap;
}
.nav-logo-text span { color:#2E7D32; }

/* ── DESKTOP LINKS ── */
.nav-links { display:flex; align-items:center; gap:2px; list-style:none; flex:1; justify-content:center; }
.nav-item { position:relative; }

/* hover bridge */
.nav-bridge {
  position:absolute; top:100%; left:-20px; right:-20px; height:20px;
  background:transparent; z-index:50; display:none;
}
.nav-item:hover .nav-bridge { display:block; }

.nav-link-wrap {
  display:flex; align-items:center; border-radius:10px;
  transition:all .22s ease; overflow:hidden;
}
.nav-link-wrap:hover { background:rgba(46,125,50,.07); transform:translateY(-2px); }
.nav-link-wrap.active {
  background:linear-gradient(135deg,#1B5E20,#2E7D32); transform:translateY(-2px);
  box-shadow:0 6px 20px rgba(27,94,32,.32), inset 0 1px 0 rgba(255,255,255,.15);
}

.nav-link-btn {
  display:flex; align-items:center; padding:8px 10px 8px 13px;
  font-size:.74rem; font-weight:700; letter-spacing:.7px; text-transform:uppercase;
  color:#374737; text-decoration:none; white-space:nowrap;
  cursor:pointer; border:none; background:none; font-family:'Plus Jakarta Sans',sans-serif;
  transition:color .18s ease;
}
.nav-link-btn:hover { color:#1B5E20; }
.nav-link-wrap.active .nav-link-btn { color:#fff; }

.nav-chev-btn {
  display:flex; align-items:center; justify-content:center;
  padding:8px 10px 8px 4px; border:none; background:none; cursor:pointer;
  border-left:1px solid rgba(46,125,50,.12); transition:background .18s ease;
}
.nav-chev-btn:hover { background:rgba(46,125,50,.12); }
.nav-link-wrap.active .nav-chev-btn { border-left-color:rgba(255,255,255,.2); }
.nav-link-wrap.active .nav-chev-btn:hover { background:rgba(255,255,255,.12); }

.nav-chev {
  width:12px; height:12px; flex-shrink:0; opacity:.6; color:#374737;
  transition:transform .28s cubic-bezier(.4,0,.2,1), opacity .2s;
}
.nav-link-wrap.active .nav-chev { color:#fff; opacity:.9; }
.nav-item:hover .nav-chev,
.nav-item.dd-open .nav-chev { transform:rotate(180deg); opacity:1; }

/* ── DESKTOP DROPDOWN ── */
.nav-dd {
  position:absolute; top:calc(100% + 16px); left:50%;
  transform:translateX(-50%) translateY(8px);
  min-width:220px; background:#fff; border-radius:18px;
  border:1px solid rgba(46,125,50,.13);
  box-shadow:0 20px 70px rgba(0,0,0,.13), 0 4px 20px rgba(46,125,50,.1);
  padding:8px; z-index:100;
  opacity:0; visibility:hidden; pointer-events:none;
  transition:opacity .22s ease, transform .22s cubic-bezier(.4,0,.2,1), visibility .22s;
}
.nav-dd::before {
  content:''; position:absolute; top:-6px; left:50%;
  transform:translateX(-50%) rotate(45deg);
  width:12px; height:12px; background:#fff;
  border-top:1px solid rgba(46,125,50,.13); border-left:1px solid rgba(46,125,50,.13);
  border-radius:2px 0 0 0;
}
.nav-item:hover .nav-dd,
.nav-item.dd-open .nav-dd {
  opacity:1; visibility:visible; pointer-events:all;
  transform:translateX(-50%) translateY(0);
}

.nav-dd-link {
  display:block; padding:10px 16px; border-radius:10px; font-size:.77rem; font-weight:600;
  color:#374737; text-decoration:none; white-space:nowrap; cursor:pointer;
  transition:background .16s, color .16s, padding-left .16s;
  position:relative; border:none; width:100%; text-align:left;
  font-family:'Plus Jakarta Sans',sans-serif; background:none;
}
.nav-dd-link::before {
  content:''; position:absolute; left:0; top:50%; transform:translateY(-50%);
  width:3px; height:0; border-radius:0 2px 2px 0;
  background:linear-gradient(180deg,#2E7D32,#66BB6A); transition:height .18s;
}
.nav-dd-link:hover { background:rgba(46,125,50,.08); color:#1B5E20; padding-left:20px; }
.nav-dd-link:hover::before { height:55%; }
.nav-dd-link.dd-cur { background:rgba(46,125,50,.1); color:#1B5E20; font-weight:700; }

/* ── LOGIN ── */
.nav-login {
  display:inline-flex; align-items:center; gap:7px; flex-shrink:0;
  background:linear-gradient(135deg,#1B5E20,#2E7D32); color:#fff;
  padding:10px 22px; border-radius:50px; border:none;
  font-family:'Plus Jakarta Sans',sans-serif; font-weight:700;
  font-size:.74rem; letter-spacing:.5px; text-transform:uppercase;
  text-decoration:none; cursor:pointer; white-space:nowrap;
  box-shadow:0 4px 16px rgba(27,94,32,.3), inset 0 1px 0 rgba(255,255,255,.15);
  transition:all .35s cubic-bezier(.34,1.56,.64,1);
}
.nav-login:hover { transform:translateY(-3px); box-shadow:0 10px 28px rgba(27,94,32,.42); }

/* ── HAMBURGER ── */
.nav-ham {
  display:none; flex-direction:column; justify-content:center; align-items:center;
  width:44px; height:44px; border-radius:12px; border:1px solid rgba(46,125,50,.18);
  cursor:pointer; background:rgba(46,125,50,.06); gap:5px;
  transition:all .3s ease; z-index:60; flex-shrink:0;
}
.nav-ham:hover { background:rgba(46,125,50,.12); }
.nav-ham span {
  display:block; width:22px; height:2px; border-radius:2px; background:#2E7D32;
  transition:all .35s cubic-bezier(.68,-.55,.265,1.55);
}
.nav-ham.open span:nth-child(1) { transform:translateY(7px) rotate(45deg); }
.nav-ham.open span:nth-child(2) { opacity:0; transform:scaleX(0); }
.nav-ham.open span:nth-child(3) { transform:translateY(-7px) rotate(-45deg); }

/* ══════════════════════════════════════
   MOBILE MENU — drops from top, pushes page
   NOT fixed/absolute — flows in document
══════════════════════════════════════ */
.mob-menu-wrap {
  width:100%; overflow:hidden;
  /* animate height via max-height */
  max-height:0;
  transition:max-height .45s cubic-bezier(.4,0,.2,1);
  background:#fff;
  border-bottom:2px solid rgba(46,125,50,.15);
  box-shadow:0 8px 40px rgba(46,125,50,.12);
}
.mob-menu-wrap.open {
  max-height:100vh; /* large enough for all content */
}

.mob-menu-inner {
  padding:12px 16px 20px;
  opacity:0; transform:translateY(-10px);
  transition:opacity .35s ease .1s, transform .35s ease .1s;
}
.mob-menu-wrap.open .mob-menu-inner {
  opacity:1; transform:translateY(0);
}

/* divider label */
.mob-section-label {
  font-size:.62rem; font-weight:800; letter-spacing:3px; text-transform:uppercase;
  color:#A5B8A5; padding:4px 12px 8px; margin-top:4px;
}

.mob-list { list-style:none; display:flex; flex-direction:column; gap:3px; }

/* each nav row */
.mob-row-wrap {
  display:flex; align-items:stretch; border-radius:13px; overflow:hidden;
  background:transparent; transition:background .2s ease;
}
.mob-row-wrap:hover { background:rgba(46,125,50,.06); }
.mob-row-wrap.mob-act {
  background:linear-gradient(135deg,#1B5E20,#2E7D32);
  box-shadow:0 4px 14px rgba(27,94,32,.25);
}

/* label — navigates */
.mob-label {
  flex:1; display:flex; align-items:center;
  padding:13px 6px 13px 16px;
  font-family:'Plus Jakarta Sans',sans-serif; font-weight:700;
  font-size:.78rem; letter-spacing:.5px; text-transform:uppercase;
  color:#374737; text-decoration:none; background:none; border:none; cursor:pointer;
  transition:color .15s ease; text-align:left;
}
.mob-label:hover { color:#1B5E20; }
.mob-row-wrap.mob-act .mob-label { color:#fff; }

/* chevron btn */
.mob-chev-btn {
  display:flex; align-items:center; justify-content:center;
  padding:13px 15px; border:none; cursor:pointer; background:transparent;
  border-left:1px solid rgba(46,125,50,.1); transition:background .15s ease;
}
.mob-chev-btn:hover { background:rgba(46,125,50,.1); }
.mob-row-wrap.mob-act .mob-chev-btn { border-left-color:rgba(255,255,255,.18); }
.mob-row-wrap.mob-act .mob-chev-btn:hover { background:rgba(255,255,255,.1); }

.mob-arr {
  font-size:.6rem; color:#9AAA9A; transition:transform .3s ease; line-height:1;
}
.mob-arr.rot { transform:rotate(180deg); }
.mob-row-wrap.mob-act .mob-arr { color:rgba(255,255,255,.75); }

/* sub accordion */
.mob-sub-wrap {
  overflow:hidden; max-height:0; opacity:0; margin:0 4px;
  transition:max-height .36s cubic-bezier(.4,0,.2,1), opacity .28s ease;
}
.mob-sub-wrap.open { max-height:400px; opacity:1; margin:2px 4px 4px; }

.mob-sub-inner {
  background:linear-gradient(135deg,rgba(46,125,50,.05),rgba(46,125,50,.03));
  border:1px solid rgba(46,125,50,.08);
  border-radius:12px; padding:6px;
  display:flex; flex-direction:column; gap:1px;
}

.mob-sub-btn {
  width:100%; display:flex; align-items:center; gap:8px;
  padding:10px 14px; border-radius:9px;
  font-size:.76rem; font-weight:600; color:#4A5A4A;
  cursor:pointer; border:none; background:none;
  text-align:left; transition:all .16s ease;
  font-family:'Plus Jakarta Sans',sans-serif;
}
.mob-sub-btn::before {
  content:''; width:5px; height:5px; border-radius:50%; flex-shrink:0;
  background:#C8E6C9; transition:background .16s ease;
}
.mob-sub-btn:hover { background:#fff; color:#1B5E20; padding-left:18px; box-shadow:0 2px 8px rgba(46,125,50,.08); }
.mob-sub-btn:hover::before { background:#2E7D32; }
.mob-sub-btn.sub-cur { background:#fff; color:#1B5E20; font-weight:700; box-shadow:0 2px 8px rgba(46,125,50,.08); }
.mob-sub-btn.sub-cur::before { background:#2E7D32; }

/* mobile login */
.mob-login-row {
  margin-top:12px; padding-top:12px;
  border-top:1px dashed rgba(46,125,50,.15);
}
.mob-login-btn {
  width:100%; display:flex; align-items:center; justify-content:center; gap:8px;
  padding:14px; border-radius:13px; border:none; cursor:pointer;
  background:linear-gradient(135deg,#1B5E20,#2E7D32); color:#fff;
  font-family:'Plus Jakarta Sans',sans-serif; font-weight:800;
  font-size:.8rem; letter-spacing:.6px; text-transform:uppercase; text-decoration:none;
  box-shadow:0 5px 20px rgba(27,94,32,.28); transition:all .3s ease;
}
.mob-login-btn:hover { box-shadow:0 8px 28px rgba(27,94,32,.4); transform:translateY(-2px); }

/* ── RESPONSIVE ── */
@media(max-width:960px) {
  .nav-links, .nav-login { display:none !important; }
  .nav-ham { display:flex !important; }
  .nav-logo img { height:40px; }
  .nav-logo-text { font-size:1.15rem; }
  .nav-inner { height:60px; padding:0 16px; }
}
@media(min-width:961px) {
  .nav-ham { display:none !important; }
  .mob-menu-wrap { display:none !important; }
}
`;

const NAV = [
  { name:'HOME',         href:'/' },
  { name:'ABOUT US',     href:'/about', dd:[
    { name:'Our Vision',          href:'/about/vision' },
    { name:'Mission',             href:'/about/mission' },
    { name:'People Behind',       href:'/about/people' },
    { name:'History',             href:'/about/history' },
    { name:'Legal Registration',  href:'/about/legal' },
  ]},
  { name:'OUR WORKS',    href:'/ourwork', dd:[
    { name:'Civic Issues',            href:'/ourwork/civic-issues' },
    { name:'Education & Literacy',    href:'/ourwork/education' },
    { name:'Environment & Forests',   href:'/ourwork/environment' },
    { name:'Health & Family Welfare', href:'/ourwork/health-family' },
    { name:'Animal Welfare',          href:'/ourwork/animal-welfare' },
  ]},
  { name:'CAMPAIGNS',    href:'/campaigns', dd:[
    { name:'Save Environment', href:'/campaigns/save-environment' },
  ]},
  { name:'GET INVOLVED', href:'/getinvolved', dd:[
    { name:'Donate',               href:'/getinvolved/donate' },
    { name:'Volunteer',            href:'/getinvolved/volunteer' },
    { name:'Partnership',          href:'/getinvolved/partnership' },
    { name:'Fundraising Campaign', href:'/getinvolved/fundraising' },
  ]},
  { name:'CONTACT', href:'/contact' },
];

const isCurrent = (href, dd) => {
  const p = window.location.pathname;
  if (dd) return dd.some(d => p === d.href || p.startsWith(d.href + '/'));
  if (href === '/') return p === '/';
  return p === href || p.startsWith(href + '/');
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub,  setOpenSub]  = useState(null);
  const [ddOpen,   setDdOpen]   = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.pageYOffset > 50);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = () => { if (window.innerWidth > 960) { setMenuOpen(false); setOpenSub(null); } };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  /* click outside desktop dd */
  useEffect(() => {
    const fn = e => { if (!e.target.closest('.nav-item')) setDdOpen(null); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const go = useCallback(href => {
    setMenuOpen(false); setOpenSub(null); setDdOpen(null);
    window.location.href = href;
  }, []);

  const toggleDd = (e, name) => {
    e.preventDefault(); e.stopPropagation();
    setDdOpen(p => p === name ? null : name);
  };

  const mobChevToggle = (e, name) => {
    e.stopPropagation();
    setOpenSub(p => p === name ? null : name);
  };

  return (
    <>
      <style>{CSS}</style>

      <div className="nav-root">
        {/* ── navbar bar ── */}
        <nav className={`nav-bar${scrolled ? ' scrolled' : ''}`}>
          <div className="nav-inner">

            {/* Logo */}
            <a className="nav-logo" href="/" onClick={e => { e.preventDefault(); go('/'); }}>
              <img src="/Image/Mannati_foundation_logog.png" alt="Mannati Foundation" />
              <span className="nav-logo-text">Mannati <span>Foundation</span></span>
            </a>

            {/* Desktop nav */}
            <ul className="nav-links">
              {NAV.map(item => {
                const active = isCurrent(item.href, item.dd);
                const isOpen = ddOpen === item.name;
                return (
                  <li key={item.href} className={`nav-item${isOpen ? ' dd-open' : ''}`}>
                    <div className={`nav-link-wrap${active ? ' active' : ''}`}>
                      <a
                        className="nav-link-btn"
                        href={item.href}
                        onClick={e => { e.preventDefault(); go(item.href); }}
                      >
                        {item.name}
                      </a>
                      {item.dd && (
                        <button className="nav-chev-btn" onClick={e => toggleDd(e, item.name)} aria-label="Open submenu">
                          <svg className="nav-chev" viewBox="0 0 10 6" fill="none">
                            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      )}
                    </div>
                    {item.dd && <div className="nav-bridge" />}
                    {item.dd && (
                      <ul className="nav-dd" role="menu">
                        {item.dd.map(d => (
                          <li key={d.href}>
                            <a
                              className={`nav-dd-link${window.location.pathname === d.href ? ' dd-cur' : ''}`}
                              href={d.href}
                              onClick={e => { e.preventDefault(); go(d.href); }}
                            >{d.name}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Login desktop */}
            <a className="nav-login" href="/login" onClick={e => { e.preventDefault(); go('/login'); }}>
              Login
            </a>

            {/* Hamburger */}
            <button
              className={`nav-ham${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* ── MOBILE MENU — IN FLOW, drops from top, pushes content ── */}
        <div className={`mob-menu-wrap${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
          <div className="mob-menu-inner">

            <div className="mob-section-label">Navigation</div>

            <ul className="mob-list">
              {NAV.map(item => {
                const act  = isCurrent(item.href, item.dd);
                const open = openSub === item.name;
                return (
                  <li key={item.href}>
                    <div className={`mob-row-wrap${act ? ' mob-act' : ''}`}>
                      <a
                        className="mob-label"
                        href={item.href}
                        onClick={e => { e.preventDefault(); go(item.href); }}
                      >
                        {item.name}
                      </a>
                      {item.dd && (
                        <button
                          className="mob-chev-btn"
                          onClick={e => mobChevToggle(e, item.name)}
                          aria-label="Expand submenu"
                        >
                          <span className={`mob-arr${open ? ' rot' : ''}`}>▼</span>
                        </button>
                      )}
                    </div>

                    {item.dd && (
                      <div className={`mob-sub-wrap${open ? ' open' : ''}`}>
                        <div className="mob-sub-inner">
                          {item.dd.map(d => (
                            <button
                              key={d.href}
                              className={`mob-sub-btn${window.location.pathname === d.href ? ' sub-cur' : ''}`}
                              onClick={() => go(d.href)}
                            >
                              {d.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Login mobile */}
            <div className="mob-login-row">
              <a
                className="mob-login-btn"
                href="/login"
                onClick={e => { e.preventDefault(); go('/login'); }}
              >
                 Login
              </a>
            </div>

          </div>
        </div>
        {/* ── END MOBILE MENU ── */}

      </div>
    </>
  );
}