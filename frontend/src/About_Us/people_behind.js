import React, { useState, useEffect, useRef } from 'react';

const PeopleBehindPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const observerRefs = useRef({});

  const teamLeaders = [
    {
      name: "Mr. Manish Kumar Thakur",
      role: "President",
      image: "/Image/manish_thakur.jpg",
      tagline: "Driving the mission with vision and dedication.",
      description: "A dynamic and visionary leader with a passion for innovation and development. Mr. Thakur has established and leads multiple ventures spanning IT services, infrastructure, and social welfare. His leadership combines technical expertise with business acumen to foster growth and client satisfaction.",
      initial: "M"
    },
    {
      name: "Mrs. Aditi Kumari",
      role: "Secretary",
      image: "/Image/aditi Thakur.jpg",
      tagline: "Strengthening programs and partnerships.",
      description: "A committed changemaker who brings a wealth of knowledge and compassion to every organization she leads. Mrs. Aditi Kumari plays a pivotal role in strategic operations, team development, and community engagement initiatives across all ventures.",
      reverse: true,
      initial: "A"
    },
    {
      name: "Mr. Prakash Kumar",
      role: "Treasurer",
      image: "/Image/Prakash.jpeg",
      tagline: "Ensuring every project impacts lives meaningfully.",
      description: "Mr. Kumar is a visionary leader and the driving force behind Mannati Foundation. With a strong commitment to social development, he leads the foundation’s initiatives in education, healthcare, and community welfare. His strategic vision and dedication ensure sustainable impact and meaningful change for underserved communities.",
      initial: "P"
    }
  ];

  const groundLevelTeam = [
    {
      title: "Community Coordinators",
      subtitle: "Connecting Communities",
      image: "/Image/pb1.webp",
      description: "Our community coordinators serve as the vital bridge between the Mannati Foundation and the villages and towns we serve. They understand local needs, build trust, and ensure our programs reach those who need them most.",
      features: [
        "Building relationships with local leaders and families",
        "Identifying community needs and priorities",
        "Coordinating program implementation and follow-up",
        "Facilitating communication between communities and our team",
        "Ensuring cultural sensitivity and local engagement"
      ],
      icon: "🤝"
    },
    {
      title: "Healthcare Volunteers",
      subtitle: "Healing Communities",
      image: "/Image/pb3.webp",
      description: "Dedicated medical professionals and volunteers who bring essential healthcare services directly to underserved communities. They organize medical camps, health awareness programs, and provide critical care where it's needed most.",
      features: [
        "Organizing mobile medical camps in remote areas",
        "Conducting health screenings and basic treatments",
        "Providing health education and awareness programs",
        "Training local health workers and volunteers",
        "Emergency response and disaster relief medical aid"
      ],
      icon: "🏥"
    },
    {
      title: "Education Mentors",
      subtitle: "Empowering Minds",
      image: "/Image/pb2.webp",
      description: "Passionate educators who believe every child deserves quality education. Our mentors work with children and youth to provide learning opportunities, skill development, and guidance for a brighter future.",
      features: [
        "Conducting educational workshops and classes",
        "Providing one-on-one tutoring and mentorship",
        "Developing innovative learning materials and methods",
        "Supporting children with special educational needs",
        "Creating safe learning environments for all students"
      ],
      icon: "📚"
    },
    {
      title: "Skill Trainers",
      subtitle: "Building Futures",
      image: "/Image/pb4.webp",
      description: "Expert trainers who empower women and youth with practical skills and vocational training. They help individuals develop marketable abilities that lead to sustainable employment and economic independence.",
      features: [
        "Vocational training in trades and crafts",
        "Digital literacy and computer skills training",
        "Entrepreneurship development programs",
        "Financial literacy and business planning",
        "Job placement assistance and career guidance"
      ],
      icon: "⚙️"
    }
  ];

  const volunteerTypes = [
    {
      title: "Individual Volunteers",
      description: "Students, professionals, and retirees who dedicate their time and skills to support our programs and make a direct impact in communities.",
      icon: "👤",
      stat: "500+"
    },
    {
      title: "Family Supporters",
      description: "Families who participate together in our events, donate resources, and help spread awareness about our cause in their communities.",
      icon: "👨‍👩‍👧‍👦",
      stat: "200+"
    },
    {
      title: "Educational Institutions",
      description: "Schools, colleges, and universities that collaborate with us to provide learning opportunities and academic support to underserved children.",
      icon: "🏫",
      stat: "50+"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % groundLevelTeam.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.dataset.id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('[data-id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

    :root {
      --green: #1a6b3a;
      --green-light: #2d8a50;
      --green-pale: #e8f5ee;
      --amber: #92400e;
      --amber-mid: #b45309;
      --amber-light: #fef3c7;
      --amber-pale: #fffbeb;
      --gold: #d97706;
      --cream: #faf9f6;
      --charcoal: #1c1c1e;
      --muted: #6b7280;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    .pbp-root {
      font-family: 'DM Sans', sans-serif;
      background: var(--cream);
      color: var(--charcoal);
      overflow-x: hidden;
    }

    /* ── HERO HEADER ── */
    .pbp-header {
      position: relative;
      min-height: 480px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow: hidden;
      padding: 80px 24px;
    }
    .pbp-header-bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #0f3d24 0%, #1a6b3a 40%, #92400e 100%);
      z-index: 0;
    }
    .pbp-header-pattern {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 1px, transparent 1px),
                        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 48px 48px, 72px 72px;
      z-index: 1;
    }
    .pbp-header-glow {
      position: absolute;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(217,119,6,0.18) 0%, transparent 70%);
      top: -100px;
      right: -100px;
      z-index: 1;
      transition: transform 0.8s ease;
    }
    .pbp-header-glow2 {
      position: absolute;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(45,138,80,0.2) 0%, transparent 70%);
      bottom: -80px;
      left: -80px;
      z-index: 1;
    }
    .pbp-header-content { position: relative; z-index: 2; }
    .pbp-header-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fde68a;
      padding: 6px 18px;
      border-radius: 100px;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 24px;
      backdrop-filter: blur(8px);
    }
    .pbp-header h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(42px, 6vw, 80px);
      font-weight: 700;
      color: #fff;
      line-height: 1.1;
      margin-bottom: 20px;
      letter-spacing: -0.02em;
    }
    .pbp-header h1 span { color: #fcd34d; }
    .pbp-header-sub {
      font-size: clamp(16px, 2vw, 20px);
      color: rgba(255,255,255,0.75);
      max-width: 560px;
      margin: 0 auto;
      line-height: 1.65;
    }
    .pbp-header-divider {
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, #fcd34d, #d97706);
      border-radius: 2px;
      margin: 20px auto 0;
    }

    /* ── LAYOUT ── */
    .pbp-container {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* ── SECTION WRAPPER ── */
    .pbp-section { padding: 80px 0; }
    .pbp-section-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--green);
      border-left: 3px solid var(--green);
      padding-left: 12px;
      margin-bottom: 14px;
    }
    .pbp-section-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(32px, 4vw, 52px);
      font-weight: 700;
      color: var(--charcoal);
      line-height: 1.15;
      letter-spacing: -0.02em;
      margin-bottom: 16px;
    }
    .pbp-section-title .accent { color: var(--green); }
    .pbp-section-lead {
      font-size: 17px;
      color: var(--muted);
      line-height: 1.75;
      max-width: 640px;
    }

    /* ── INTRO QUOTE ── */
    .pbp-intro {
      text-align: center;
      padding: 60px 0 0;
    }
    .pbp-intro p {
      font-size: clamp(17px, 2vw, 20px);
      color: var(--muted);
      line-height: 1.8;
      max-width: 780px;
      margin: 0 auto;
    }

    /* ── FOUNDER QUOTE ── */
    .pbp-quote-block {
      position: relative;
      background: linear-gradient(135deg, #0f3d24, #1a6b3a);
      border-radius: 24px;
      padding: 56px 64px;
      overflow: hidden;
      margin: 64px 0 0;
    }
    .pbp-quote-block::before {
      content: '"';
      position: absolute;
      top: -20px;
      left: 40px;
      font-family: 'Cormorant Garamond', serif;
      font-size: 260px;
      color: rgba(255,255,255,0.06);
      line-height: 1;
      pointer-events: none;
    }
    .pbp-quote-block::after {
      content: '';
      position: absolute;
      top: 0; right: 0;
      width: 200px; height: 200px;
      background: radial-gradient(circle at top right, rgba(217,119,6,0.25), transparent 70%);
      border-radius: 0 24px 0 0;
    }
    .pbp-quote-text {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(20px, 2.5vw, 28px);
      font-style: italic;
      color: rgba(255,255,255,0.92);
      line-height: 1.7;
      margin-bottom: 28px;
      position: relative;
      z-index: 1;
    }
    .pbp-quote-attr {
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
      z-index: 1;
    }
    .pbp-quote-line {
      width: 40px; height: 2px;
      background: #fcd34d;
    }
    .pbp-quote-name {
      font-size: 15px;
      font-weight: 600;
      color: #fcd34d;
      letter-spacing: 0.02em;
    }

    /* ── LEADERSHIP CARDS ── */
    .pbp-leaders { margin-top: 64px; display: flex; flex-direction: column; gap: 40px; }
    .pbp-leader-card {
      background: #fff;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 4px 24px rgba(0,0,0,0.07);
      border: 1px solid rgba(0,0,0,0.06);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      opacity: 0;
      transform: translateY(32px);
    }
    .pbp-leader-card.visible {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease;
    }
    .pbp-leader-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 16px 48px rgba(0,0,0,0.12);
    }
    .pbp-leader-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    @media (min-width: 768px) {
      .pbp-leader-inner { flex-direction: row; }
      .pbp-leader-inner.reverse { flex-direction: row-reverse; }
    }
    .pbp-leader-photo-col {
      flex-shrink: 0;
      width: 100%;
      background: linear-gradient(135deg, var(--green-pale), #fff);
      padding: 40px 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    @media (min-width: 768px) {
      .pbp-leader-photo-col { width: 280px; min-height: 360px; justify-content: center; }
    }
    .pbp-avatar-ring {
      position: relative;
      width: 160px; height: 160px;
      margin-bottom: 24px;
    }
    .pbp-avatar-ring::before {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--green), var(--gold));
      z-index: 0;
    }
    .pbp-avatar-img {
      position: relative;
      z-index: 1;
      width: 100%; height: 100%;
      border-radius: 50%;
      overflow: hidden;
      background: linear-gradient(135deg, var(--green-light), var(--green));
      display: flex;
      align-items: center;
      justify-content: center;
      border: 3px solid #fff;
    }
    .pbp-avatar-img img { width: 100%; height: 100%; object-fit: cover; }
    .pbp-avatar-initial {
      font-family: 'Cormorant Garamond', serif;
      font-size: 60px;
      font-weight: 700;
      color: #fff;
    }
    .pbp-role-badge {
      display: inline-block;
      background: linear-gradient(135deg, var(--green), var(--green-light));
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 100px;
      margin-bottom: 10px;
    }
    .pbp-leader-name-sm {
      font-family: 'Cormorant Garamond', serif;
      font-size: 20px;
      font-weight: 700;
      color: var(--charcoal);
      margin-bottom: 6px;
    }
    .pbp-leader-tagline {
      font-size: 13px;
      color: var(--muted);
      font-style: italic;
      line-height: 1.5;
    }
    .pbp-leader-info-col {
      flex: 1;
      padding: 48px 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-left: 1px solid rgba(0,0,0,0.06);
    }
    @media (max-width: 767px) {
      .pbp-leader-info-col { padding: 32px 24px; border-left: none; border-top: 1px solid rgba(0,0,0,0.06); }
    }
    .pbp-leader-name-lg {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(26px, 3vw, 36px);
      font-weight: 700;
      color: var(--green);
      margin-bottom: 16px;
      line-height: 1.2;
    }
    .pbp-leader-desc {
      font-size: 16px;
      color: var(--muted);
      line-height: 1.8;
    }
    .pbp-leader-accent {
      width: 48px; height: 3px;
      background: linear-gradient(90deg, var(--green), var(--gold));
      border-radius: 2px;
      margin-bottom: 20px;
    }

    /* ── GROUND LEVEL SLIDER ── */
    .pbp-slider-section {
      background: linear-gradient(135deg, #0f3d24 0%, #1a6b3a 60%, #78350f 100%);
      border-radius: 32px;
      padding: 64px;
      position: relative;
      overflow: hidden;
    }
    @media (max-width: 767px) { .pbp-slider-section { padding: 40px 24px; } }
    .pbp-slider-bg-pattern {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
    }
    .pbp-slider-orb {
      position: absolute;
      width: 400px; height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(217,119,6,0.2), transparent 70%);
      top: -100px; right: -100px;
    }
    .pbp-slider-header {
      text-align: center;
      margin-bottom: 56px;
      position: relative;
      z-index: 1;
    }
    .pbp-slider-tag {
      display: inline-block;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fde68a;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 100px;
      margin-bottom: 20px;
    }
    .pbp-slider-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(30px, 4vw, 48px);
      font-weight: 700;
      color: #fff;
      line-height: 1.15;
      margin-bottom: 14px;
    }
    .pbp-slider-sub {
      font-size: 17px;
      color: rgba(255,255,255,0.65);
      max-width: 520px;
      margin: 0 auto;
    }
    .pbp-slide-content {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
      align-items: center;
      position: relative;
      z-index: 1;
    }
    @media (min-width: 768px) {
      .pbp-slide-content { grid-template-columns: 1fr 1fr; }
    }
    .pbp-slide-img-wrap {
      border-radius: 20px;
      overflow: hidden;
      height: 340px;
      position: relative;
      box-shadow: 0 24px 64px rgba(0,0,0,0.4);
    }
    .pbp-slide-img-wrap::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(15,61,36,0.5) 0%, transparent 50%);
    }
    .pbp-slide-img-wrap img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform 0.8s ease;
    }
    .pbp-slide-img-wrap:hover img { transform: scale(1.04); }
    .pbp-slide-icon-badge {
      position: absolute;
      top: 20px;
      left: 20px;
      z-index: 2;
      width: 52px; height: 52px;
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    .pbp-slide-text h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(26px, 3vw, 36px);
      font-weight: 700;
      color: #fff;
      margin-bottom: 8px;
    }
    .pbp-slide-subtitle {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #fcd34d;
      margin-bottom: 16px;
    }
    .pbp-slide-desc {
      font-size: 15px;
      color: rgba(255,255,255,0.75);
      line-height: 1.75;
      margin-bottom: 24px;
    }
    .pbp-slide-features {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .pbp-slide-features li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
      color: rgba(255,255,255,0.7);
      line-height: 1.5;
    }
    .pbp-slide-bullet {
      width: 20px; height: 20px;
      background: rgba(252,211,77,0.15);
      border: 1px solid rgba(252,211,77,0.35);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .pbp-slide-bullet::before {
      content: '';
      width: 6px; height: 6px;
      background: #fcd34d;
      border-radius: 2px;
    }
    /* Nav */
    .pbp-slide-nav {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 24px;
      margin-top: 48px;
      position: relative;
      z-index: 1;
    }
    .pbp-nav-btn {
      width: 48px; height: 48px;
      border-radius: 50%;
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fff;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.25s ease;
      backdrop-filter: blur(8px);
    }
    .pbp-nav-btn:hover {
      background: rgba(255,255,255,0.2);
      transform: scale(1.08);
    }
    .pbp-dots { display: flex; gap: 8px; }
    .pbp-dot {
      height: 8px;
      border-radius: 4px;
      background: rgba(255,255,255,0.3);
      cursor: pointer;
      transition: all 0.3s ease;
      width: 8px;
    }
    .pbp-dot.active {
      background: #fcd34d;
      width: 28px;
    }

    /* ── VOLUNTEERS ── */
    .pbp-vol-section { padding-top: 80px; padding-bottom: 80px; }
    .pbp-vol-cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-top: 48px;
    }
    @media (min-width: 640px) { .pbp-vol-cards { grid-template-columns: repeat(3, 1fr); } }
    .pbp-vol-card {
      background: #fff;
      border-radius: 20px;
      padding: 36px 28px;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 4px 16px rgba(0,0,0,0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      position: relative;
      overflow: hidden;
      opacity: 0;
      transform: translateY(24px);
    }
    .pbp-vol-card.visible {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease;
    }
    .pbp-vol-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 48px rgba(0,0,0,0.1);
    }
    .pbp-vol-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--green), var(--gold));
    }
    .pbp-vol-icon {
      width: 56px; height: 56px;
      background: var(--green-pale);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      margin-bottom: 16px;
    }
    .pbp-vol-stat {
      font-family: 'Cormorant Garamond', serif;
      font-size: 42px;
      font-weight: 700;
      color: var(--green);
      line-height: 1;
      margin-bottom: 6px;
    }
    .pbp-vol-title {
      font-size: 17px;
      font-weight: 600;
      color: var(--charcoal);
      margin-bottom: 10px;
    }
    .pbp-vol-desc {
      font-size: 14px;
      color: var(--muted);
      line-height: 1.7;
    }

    /* ── THANK YOU BANNER ── */
    .pbp-thanks {
      background: linear-gradient(135deg, var(--green-pale), var(--amber-pale));
      border: 1px solid rgba(26,107,58,0.15);
      border-radius: 24px;
      padding: 56px 48px;
      text-align: center;
      margin-top: 48px;
      position: relative;
      overflow: hidden;
    }
    .pbp-thanks::before {
      content: '❤';
      position: absolute;
      font-size: 200px;
      opacity: 0.04;
      bottom: -40px;
      right: -20px;
    }
    .pbp-thanks-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(26px, 3vw, 38px);
      font-weight: 700;
      color: var(--green);
      margin-bottom: 16px;
    }
    .pbp-thanks-text {
      font-size: 17px;
      color: var(--amber);
      line-height: 1.8;
      max-width: 680px;
      margin: 0 auto 32px;
    }
    .pbp-cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: linear-gradient(135deg, var(--green), var(--green-light));
      color: #fff;
      font-size: 15px;
      font-weight: 600;
      padding: 14px 36px;
      border-radius: 100px;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 8px 24px rgba(26,107,58,0.3);
      letter-spacing: 0.02em;
    }
    .pbp-cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 36px rgba(26,107,58,0.4);
    }
    .pbp-cta-btn .btn-arrow {
      transition: transform 0.3s ease;
    }
    .pbp-cta-btn:hover .btn-arrow { transform: translateX(4px); }

    /* ── ANIMATIONS ── */
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .pbp-header-content > * {
      animation: fadeSlideUp 0.8s ease both;
    }
    .pbp-header-content > *:nth-child(1) { animation-delay: 0.1s; }
    .pbp-header-content > *:nth-child(2) { animation-delay: 0.25s; }
    .pbp-header-content > *:nth-child(3) { animation-delay: 0.4s; }
    .pbp-header-content > *:nth-child(4) { animation-delay: 0.55s; }

    .pbp-vol-card:nth-child(1) { transition-delay: 0.05s !important; }
    .pbp-vol-card:nth-child(2) { transition-delay: 0.15s !important; }
    .pbp-vol-card:nth-child(3) { transition-delay: 0.25s !important; }
  `;

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % groundLevelTeam.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + groundLevelTeam.length) % groundLevelTeam.length);

  const slide = groundLevelTeam[currentSlide];

  return (
    <>
      <style>{styles}</style>
      <div className="pbp-root">

        {/* ── HERO HEADER ── */}
        <header className="pbp-header">
          <div className="pbp-header-bg" />
          <div className="pbp-header-pattern" />
          <div className="pbp-header-glow" style={{
            transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * 0.01}px)`
          }} />
          <div className="pbp-header-glow2" />
          <div className="pbp-header-content">
            <div className="pbp-header-eyebrow">
              <span></span> Our People
            </div>
            <h1>
              People Behind<br /><span>Mannati Foundation</span>
            </h1>
            <p className="pbp-header-sub">
              Together, We Make Change Possible
            </p>
            <div className="pbp-header-divider" />
          </div>
        </header>

        <div className="pbp-container">

          {/* ── INTRO ── */}
          <div className="pbp-intro">
            <p>
              At the heart of Mannati Foundation are passionate individuals who believe in change, dedicate their time, and work tirelessly to bring hope to communities. From our founders and leaders to volunteers and supporters, every hand and every heart makes a difference.
            </p>
          </div>

          {/* ── FOUNDER'S MESSAGE ── */}
          <section className="pbp-section">
            <div className="pbp-section-tag">✦ Founder's Message</div>
            <div className="pbp-quote-block">
              <p className="pbp-quote-text">
                "Mannati Foundation was born out of a simple belief – that every life matters and every act of kindness has the power to create ripples of change. I started this journey with a dream of building a society where no one is left behind. Today, that dream is shared by so many people who walk with us on this path of compassion, hope, and service."
              </p>
              <div className="pbp-quote-attr">
                <div className="pbp-quote-line" />
                <p className="pbp-quote-name">Mr. Manish Kumar Thakur — Founder, Mannati Foundation</p>
              </div>
            </div>
          </section>

          {/* ── LEADERSHIP ── */}
          <section className="pbp-section" style={{ paddingTop: 0 }}>
            <div className="pbp-section-tag">✦ Leadership</div>
            <h2 className="pbp-section-title">🏛️ Our <span className="accent">Leadership</span> Team</h2>
            <p className="pbp-section-lead">
              The guiding force of Mannati Foundation, bringing vision, strategy, and direction to our initiatives.
            </p>

            <div className="pbp-leaders">
              {teamLeaders.map((leader, index) => (
                <div
                  key={index}
                  className={`pbp-leader-card ${isVisible[`leader-${index}`] ? 'visible' : ''}`}
                  data-id={`leader-${index}`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className={`pbp-leader-inner ${leader.reverse ? 'reverse' : ''}`}>
                    <div className="pbp-leader-photo-col">
                      <div className="pbp-avatar-ring">
                        <div className="pbp-avatar-img">
                          {leader.image ? (
                            <img src={leader.image} alt={leader.name} />
                          ) : (
                            <span className="pbp-avatar-initial">{leader.initial}</span>
                          )}
                        </div>
                      </div>
                      <div className="pbp-role-badge">{leader.role}</div>
                      <p className="pbp-leader-name-sm">{leader.name}</p>
                      <p className="pbp-leader-tagline">"{leader.tagline}"</p>
                    </div>
                    <div className="pbp-leader-info-col">
                      <div className="pbp-leader-accent" />
                      <h3 className="pbp-leader-name-lg">{leader.name}</h3>
                      <p className="pbp-leader-desc">{leader.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── GROUND LEVEL SLIDER ── */}
          <section className="pbp-section" style={{ paddingTop: 0 }}>
            <div className="pbp-slider-section">
              <div className="pbp-slider-bg-pattern" />
              <div className="pbp-slider-orb" />

              <div className="pbp-slider-header">
                <div className="pbp-slider-tag">✦ Our Team</div>
                <h2 className="pbp-slider-title">Ground-Level Heroes</h2>
                <p className="pbp-slider-sub">
                  Behind every project are the dedicated individuals who turn ideas into action
                </p>
              </div>

              <div className="pbp-slide-content">
                <div className="pbp-slide-img-wrap">
                  <img src={slide.image} alt={slide.title} key={currentSlide} />
                  <div className="pbp-slide-icon-badge">{slide.icon}</div>
                </div>

                <div className="pbp-slide-text">
                  <p className="pbp-slide-subtitle">{slide.subtitle}</p>
                  <h3>{slide.title}</h3>
                  <p className="pbp-slide-desc">{slide.description}</p>
                  <ul className="pbp-slide-features">
                    {slide.features.map((f, i) => (
                      <li key={i}>
                        <span className="pbp-slide-bullet" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pbp-slide-nav">
                <button className="pbp-nav-btn" onClick={prevSlide}>‹</button>
                <div className="pbp-dots">
                  {groundLevelTeam.map((_, i) => (
                    <button
                      key={i}
                      className={`pbp-dot ${currentSlide === i ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(i)}
                    />
                  ))}
                </div>
                <button className="pbp-nav-btn" onClick={nextSlide}>›</button>
              </div>
            </div>
          </section>

          {/* ── VOLUNTEERS ── */}
          <section className="pbp-vol-section">
            <div className="pbp-section-tag">✦ Community</div>
            <h2 className="pbp-section-title">🙌 Our Volunteers &amp; <span className="accent">Supporters</span></h2>
            <p className="pbp-section-lead">
              The true strength of Mannati Foundation lies in the hearts of our volunteers and supporters. From students and professionals to families and organizations, they stand with us.
            </p>

            <div className="pbp-vol-cards">
              {volunteerTypes.map((type, index) => (
                <div
                  key={index}
                  className={`pbp-vol-card ${isVisible[`vol-${index}`] ? 'visible' : ''}`}
                  data-id={`vol-${index}`}
                >
                  <div className="pbp-vol-icon">{type.icon}</div>
                  <div className="pbp-vol-stat">{type.stat}</div>
                  <p className="pbp-vol-title">{type.title}</p>
                  <p className="pbp-vol-desc">{type.description}</p>
                </div>
              ))}
            </div>

            <div
              className="pbp-thanks"
              data-id="thanks"
            >
              <h3 className="pbp-thanks-title">Every Act of Kindness Matters</h3>
              <p className="pbp-thanks-text">
                Whether you've volunteered for an hour, donated a rupee, or simply shared our story, you've contributed to positive change. Together, we're building a more compassionate and equitable world — one act of kindness at a time.
              </p>
           
            </div>
          </section>

        </div>
      </div>
    </>
  );
};

export default PeopleBehindPage;