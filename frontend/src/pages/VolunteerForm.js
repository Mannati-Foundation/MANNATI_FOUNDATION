import { useState } from "react";

const API = process.env.REACT_APP_API_URL;

export default function VolunteerForm() {
  const [form, setForm] = useState({
    name: "", mobile: "", email: "",
    address: "", skills: "", message: "", date: ""
  });
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await fetch(`${API}/api/volunteers/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setForm({ name: "", mobile: "", email: "", address: "", skills: "", message: "", date: "" });
    setLoading(false);
    setShowPopup(true);
  };

  const skillOptions = ["Teaching / Mentoring", "Healthcare", "Content Writing", "Social Media", "Event Management", "Fundraising", "Environment", "Design", "Other"];

  return (
    <div style={{
      fontFamily: "'Sora','Outfit',sans-serif",
      minHeight: "100vh",
      background: "linear-gradient(150deg,#FAFAF5 0%,#F0F7F0 40%,#FFF8E1 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 16px", position: "relative"
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,800;0,900;1,800;1,900&display=swap');
        *{box-sizing:border-box;}

        .vf-page::before{
          content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
          background:
            radial-gradient(ellipse at 10% 20%,rgba(46,125,50,0.06) 0%,transparent 50%),
            radial-gradient(ellipse at 90% 80%,rgba(121,85,72,0.05) 0%,transparent 50%);
        }

        /* Popup */
        .popup-overlay{
          position:fixed;inset:0;background:rgba(28,43,28,0.65);backdrop-filter:blur(8px);
          display:flex;align-items:center;justify-content:center;z-index:9999;
          animation:pFadeIn 0.25s ease;
        }
        @keyframes pFadeIn{from{opacity:0;}to{opacity:1;}}
        .popup-card{
          background:#fff;border-radius:28px;padding:52px 44px;text-align:center;
          max-width:420px;width:90%;
          box-shadow:0 32px 80px rgba(46,125,50,0.22),0 0 0 1px rgba(46,125,50,0.08);
          position:relative;overflow:hidden;
          animation:pPopIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes pPopIn{from{opacity:0;transform:scale(0.82) translateY(20px);}to{opacity:1;transform:scale(1) translateY(0);}}
        .popup-card::before{
          content:'';position:absolute;top:0;left:0;right:0;height:4px;
          background:linear-gradient(90deg,#2E7D32,#66BB6A,#795548,#66BB6A,#2E7D32);
          background-size:300% 100%;animation:shimmer 3s linear infinite;
        }
        @keyframes shimmer{0%{background-position:0%}100%{background-position:300%}}
        .popup-icon{font-size:60px;display:block;margin-bottom:18px;}
        .popup-title{
          font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:900;
          color:#1C2B1C;margin-bottom:10px;letter-spacing:-0.5px;
        }
        .popup-title em{font-style:italic;
          background:linear-gradient(135deg,#2E7D32,#795548);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .popup-sub{font-size:0.87rem;color:#5E6E5E;line-height:1.72;margin-bottom:28px;}
        .popup-badge{
          display:inline-flex;align-items:center;gap:6px;
          background:#E8F5E9;color:#2E7D32;border:1px solid rgba(46,125,50,0.2);
          border-radius:50px;padding:5px 16px;font-size:0.72rem;font-weight:700;
          letter-spacing:1px;margin-bottom:24px;
        }
        .popup-close{
          background:linear-gradient(135deg,#2E7D32,#66BB6A);color:#fff;border:none;
          padding:12px 36px;border-radius:50px;font-family:'Sora',sans-serif;
          font-weight:700;font-size:0.88rem;cursor:pointer;
          box-shadow:0 6px 20px rgba(46,125,50,0.3);
          transition:all 0.3s ease;
        }
        .popup-close:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(46,125,50,0.4);}

        /* Main card */
        .vf-card{
          background:#fff;border-radius:32px;
          box-shadow:0 20px 60px rgba(46,125,50,0.1),0 0 0 1px rgba(46,125,50,0.06);
          width:100%;max-width:660px;overflow:hidden;position:relative;z-index:1;
        }

        /* Header */
        .vf-header{
          background:linear-gradient(135deg,#795548,#A1887F 55%,#2E7D32);
          padding:36px 44px;
        }
        .vf-header-eyebrow{display:flex;align-items:center;gap:8px;margin-bottom:10px;}
        .vf-header-line{height:2px;width:22px;background:rgba(255,255,255,0.5);border-radius:2px;}
        .vf-header-tag{font-size:9px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.7);}
        .vf-title{
          font-family:'Playfair Display',serif;
          font-size:clamp(1.5rem,3vw,2rem);font-weight:900;color:#fff;
          letter-spacing:-0.5px;line-height:1.1;margin-bottom:4px;
        }
        .vf-title em{font-style:italic;color:rgba(255,255,255,0.85);}
        .vf-subtitle{font-size:0.78rem;color:rgba(255,255,255,0.65);}

        /* Form body */
        .vf-body{padding:40px 44px;}

        /* Skill chips */
        .skill-chips{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:8px;}
        .skill-chip{
          padding:6px 14px;border-radius:50px;
          border:1.5px solid rgba(121,85,72,0.2);
          background:#FAFAF5;color:#795548;
          font-family:'Sora',sans-serif;font-size:0.73rem;font-weight:700;
          cursor:pointer;transition:all 0.2s ease;
        }
        .skill-chip:hover,.skill-chip.active{
          background:linear-gradient(135deg,#795548,#A1887F);
          color:#fff;border-color:transparent;
          box-shadow:0 3px 12px rgba(121,85,72,0.25);
        }

        .field{margin-bottom:18px;}
        .field-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;}
        .field-label{
          display:block;font-size:0.72rem;font-weight:700;color:#795548;
          letter-spacing:1.2px;text-transform:uppercase;margin-bottom:7px;
        }
        .field-input{
          width:100%;padding:12px 16px;border-radius:12px;
          border:1.5px solid rgba(121,85,72,0.15);background:#FAFAF5;
          font-family:'Sora',sans-serif;font-size:0.84rem;color:#1C2B1C;
          transition:all 0.25s ease;outline:none;
        }
        .field-input:focus{
          border-color:#795548;background:#fff;
          box-shadow:0 0 0 3px rgba(121,85,72,0.1);
        }
        .field-input::placeholder{color:#B0A8A0;}
        .field-textarea{
          width:100%;padding:12px 16px;border-radius:12px;
          border:1.5px solid rgba(121,85,72,0.15);background:#FAFAF5;
          font-family:'Sora',sans-serif;font-size:0.84rem;color:#1C2B1C;
          transition:all 0.25s ease;outline:none;resize:vertical;min-height:96px;
        }
        .field-textarea:focus{border-color:#795548;background:#fff;box-shadow:0 0 0 3px rgba(121,85,72,0.1);}
        .field-textarea::placeholder{color:#B0A8A0;}

        /* Divider */
        .vf-divider{
          height:1px;background:linear-gradient(90deg,transparent,rgba(121,85,72,0.12),transparent);
          margin:24px 0;
        }

        .form-section-label{display:flex;align-items:center;gap:10px;margin-bottom:18px;}
        .fsl-line{height:1.5px;flex:1;background:rgba(121,85,72,0.08);}
        .fsl-text{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#B0A8A0;white-space:nowrap;}

        .vf-submit{
          width:100%;padding:15px;border-radius:14px;border:none;
          background:linear-gradient(135deg,#795548,#A1887F);
          color:#fff;font-family:'Sora',sans-serif;font-weight:700;font-size:0.92rem;
          cursor:pointer;transition:all 0.3s ease;letter-spacing:0.5px;
          box-shadow:0 6px 22px rgba(121,85,72,0.3);
          display:flex;align-items:center;justify-content:center;gap:8px;
          margin-top:8px;
        }
        .vf-submit:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(121,85,72,0.42);background:linear-gradient(135deg,#5D4037,#795548);}
        .vf-submit:disabled{opacity:0.7;cursor:wait;transform:none;}

        .trust-row{
          display:flex;gap:16px;justify-content:center;flex-wrap:wrap;
          margin-top:20px;padding-top:20px;
          border-top:1px solid rgba(121,85,72,0.08);
        }
        .trust-item{display:flex;align-items:center;gap:6px;font-size:0.7rem;color:#5E6E5E;font-weight:600;}
        .trust-icon{font-size:14px;}

        .spinner{
          width:16px;height:16px;border-radius:50%;
          border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;
          animation:spin 0.7s linear infinite;
        }
        @keyframes spin{to{transform:rotate(360deg);}}

        @media(max-width:600px){
          .vf-header,.vf-body{padding:28px 24px;}
          .field-row{grid-template-columns:1fr;}
          .skill-chips{gap:5px;}
        }
      `}</style>

      {/* ── POPUP ── */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-card" onClick={e => e.stopPropagation()}>
            <span className="popup-icon"></span>
            <h2 className="popup-title">Welcome to the<br /><em>Team!</em></h2>
            <p className="popup-sub">
              Your volunteer application has been submitted successfully. Our team will review it and get back to you within 48 hours.
            </p>
            <div className="popup-badge">✓ Application Submitted Successfully</div>
            <br />
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              Close ✕
            </button>
          </div>
        </div>
      )}

      {/* ── MAIN FORM ── */}
      <div className="vf-page" style={{ width: '100%', display: 'flex', justifyContent: 'center', position: 'relative' }}>
        <div className="vf-card">

          {/* Header */}
          <div className="vf-header">
            <div className="vf-header-eyebrow">
              <div className="vf-header-line" />
              <span className="vf-header-tag">Mannati Foundation</span>
            </div>
            <h1 className="vf-title">Become a <em>Volunteer</em></h1>
            <p className="vf-subtitle">Fill in your details and join our community of changemakers making a difference every day</p>
          </div>

          {/* Body */}
          <form className="vf-body" onSubmit={handleSubmit}>

            {/* Skill chips */}
            <div className="field" style={{ marginBottom: 24 }}>
              <label className="field-label">Area of Interest</label>
              <div className="skill-chips">
                {skillOptions.map(s => (
                  <button
                    key={s} type="button"
                    className={`skill-chip ${form.skills === s ? 'active' : ''}`}
                    onClick={() => setForm({ ...form, skills: s })}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-section-label">
              <div className="fsl-line" /><span className="fsl-text">Personal Information</span><div className="fsl-line" />
            </div>

            <div className="field-row">
              <VField label="Full Name" placeholder="Your full name" value={form.name} onChange={set("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused("")} focused={focused === "name"} />
              <VField label="Mobile Number" placeholder="+91 00000 00000" value={form.mobile} onChange={set("mobile")} onFocus={() => setFocused("mobile")} onBlur={() => setFocused("")} focused={focused === "mobile"} />
            </div>

            <div className="field-row">
              <VField label="Email Address" type="email" placeholder="your@email.com" value={form.email} onChange={set("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused("")} focused={focused === "email"} />
              <VField label="Availability Date" type="date" value={form.date} onChange={set("date")} onFocus={() => setFocused("date")} onBlur={() => setFocused("")} focused={focused === "date"} required />
            </div>

            <div className="field">
              <label className="field-label">Address</label>
              <input className="field-input" placeholder="City, State" value={form.address} onChange={set("address")} required style={focused === "addr" ? { borderColor: '#795548', background: '#fff', boxShadow: '0 0 0 3px rgba(121,85,72,0.1)' } : {}} onFocus={() => setFocused("addr")} onBlur={() => setFocused("")} />
            </div>

            <div className="vf-divider" />

            <div className="form-section-label">
              <div className="fsl-line" /><span className="fsl-text">Tell Us More</span><div className="fsl-line" />
            </div>

            <div className="field">
              <label className="field-label">Why do you want to join?</label>
              <textarea
                className="field-textarea"
                placeholder="Share your motivation, experience, or anything you'd like us to know..."
                value={form.message}
                onChange={set("message")}
                required
                style={focused === "msg" ? { borderColor: '#795548', background: '#fff', boxShadow: '0 0 0 3px rgba(121,85,72,0.1)' } : {}}
                onFocus={() => setFocused("msg")}
                onBlur={() => setFocused("")}
              />
            </div>

            <button className="vf-submit" disabled={loading}>
              {loading
                ? <><div className="spinner" /> Submitting...</>
                : <> Submit Application →</>
              }
            </button>

            <div className="trust-row">
              <span className="trust-item"><span className="trust-icon"></span> Private & Secure</span>
              <span className="trust-item"><span className="trust-icon"></span> 48hr Response</span>
              <span className="trust-item"><span className="trust-icon"></span> Certificate Provided</span>
              <span className="trust-item"><span className="trust-icon"></span> Community of Change</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function VField({ label, type = "text", placeholder, value, onChange, onFocus, onBlur, focused }) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        required
        className="field-input"
        style={focused ? { borderColor: '#795548', background: '#fff', boxShadow: '0 0 0 3px rgba(121,85,72,0.1)' } : {}}
      />
    </div>
  );
}