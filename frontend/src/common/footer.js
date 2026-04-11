import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'eefb3943-444c-4617-9574-2df6f8d387e0',
          email,
          name: 'Newsletter Subscriber',
          message: 'A new user subscribed to the newsletter.'
        })
      });
      setSubmitStatus(response.ok ? 'success' : 'error');
      if (response.ok) setEmail('');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 3000);
    }
  };

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/919471087724?text=${encodeURIComponent('Hello! I would like to know more about Mannati Foundation.')}`;
    window.open(url, '_blank');
  };

  const socialLinks = [
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://www.instagram.com/mannatifoundation?igsh=Mnc4Y3ZoajRwYnY2', color: '#E1306C' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/mannati-foundation-b97108381/', color: '#0A66C2' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://x.com/MannatiFou99581', color: '#1DA1F2' },
    { name: 'YouTube', icon: 'fab fa-youtube', url: 'https://www.youtube.com/@MannatiFoundation', color: '#FF0000' },
  ];

  const aboutLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Our Vision', href: '/about/vision' },
    { name: 'Mission', href: '/about/mission' },
    { name: 'Our Story', href: '/about/history' },
    { name: 'Donation FAQs', href: '/getinvolved/donate' },
    { name: "Terms & Conditions", href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  const workLinks = [
    { name: 'Civic Issues', href: '/ourwork/civic-issues' },
    { name: 'Education & Literacy', href: '/ourwork/education' },
    { name: 'Environment & Forests', href: '/ourwork/environment' },
    { name: 'Health & Family Welfare', href: '/ourwork/health-family' },
    { name: 'Animal Welfare', href: '/ourwork/animal-welfare' },
  ];

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />

      <style>{`
        .footer-root {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(155deg, #F4F2E8 0%, #EDE9D2 55%, #F2F0E8 100%);
          color: #1c2b1c;
          position: relative;
          overflow: hidden;
        }
        .footer-mesh {
          position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        }
        .footer-mesh::before {
          content: '';
          position: absolute;
          width: 500px; height: 500px;
          top: -200px; left: -100px;
          background: radial-gradient(circle, rgba(74,120,74,0.08) 0%, transparent 70%);
          border-radius: 50%;
        }
        .footer-mesh::after {
          content: '';
          position: absolute;
          width: 400px; height: 400px;
          bottom: -150px; right: -100px;
          background: radial-gradient(circle, rgba(184,135,11,0.06) 0%, transparent 70%);
          border-radius: 50%;
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 48px 24px 32px;
          position: relative; z-index: 1;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.4fr;
          gap: 40px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 28px; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; gap: 24px; }
        }

        /* Brand Column */
        .brand-logo {
          display: flex; align-items: center; gap: 10px; margin-bottom: 12px;
        }
        .brand-emblem {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, #2d6a2d, #4a8a2d);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; color: #eef0e8; font-size: 18px;
          flex-shrink: 0;
          box-shadow: 0 4px 14px rgba(45,106,45,0.25);
        }
        .brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 17px; font-weight: 800;
          color: #1c2b1c;
          line-height: 1.2;
          letter-spacing: 0.02em;
        }
        .brand-tagline {
          font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase;
          color: #2d6a2d; margin-bottom: 12px; font-weight: 700;
        }
        .brand-desc {
          font-size: 13px; line-height: 1.7; color: #5a6e5a;
          margin-bottom: 18px;
        }
        .social-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .social-btn {
          width: 34px; height: 34px; border-radius: 8px;
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(45,106,45,0.15);
          display: flex; align-items: center; justify-content: center;
          color: #5a6e5a; font-size: 13px; text-decoration: none;
          transition: all 0.25s ease; cursor: pointer;
          backdrop-filter: blur(4px);
        }
        .social-btn:hover {
          transform: translateY(-3px);
          background: #fff;
          border-color: rgba(45,106,45,0.3);
          box-shadow: 0 6px 16px rgba(45,106,45,0.15);
        }

        /* Link Columns */
        .col-title {
          font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
          color: #2d6a2d; font-weight: 700; margin-bottom: 14px;
          display: flex; align-items: center; gap: 8px;
        }
        .col-title::after {
          content: ''; flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(45,106,45,0.3), transparent);
        }
        .link-list { list-style: none; padding: 0; margin: 0; }
        .link-list li { margin-bottom: 7px; }
        .link-list a {
          font-size: 13px; color: #5a6e5a; text-decoration: none;
          transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 4px;
        }
        .link-list a:hover { color: #2d6a2d; padding-left: 4px; }

        /* Newsletter */
        .newsletter-box {
          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(45,106,45,0.18);
          border-radius: 14px; padding: 18px;
          backdrop-filter: blur(6px);
          box-shadow: 0 4px 20px rgba(45,106,45,0.08);
        }
        .newsletter-box .col-title { margin-bottom: 12px; }
        .nl-input {
          width: 100%; box-sizing: border-box;
          background: rgba(255,255,255,0.8);
          border: 1px solid rgba(45,106,45,0.2);
          border-radius: 8px; padding: 9px 12px;
          color: #1c2b1c; font-size: 13px; font-family: 'DM Sans', sans-serif;
          outline: none; transition: border-color 0.2s;
          margin-bottom: 10px;
        }
        .nl-input::placeholder { color: #9aaa9a; }
        .nl-input:focus { border-color: #2d6a2d; box-shadow: 0 0 0 3px rgba(45,106,45,0.1); }
        .nl-btn {
          width: 100%; padding: 9px;
          background: linear-gradient(135deg, #2d6a2d, #3d8a3d);
          border: none; border-radius: 8px;
          color: #eef0e8; font-size: 12px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          cursor: pointer; transition: all 0.25s;
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 4px 12px rgba(45,106,45,0.25);
        }
        .nl-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #1c4a1c, #2d6a2d);
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(45,106,45,0.35);
        }
        .nl-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .nl-status { font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; }
        .nl-status.success { color: #2d6a2d; }
        .nl-status.error { color: #c0392b; }

        /* Donate/Contact inline */
        .quick-links-col { display: flex; flex-direction: column; gap: 20px; }

        /* Divider */
        .footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(45,106,45,0.25), rgba(184,135,11,0.2), transparent);
          margin: 28px 0 20px;
        }

        /* Bottom bar */
        .footer-bottom {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 8px;
        }
        .footer-copy {
          font-size: 12px; color: #8a9e8a;
        }
        .footer-copy span { color: #2d6a2d; font-weight: 600; }
        .footer-badges {
          display: flex; gap: 6px;
        }
        .badge {
          font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase;
          color: #8a9e8a; border: 1px solid rgba(45,106,45,0.2);
          border-radius: 20px; padding: 3px 10px;
        }

        /* WhatsApp */
        .wa-btn {
          position: fixed; bottom: 22px; right: 22px; z-index: 999;
          width: 50px; height: 50px; border-radius: 14px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 24px rgba(37,211,102,0.35);
          transition: all 0.25s ease;
        }
        .wa-btn:hover { transform: translateY(-4px) scale(1.05); box-shadow: 0 14px 32px rgba(37,211,102,0.45); }
        .wa-btn i { color: #fff; font-size: 22px; }
        .wa-tooltip {
          position: absolute; bottom: 58px; right: 0;
          background: #1a2a1a; color: #d4e8d4;
          font-size: 11px; font-family: 'DM Sans', sans-serif;
          padding: 5px 10px; border-radius: 6px; white-space: nowrap;
          opacity: 0; pointer-events: none;
          transition: opacity 0.2s; border: 1px solid rgba(74,163,74,0.3);
        }
        .wa-btn:hover .wa-tooltip { opacity: 1; }
      `}</style>

      <footer className="footer-root">
        <div className="footer-mesh" />

        <div className="footer-inner">
          <div className="footer-grid">

            {/* Brand Column */}
            <div>
              <div className="brand-logo">
                <div className="brand-emblem">M</div>
                <div>
                  <div className="brand-name">MANNATI<br />FOUNDATION</div>
                </div>
              </div>
              <div className="brand-tagline">Building Hope · Changing Lives</div>
              <p className="brand-desc">
                A non-profit committed to uplifting underprivileged communities through education,
                environment, civic issues, health, and animal welfare — creating lasting, empowered change.
              </p>
              <div className="social-row">
                {socialLinks.map(s => (
                  <a key={s.name} href={s.url} className="social-btn" aria-label={s.name}
                    onMouseEnter={e => { e.currentTarget.style.color = s.color; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#5a6e5a'; }}>
                    <i className={s.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* About Us */}
            <div>
              <div className="col-title">About Us</div>
              <ul className="link-list">
                {aboutLinks.map((l, i) => (
                  <li key={i}><a href={l.href}>{l.name}</a></li>
                ))}
              </ul>
            </div>

            {/* Our Work */}
            <div>
              <div className="col-title">Our Work</div>
              <ul className="link-list">
                {workLinks.map((l, i) => (
                  <li key={i}><a href={l.href}>{l.name}</a></li>
                ))}
              </ul>
            </div>

            {/* Newsletter + Quick Links */}
            <div className="quick-links-col">
              <div>
                <div className="col-title">Get Involved</div>
                <ul className="link-list">
                  <li><a href="/getinvolved/donate">Online Donations</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </div>

              <div className="newsletter-box">
                <div className="col-title">Newsletter</div>
                <input
                  type="email"
                  className="nl-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                />
                <button className="nl-btn" onClick={handleNewsletterSubmit} disabled={isSubmitting}>
                  {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                </button>
                {submitStatus && (
                  <div className={`nl-status ${submitStatus}`}>
                    {submitStatus === 'success' ? '✓ Subscribed successfully!' : '✕ Please try again.'}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <div className="footer-copy">
              © 2025 <span>Mannati Foundation</span>. All rights reserved.
            </div>
            
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <button className="wa-btn" onClick={handleWhatsAppClick} aria-label="Chat on WhatsApp">
        <i className="fab fa-whatsapp"></i>
        <span className="wa-tooltip">Chat with us!</span>
      </button>
    </>
  );
};

export default Footer;
