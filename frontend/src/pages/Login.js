import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API_URL;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${API}/api/auth/login`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );
      if (!res.data?.token) throw new Error("Token missing");
      localStorage.setItem("adminToken", "Bearer " + res.data.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      alert(err.response?.data?.message || "Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        .login-root {
          min-height: 100vh;
          display: flex;
          font-family: 'DM Sans', sans-serif;
          background: #fefdf8;
          overflow: hidden;
          position: relative;
        }

        /* ── LEFT PANEL ── */
        .login-left {
          display: none;
          width: 50%;
          background: linear-gradient(145deg, #14532d 0%, #166534 45%, #1a5e1a 100%);
          position: relative;
          overflow: hidden;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px;
        }
        @media (min-width: 1024px) { .login-left { display: flex; } }

        .left-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .left-orb-1 {
          position: absolute;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(253,230,138,0.18) 0%, transparent 70%);
          top: -100px; right: -100px;
          animation: orb-pulse 8s ease-in-out infinite;
        }
        .left-orb-2 {
          position: absolute;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(134,239,172,0.15) 0%, transparent 70%);
          bottom: -80px; left: -60px;
          animation: orb-pulse 11s ease-in-out infinite reverse;
        }
        @keyframes orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }

        .left-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
        }

        .left-logo-ring {
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 2px solid rgba(253,230,138,0.5);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 32px;
          background: rgba(255,255,255,0.07);
          backdrop-filter: blur(8px);
          position: relative;
        }
        .left-logo-ring::before {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1px solid rgba(253,230,138,0.2);
          animation: ring-spin 12s linear infinite;
        }
        .left-logo-ring::after {
          content: '';
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          border: 1px dashed rgba(134,239,172,0.2);
          animation: ring-spin 20s linear infinite reverse;
        }
        @keyframes ring-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .left-logo-letter {
          font-family: 'Playfair Display', serif;
          font-size: 44px;
          font-weight: 900;
          background: linear-gradient(135deg, #86efac, #fde68a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .left-title {
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 16px;
        }
        .left-title span {
          background: linear-gradient(135deg, #86efac, #fde68a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .left-sub {
          color: rgba(255,255,255,0.6);
          font-size: 15px;
          line-height: 1.7;
          max-width: 320px;
          margin: 0 auto 48px;
          font-weight: 300;
        }

        .left-stats {
          display: flex;
          gap: 32px;
          justify-content: center;
        }
        .left-stat {
          text-align: center;
          padding: 20px 24px;
          border-radius: 20px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(8px);
          min-width: 90px;
        }
        .left-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 900;
          background: linear-gradient(135deg, #86efac, #fde68a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .left-stat-lbl {
          font-size: 11px;
          color: rgba(255,255,255,0.5);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-top: 4px;
        }

        /* Floating badge */
        .left-badge {
          position: absolute;
          bottom: 48px;
          left: 48px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(134,239,172,0.3);
          border-radius: 16px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          backdrop-filter: blur(8px);
          animation: badge-float 5s ease-in-out infinite;
        }
        @keyframes badge-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .badge-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #86efac;
          box-shadow: 0 0 8px #86efac;
          animation: dot-pulse 2s ease-in-out infinite;
        }
        @keyframes dot-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }
        .badge-text { color: rgba(255,255,255,0.8); font-size: 13px; }

        /* ── RIGHT PANEL ── */
        .login-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          background: #fefdf8;
          position: relative;
        }

        .right-bg-text {
          position: absolute;
          bottom: -20px;
          right: -20px;
          font-family: 'Playfair Display', serif;
          font-size: 180px;
          font-weight: 900;
          color: rgba(22,163,74,0.04);
          pointer-events: none;
          line-height: 1;
          user-select: none;
        }

        .login-card {
          width: 100%;
          max-width: 440px;
          position: relative;
          z-index: 1;
        }

        /* Mobile logo (shown only on small screens) */
        .mobile-brand {
          text-align: center;
          margin-bottom: 40px;
        }
        @media (min-width: 1024px) { .mobile-brand { display: none; } }
        .mobile-logo-ring {
          width: 72px; height: 72px;
          border-radius: 50%;
          border: 2px solid #16a34a;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 16px;
          background: #f0fdf4;
        }
        .mobile-logo-letter {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 900;
          color: #16a34a;
        }

        /* Form card */
        .form-card {
          background: white;
          border-radius: 28px;
          padding: 44px 40px;
          box-shadow: 0 4px 40px rgba(22,163,74,0.08), 0 1px 3px rgba(0,0,0,0.04);
          border: 1.5px solid #d1fae5;
          position: relative;
          overflow: hidden;
        }
        .form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, #16a34a, #ca8a04, #16a34a);
        }

        .form-heading {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 900;
          color: #14532d;
          margin-bottom: 6px;
        }
        .form-sub {
          color: #9ca3af;
          font-size: 14px;
          margin-bottom: 36px;
          font-weight: 400;
        }

        .input-group { margin-bottom: 22px; }
        .input-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .input-wrap {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          transition: color 0.3s;
          pointer-events: none;
        }
        .input-wrap.focused .input-icon { color: #16a34a; }

        .form-input {
          width: 100%;
          padding: 14px 16px 14px 46px;
          background: #f9fafb;
          border: 1.5px solid #e5e7eb;
          border-radius: 14px;
          font-size: 15px;
          color: #111827;
          outline: none;
          transition: all 0.3s ease;
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
        }
        .form-input::placeholder { color: #d1d5db; }
        .form-input:focus {
          border-color: #16a34a;
          background: white;
          box-shadow: 0 0 0 3px rgba(22,163,74,0.1);
        }

        .login-btn {
          width: 100%;
          padding: 16px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #16a34a, #15803d);
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(22,163,74,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 8px;
          position: relative;
          overflow: hidden;
        }
        .login-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #14532d, #166534);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .login-btn:hover:not(:disabled)::before { opacity: 1; }
        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(22,163,74,0.45);
        }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .login-btn span { position: relative; z-index: 1; }
        .btn-inner { display: flex; align-items: center; gap: 10px; position: relative; z-index: 1; }

        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 0.8s linear infinite; }

        .form-footer {
          text-align: center;
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1px solid #f0fdf4;
        }
        .footer-lock {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #9ca3af;
        }
        .footer-lock-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #16a34a;
        }
      `}</style>

      <div className="login-root">

        {/* ── LEFT PANEL ── */}
        <div className="login-left">
          <div className="left-grid"></div>
          <div className="left-orb-1"></div>
          <div className="left-orb-2"></div>

          <div className="left-content">
            <div className="left-logo-ring">
              <span className="left-logo-letter">MF</span>
            </div>
            <h1 className="left-title">
              Mannati<br /><span>Foundation</span>
            </h1>
            <p className="left-sub">
              Empowering communities, protecting lives, and creating lasting change across India.
            </p>
            <div className="left-stats">
              <div className="left-stat">
                <div className="left-stat-num">10+</div>
                <div className="left-stat-lbl">Lives</div>
              </div>
              <div className="left-stat">
                <div className="left-stat-num">5+</div>
                <div className="left-stat-lbl">Cities</div>
              </div>
              <div className="left-stat">
                <div className="left-stat-num">100+</div>
                <div className="left-stat-lbl">Animals</div>
              </div>
            </div>
          </div>

          <div className="left-badge">
            <div className="badge-dot"></div>
            <span className="badge-text">Secure Admin Portal</span>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="login-right">
          <div className="right-bg-text">M</div>

          <div className="login-card">

            {/* Mobile brand */}
            <div className="mobile-brand">
              <div className="mobile-logo-ring">
                <span className="mobile-logo-letter">M</span>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 900, color: '#14532d' }}>
                Mannati <span style={{ color: '#ca8a04' }}>Foundation</span>
              </h1>
            </div>

            {/* Form card */}
            <div className="form-card">
              <h2 className="form-heading">Welcome back</h2>
              <p className="form-sub">Sign in to your admin dashboard</p>

              <form onSubmit={handleLogin}>
                {/* Email */}
                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <div className={`input-wrap ${focused === 'email' ? 'focused' : ''}`}>
                    <div className="input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="4" width="20" height="16" rx="3" />
                        <path d="m2 7 10 7 10-7" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      placeholder="admin@mannati.org"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused('')}
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="input-group">
                  <label className="input-label">Password</label>
                  <div className={`input-wrap ${focused === 'password' ? 'focused' : ''}`}>
                    <div className="input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="form-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocused('password')}
                      onBlur={() => setFocused('')}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? (
                    <div className="btn-inner">
                      <svg className="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    <div className="btn-inner">
                      <span>Login to Dashboard</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </button>
              </form>

              <div className="form-footer">
                <div className="footer-lock">
                  <div className="footer-lock-dot"></div>
                  <span>Secured & Encrypted Connection</span>
                  <div className="footer-lock-dot"></div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}