import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error("Failed");

    alert("Message saved successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  } catch (err) {
    alert("Error saving message");
  }
};


  return (
    <div style={{
      fontFamily: "'Segoe UI', 'Arial', sans-serif",
      background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%)',
      color: '#2E2E2E',
      lineHeight: 1.6,
      overflowX: 'hidden'
    }}>

      {/* Header Section */}
      <section style={{
        background: 'linear-gradient(135deg, #388E3C 0%, #2E7D32 100%)',
        padding: '6rem 2rem 4rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 900,
            color: '#FFFFFF',
            marginBottom: '1rem',
            letterSpacing: '2px',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Contact Us
          </h1>
          <p style={{
            fontSize: '1.3rem',
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: '2rem',
            fontWeight: 300
          }}>
            Get in touch with Mannati Foundation - Together we can make a difference
          </p>
        </div>
      </section>

      {/* Main Contact Container */}
      <div style={{
        maxWidth: '1400px',
        margin: '-2rem auto 0',
        padding: '0 2rem 4rem',
        position: 'relative',
        zIndex: 3
      }}>
        
        {/* Contact Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          
          {/* Contact Form Section */}
          <div style={{
            background: '#FFFFFF',
            padding: '3rem',
            borderRadius: '25px',
            boxShadow: '0 20px 60px rgba(56, 142, 60, 0.1)',
            border: '2px solid rgba(56, 142, 60, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #388E3C, #795548, #388E3C)'
            }}></div>
            
            <h2 style={{
              fontSize: '2.2rem',
              color: '#388E3C',
              marginBottom: '1rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              📧 Send us a Message
            </h2>
            
            <p style={{
              color: '#757575',
              marginBottom: '2rem',
              fontSize: '1.1rem',
              lineHeight: 1.7
            }}>
              We'd love to hear from you! Whether you want to volunteer, donate, or learn more about our mission, don't hesitate to reach out.
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              <div style={{ marginBottom: '8px' }}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '98%',
                    height: '50px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '8px' }}>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '98%',
                    height: '50px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '8px' }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '98%',
                    height: '50px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '8px' }}>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={{
                    width: '98%',
                    height: '50px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '8px' }}>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    height: '55px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none'
                  }}
                >
                  <option value="">Select Subject</option>
                  <option value="volunteer">Volunteer Opportunities</option>
                  <option value="donation">Donation Inquiry</option>
                  <option value="partnership">Partnership</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Support Request</option>
                </select>
              </div>

              <div style={{ marginBottom: '8px' }}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '98%',
                    height: '200px',
                    padding: '12px',
                    border: '2px solid rgba(56, 142, 60, 0.2)',
                    borderRadius: '15px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#FFFFFF',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                onClick={handleSubmit}
                style={{
                  marginTop: '10px',
                  height: '55px',
                  padding: '14px',
                  background: 'linear-gradient(135deg, #388E3C 0%, #2E7D32 100%)',
                  border: 'none',
                  borderRadius: '25px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  width: '100%',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                Send Message
              </button>
            </div>
          </div>

          {/* Contact Info Section */}
          <div style={{
            background: '#FFFFFF',
            padding: '3rem',
            borderRadius: '25px',
            boxShadow: '0 20px 60px rgba(56, 142, 60, 0.1)',
            border: '2px solid rgba(121, 85, 72, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #795548, #388E3C, #795548)'
            }}></div>

            <h2 style={{
              fontSize: '2.2rem',
              color: '#388E3C',
              marginBottom: '1rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              📍 Get in Touch
            </h2>
            
            <p style={{
              color: '#757575',
              marginBottom: '2rem',
              fontSize: '1.1rem',
              lineHeight: 1.7
            }}>
              Find us through multiple channels. We're here to help and answer any questions you might have.
            </p>

            {/* Contact Items */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              padding: '1.5rem',
              background: 'rgba(56, 142, 60, 0.05)',
              borderRadius: '15px'
            }}>
              <div style={{
                fontSize: '2rem',
                color: '#388E3C',
                background: '#FFFFFF',
                padding: '1rem',
                borderRadius: '50%',
                boxShadow: '0 5px 15px rgba(56, 142, 60, 0.1)',
                minWidth: '60px',
                textAlign: 'center'
              }}>
                📍
              </div>
              <div>
                <h3 style={{
                  color: '#2E7D32',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  fontWeight: 700
                }}>
                  Our Address
                </h3>
                <p style={{
                  color: '#2E2E2E',
                  fontSize: '1rem',
                  lineHeight: 1.6
                }}>
                  Bhootnath Rd, behind Blue Diamond Hospital,<br />
                  Kriti Nagar, Agamkuan, Vijay Nagar, Patna, Bihar 800026<br />
                  India
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              padding: '1.5rem',
              background: 'rgba(56, 142, 60, 0.05)',
              borderRadius: '15px'
            }}>
              <div style={{
                fontSize: '2rem',
                color: '#388E3C',
                background: '#FFFFFF',
                padding: '1rem',
                borderRadius: '50%',
                boxShadow: '0 5px 15px rgba(56, 142, 60, 0.1)',
                minWidth: '60px',
                textAlign: 'center'
              }}>
                📞
              </div>
              <div>
                <h3 style={{
                  color: '#2E7D32',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  fontWeight: 700
                }}>
                  Phone Numbers
                </h3>
                <p style={{
                  color: '#2E2E2E',
                  fontSize: '1rem',
                  lineHeight: 1.6
                }}>
                  Main: <a href="tel:+919471087724" style={{ color: '#795548', textDecoration: 'none', fontWeight: 600 }}>+91-9471087724</a><br />
                  Emergency: <a href="tel:+919471087724" style={{ color: '#795548', textDecoration: 'none', fontWeight: 600 }}>+91-9471087724</a>
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              padding: '1.5rem',
              background: 'rgba(56, 142, 60, 0.05)',
              borderRadius: '15px'
            }}>
              <div style={{
                fontSize: '2rem',
                color: '#388E3C',
                background: '#FFFFFF',
                padding: '1rem',
                borderRadius: '50%',
                boxShadow: '0 5px 15px rgba(56, 142, 60, 0.1)',
                minWidth: '60px',
                textAlign: 'center'
              }}>
                ✉
              </div>
              <div>
                <h3 style={{
                  color: '#2E7D32',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  fontWeight: 700
                }}>
                  Email Addresses
                </h3>
                <p style={{
                  color: '#2E2E2E',
                  fontSize: '1rem',
                  lineHeight: 1.6
                }}>
                  General: <a href="mailto:support@mannatifoundation.org" style={{ color: '#795548', textDecoration: 'none', fontWeight: 600 }}>support@mannatifoundation.org</a><br />
                  Donations: <a href="mailto:support@mannatifoundation.org" style={{ color: '#795548', textDecoration: 'none', fontWeight: 600 }}>support@mannatifoundation.org</a>
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              padding: '1.5rem',
              background: 'rgba(56, 142, 60, 0.05)',
              borderRadius: '15px'
            }}>
              <div style={{
                fontSize: '2rem',
                color: '#388E3C',
                background: '#FFFFFF',
                padding: '1rem',
                borderRadius: '50%',
                boxShadow: '0 5px 15px rgba(56, 142, 60, 0.1)',
                minWidth: '60px',
                textAlign: 'center'
              }}>
                🕒
              </div>
              <div>
                <h3 style={{
                  color: '#2E7D32',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  fontWeight: 700
                }}>
                  Working Hours
                </h3>
                <p style={{
                  color: '#2E2E2E',
                  fontSize: '1rem',
                  lineHeight: 1.6
                }}>
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:30 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div style={{
          background: '#FFFFFF',
          padding: '3rem',
          borderRadius: '25px',
          boxShadow: '0 20px 60px rgba(56, 142, 60, 0.1)',
          border: '2px solid rgba(56, 142, 60, 0.1)',
          marginBottom: '4rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #388E3C, #795548, #388E3C)'
          }}></div>

          <h2 style={{
            fontSize: '2.2rem',
            color: '#388E3C',
            marginBottom: '1rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            🗺 Find Our Location
          </h2>
          
          <p style={{
            color: '#757575',
            marginBottom: '2rem',
            fontSize: '1.1rem',
            lineHeight: 1.7
          }}>
            Visit us at our headquarters in the heart of Patna. We're easily accessible by public transport and have parking available.
          </p>

          <div style={{
            position: 'relative',
            width: '100%',
            height: '450px',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(56, 142, 60, 0.2)',
            marginTop: '2rem'
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.4928078859075!2d85.17006377500074!3d25.588535677461042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5936baf58743%3A0x15682aa08153abdb!2sMetConnect%20Infotech%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1755844265504!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 'none',
                borderRadius: '20px'
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mannati Foundation Location"
            />
          </div>
        </div>

        {/* Social Media Section */}
        <div style={{
          textAlign: 'center',
          marginTop: '3rem',
          padding: '3rem',
          background: 'linear-gradient(135deg, rgba(56, 142, 60, 0.05) 0%, rgba(121, 85, 72, 0.05) 100%)',
          borderRadius: '25px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            color: '#388E3C',
            marginBottom: '1.5rem',
            fontWeight: 800
          }}>
            Connect With Us
          </h2>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            {[
              { name: 'Facebook', icon: '📘' },
              { name: 'Twitter', icon: '🐦' },
              { name: 'Instagram', icon: '📷' },
              { name: 'LinkedIn', icon: '💼' },
              { name: 'YouTube', icon: '📺' }
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2rem',
                  background: '#FFFFFF',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  color: '#2E2E2E',
                  fontWeight: 600,
                  boxShadow: '0 5px 15px rgba(56, 142, 60, 0.1)',
                  cursor: 'pointer'
                }}
              >
                <span>{social.icon}</span>
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }

        @media (max-width: 768px) {
          section[style*="padding: 6rem 2rem 4rem"] {
            padding: 4rem 1rem 3rem !important;
          }
          
          h1 {
            font-size: 2.5rem !important;
          }
          
          div[style*="padding: 3rem"] {
            padding: 2rem !important;
          }
        }

        @media (max-width: 480px) {
          div[style*="flex-wrap: wrap"] {
            flex-direction: column !important;
            align-items: center !important;
          }
          
          a[style*="gap: 0.8rem"] {
            width: 100% !important;
            max-width: 250px !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;