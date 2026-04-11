import React, { useState, useEffect, useRef } from 'react';

const API = process.env.REACT_APP_API_URL;

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;0,700;1,300;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

:root {
  --gd:  #1B5E20;
  --g:   #2E7D32;
  --gm:  #388E3C;
  --gl:  #43A047;
  --br:  #795548;
  --brl: #A1887F;
  --cr:  #F9FAF7;
  --wh:  #FFFFFF;
  --ink: #1A2B1A;
  --mu:  #6B7C6B;
  --bd:  rgba(56,142,60,0.12);
  --sh1: 0 2px 12px rgba(27,94,32,0.07);
  --sh2: 0 8px 40px rgba(27,94,32,0.12);
  --sh3: 0 24px 80px rgba(27,94,32,0.18);
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.cu{font-family:'Outfit',sans-serif;background:var(--cr);color:var(--ink);overflow-x:hidden;-webkit-font-smoothing:antialiased}

/* ── HERO ── */
.cu-hero{min-height:90vh;display:grid;grid-template-columns:1fr 1fr;position:relative;overflow:hidden}
@media(max-width:960px){.cu-hero{grid-template-columns:1fr;min-height:auto}}

.cu-hero-l{
  background:var(--gd);
  padding:88px 60px 88px 80px;
  display:flex;flex-direction:column;justify-content:center;
  position:relative;overflow:hidden;z-index:1
}
@media(max-width:960px){.cu-hero-l{padding:64px 32px 48px}}

.cu-hero-l::before{
  content:'';position:absolute;inset:0;
  background:
    radial-gradient(ellipse 70% 60% at 10% 90%,rgba(67,160,71,0.2) 0%,transparent 55%),
    radial-gradient(ellipse 50% 50% at 90% 10%,rgba(121,85,72,0.14) 0%,transparent 50%);
  z-index:0
}

.cu-hero-geo{position:absolute;inset:0;z-index:0;pointer-events:none}
.cu-hero-geo svg{position:absolute;bottom:-60px;right:-60px;opacity:0.055;width:480px;height:480px}

.cu-hero-inner{position:relative;z-index:1}

.cu-pill{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);
  color:rgba(255,255,255,0.85);font-size:0.7rem;font-weight:600;
  letter-spacing:2.5px;text-transform:uppercase;
  padding:7px 18px;border-radius:100px;margin-bottom:32px;
  animation:fadeUp 0.8s ease both
}
.cu-pill-dot{width:7px;height:7px;border-radius:50%;background:var(--gl);animation:pulse 2s infinite}

.cu-h1{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(3rem,5vw,5.4rem);font-weight:600;
  color:#fff;line-height:1.04;margin-bottom:24px;
  animation:fadeUp 0.8s 0.1s ease both
}
.cu-h1 em{font-style:italic;color:rgba(255,255,255,0.5)}

.cu-hero-desc{
  font-size:1.02rem;font-weight:300;
  color:rgba(255,255,255,0.68);line-height:1.82;
  max-width:380px;margin-bottom:44px;
  animation:fadeUp 0.8s 0.2s ease both
}

