import React, { useState } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.tc-root {
  min-height: 100vh;
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: #F3F6F3;
  display: flex; flex-direction: column;
  position: relative; overflow: hidden;
}

.tc-bg-blob1 {
  position: fixed; top: -140px; left: -120px;
  width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(46,125,50,.12) 0%, transparent 70%);
  pointer-events: none; z-index: 0;
}
.tc-bg-blob2 {
  position: fixed; bottom: -100px; right: -80px;
  width: 400px; height: 400px; border-radius: 50%;
  background: radial-gradient(circle, rgba(109,76,65,.08) 0%, transparent 70%);
  pointer-events: none; z-index: 0;
}

.tc-wrap {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; min-height: 100vh;
  padding: 60px 24px;
}

/* Card */
.tc-card {
  background: #fff; border-radius: 28px;
  border: 1px solid rgba(46,125,50,.1);
  box-shadow: 0 4px 6px rgba(0,0,0,.04), 0 24px 64px rgba(46,125,50,.1), 0 40px 100px rgba(0,0,0,.05);
  max-width: 660px; width: 100%; overflow: hidden;
  animation: cardIn .65s cubic-bezier(.4,0,.2,1) both;
}
@keyframes cardIn { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }

.tc-card-bar { height: 5px; background: linear-gradient(90deg,#1B5E20,#2E7D32,#66BB6A,#A5D6A7); }

.tc-card-body { padding: 52px 52px 56px; text-align: center; }

/* Icon */
.tc-icon-wrap {
  width: 78px; height: 78px; border-radius: 22px;
  background: linear-gradient(135deg,#E8F5E9,#C8E6C9);
  border: 1px solid rgba(46,125,50,.2);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 28px; font-size: 2rem;
  box-shadow: 0 8px 24px rgba(46,125,50,.14);
  animation: iconIn .8s cubic-bezier(.34,1.56,.64,1) .15s both;
}
@keyframes iconIn { from{opacity:0;transform:scale(.5) rotate(-12deg)} to{opacity:1;transform:scale(1) rotate(0)} }

/* Chip */
.tc-chip {
  display: inline-flex; align-items: center; gap: 6px;
  background: #E8F5E9; border: 1px solid rgba(46,125,50,.2);
  border-radius: 50px; padding: 5px 14px; margin-bottom: 22px;
  font-size: .67rem; font-weight: 800; letter-spacing: 2px;
  text-transform: uppercase; color: #2E7D32;
}
.tc-chip-dot { width: 5px; height: 5px; border-radius: 50%; background: #2E7D32; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.25} }

/* Title */
.tc-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.65rem; font-weight: 700; color: #111811;
  letter-spacing: -.5px; line-height: 1.05; margin-bottom: 20px;
}
.tc-title em { font-style: italic; color: #2E7D32; }

/* Desc */
.tc-desc {
  font-size: .93rem; color: #5A6A5A; line-height: 1.85;
  max-width: 460px; margin: 0 auto 32px;
}

/* Feature pills */
.tc-features { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-bottom: 40px; }
.tc-feature {
  display: flex; align-items: center; gap: 7px;
  background: #F8FAF8; border: 1px solid rgba(46,125,50,.1);
  border-radius: 10px; padding: 8px 13px;
  font-size: .73rem; font-weight: 600; color: #4A5A4A;
  transition: all .22s ease;
}
.tc-feature:hover { background: #E8F5E9; border-color: rgba(46,125,50,.22); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(46,125,50,.1); }

/* Button */
.tc-btn-wrap { position: relative; display: inline-block; }
.tc-btn-ring {
  position: absolute; inset: -3px; border-radius: 19px;
  border: 2px solid rgba(46,125,50,.28);
  animation: ringOut 2.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes ringOut { 0%{transform:scale(1);opacity:.7} 70%{transform:scale(1.07);opacity:0} 100%{transform:scale(1.07);opacity:0} }

.tc-btn {
  display: inline-flex; align-items: center; gap: 14px;
  background: linear-gradient(135deg,#1B5E20,#2E7D32);
  color: #fff; border: none; cursor: pointer;
  padding: 17px 36px; border-radius: 16px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: .88rem; font-weight: 800; letter-spacing: .3px;
  box-shadow: 0 6px 24px rgba(27,94,32,.38), inset 0 1px 0 rgba(255,255,255,.15);
  transition: all .35s cubic-bezier(.34,1.56,.64,1);
  position: relative; overflow: hidden;
}
.tc-btn:hover { transform: translateY(-4px); box-shadow: 0 18px 44px rgba(27,94,32,.44); }
.tc-btn:active { transform: translateY(-1px); }

.tc-btn-icon {
  width: 38px; height: 38px; border-radius: 11px;
  background: rgba(255,255,255,.18);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.15rem; flex-shrink: 0;
  transition: transform .3s ease;
}
.tc-btn:hover .tc-btn-icon { transform: translateY(3px); }

.tc-btn-text { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.tc-btn-main { font-size: .86rem; font-weight: 800; letter-spacing: .4px; text-transform: uppercase; }
.tc-btn-sub { font-size: .64rem; font-weight: 500; opacity: .72; text-transform: none; letter-spacing: .2px; }

/* Note */
.tc-note {
  margin-top: 16px; font-size: .72rem; color: #8A9A8A; font-weight: 500;
  display: flex; align-items: center; justify-content: center; gap: 5px;
}

/* Divider */
.tc-divider { display: flex; align-items: center; gap: 14px; margin: 36px 0 30px; }
.tc-divider-line { flex: 1; height: 1px; background: rgba(46,125,50,.1); }
.tc-divider-txt { font-size: .62rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #B0C0B0; white-space: nowrap; }

/* Info grid */
.tc-info-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
.tc-info-card {
  background: #F8FAF8; border: 1px solid rgba(46,125,50,.08);
  border-radius: 13px; padding: 16px 10px; text-align: center;
  transition: all .25s ease;
}
.tc-info-card:hover { background: #E8F5E9; border-color: rgba(46,125,50,.2); transform: translateY(-3px); box-shadow: 0 6px 18px rgba(46,125,50,.1); }
.tc-info-icon { font-size: 1.4rem; margin-bottom: 7px; display: block; }
.tc-info-label { font-size: .58rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #9AAA9A; margin-bottom: 4px; }
.tc-info-val { font-size: .77rem; font-weight: 700; color: #2A3A2A; line-height: 1.4; }

/* Footer */
.tc-footer { text-align: center; margin-top: 26px; font-size: .72rem; color: #9AAA9A; line-height: 1.8; }
.tc-footer a { color: #2E7D32; text-decoration: none; font-weight: 600; }
.tc-footer a:hover { text-decoration: underline; }

/* Toast */
.tc-toast {
  position: fixed; bottom: 32px; left: 50%;
  transform: translateX(-50%) translateY(80px);
  background: linear-gradient(135deg,#1B5E20,#2E7D32);
  color: #fff; padding: 14px 24px; border-radius: 14px;
  font-size: .83rem; font-weight: 700;
  display: flex; align-items: center; gap: 10px;
  box-shadow: 0 8px 32px rgba(27,94,32,.4);
  transition: transform .4s cubic-bezier(.34,1.56,.64,1), opacity .3s;
  opacity: 0; pointer-events: none; z-index: 9999;
}
.tc-toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

@media(max-width: 600px) {
  .tc-card-body { padding: 36px 22px 40px; }
  .tc-title { font-size: 2rem; }
  .tc-info-row { grid-template-columns: repeat(2,1fr); }
  .tc-btn { padding: 15px 24px; }
}
`;

export default function TermsConditions() {
  const [toastShown, setToastShown] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/mannati-foundation-terms-and-conditions.pdf";
    link.download = "Terms and Conditions.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastShown(true);
    setTimeout(() => setToastShown(false), 3500);
  };

  return (
    <>
      <style>{CSS}</style>

      <div className="tc-root">
        <div className="tc-bg-blob1" />
        <div className="tc-bg-blob2" />

        <div className="tc-wrap">
          <div className="tc-card">
            <div className="tc-card-bar" />

            <div className="tc-card-body">

              <div className="rounded-2xl p-10 max-w-3xl w-full text-center">
  {/* Logo */}
  <div className="tc-icon-wrap flex justify-center mb-6">
    <img
      src="/Image/Mannati_Foundation_logo_with_background.png"
      alt="Mannati Foundation Logo"
      className="w-24 h-24 object-contain rounded-full shadow-md"
    />
  </div>

  <h1 className="text-3xl font-bold text-green-700 mb-6">
    Terms & Conditions
  </h1>

</div>

              {/* Chip */}
              <div className="tc-chip">
                <span className="tc-chip-dot" />
                Mannati Foundation 
              </div>

              {/* Title */}
              <h1 className="tc-title">
                Terms &amp; <em>Conditions</em>
              </h1>

              {/* Desc */}
              <p className="tc-desc">
                Please read our Terms and Conditions carefully before engaging with
                Mannati Foundation Trust. This document outlines our policies,
                guidelines, and legal requirements governing your participation
                in and use of our services.
              </p>

              {/* Features */}
              <div className="tc-features">
                <div className="tc-feature"><span></span> Legal Guidelines</div>
                <div className="tc-feature"><span></span> Donor Policies</div>
                <div className="tc-feature"><span></span> Volunteer Terms</div>
                <div className="tc-feature"><span></span> Privacy Rights</div>
              </div>

              {/* Button */}
              <div className="tc-btn-wrap">
                <div className="tc-btn-ring" />
                <button className="tc-btn" onClick={handleDownload}>
                  <div className="tc-btn-icon">⬇</div>
                  <div className="tc-btn-text">
                    <span className="tc-btn-main">Download Terms &amp; Conditions</span>
                    <span className="tc-btn-sub">PDF Document · Free</span>
                  </div>
                </button>
              </div>             

            </div>
          </div>

       
        </div>

        {/* Toast */}
        <div className={`tc-toast${toastShown ? " show" : ""}`}>
          ✅ Download started — Thank you!
        </div>
      </div>
    </>
  );
}