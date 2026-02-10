import React, { useState, useRef } from 'react';

const GetInvolved = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interests: '',
    availability: '',
    experience: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    alert('Thank you for your interest in volunteering!');
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Arial', sans-serif", background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%)', color: '#2E2E2E', overflow: 'hidden', lineHeight: 1.6 }}>
      
      {/* Hero Section */}
      <section style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #F5F5DC 0%, #FAFAFA 50%, #FFFFFF 100%)'
      }}>
        {/* Hero Content */}
        <div style={{
          textAlign: 'center',
          zIndex: 5,
          maxWidth: '1000px',
          padding: '0 2rem'
        }}>
          <p style={{
            fontSize: '1rem',
            fontWeight: 500,
            color: '#795548',
            marginBottom: '2rem',
            letterSpacing: '3px',
            textTransform: 'uppercase'
          }}>
            JOIN THE MOVEMENT
          </p>
          <h1 style={{
            fontSize: 'clamp(3.5rem, 9vw, 7rem)',
            fontWeight: 900,
            marginBottom: '2rem',
            lineHeight: 1.1,
            letterSpacing: '-2px',
            color: '#2E2E2E'
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #388E3C 0%, #795548 40%, #F5F5DC 70%, #66BB6A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              GET INVOLVED
            </span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #388E3C 0%, #795548 40%, #F5F5DC 70%, #66BB6A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              MAKE A DIFFERENCE
            </span>
          </h1>
          <p style={{
            fontSize: '1.3rem',
            color: '#757575',
            marginBottom: '3rem',
            maxWidth: '750px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.7
          }}>
            Together we can transform lives, empower dreams, and strengthen communities with compassion and care. At Mannati Foundation, every contribution—whether time, talent, or resources—brings us one step closer to lasting positive change.
          </p>
        </div>
      </section>

      {/* Ways to Help Section */}
      <section style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5DC 30%, #FAFAFA 100%)',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1600px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '5rem'
          }}>
            <div style={{
              display: 'inline-block',
              background: '#795548',
              color: '#FFFFFF',
              padding: '1rem 2.5rem',
              borderRadius: '30px',
              fontWeight: 700,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginBottom: '2.5rem',
              boxShadow: '0 10px 30px rgba(121, 85, 72, 0.3)'
            }}>
              WAYS TO HELP
            </div>
            <h2 style={{
              fontSize: 'clamp(2.8rem, 7vw, 4.5rem)',
              fontWeight: 900,
              marginBottom: '2rem',
              background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1.1
            }}>
              HOW YOU CAN CONTRIBUTE
            </h2>
            <p style={{
              fontSize: '1.3rem',
              color: '#757575',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: 1.7
            }}>
              Choose the role that fits your heart. Through donations, service, advocacy, or spreading our vision, your involvement with Mannati Foundation becomes a powerful step toward a brighter future.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '3rem',
            marginTop: '5rem'
          }}>
            {/* Donate Card */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '25px',
              padding: '3rem',
              textAlign: 'center',
              border: '3px solid rgba(245, 245, 220, 0.6)',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 15px 40px rgba(121, 85, 72, 0.1)'
            }}>
              <div style={{
                fontSize: '4.5rem',
                marginBottom: '2rem',
                display: 'block',
                filter: 'drop-shadow(0 8px 20px rgba(121, 85, 72, 0.2))'
              }}>
                💰
              </div>
              <h3 style={{
                fontSize: '1.8rem',
                fontWeight: 800,
                marginBottom: '1.5rem',
                color: '#388E3C',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                position: 'relative'
              }}>
                DONATE
                <div style={{
                  content: '',
                  position: 'absolute',
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #F5F5DC, #795548)',
                  borderRadius: '2px'
                }}></div>
              </h3>
              <p style={{
                color: '#757575',
                lineHeight: 1.8,
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Your donation is more than money—it's hope. Every contribution helps us provide education, healthcare, and support to communities in need, creating meaningful change and brighter futures.
              </p>
              <a 
                href="/getinvolved/donate"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  padding: '1.2rem 2.5rem',
                  borderRadius: '30px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  boxShadow: '0 10px 25px rgba(56, 142, 60, 0.3)'
                }}
              >
                <span>Donate Now</span>
                <span>→</span>
              </a>
            </div>

            {/* Volunteer Card */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '25px',
              padding: '3rem',
              textAlign: 'center',
              border: '3px solid rgba(245, 245, 220, 0.6)',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 15px 40px rgba(121, 85, 72, 0.1)'
            }}>
              <div style={{
                fontSize: '4.5rem',
                marginBottom: '2rem',
                display: 'block',
                filter: 'drop-shadow(0 8px 20px rgba(121, 85, 72, 0.2))'
              }}>
                🤝
              </div>
              <h3 style={{
                fontSize: '1.8rem',
                fontWeight: 800,
                marginBottom: '1.5rem',
                color: '#388E3C',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                position: 'relative'
              }}>
                VOLUNTEER
                <div style={{
                  content: '',
                  position: 'absolute',
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #F5F5DC, #795548)',
                  borderRadius: '2px'
                }}></div>
              </h3>
              <p style={{
                color: '#757575',
                lineHeight: 1.8,
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Lend your time and skills to create real impact. As a volunteer with Mannati Foundation, your efforts bring hope, support, and positive change to communities in need.
              </p>
              <a 
                href="/getinvolved/volunteer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  padding: '1.2rem 2.5rem',
                  borderRadius: '30px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  boxShadow: '0 10px 25px rgba(56, 142, 60, 0.3)'
                }}
              >
                <span>Join Us</span>
                <span>→</span>
              </a>
            </div>

            {/* Fundraise Card */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '25px',
              padding: '3rem',
              textAlign: 'center',
              border: '3px solid rgba(245, 245, 220, 0.6)',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 15px 40px rgba(121, 85, 72, 0.1)'
            }}>
              <div style={{
                fontSize: '4.5rem',
                marginBottom: '2rem',
                display: 'block',
                filter: 'drop-shadow(0 8px 20px rgba(121, 85, 72, 0.2))'
              }}>
                📢
              </div>
              <h3 style={{
                fontSize: '1.8rem',
                fontWeight: 800,
                marginBottom: '1.5rem',
                color: '#388E3C',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                position: 'relative'
              }}>
                FUNDRAISE
                <div style={{
                  content: '',
                  position: 'absolute',
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #F5F5DC, #795548)',
                  borderRadius: '2px'
                }}></div>
              </h3>
              <p style={{
                color: '#757575',
                lineHeight: 1.8,
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Turn your passion into action by starting a fundraising campaign or hosting an event. With Mannati Foundation, your efforts raise vital support and awareness for meaningful causes.
              </p>
              <a 
                href="/campaigns"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  padding: '1.2rem 2.5rem',
                  borderRadius: '30px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  boxShadow: '0 10px 25px rgba(56, 142, 60, 0.3)'
                }}
              >
                <span>Start Campaign</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Form Section */}
      <section style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(135deg, #F5F5DC 0%, #FFFFFF 50%, #FAFAFA 100%)',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'center'
        }}>
          <div style={{
            padding: '2rem'
          }}>
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 900,
              marginBottom: '2rem',
              color: '#2E2E2E',
              lineHeight: 1.2
            }}>
              Join As a Volunteer Community
            </h2>
            <p style={{
              fontSize: '1.2rem',
              color: '#757575',
              lineHeight: 1.7,
              marginBottom: '2.5rem'
            }}>
              Become part of a global network of changemakers. Our volunteers are the heart of our organization, bringing passion, skills, and dedication to every project.
            </p>
            <ul style={{
              listStyle: 'none',
              marginBottom: '2rem'
            }}>
              {[
                'Flexible scheduling that fits your lifestyle',
                'Training and support provided',
                'Connect with like-minded individuals',
                'Make a real impact in communities',
                'Gain valuable experience and skills',
                'Access to exclusive volunteer events'
              ].map((item, index) => (
                <li key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem',
                  fontSize: '1.1rem',
                  color: '#2E2E2E'
                }}>
                  <span style={{
                    background: '#388E3C',
                    color: '#FFFFFF',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    flexShrink: 0
                  }}>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <a 
            href="/getinvolved/volunteer"
            style={{
              display: 'block',
              textDecoration: 'none'
            }}
          >
            <button style={{
              width: '100%',
              background: 'linear-gradient(135deg, #795548 0%, #A1887F 100%)',
              color: '#FFFFFF',
              border: 'none',
              padding: '1.5rem',
              borderRadius: '25px',
              fontSize: '1.1rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(121, 85, 72, 0.3)'
            }}>
              Join Our Volunteer
            </button>
          </a>
        </div>
      </section>

      {/* Impact Numbers */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
        color: '#FFFFFF',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            marginBottom: '3rem',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}>
            OUR VOLUNTEER IMPACT
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem'
          }}>
            {[
              { number: '10+', label: 'Active Volunteers' },
              { number: '24', label: 'Hours Contribution' },
              { number: '45', label: 'Countries Reached' },
              { number: '98%', label: 'Satisfaction Rate' }
            ].map((item, index) => (
              <div key={index} style={{
                padding: '2.5rem',
                background: 'rgba(245, 245, 220, 0.1)',
                borderRadius: '20px',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(245, 245, 220, 0.2)'
              }}>
                <div style={{
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  marginBottom: '1rem',
                  color: '#F5F5DC',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                }}>
                  {item.number}
                </div>
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  opacity: 0.9
                }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(135deg, #FAFAFA 0%, #F5F5DC 50%, #FFFFFF 100%)',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            marginBottom: '2rem',
            background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            JOIN OUR COMMUNITY
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: '#757575',
            marginBottom: '3rem',
            lineHeight: 1.7
          }}>
            Become part of the Mannati Foundation family and stay connected with changemakers worldwide. Discover our latest initiatives, volunteer opportunities, and meaningful ways to contribute toward building brighter futures.
          </p>
          <div style={{
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a 
              href="/getinvolved/volunteer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.5rem 3rem',
                background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                color: '#FFFFFF',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: '0 15px 35px rgba(56, 142, 60, 0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <span>Join As a Volunteer</span>
              <span>📧</span>
            </a>
            <a 
              href="#"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.5rem 3rem',
                background: 'transparent',
                color: '#795548',
                border: '3px solid #795548',
                boxShadow: '0 15px 35px rgba(121, 85, 72, 0.2)',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <span>Follow on Social</span>
              <span>🌐</span>
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 1200px) {
          .volunteer-container {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: center !important;
          }
        }

        @media (max-width: 768px) {
          .ways-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }

          .impact-grid {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) !important;
            gap: 2rem !important;
          }

          .community-buttons {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }

          .community-btn {
            width: 100% !important;
            max-width: 300px !important;
            justify-content: center !important;
            padding: 1.3rem 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default GetInvolved;