.cu-stats{display:flex;gap:28px;animation:fadeUp 0.8s 0.3s ease both}
.cu-stat{border-left:2px solid rgba(255,255,255,0.15);padding-left:18px}
.cu-stat-n{font-family:'Cormorant Garamond',serif;font-size:2.4rem;font-weight:700;color:#fff;line-height:1;margin-bottom:3px}
.cu-stat-l{font-size:0.7rem;font-weight:400;color:rgba(255,255,255,0.48);letter-spacing:0.5px}

/* HERO RIGHT */
.cu-hero-r{
  background:var(--cr);
  display:flex;align-items:center;justify-content:center;
  padding:48px 72px 48px 48px;position:relative
}
@media(max-width:960px){.cu-hero-r{padding:0 20px 60px}}

.cu-hero-r::before{
  content:'';position:absolute;
  top:0;bottom:0;left:-28px;width:56px;
  background:var(--cr);
  clip-path:polygon(50% 0%,100% 0%,100% 100%,50% 100%);
  z-index:2
}
@media(max-width:960px){.cu-hero-r::before{display:none}}

/* ── FORM CARD ── */
.cu-form{
  width:100%;max-width:500px;
  background:var(--wh);
  border-radius:28px;padding:48px 42px;
  box-shadow:var(--sh3);
  border:1px solid var(--bd);
  position:relative;z-index:3;
  animation:fadeUp 0.9s 0.15s ease both
}
@media(max-width:600px){.cu-form{padding:32px 22px;border-radius:20px}}

.cu-form-bar{
  height:4px;border-radius:4px 4px 0 0;
  background:linear-gradient(90deg,var(--gd),var(--br),var(--gm));
  position:absolute;top:0;left:0;right:0
}

.cu-ey{font-size:0.68rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--br);margin-bottom:6px}
.cu-ft{font-family:'Cormorant Garamond',serif;font-size:2.1rem;font-weight:600;color:var(--gd);margin-bottom:28px;line-height:1.12}

.cu-row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:480px){.cu-row2{grid-template-columns:1fr}}

.cu-f{margin-bottom:14px}
.cu-lbl{display:block;font-size:0.7rem;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--g);margin-bottom:7px}

.cu-inp,.cu-sel,.cu-ta{
  width:100%;padding:13px 16px;
  border:1.5px solid #E5EEE5;border-radius:12px;
  font-size:0.92rem;font-family:'Outfit',sans-serif;font-weight:400;
  background:#FAFCFA;color:var(--ink);outline:none;
  transition:border-color 0.22s,box-shadow 0.22s,background 0.22s
}
.cu-inp::placeholder,.cu-ta::placeholder{color:#B5C4B5}
.cu-inp:focus,.cu-sel:focus,.cu-ta:focus{
  border-color:var(--gm);background:#fff;
  box-shadow:0 0 0 4px rgba(56,142,60,0.1)
}
.cu-selw{position:relative}
.cu-sel{appearance:none;cursor:pointer;padding-right:38px}
.cu-selw::after{
  content:'';position:absolute;right:14px;top:50%;transform:translateY(-50%);
  width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;
  border-top:6px solid var(--gm);pointer-events:none
}
.cu-ta{height:108px;resize:vertical}

.cu-sbtn{
  width:100%;margin-top:8px;
  padding:16px 24px;
  background:linear-gradient(135deg,var(--gd) 0%,var(--gm) 100%);
  color:#fff;border:none;border-radius:14px;
  font-family:'Outfit',sans-serif;font-size:0.9rem;font-weight:600;
  letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;
  display:flex;align-items:center;justify-content:center;gap:10px;
  position:relative;overflow:hidden;
  transition:transform 0.18s,box-shadow 0.22s;
  box-shadow:0 6px 22px rgba(27,94,32,0.3)
}
.cu-sbtn::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,0.16) 0%,transparent 55%);opacity:0;transition:opacity 0.2s}
.cu-sbtn:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(27,94,32,0.38)}
.cu-sbtn:hover::after{opacity:1}
.cu-sbtn:active{transform:translateY(0)}
.cu-sbtn:disabled{opacity:0.65;pointer-events:none}
.cu-sbtn svg{transition:transform 0.2s}
.cu-sbtn:hover svg{transform:translateX(4px)}

.cu-fb{
  margin-top:14px;padding:14px 18px;border-radius:12px;
  font-size:0.88rem;font-weight:500;
  display:flex;align-items:center;gap:10px;
  animation:fadeUp 0.35s ease both
}
.cu-fb.ok{background:rgba(46,125,50,0.07);border:1px solid rgba(46,125,50,0.2);color:var(--gd)}
.cu-fb.er{background:rgba(183,28,28,0.06);border:1px solid rgba(183,28,28,0.2);color:#B71C1C}

/* ── BODY ── */
.cu-body{max-width:1280px;margin:0 auto;padding:80px 40px 80px}
@media(max-width:768px){.cu-body{padding:56px 18px 56px}}

/* Section header */
.cu-sh{margin-bottom:52px}
.cu-sh-ey{font-size:0.68rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--br);margin-bottom:10px}
.cu-sh-ti{font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,4vw,3.2rem);font-weight:600;color:var(--gd);line-height:1.1;margin-bottom:16px}
.cu-sh-ti em{font-style:italic;color:var(--gm)}
.cu-sh-ln{width:52px;height:3px;background:linear-gradient(90deg,var(--gm),var(--br));border-radius:2px}

