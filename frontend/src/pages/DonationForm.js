import { useState } from "react";

const API = process.env.REACT_APP_API_URL;

const PRESETS = [
  { label: "₹100",   value: "100",  desc: "School supplies"   },
  { label: "₹500",   value: "500",  desc: "Medical aid"       },
  { label: "₹1,000", value: "1000", desc: "Family meals"      },
  { label: "₹2,000", value: "2000", desc: "Child education"   },
];

const PURPOSES = [
  "Education Support",
  "Health & Medical",
  "Food Distribution",
  "Women Empowerment",
  "Environment Protection",
];

export default function DonationForm() {
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", amount: "",
    mode: "UPI", transactionId: "", purpose: "", date: "",
  });
  const [showPopup, setShowPopup] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [focused,   setFocused]   = useState("");

  const set  = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const fo   = (k)   => ({ onFocus: () => setFocused(k), onBlur: () => setFocused("") });
  const isFoc = (k)  => focused === k;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/donations/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setForm({ name:"",mobile:"",email:"",amount:"",mode:"UPI",transactionId:"",purpose:"",date:"" });
      setShowPopup(true);
    } catch {
      alert("❌ Donation Failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,800;0,900;1,800;1,900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Page wrapper ── */
        .df-root {
          font-family: 'Sora','Outfit',sans-serif;
          min-height: 100vh;
          background: linear-gradient(150deg,#FAFAF5 0%,#F0F7F0 40%,#FFF8E1 100%);
          display: flex; align-items: center; justify-content: center;
          padding: 40px 16px; position: relative; overflow: hidden;
        }
        .df-root::before {
          content: ''; position: fixed; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse at 8% 15%,  rgba(46,125,50,.07) 0%, transparent 50%),
            radial-gradient(ellipse at 92% 85%, rgba(121,85,72,.05) 0%, transparent 50%);
        }

        /* ── Popup overlay ── */
        .popup-overlay {
          position: fixed; inset: 0;
          background: rgba(28,43,28,.65); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          z-index: 9999; animation: pFadeIn .25s ease;
        }
        @keyframes pFadeIn { from{opacity:0} to{opacity:1} }

        .popup-box {
          background: #fff; border-radius: 28px; padding: 52px 44px;
          text-align: center; max-width: 420px; width: 90%;
          box-shadow: 0 32px 80px rgba(46,125,50,.22), 0 0 0 1px rgba(46,125,50,.08);
          position: relative; overflow: hidden;
          animation: pPopIn .4s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes pPopIn {
          from { opacity:0; transform:scale(.82) translateY(20px); }
          to   { opacity:1; transform:scale(1)   translateY(0);    }
        }
        .popup-box::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:4px;
          background: linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32);
          background-size: 300% 100%; animation: barShimmer 3s linear infinite;
        }
        @keyframes barShimmer { 0%{background-position:0%} 100%{background-position:300%} }

        .popup-emoji  { font-size:60px; display:block; margin-bottom:18px; }
        .popup-title  {
          font-family:'Playfair Display',serif; font-size:1.85rem;
          font-weight:900; color:#1C2B1C; margin-bottom:10px; letter-spacing:-.5px;
        }
        .popup-title em {
          font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }
        .popup-desc  { font-size:.87rem; color:#5E6E5E; line-height:1.72; margin-bottom:24px; }
        .popup-badge {
          display:inline-flex; align-items:center; gap:6px;
          background:#E8F5E9; color:#2E7D32;
          border:1px solid rgba(46,125,50,.2); border-radius:50px;
          padding:5px 16px; font-size:.72rem; font-weight:700; letter-spacing:1px;
          margin-bottom:24px;
        }
        .popup-btn {
          background:linear-gradient(135deg,#2E7D32,#66BB6A); color:#fff; border:none;
          padding:12px 36px; border-radius:50px;
          font-family:'Sora',sans-serif; font-weight:700; font-size:.88rem;
          cursor:pointer; box-shadow:0 6px 20px rgba(46,125,50,.3);
          transition:all .3s ease;
        }
        .popup-btn:hover { transform:translateY(-2px); box-shadow:0 10px 28px rgba(46,125,50,.4); }

        /* ── Card ── */
        .df-card {
          background: #fff; border-radius: 32px; width:100%; max-width:660px;
          box-shadow: 0 20px 60px rgba(46,125,50,.1), 0 0 0 1px rgba(46,125,50,.06);
          overflow: hidden; position: relative; z-index: 1;
        }

        /* ── Card header ── */
        .df-hd {
          background: linear-gradient(135deg,#2E7D32,#388E3C 55%,#795548);
          padding: 36px 44px;
        }
        .df-hd-eyebrow { display:flex; align-items:center; gap:8px; margin-bottom:10px; }
        .df-hd-line    { height:2px; width:22px; background:rgba(255,255,255,.5); border-radius:2px; }
        .df-hd-tag     { font-size:9px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:rgba(255,255,255,.7); }
        .df-hd-title   {
          font-family:'Playfair Display',serif; font-size:clamp(1.5rem,3vw,2rem);
          font-weight:900; color:#fff; letter-spacing:-.5px; line-height:1.1; margin-bottom:4px;
        }
        .df-hd-title em { font-style:italic; color:rgba(255,255,255,.85); }
        .df-hd-sub { font-size:.78rem; color:rgba(255,255,255,.65); }

        /* ── Form body ── */
        .df-body { padding:40px 44px; }

        /* Amount presets */
        .presets-lbl {
          display:block; font-size:.72rem; font-weight:700; letter-spacing:1.2px;
          text-transform:uppercase; color:#2E7D32; margin-bottom:10px;
        }
        .presets-grid {
          display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:22px;
        }
        .preset-btn {
          padding:12px 8px; border-radius:14px;
          border:1.5px solid rgba(46,125,50,.2); background:#F0F7F0;
          cursor:pointer; text-align:center;
          font-family:'Sora',sans-serif; transition:all .2s ease;
        }
        .preset-btn:hover, .preset-btn.act {
          background:linear-gradient(135deg,#2E7D32,#66BB6A);
          border-color:transparent;
          box-shadow:0 4px 14px rgba(46,125,50,.28);
          transform:translateY(-2px);
        }
        .p-num { display:block; font-size:.88rem; font-weight:800; color:#2E7D32; line-height:1; }
        .preset-btn:hover .p-num, .preset-btn.act .p-num { color:#fff; }
        .p-desc { display:block; font-size:.62rem; color:#5E6E5E; margin-top:3px; }
        .preset-btn:hover .p-desc, .preset-btn.act .p-desc { color:rgba(255,255,255,.8); }

        /* Section divider + label */
        .df-div {
          height:1px;
          background:linear-gradient(90deg,transparent,rgba(46,125,50,.12),transparent);
          margin:24px 0;
        }
        .sec-lbl { display:flex; align-items:center; gap:10px; margin-bottom:18px; }
        .sl-line  { height:1.5px; flex:1; background:rgba(46,125,50,.08); }
        .sl-text  { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#AAA; white-space:nowrap; }

        /* Fields */
        .field-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:18px; }
        .field      { margin-bottom:0; }
        .f-lbl {
          display:block; font-size:.72rem; font-weight:700; letter-spacing:1.2px;
          text-transform:uppercase; color:#2E7D32; margin-bottom:7px;
        }
        .f-inp, .f-sel {
          width:100%; padding:12px 16px; border-radius:12px;
          border:1.5px solid rgba(46,125,50,.15); background:#F8FAF8;
          font-family:'Sora',sans-serif; font-size:.84rem; color:#1C2B1C;
          outline:none; transition:all .25s ease;
        }
        .f-inp::placeholder { color:#B0B8B0; }
        .f-inp.foc, .f-sel.foc {
          border-color:#388E3C; background:#fff;
          box-shadow:0 0 0 3px rgba(46,125,50,.1);
        }
        .f-sel {
          appearance:none; cursor:pointer; background-color:#F8FAF8;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23388E3C' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat:no-repeat; background-position:right 14px center; padding-right:36px;
        }

        /* Submit */
        .df-submit {
          width:100%; padding:15px; border-radius:14px; border:none;
          background:linear-gradient(135deg,#2E7D32,#66BB6A); color:#fff;
          font-family:'Sora',sans-serif; font-weight:700; font-size:.92rem;
          cursor:pointer; letter-spacing:.5px;
          box-shadow:0 6px 22px rgba(46,125,50,.3);
          display:flex; align-items:center; justify-content:center; gap:8px;
          transition:all .3s ease; margin-top:8px;
        }
        .df-submit:hover { transform:translateY(-2px); box-shadow:0 12px 32px rgba(46,125,50,.42); background:linear-gradient(135deg,#1B5E20,#2E7D32); }
        .df-submit:disabled { opacity:.7; cursor:wait; transform:none; }

        /* Trust row */
        .trust-row {
          display:flex; gap:14px; justify-content:center; flex-wrap:wrap;
          margin-top:20px; padding-top:20px;
          border-top:1px solid rgba(46,125,50,.08);
        }
        .trust-item { display:flex; align-items:center; gap:5px; font-size:.69rem; color:#5E6E5E; font-weight:600; }

        /* Spinner */
        .spin {
          width:16px; height:16px; border-radius:50%;
          border:2px solid rgba(255,255,255,.3); border-top-color:#fff;
          animation:spinA .7s linear infinite;
        }
        @keyframes spinA { to{transform:rotate(360deg)} }

        /* Responsive */
        @media(max-width:600px){
          .df-hd, .df-body    { padding:28px 22px; }
          .field-row           { grid-template-columns:1fr; }
          .presets-grid        { grid-template-columns:repeat(2,1fr); }
        }
      `}</style>

      <div className="df-root">

        {/* ── POPUP ── */}
        {showPopup && (
          <div className="popup-overlay" onClick={() => setShowPopup(false)}>
            <div className="popup-box" onClick={(e) => e.stopPropagation()}>
              <span className="popup-emoji">🎉</span>
              <h2 className="popup-title">
                Thank You for<br /><em>Your Donation!</em>
              </h2>
              <p className="popup-desc">
                Your contribution is greatly appreciated and will help us make a meaningful difference in communities across India.
              </p>
              <div className="popup-badge">✓ Donation Recorded Successfully</div>
              <br />
              <button className="popup-btn" onClick={() => setShowPopup(false)}>
                Close ✕
              </button>
            </div>
          </div>
        )}

        {/* ── FORM CARD ── */}
        <div className="df-card">

          {/* Header */}
          <div className="df-hd">
            <div className="df-hd-eyebrow">
              <div className="df-hd-line" />
              <span className="df-hd-tag">Mannati Foundation</span>
            </div>
            <h1 className="df-hd-title">Make a <em>Donation</em></h1>
            <p className="df-hd-sub">Every rupee you give creates lasting positive change in communities that need it most</p>
          </div>

          <form className="df-body" onSubmit={handleSubmit}>

            {/* Amount presets */}
            <span className="presets-lbl">Quick Amount Select</span>
            <div className="presets-grid">
              {PRESETS.map((p) => (
                <button
                  key={p.value} type="button"
                  className={`preset-btn ${form.amount === p.value ? "act" : ""}`}
                  onClick={() => setForm((f) => ({ ...f, amount: p.value }))}
                >
                  <span className="p-num">{p.label}</span>
                  <span className="p-desc">{p.desc}</span>
                </button>
              ))}
            </div>

            {/* ── Donor info ── */}
            <div className="sec-lbl">
              <div className="sl-line" /><span className="sl-text">Donor Information</span><div className="sl-line" />
            </div>

            <div className="field-row">
              <FField label="Donor Name"     placeholder="Your full name"       value={form.name}   onChange={set("name")}   isFoc={isFoc("name")} {...fo("name")} />
              <FField label="Mobile Number"  placeholder="+91 00000 00000"       value={form.mobile} onChange={set("mobile")} isFoc={isFoc("mob")}  {...fo("mob")}  />
            </div>
            <div className="field-row">
              <FField label="Email Address"       type="email"  placeholder="your@email.com" value={form.email}  onChange={set("email")}  isFoc={isFoc("email")} {...fo("email")} />
              <FField label="Donation Amount (₹)" type="number" placeholder="Or enter custom" value={form.amount} onChange={set("amount")} isFoc={isFoc("amt")}   {...fo("amt")}   />
            </div>
            <div className="field-row" style={{ marginBottom: 0 }}>
              <FField label="Donation Date" type="date" value={form.date} onChange={set("date")} isFoc={isFoc("date")} {...fo("date")} />
            </div>

            <div className="df-div" />

            {/* ── Payment details ── */}
            <div className="sec-lbl">
              <div className="sl-line" /><span className="sl-text">Payment Details</span><div className="sl-line" />
            </div>

            <div className="field-row">
              {/* Payment mode */}
              <div className="field">
                <label className="f-lbl">Payment Mode</label>
                <select
                  value={form.mode} onChange={set("mode")}
                  className={`f-sel ${isFoc("mode") ? "foc" : ""}`}
                  {...fo("mode")}
                >
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Net Banking</option>
                </select>
              </div>
              <FField label="Transaction ID" placeholder="UPI / Ref number" value={form.transactionId} onChange={set("transactionId")} isFoc={isFoc("txn")} {...fo("txn")} />
            </div>

            <div className="field" style={{ marginBottom: 18 }}>
              <label className="f-lbl">Purpose of Donation</label>
              <select
                value={form.purpose} onChange={set("purpose")} required
                className={`f-sel ${isFoc("purp") ? "foc" : ""}`}
                {...fo("purp")}
              >
                <option value="">— Select Cause —</option>
                {PURPOSES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>

            <button className="df-submit" disabled={loading}>
              {loading
                ? <><div className="spin" /> Processing...</>
                : <>Submit &amp; Pay →</>}
            </button>

            <div className="trust-row">
              <span className="trust-item">Secure &amp; Encrypted</span>
              <span className="trust-item">100% Transparent</span>
              <span className="trust-item">Receipt Provided</span>
              <span className="trust-item">Direct Impact</span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

/* ── Reusable field ── */
function FField({ label, type = "text", placeholder, value, onChange, isFoc, onFocus, onBlur }) {
  return (
    <div className="field">
      <label className="f-lbl">{label}</label>
      <input
        type={type} value={value} onChange={onChange}
        placeholder={placeholder} required
        onFocus={onFocus} onBlur={onBlur}
        className={`f-inp ${isFoc ? "foc" : ""}`}
      />
    </div>
  );
}