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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'eefb3943-444c-4617-9574-2df6f8d387e0',
          email: email,
          name: 'Newsletter Subscriber',
          message: 'A new user subscribed to the newsletter.'
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setEmail('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 3000);
    }
  };

  const handleWhatsAppClick = () => {
    const whatsappNumber = '919471087724';
    const message = 'Hello! I would like to know more about Mannati Foundation.';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  const socialLinks = [
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      url: 'https://www.instagram.com/mannati_foundation/',
      gradient: 'from-purple-500 via-red-500 to-yellow-500',
      hoverColor: 'hover:shadow-purple-500/30'
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin-in',
      url: 'https://www.linkedin.com/in/mannati-foundation-b97108381/',
      gradient: 'from-blue-600 to-blue-700',
      hoverColor: 'hover:shadow-blue-500/30'
    },
    {
      name: 'Facebook',
      icon: 'fab fa-facebook-f',
      url: '#',
      gradient: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:shadow-blue-500/30'
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      url: '#',
      gradient: 'from-sky-400 to-sky-500',
      hoverColor: 'hover:shadow-sky-500/30'
    },
    {
      name: 'YouTube',
      icon: 'fab fa-youtube',
      url: '#',
      gradient: 'from-red-500 to-red-600',
      hoverColor: 'hover:shadow-red-500/30'
    }
  ];

  const footerLinks = {
    aboutUs: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Vision', href: '/about/vision' },
      { name: 'Mission', href: '/about/mission' },
      { name: 'Inspiration Behind Mannati Foundation', href: '/about/history' },
      { name: 'Donation FAQs', href: '/getinvolved/donate' },
      { name: "Term's and Conditions", href: '/terms' }
    ],
    ourWork: [
      { name: 'Civic Issues', href: '/ourwork/civic-issues' },
      { name: 'Education & Literacy', href: '/ourwork/education' },
      { name: 'Environment & Forests', href: '/ourwork/environment' },
      { name: 'Health and Family Welfare', href: '/ourwork/health-family' },
      { name: 'Animal Welfare', href: '/ourwork/animal-welfare' }
    ]
  };

  return (
    <>
      {/* Include Font Awesome for icons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      
      <footer className="bg-gradient-to-br from-yellow-50 to-white text-gray-800 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute w-72 h-72 top-20 -left-20 bg-gradient-to-br from-green-200/30 to-amber-200/30 rounded-full blur-3xl"></div>
          <div className="absolute w-96 h-96 bottom-20 -right-24 bg-gradient-to-br from-amber-200/30 to-green-200/30 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block bg-gradient-to-r from-green-600 to-amber-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-xl">
              CONNECT WITH US
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-green-600 to-amber-700 bg-clip-text text-transparent leading-tight">
              MANNATI FOUNDATION
            </h2>
          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            
            {/* About Section - Takes full width on mobile, spans 2 columns on larger screens */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-8">
                  The Mannati Foundation is a non-profit organization committed to uplifting underprivileged 
                  communities by addressing key areas of development such as education, environment, civic issues, 
                  health, and animal welfare. Our mission is to create lasting change by empowering individuals, 
                  protecting nature, promoting social responsibility, improving healthcare access, and ensuring 
                  the well-being of animals.
                </p>
              </div>

              {/* Social Media Icons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className={`
                      group relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl
                      bg-white/70 backdrop-blur-sm border border-white/40
                      flex items-center justify-center
                      transition-all duration-500 ease-out
                      hover:-translate-y-3 hover:rotate-6 hover:scale-110
                      hover:shadow-2xl ${social.hoverColor}
                      hover:bg-gradient-to-br ${social.gradient}
                    `}
                    aria-label={social.name}
                  >
                    <i className={`${social.icon} text-xl sm:text-2xl text-gray-700 group-hover:text-white transition-colors duration-300`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* About Us Links */}
            <div className="text-center lg:text-left">
              <h3 className="text-lg sm:text-xl font-extrabold text-green-600 uppercase tracking-wide mb-6">
                About Us
              </h3>
              <ul className="space-y-3">
                {footerLinks.aboutUs.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm sm:text-base text-gray-600 hover:text-green-600 transition-all duration-300 block py-1 hover:translate-x-2 hover:font-semibold"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Work Links */}
            <div className="text-center lg:text-left">
              <h3 className="text-lg sm:text-xl font-extrabold text-green-600 uppercase tracking-wide mb-6">
                Our Work
              </h3>
              <ul className="space-y-3">
                {footerLinks.ourWork.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm sm:text-base text-gray-600 hover:text-green-600 transition-all duration-300 block py-1 hover:translate-x-2 hover:font-semibold"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter and Contact */}
            <div className="text-center lg:text-left">
              {/* Donate Section */}
              <div className="mb-8">
                <h3 className="text-lg sm:text-xl font-extrabold text-green-600 uppercase tracking-wide mb-6">
                  Donate
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="/getinvolved/donate"
                      className="text-sm sm:text-base text-gray-600 hover:text-green-600 transition-all duration-300 block py-1 hover:translate-x-2 hover:font-semibold"
                    >
                      Online donations
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Section */}
              <div className="mb-8">
                <h3 className="text-lg sm:text-xl font-extrabold text-green-600 uppercase tracking-wide mb-6">
                  Get In Touch
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="/contact"
                      className="text-sm sm:text-base text-gray-600 hover:text-green-600 transition-all duration-300 block py-1 hover:translate-x-2 hover:font-semibold"
                    >
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>

              {/* Newsletter Subscription */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-green-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <h3 className="text-lg font-extrabold text-green-600 uppercase tracking-wide mb-4">
                  Subscribe E-newsletter
                </h3>
                <div className="space-y-4">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address"
                      className="w-full px-5 py-3 text-sm bg-gradient-to-r from-gray-50 to-white border-2 border-green-200 rounded-2xl 
                               focus:outline-none focus:ring-4 focus:ring-green-200/50 focus:border-green-400
                               transition-all duration-300 hover:border-green-300"
                    />
                  </div>
                  <button
                    onClick={handleNewsletterSubmit}
                    disabled={isSubmitting}
                    className={`
                      w-full py-3 px-6 text-sm font-bold uppercase tracking-wide
                      bg-gradient-to-r from-green-600 to-green-400 text-white border-none rounded-2xl cursor-pointer
                      transition-all duration-300 shadow-lg
                      ${isSubmitting 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:from-amber-600 hover:to-amber-400 hover:shadow-xl hover:scale-105 hover:-translate-y-1'
                      }
                    `}
                  >
                    {isSubmitting ? 'Submitting...' : 'Subscribe Now'}
                  </button>
                  
                  {/* Status Messages */}
                  {submitStatus === 'success' && (
                    <p className="text-green-600 text-sm text-center font-semibold">
                      Successfully subscribed! 🎉
                    </p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-red-600 text-sm text-center font-semibold">
                      Subscription failed. Please try again.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="relative">
          {/* Decorative Wave */}
          <div className="bg-gradient-to-r from-green-500 via-amber-500 to-green-500 h-2"></div>

          {/* Copyright Section */}
          <div className="bg-gradient-to-r from-green-600 to-amber-700 py-6 px-4 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center">
                <p className="text-white text-sm sm:text-base font-semibold">
                  Copyright ©2025 All Rights Reserved | Mannati Foundation
                </p>
                <p className="text-white/80 text-xs sm:text-sm mt-2">
                  Building Hope • Changing Lives • Creating Impact
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Floating Button */}
        <button
          onClick={handleWhatsAppClick}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50
                   w-14 h-14 sm:w-16 sm:h-16 
                   bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500
                   rounded-2xl shadow-2xl hover:shadow-green-500/50
                   flex items-center justify-center
                   transition-all duration-300 hover:scale-110 hover:-translate-y-2
                   group border-2 border-white/20"
          aria-label="Chat with us on WhatsApp"
        >
          <i className="fab fa-whatsapp text-white text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-200"></i>
          <div className="absolute -top-12 -left-6 bg-gray-800 text-white px-3 py-1 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Chat with us!
          </div>
        </button>
      </footer>
    </>
  );
};

export default Footer;