/* INFO CARDS */
.cu-ig{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-bottom:72px}

.cu-ic{
  background:var(--wh);border:1px solid var(--bd);border-radius:22px;
  padding:32px 28px;position:relative;overflow:hidden;
  transition:transform 0.25s,box-shadow 0.25s;cursor:default
}
.cu-ic:hover{transform:translateY(-6px);box-shadow:var(--sh2)}
.cu-ic::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(56,142,60,0.03) 0%,transparent 65%);opacity:0;transition:opacity 0.25s}
.cu-ic:hover::before{opacity:1}

.cu-ic-bar{
  position:absolute;bottom:0;left:0;right:0;height:3px;
  background:linear-gradient(90deg,var(--gd),var(--br));
  transform:scaleX(0);transform-origin:left;transition:transform 0.32s ease
}
.cu-ic:hover .cu-ic-bar{transform:scaleX(1)}

.cu-ib{
  width:54px;height:54px;border-radius:16px;
  background:linear-gradient(135deg,var(--gd),var(--gm));
  display:flex;align-items:center;justify-content:center;font-size:1.45rem;
  margin-bottom:20px;box-shadow:0 6px 18px rgba(27,94,32,0.22);position:relative
}
.cu-ib::after{content:'';position:absolute;inset:2px;border-radius:14px;background:linear-gradient(135deg,rgba(255,255,255,0.14),transparent)}

.cu-ic-ey{font-size:0.66rem;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--brl);margin-bottom:7px}
.cu-ic-ti{font-family:'Cormorant Garamond',serif;font-size:1.45rem;font-weight:600;color:var(--gd);margin-bottom:10px}
.cu-ic-bd{font-size:0.88rem;font-weight:300;color:var(--mu);line-height:1.8}
.cu-ic-bd a{color:var(--g);text-decoration:none;font-weight:500;border-bottom:1px dashed rgba(46,125,50,0.3);transition:color 0.2s,border-color 0.2s}
.cu-ic-bd a:hover{color:var(--br);border-color:var(--br)}

.cu-hrs{list-style:none}
.cu-hr{display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid rgba(56,142,60,0.08);font-size:0.86rem;color:var(--mu);font-weight:300}
.cu-hr:last-child{border:none}
.cu-hr-d{font-weight:500;color:var(--ink)}
.cu-hbadge{display:inline-flex;align-items:center;gap:5px;background:rgba(56,142,60,0.1);color:var(--g);font-size:0.68rem;font-weight:600;padding:4px 12px;border-radius:100px;margin-bottom:12px}
.cu-hdot{width:6px;height:6px;border-radius:50%;background:var(--gm);animation:pulse 2s infinite}

/* MAP */
.cu-ms{margin-bottom:72px}
.cu-mw{
  background:var(--wh);border-radius:28px;overflow:hidden;
  box-shadow:var(--sh2);border:1px solid var(--bd)
}
.cu-mh{
  padding:32px 40px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;
  border-bottom:1px solid var(--bd);
  background:linear-gradient(135deg,rgba(27,94,32,0.025) 0%,rgba(255,255,255,0) 60%)
}
.cu-mac{display:flex;gap:12px;flex-wrap:wrap}

