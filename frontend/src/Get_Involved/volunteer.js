import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// 1. Define the Functional Component
const VolunteerPage = () => {
  
  // 2. Hooks must be inside the component
  const navigate = useNavigate();

  const handleVolunteerClick = () => {
    navigate("/volunteer-apply");
  };

  // CSS styles as a string
  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', 'Arial', sans-serif;
      background: linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%);
      color: #2E2E2E;
      overflow-x: hidden;
      line-height: 1.6;
    }

    :root {
      --white: #FFFFFF;
      --green: #388E3C;
      --green-light: #66BB6A;
      --green-dark: #2E7D32;
      --brown: #795548;
      --brown-light: #A1887F;
      --brown-dark: #5D4037;
      --gray: #2E2E2E;
      --gray-light: #757575;
      --beige: #F5F5DC;
      --cream: #FAFAFA;
    }

    .hero {
      min-height: 100vh;
      position: relative;
      display: flex;
      align-items: center;
      background: linear-gradient(135deg, var(--beige) 0%, var(--cream) 50%, var(--white) 100%);
      overflow: hidden;
    }

    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }

    .hero-image-layer {
      position: absolute;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(121, 85, 72, 0.2);
      overflow: hidden;
      transition: transform 0.3s ease;
    }

    .hero-image-layer img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hero-image-1 {
      width: 300px;
      height: 200px;
      top: 10%;
      left: 5%;
      transform: rotate(-12deg);
      border: 4px solid var(--green-light);
      z-index: 2;
    }

    .hero-image-2 {
      width: 250px;
      height: 180px;
      top: 20%;
      right: 8%;
      transform: rotate(8deg);
      border: 4px solid var(--brown-light);
      z-index: 3;
    }

    .hero-image-3 {
      width: 280px;
      height: 190px;
      bottom: 15%;
      left: 8%;
      transform: rotate(6deg);
      border: 4px solid var(--beige);
      border-width: 6px;
      z-index: 2;
    }

    .hero-image-4 {
      width: 260px;
      height: 170px;
      bottom: 25%;
      right: 12%;
      transform: rotate(-10deg);
      border: 4px solid var(--green);
      z-index: 3;
    }

    .hero-content {
      position: relative;
      z-index: 5;
      max-width: 800px;
      margin: 2rem auto 0;
      text-align: center;
      padding: 4rem 2rem;
      background: rgba(255, 255, 255, 0.95);
      border-radius: 30px;
      backdrop-filter: blur(20px);
      border: 3px solid var(--beige);
      box-shadow: 0 30px 60px rgba(121, 85, 72, 0.15);
    }

    .hero-badge {
      background: var(--brown);
      color: var(--white);
      padding: 1rem 2.5rem;
      border-radius: 30px;
      font-weight: 700;
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 2rem;
      display: inline-block;
    }

    .hero-title {
      font-size: clamp(3rem, 7vw, 5rem);
      font-weight: 900;
      margin-bottom: 1.5rem;
      line-height: 1.1;
      letter-spacing: -2px;
      background: linear-gradient(135deg, var(--green) 0%, var(--brown) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-subtitle {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--brown);
      margin-bottom: 2rem;
    }

    .hero-description {
      font-size: 1.2rem;
      color: var(--gray-light);
      line-height: 1.7;
      margin-bottom: 3rem;
    }

    .hero-cta {
      background: linear-gradient(135deg, var(--green) 0%, var(--green-light) 100%);
      color: var(--white);
      text-decoration: none;
      padding: 1.5rem 3rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.2rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 15px 35px rgba(56, 142, 60, 0.3);
      display: inline-block;
      border: none;
      cursor: pointer;
    }

    .hero-cta:hover {
      transform: translateY(-3px);
      box-shadow: 0 20px 40px rgba(56, 142, 60, 0.4);
    }

    .content-section {
      padding: 6rem 2rem;
    }

    .section-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .section-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 900;
      text-align: center;
      margin-bottom: 3rem;
      background: linear-gradient(135deg, var(--green) 0%, var(--brown) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .why-section {
      background: linear-gradient(135deg, var(--white) 0%, var(--beige) 50%, var(--cream) 100%);
    }

    .why-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2.5rem;
    }

    .why-card {
      background: var(--white);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 15px 40px rgba(121, 85, 72, 0.1);
      border: 2px solid var(--beige);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .why-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 50px rgba(56, 142, 60, 0.15);
      border-color: var(--green);
    }

    .why-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }

    .why-content {
      padding: 2rem;
    }

    .why-title {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--brown);
      margin-bottom: 1rem;
    }

    .why-description {
      color: var(--gray-light);
      line-height: 1.6;
    }

    .areas-section {
      background: linear-gradient(135deg, var(--cream) 0%, var(--white) 100%);
    }

    .areas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2.5rem;
    }

    .area-card {
      background: var(--white);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 15px 40px rgba(121, 85, 72, 0.1);
      border: 2px solid rgba(245, 245, 220, 0.8);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .area-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 50px rgba(56, 142, 60, 0.15);
      border-color: var(--green);
    }

    .area-image {
      width: 100%;
      height: 180px;
      object-fit: cover;
    }

    .area-content {
      padding: 2rem;
    }

    .area-title {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--green);
      margin-bottom: 1rem;
    }

    .area-description {
      color: var(--gray-light);
      line-height: 1.6;
    }

    .join-section {
      background: linear-gradient(135deg, var(--beige) 0%, var(--cream) 100%);
      text-align: center;
    }

    .join-steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .step-card {
      background: var(--white);
      padding: 2.5rem;
      border-radius: 20px;
      border: 2px solid var(--beige);
      box-shadow: 0 10px 30px rgba(121, 85, 72, 0.1);
      transition: transform 0.3s ease;
    }

    .step-card:hover {
      transform: translateY(-3px);
      border-color: var(--green);
    }

    .step-number {
      background: var(--green);
      color: var(--white);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1.5rem;
      margin: 0 auto 1.5rem;
    }

    .step-title {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--brown);
      margin-bottom: 1rem;
    }

    .step-description {
      color: var(--gray-light);
      line-height: 1.6;
    }

    .volunteer-button {
      background: linear-gradient(135deg, var(--brown) 0%, var(--brown-light) 100%);
      color: var(--white);
      text-decoration: none;
      padding: 1.5rem 4rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.3rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 15px 35px rgba(121, 85, 72, 0.3);
      display: inline-block;
      margin-top: 2rem;
      border: none;
      cursor: pointer;
    }

    .volunteer-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 20px 40px rgba(121, 85, 72, 0.4);
    }

    .stories-section {
      background: linear-gradient(135deg, var(--white) 0%, var(--cream) 100%);
    }

    .stories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 3rem;
    }

    .story-card {
      background: var(--beige);
      padding: 3rem;
      border-radius: 25px;
      border: 3px solid var(--brown-light);
      box-shadow: 0 20px 50px rgba(121, 85, 72, 0.15);
      transition: transform 0.3s ease;
      position: relative;
    }



    .story-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 25px 60px rgba(56, 142, 60, 0.2);
    }

    .story-text {
      font-size: 1.1rem;
      color: var(--gray);
      line-height: 1.7;
      margin-bottom: 2rem;
      font-style: italic;
    }

    .story-author {
      font-weight: 700;
      color: var(--brown);
      font-size: 1.1rem;
    }

    .story-role {
      color: var(--gray-light);
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }

    .final-cta {
      background: linear-gradient(135deg, var(--green) 0%, var(--brown) 100%);
      color: var(--white);
      text-align: center;
      padding: 6rem 2rem;
    }

    .cta-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .cta-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 900;
      margin-bottom: 2rem;
    }

    .cta-description {
      font-size: 1.3rem;
      line-height: 1.7;
      opacity: 0.95;
      margin-bottom: 3rem;
    }

    .cta-highlight {
      background: rgba(245, 245, 220, 0.2);
      padding: 2rem;
      border-radius: 20px;
      border: 2px solid rgba(245, 245, 220, 0.3);
      backdrop-filter: blur(10px);
      margin-bottom: 3rem;
    }

    .final-volunteer-button {
      background: rgba(255, 255, 255, 0.9);
      color: var(--brown);
      text-decoration: none;
      padding: 1.5rem 4rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.3rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
      display: inline-block;
      border: none;
      cursor: pointer;
    }

    .final-volunteer-button:hover {
      transform: translateY(-3px);
      background: var(--white);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      .hero {
        min-height: 80vh;
        padding: 2rem 1rem;
      }

      .hero-content {
        padding: 2rem 1.5rem;
        margin-top: 1rem;
      }

      .hero-image-layer {
        opacity: 0.6;
      }

      .hero-image-1 {
        width: 180px;
        height: 120px;
        top: 5%;
        left: 2%;
      }

      .hero-image-2 {
        width: 160px;
        height: 110px;
        top: 10%;
        right: 2%;
      }

      .hero-image-3 {
        width: 170px;
        height: 115px;
        bottom: 8%;
        left: 2%;
      }

      .hero-image-4 {
        width: 150px;
        height: 100px;
        bottom: 15%;
        right: 2%;
      }

      .content-section {
        padding: 4rem 1.5rem;
      }

      .why-grid,
      .areas-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .join-steps {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .stories-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .story-card {
        padding: 2rem;
      }

      .final-cta {
        padding: 4rem 1.5rem;
      }
    }

    @media (max-width: 480px) {
      .hero-content {
        padding: 1.5rem 1rem;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.2rem;
      }

      .hero-description {
        font-size: 1rem;
      }

      .hero-cta,
      .volunteer-button,
      .final-volunteer-button {
        padding: 1.2rem 2rem;
        font-size: 1rem;
      }

      .hero-image-1,
      .hero-image-2,
      .hero-image-3,
      .hero-image-4 {
        width: 120px;
        height: 80px;
      }

      .step-card {
        padding: 2rem;
      }

      .story-card {
        padding: 1.5rem;
      }
    }

    @media (max-width: 360px) {
      .hero-image-layer {
        display: none;
      }

      .hero-content {
        background: rgba(255, 255, 255, 0.98);
      }
    }
  `;

  const whyVolunteerData = [
    {
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=400&h=200&fit=crop&crop=center",
      title: "Community Impact",
      description: "Work directly with underprivileged communities and see the difference you make. Your efforts create tangible, positive changes in people's lives."
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop&crop=center",
      title: "Skill Development",
      description: "Gain leadership, teamwork, and project management experience. Develop new skills while contributing to meaningful causes."
    },
    {
      image: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=400&h=200&fit=crop&crop=center",
      title: "Meaningful Work",
      description: "Contribute to causes like education, healthcare, women empowerment, and the environment. Make work that truly matters."
    }
  ];

  const areasData = [
    {
      image: "/Image/education1.webp",
      title: "Teaching & Mentorship",
      description: "Help children learn, guide students, and inspire young minds. Share your knowledge and watch children grow."
    },
    {
      image: "/Image/doctorvoll.jpg",
      title: "Health Support",
      description: "Assist in medical camps, awareness drives, and patient care. Help bring healthcare to those who need it most."
    },
    {
      image: "/Image/women.png",
      title: "Women & Youth Programs",
      description: "Conduct workshops, training, and leadership sessions. Empower the next generation of leaders."
    },
    {
      image: "/Image/plant3.webp",
      title: "Environmental Initiatives",
      description: "Take part in plantation drives, clean-up campaigns, and sustainability projects. Help protect our planet."
    },
    {
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=180&fit=crop&crop=center",
      title: "Event Volunteering",
      description: "Support fundraisers, awareness events, and community celebrations. Help organize impactful gatherings."
    },
    {
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=180&fit=crop&crop=center",
      title: "Digital Volunteering",
      description: "Use your skills in content writing, social media, design, or fundraising campaigns from anywhere."
    }
  ];

  const steps = [
    {
      number: 1,
      title: "Fill Out the Volunteer Form",
      description: "Share your interests and availability. Let us know what areas you're passionate about."
    },
    {
      number: 2,
      title: "Attend Orientation",
      description: "Learn about our mission, values, and work. Get to know the team and understand our approach."
    },
    {
      number: 3,
      title: "Start Volunteering",
      description: "Get involved in projects that match your passion. Begin making a real difference in communities."
    },
    {
      number: 4,
      title: "Make an Impact",
      description: "Watch your time and effort change lives! See the tangible results of your volunteer work."
    }
  ];

  const stories = [
    {
      text: "Volunteering with Mannati Foundation has been the most rewarding experience of my life. I got to teach kids, plant trees, and make lifelong friends.",
      author: "Aarti",
      role: "Volunteer"
    },
    {
      text: "I realized that even a few hours a week can bring smiles to so many faces. The sense of fulfillment is priceless.",
      author: "Ramesh",
      role: "Volunteer"
    }
  ];

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-image-layer hero-image-1">
            <img src="/Image/volleducation.webp" alt="Teaching volunteers" />
          </div>
          <div className="hero-image-layer hero-image-2">
            <img src="/Image/vollfood.jpg" alt="Community service" />
          </div>
          <div className="hero-image-layer hero-image-3">
            <img src="/Image/vollplant.jpg" alt="Environmental work" />
          </div>
          <div className="hero-image-layer hero-image-4">
            <img src="/Image/dog2.webp" alt="Healthcare volunteering" />
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">Mannati Foundation</div>
          <h1 className="hero-title">Volunteer With Us</h1>
          <h2 className="hero-subtitle">Be the Change You Want to See</h2>
          <p className="hero-description">
            At Mannati Foundation, we believe that true change happens when people come together with passion and purpose. Our volunteers are the heart of our mission — they bring energy, skills, and kindness that help us transform lives every day.
          </p>
          <button className="hero-cta" onClick={handleVolunteerClick}>
            Join Our Mission
          </button>
        </div>
      </section>

      {/* Why Volunteer Section */}
      <section className="content-section why-section">
        <div className="section-container">
          <h2 className="section-title">Why Volunteer With Us?</h2>
          <div className="why-grid">
            {whyVolunteerData.map((item, index) => (
              <div key={index} className="why-card">
                <img src={item.image} alt={item.title} className="why-image" />
                <div className="why-content">
                  <h3 className="why-title">{item.title}</h3>
                  <p className="why-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Where You Can Help */}
      <section className="content-section areas-section">
        <div className="section-container">
          <h2 className="section-title">Areas Where You Can Help</h2>
          <div className="areas-grid">
            {areasData.map((item, index) => (
              <div key={index} className="area-card">
                <img src={item.image} alt={item.title} className="area-image" />
                <div className="area-content">
                  <h3 className="area-title">{item.title}</h3>
                  <p className="area-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join Section */}
      <section className="content-section join-section" id="volunteer-form">
        <div className="section-container">
          <h2 className="section-title">How to Join as a Volunteer</h2>
          <div className="join-steps">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>

          <button className="volunteer-button" onClick={handleVolunteerClick}>
            Become a Volunteer
          </button>
        </div>
      </section>

      {/* Volunteer Stories Section */}
      <section className="content-section stories-section">
        <div className="section-container">
          <h2 className="section-title">Volunteer Stories</h2>
          <div className="stories-grid">
            {stories.map((story, index) => (
              <div key={index} className="story-card">
                <p className="story-text">{story.text}</p>
                <div className="story-author">{story.author}</div>
                <div className="story-role">{story.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="final-cta">
        <div className="cta-content">
          <h2 className="cta-title">Join the Movement</h2>
          <p className="cta-description">
            At Mannati Foundation, every helping hand brings us closer to a world filled with hope, kindness, and opportunity. Whether you're a student, professional, homemaker, or retiree — there's a place for you here.
          </p>
          <div className="cta-highlight">
            <h3>Volunteer today and be the reason someone smiles tomorrow!</h3>
          </div>
          <button className="final-volunteer-button" onClick={handleVolunteerClick}>
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
};

export default VolunteerPage;