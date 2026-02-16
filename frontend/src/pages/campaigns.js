import React from 'react';

const Campaigns = () => {
  const campaigns = [
    {
      id: 1,
      title: "Education for All Initiative",
      category: "Education",
      image: "/Image/education1.webp",
      description: "Building schools and providing educational resources in underserved communities to ensure every child has access to quality education."
    },
    {
      id: 2,
      title: "Mobile Health Clinics",
      category: "Healthcare",
      image: "/Image/doctor1.webp",
      description: "Bringing essential healthcare services to remote areas through fully equipped mobile medical units and trained staff."
    },
    {
      id: 3,
      title: "Reforestation Project",
      category: "Environment",
      image: "/Image/plant4.webp",
      description: "Planting native trees and restoring degraded forest areas to combat climate change and preserve biodiversity."
    },
    {
      id: 4,
      title: "Animal Rescue & Care",
      category: "Animal Welfare",
      image: "/Image/dog1.webp",
      description: "Rescuing, rehabilitating, and providing medical care for abandoned and injured animals while promoting adoption."
    },
    {
      id: 5,
      title: "Disaster Relief Fund",
      category: "Emergency Aid",
      image: "/Image/Didaster.webp",
      description: "Providing immediate emergency assistance including food, shelter, and medical aid to communities affected by natural disasters."
    },
    {
      id: 6,
      title: "Women's Empowerment Program",
      category: "Social Impact",
      image: "/Image/women.png",
      description: "Supporting women entrepreneurs through skills training, microfinance, and mentorship programs to achieve economic independence."
    }
  ];

  const successStories = [
    {
      quote: "Thanks to the Clean Water campaign, our village now has access to safe drinking water. Our children are healthier and can focus on their education instead of walking miles for water.",
      author: "Maria Santos",
      role: "Village Representative, Guatemala"
    },
    {
      quote: "The mobile health clinic saved my daughter's life. When she fell critically ill, the medical team was there within hours. We are forever grateful for this life-changing program.",
      author: "James Okonkwo",
      role: "Father, Nigeria"
    },
    {
      quote: "Through the women's empowerment program, I learned new skills and started my own business. Now I can provide for my family and employ other women in my community.",
      author: "Priya Sharma",
      role: "Entrepreneur, India"
    }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      'Education': '#A1887F',
      'Healthcare': '#A1887F',
      'Environment': '#A1887F',
      'Animal Welfare': '#A1887F',
      'Emergency Aid': '#A1887F',
      'Social Impact': '#A1887F'
    };
    return colors[category] || '#A1887F';
  };

  return (
    <div style={{
      fontFamily: "'Inter', 'Arial', sans-serif",
      background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%)',
      color: '#2E2E2E',
      overflowX: 'hidden',
      lineHeight: 1.6
    }}>

      {/* Hero Section */}
      <section style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)'
      }}>
        <div style={{
          textAlign: 'center',
          zIndex: 5,
          maxWidth: '900px',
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
            ACTIVE CAMPAIGNS
          </p>
          <h1 style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 900,
            marginBottom: '2rem',
            lineHeight: 1.1,
            letterSpacing: '-2px',
            color: '#2E2E2E'
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #388E3C 0%, #795548 50%, #66BB6A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              DRIVING CHANGE
            </span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #388E3C 0%, #795548 50%, #66BB6A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              TOGETHER
            </span>
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#757575',
            marginBottom: '3rem',
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.7
          }}>
            Join our active campaigns making real impact in communities worldwide. Every contribution brings us closer to meaningful change.
          </p>
        </div>
      </section>

      {/* Featured Campaign */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, #F5F5DC 0%, #FFFFFF 100%)',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }}>
          <div style={{
            padding: '2rem'
          }}>
            <div style={{
              display: 'inline-block',
              background: '#388E3C',
              color: '#FFFFFF',
              padding: '0.8rem 2rem',
              borderRadius: '25px',
              fontWeight: 700,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '2rem',
              boxShadow: '0 8px 25px rgba(56, 142, 60, 0.3)'
            }}>
              FEATURED CAMPAIGN
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              marginBottom: '1.5rem',
              color: '#2E2E2E',
              lineHeight: 1.2
            }}>
              Clean Water for Rural Communities
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#757575',
              marginBottom: '2rem',
              lineHeight: 1.7
            }}>
              Providing access to clean, safe drinking water for remote villages across three continents. Our innovative water purification systems have already transformed 50+ communities.
            </p>
            <div style={{
              background: 'rgba(56, 142, 60, 0.1)',
              borderRadius: '25px',
              height: '12px',
              marginBottom: '1rem',
              overflow: 'hidden'
            }}>
              <div style={{
                background: 'linear-gradient(90deg, #388E3C 0%, #66BB6A 100%)',
                height: '100%',
                borderRadius: '25px',
                width: '73%',
                boxShadow: '0 0 10px rgba(56, 142, 60, 0.3)'
              }}></div>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '2rem',
              fontWeight: 600
            }}>
              <span style={{
                color: '#388E3C',
                fontSize: '1.1rem'
              }}>
                73,00 raised
              </span>
              <span style={{
                color: '#757575'
              }}>
                Goal: 100,000
              </span>
            </div>
          </div>
          <div style={{
            position: 'relative'
          }}>
            <img 
              src="/Image/clearwater1.webp" 
              alt="Clean Water Initiative" 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                objectPosition: 'top',
                borderRadius: '20px',
                boxShadow: '0 25px 50px rgba(121, 85, 72, 0.2)',
                filter: 'saturate(1.1) contrast(1.05)'
              }}
            />
          </div>
        </div>
      </section>

      {/* All Campaigns */}
      <section style={{
        padding: '6rem 2rem',
        maxWidth: '1600px',
        margin: '0 auto'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 900,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            ALL CAMPAIGNS
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#757575',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Explore our diverse range of campaigns addressing critical issues across education, health, environment, and social welfare.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2.5rem',
          marginTop: '3rem'
        }}>
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(121, 85, 72, 0.1)',
                border: '2px solid rgba(56, 142, 60, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              <img 
                src={campaign.image} 
                alt={campaign.title} 
                style={{
                  width: '100%',
                  height: '220px',
                  objectFit: 'cover',
                  objectPosition: 'top'
                }}
              />
              <div style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1
              }}>
                <div style={{
                  display: 'inline-block',
                  background: getCategoryColor(campaign.category),
                  color: '#FFFFFF',
                  padding: '0.5rem 1rem',
                  borderRadius: '15px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: '1rem'
                }}>
                  {campaign.category}
                </div>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  marginBottom: '1rem',
                  color: '#2E2E2E',
                  lineHeight: 1.3
                }}>
                  {campaign.title}
                </h3>
                <p style={{
                  color: '#757575',
                  marginBottom: '1.5rem',
                  lineHeight: 1.6,
                  flexGrow: 1
                }}>
                  {campaign.description}
                </p>
                <div style={{ marginTop: 'auto' }}>
                  <a 
                    href="/getinvolved/donate" 
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                      padding: '1rem 2rem',
                      borderRadius: '25px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      boxShadow: '0 8px 20px rgba(56, 142, 60, 0.3)',
                      width: '100%',
                      justifyContent: 'center'
                    }}
                  >
                    <span>Support Now</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
        color: '#FFFFFF',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 900,
              marginBottom: '1.5rem',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
            }}>
              SUCCESS STORIES
            </h2>
            <p style={{
              fontSize: '1.2rem',
              opacity: 0.9,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Real impact, real people, real change. See how your contributions are transforming lives around the world.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem'
          }}>
            {successStories.map((story, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: '2.5rem',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <p style={{
                  fontSize: '1.1rem',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
                  fontStyle: 'italic'
                }}>
                  "{story.quote}"
                </p>
                <div style={{
                  fontWeight: 700,
                  fontSize: '1rem'
                }}>
                  {story.author}
                </div>
                <div style={{
                  opacity: 0.8,
                  fontSize: '0.9rem',
                  marginTop: '0.5rem'
                }}>
                  {story.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, #FAFAFA 0%, #FFFFFF 100%)',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #388E3C 0%, #795548 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            START YOUR IMPACT TODAY
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#757575',
            marginBottom: '3rem',
            lineHeight: 1.7
          }}>
            Every donation, no matter the size, creates meaningful change. Join thousands of supporters who are building a better world, one campaign at a time.
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a 
              href="/getinvolved/donate" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.3rem 2.5rem',
                background: 'linear-gradient(135deg, #388E3C 0%, #66BB6A 100%)',
                color: '#FFFFFF',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: '0 15px 35px rgba(56, 142, 60, 0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <span>Make a Donation</span>
              <span>♥</span>
            </a>
            <a 
              href="/getinvolved/volunteer" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.3rem 2.5rem',
                background: 'transparent',
                color: '#795548',
                border: '3px solid #795548',
                boxShadow: '0 15px 35px rgba(121, 85, 72, 0.2)',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <span>Start a Campaign</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 1200px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: center !important;
          }

          div[style*="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
            gap: 2rem !important;
          }
        }

        @media (max-width: 768px) {
          section[style*="height: 100vh"] {
            padding: 2rem 1rem !important;
            min-height: 100vh !important;
          }

          div[style*="padding: 0 2rem"] {
            padding: 0 1rem !important;
          }

          section[style*="padding: 6rem 2rem"] {
            padding: 4rem 1.5rem !important;
          }

          div[style*="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }

          div[style*="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }

          div[style*="padding: 2rem"] {
            padding: 1.5rem !important;
          }

          div[style*="padding: 2.5rem"] {
            padding: 2rem !important;
          }

          div[style*="display: flex"][style*="flex-wrap: wrap"] {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1rem !important;
          }

          a[style*="padding: 1.3rem 2.5rem"] {
            width: 100% !important;
            max-width: 300px !important;
            justify-content: center !important;
            padding: 1.2rem 2rem !important;
          }
        }

        @media (max-width: 480px) {
          img[style*="height: 220px"] {
            height: 180px !important;
          }

          div[style*="padding: 2rem"] {
            padding: 1.2rem !important;
          }

          h3[style*="font-size: 1.4rem"] {
            font-size: 1.2rem !important;
          }

          h2[style*="font-size: clamp(2.5rem"] {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Campaigns;