.cu-bo{
  display:inline-flex;align-items:center;gap:8px;
  padding:10px 22px;border:1.5px solid var(--g);color:var(--g);border-radius:100px;
  font-family:'Outfit',sans-serif;font-size:0.83rem;font-weight:600;text-decoration:none;
  transition:background 0.2s,color 0.2s,transform 0.15s;cursor:pointer
}
.cu-bo:hover{background:var(--g);color:#fff;transform:translateY(-1px)}
.cu-bs{
  display:inline-flex;align-items:center;gap:8px;
  padding:10px 22px;background:linear-gradient(135deg,var(--gd),var(--gm));color:#fff;
  border:none;border-radius:100px;
  font-family:'Outfit',sans-serif;font-size:0.83rem;font-weight:600;text-decoration:none;
  box-shadow:0 4px 16px rgba(27,94,32,0.28);transition:transform 0.15s,box-shadow 0.2s;cursor:pointer
}
.cu-bs:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(27,94,32,0.36)}

.cu-mf{height:440px;position:relative}
.cu-mf iframe{display:block}

/* SOCIAL */
.cu-so{
  background:var(--wh);border-radius:28px;border:1px solid var(--bd);
  overflow:hidden;box-shadow:var(--sh1);display:grid;grid-template-columns:0.9fr 1.1fr
}
@media(max-width:800px){.cu-so{grid-template-columns:1fr}}

.cu-sol{
  background:linear-gradient(150deg,var(--gd) 0%,var(--gm) 100%);
  padding:56px 52px;position:relative;overflow:hidden
}
.cu-sol::before{
  content:'';position:absolute;inset:0;
  background:
    radial-gradient(ellipse 80% 90% at 120% 110%,rgba(121,85,72,0.22) 0%,transparent 55%),
    radial-gradient(ellipse 60% 60% at -10% -5%,rgba(255,255,255,0.07) 0%,transparent 50%)
}
.cu-sol-in{position:relative;z-index:1}
.cu-sol-ey{font-size:0.66rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.45);margin-bottom:12px}
.cu-sol-ti{font-family:'Cormorant Garamond',serif;font-size:2.8rem;font-weight:600;color:#fff;line-height:1.08;margin-bottom:18px}
.cu-sol-ti em{font-style:italic;color:rgba(255,255,255,0.5)}
.cu-sol-desc{font-size:0.9rem;font-weight:300;color:rgba(255,255,255,0.62);line-height:1.8;max-width:300px}

.cu-sor{padding:48px 52px;display:flex;align-items:center}
@media(max-width:800px){.cu-sor{padding:40px 28px}}
.cu-slinks{width:100%;display:flex;flex-direction:column;gap:11px}

.cu-sl{
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 18px;background:var(--cr);border:1px solid var(--bd);border-radius:14px;
  text-decoration:none;color:var(--ink);font-size:0.9rem;font-weight:500;
  transition:background 0.2s,border-color 0.2s,transform 0.18s,box-shadow 0.2s;cursor:pointer
}
.cu-sl:hover{background:#fff;border-color:rgba(56,142,60,0.28);transform:translateX(5px);box-shadow:var(--sh1)}
.cu-sl-l{display:flex;align-items:center;gap:14px}
.cu-si{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;background:linear-gradient(135deg,var(--gd),var(--gm));flex-shrink:0}
.cu-sl-n{font-weight:600;font-size:0.88rem}
.cu-sl-s{font-size:0.72rem;color:var(--mu);margin-top:1px}
.cu-arr{color:var(--g);font-size:1.05rem;transition:transform 0.2s}
.cu-sl:hover .cu-arr{transform:translateX(4px)}

/* KEYFRAMES */
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.45}}

/* SCROLL REVEAL */
.rv{opacity:0;transform:translateY(26px);transition:opacity 0.55s ease,transform 0.55s ease}
.rv.vis{opacity:1;transform:translateY(0)}
.rv.d1{transition-delay:0.08s}.rv.d2{transition-delay:0.16s}.rv.d3{transition-delay:0.24s}.rv.d4{transition-delay:0.32s}
`;

/* ─── hook ─── */
function useReveal() {
  const r = useRef(null);
  useEffect(() => {
    const el = r.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('vis'); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return r;
}

/* ─── info card ─── */
const IC = ({ icon, ey, ti, delay='', children }) => {
  const r = useReveal();
  return (
    <div className={`cu-ic rv ${delay}`} ref={r}>
      <div className="cu-ib">{icon}</div>
      <div className="cu-ic-ey">{ey}</div>
      <div className="cu-ic-ti">{ti}</div>
      <div className="cu-ic-bd">{children}</div>
      <div className="cu-ic-bar" />
    </div>
  );
};

/* ─── main ─── */
const ContactUs = () => {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', subject:'', message:'' });
  const [st, setSt] = useState('idle');

  const shRef = useReveal();
  const mapRef = useReveal();
  const soRef  = useReveal();

  const chg = e => { const {name,value}=e.target; setForm(p=>({...p,[name]:value})); };

  const submit = async () => {
    setSt('loading');
    try {
      const r = await fetch(`${API}/api/messages`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      if (!r.ok) throw new Error();
      setSt('success');
      setForm({firstName:'',lastName:'',email:'',phone:'',subject:'',message:''});
    } catch {
      setSt('error');
      setTimeout(()=>setSt('idle'),3500);
    }
  };

  return (
    <div className="cu">
      <style>{CSS}</style>

      {/* ══ HERO ══ */}
      <section className="cu-hero">

        {/* LEFT */}
        <div className="cu-hero-l">
          <div className="cu-hero-geo">
            <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="200" cy="200" r="195" stroke="white" strokeWidth="0.8"/>
              <circle cx="200" cy="200" r="145" stroke="white" strokeWidth="0.8"/>
              <circle cx="200" cy="200" r="95"  stroke="white" strokeWidth="0.8"/>
              <circle cx="200" cy="200" r="45"  stroke="white" strokeWidth="0.8"/>
              <line x1="5" y1="200" x2="395" y2="200" stroke="white" strokeWidth="0.5"/>
              <line x1="200" y1="5"  x2="200" y2="395" stroke="white" strokeWidth="0.5"/>
              <line x1="58"  y1="58"  x2="342" y2="342" stroke="white" strokeWidth="0.5"/>
              <line x1="342" y1="58"  x2="58"  y2="342" stroke="white" strokeWidth="0.5"/>
            </svg>
          </div>
          <div className="cu-hero-inner">
            <div className="cu-pill"><span className="cu-pill-dot"/>Mannati Foundation</div>
            <h1 className="cu-h1">Let's Build<br/><em>Something</em><br/>Meaningful</h1>
            <p className="cu-hero-desc">Whether you want to volunteer, partner, donate, or simply learn more — we're here and ready to make lasting change together.</p>
            <div className="cu-stats">
              <div className="cu-stat"><div className="cu-stat-n">12K+</div><div className="cu-stat-l">Lives Touched</div></div>
              <div className="cu-stat"><div className="cu-stat-n">8 Yrs</div><div className="cu-stat-l">Of Impact</div></div>
              <div className="cu-stat"><div className="cu-stat-n">200+</div><div className="cu-stat-l">Volunteers</div></div>
            </div>
          </div>
        </div>

        {/* RIGHT — form */}
        <div className="cu-hero-r">
          <div className="cu-form">
            <div className="cu-form-bar"/>
            <div className="cu-ey">Drop a line</div>
            <div className="cu-ft">Send us a Message</div>

            <div className="cu-row2">
              <div className="cu-f"><label className="cu-lbl">First Name</label><input className="cu-inp" type="text" name="firstName" placeholder="Rahul" value={form.firstName} onChange={chg}/></div>
              <div className="cu-f"><label className="cu-lbl">Last Name</label><input className="cu-inp" type="text" name="lastName" placeholder="Sharma" value={form.lastName} onChange={chg}/></div>
            </div>
            <div className="cu-f"><label className="cu-lbl">Email Address</label><input className="cu-inp" type="email" name="email" placeholder="rahul@example.com" value={form.email} onChange={chg}/></div>
            <div className="cu-f"><label className="cu-lbl">Phone Number</label><input className="cu-inp" type="tel" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={chg}/></div>
            <div className="cu-f">
              <label className="cu-lbl">Subject</label>
              <div className="cu-selw">
                <select className="cu-sel" name="subject" value={form.subject} onChange={chg}>
                  <option value="">Select a subject…</option>
                  <option value="volunteer">Volunteer Opportunities</option>
                  <option value="donation">Donation Inquiry</option>
                  <option value="partnership">Partnership</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Support Request</option>
                </select>
              </div>
            </div>
            <div className="cu-f"><label className="cu-lbl">Your Message</label><textarea className="cu-ta" name="message" placeholder="Tell us how we can help or collaborate…" value={form.message} onChange={chg}/></div>

            <button className="cu-sbtn" onClick={submit} disabled={st==='loading'}>
              {st==='loading' ? 'Sending…' : (<>Send Message<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>)}
            </button>
            {st==='success' && <div className="cu-fb ok"><span>✅</span> Sent! We'll be in touch shortly.</div>}
            {st==='error'   && <div className="cu-fb er"><span>⚠️</span> Something went wrong. Please try again.</div>}
          </div>
        </div>
      </section>

      {/* ══ BODY ══ */}
      <div className="cu-body">

        {/* Section Header */}
        <div className="cu-sh rv" ref={shRef}>
          <div className="cu-sh-ey">How to reach us</div>
          <div className="cu-sh-ti">All the Ways to <em>Connect</em></div>
          <div className="cu-sh-ln"/>
        </div>

        {/* Info Cards */}
        <div className="cu-ig">
          <IC icon="📍" ey="Visit Us" ti="Our Address" delay="d1">
            Bhootnath Rd, behind Blue Diamond Hospital,<br/>
            Kriti Nagar, Agamkuan, Vijay Nagar,<br/>
            Patna, Bihar 800026 — India
          </IC>
          <IC icon="📞" ey="Call Us" ti="Phone Numbers" delay="d2">
            Main: <a href="tel:+919471087724">+91-9471087724</a><br/>
            Emergency: <a href="tel:+919471087724">+91-9471087724</a>
          </IC>
          <IC icon="✉️" ey="Write to Us" ti="Email Addresses" delay="d3">
            General: <a href="mailto:support@mannatifoundation.org">support@mannatifoundation.org</a><br/>
            Donations: <a href="mailto:support@mannatifoundation.org">support@mannatifoundation.org</a>
          </IC>
          <IC icon="🕒" ey="Office Hours" ti="When We're Open" delay="d4">
            <div className="cu-hbadge"><span className="cu-hdot"/>Active This Week</div>
            <ul className="cu-hrs">
              <li className="cu-hr"><span className="cu-hr-d">Mon – Fri</span><span>9:00 AM – 6:00 PM</span></li>
              <li className="cu-hr"><span className="cu-hr-d">Saturday</span><span>10:30 AM – 4:00 PM</span></li>
              <li className="cu-hr"><span className="cu-hr-d">Sunday</span><span style={{color:'#ccc'}}>Closed</span></li>
            </ul>
          </IC>
        </div>

        {/* Map */}
        <div className="cu-ms">
          <div className="cu-mw rv" ref={mapRef}>
            <div className="cu-mh">
              <div>
                <div className="cu-sh-ey" style={{marginBottom:6}}>Navigate to us</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.75rem',fontWeight:600,color:'var(--gd)',lineHeight:1.15}}>Find Our Location</div>
              </div>
              <div className="cu-mac">
                <a className="cu-bo" href="https://maps.google.com/?q=Bhootnath+Rd+Patna+Bihar" target="_blank" rel="noreferrer">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>
                  View Map
                </a>
                <a className="cu-bs" href="https://maps.google.com/?q=Bhootnath+Rd+Patna+Bihar&dirflg=d" target="_blank" rel="noreferrer">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                  Get Directions
                </a>
              </div>
            </div>
            <div className="cu-mf">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.4928078859075!2d85.17006377500074!3d25.588535677461042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5936baf58743%3A0x15682aa08153abdb!2sMetConnect%20Infotech%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1755844265504!5m2!1sen!2sin"
                width="100%" height="100%" style={{border:'none'}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mannati Foundation Location"/>
            </div>
          </div>
        </div>

        

      </div>
    </div>
  );
};

export default ContactUs;