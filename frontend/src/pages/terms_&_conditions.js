import React, { useState, useEffect, useRef } from 'react';

const TermsConditions = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionsRef = useRef({});

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for section animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    Object.values(sectionsRef.current).forEach(section => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const termsData = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms',
      content: (
        <div>
          <p className="mb-4">By accessing and using the Mannati Foundation website, services, or participating in our programs, you accept and agree to be bound by the terms and provision of this agreement.</p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6 rounded-r-lg">
            <h4 className="font-bold text-yellow-800 mb-2">Important Notice</h4>
            <p className="text-yellow-700">If you do not agree to abide by the above, please do not use our services or participate in our programs.</p>
          </div>

          <p>These Terms and Conditions govern your relationship with Mannati Foundation operated by our organization. These Terms apply to all visitors, users, donors, volunteers, and others who access or use our services.</p>
        </div>
      )
    },
    {
      id: 'definitions',
      title: '2. Definitions',
      content: (
        <div>
          <p className="mb-4">For the purposes of these Terms and Conditions:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>"Foundation"</strong> refers to Mannati Foundation, a non-profit organization</li>
            <li><strong>"Services"</strong> refer to the website, programs, and activities offered by the Foundation</li>
            <li><strong>"You"</strong> refers to the individual accessing or using our services</li>
            <li><strong>"Donation"</strong> refers to any monetary or in-kind contribution made to the Foundation</li>
            <li><strong>"Volunteer"</strong> refers to individuals who offer their time and services without monetary compensation</li>
          </ul>
        </div>
      )
    },
    {
      id: 'services',
      title: '3. Use of Services',
      content: (
        <div>
          <p className="mb-4">You may use our services for lawful purposes only. You agree not to use our services:</p>
          <ol className="list-decimal ml-6 space-y-2 mb-6">
            <li>In any way that violates any applicable federal, state, local, or international law or regulation</li>
            <li>To impersonate or attempt to impersonate the Foundation, a Foundation employee, another user, or any other person or entity</li>
            <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of our services</li>
          </ol>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6 rounded-r-lg">
            <h4 className="font-bold text-blue-800 mb-2">Account Security</h4>
            <p className="text-blue-700">You are responsible for safeguarding any passwords or credentials used to access our services and for all activities that occur under your account.</p>
          </div>
        </div>
      )
    },
    {
      id: 'donations',
      title: '4. Donations & Payments',
      content: (
        <div>
          <p className="mb-4">All donations made to Mannati Foundation are voluntary contributions to support our charitable mission.</p>
          
          <h4 className="font-semibold text-lg mb-3">Donation Policy:</h4>
          <ul className="list-disc ml-6 space-y-2 mb-6">
            <li>Donations are generally non-refundable unless required by law</li>
            <li>We reserve the right to refuse or return any donation at our discretion</li>
            <li>Tax receipts will be provided for eligible donations as per applicable laws</li>
            <li>Donated funds will be used to further our charitable mission and programs</li>
          </ul>

          <div className="bg-green-50 border-l-4 border-green-400 p-4 my-6 rounded-r-lg">
            <h4 className="font-bold text-green-800 mb-2">Transparency Commitment</h4>
            <p className="text-green-700">We are committed to using donated funds responsibly and providing regular reports on how donations are utilized to advance our mission.</p>
          </div>
        </div>
      )
    },
    {
      id: 'volunteers',
      title: '5. Volunteer Terms',
      content: (
        <div>
          <p className="mb-4">Volunteers are essential to our mission. By volunteering with us, you agree to:</p>
          
          <ul className="list-disc ml-6 space-y-2 mb-6">
            <li>Attend required orientation and training sessions</li>
            <li>Maintain confidentiality of sensitive information</li>
            <li>Represent the Foundation professionally and ethically</li>
            <li>Follow safety guidelines and procedures</li>
            <li>Respect the communities and individuals we serve</li>
          </ul>

          <p>The Foundation reserves the right to terminate volunteer relationships at any time for any reason that serves the best interests of our organization and mission.</p>
        </div>
      )
    },
    {
      id: 'privacy',
      title: '6. Privacy & Data Protection',
      content: (
        <div>
          <p className="mb-4">Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our services.</p>
          
          <h4 className="font-semibold text-lg mb-3">Data Collection:</h4>
          <ul className="list-disc ml-6 space-y-2 mb-6">
            <li>We collect information you provide directly to us</li>
            <li>We may collect usage information about how you interact with our services</li>
            <li>We use this information to improve our services and fulfill our mission</li>
          </ul>

          <div className="bg-purple-50 border-l-4 border-purple-400 p-4 my-6 rounded-r-lg">
            <h4 className="font-bold text-purple-800 mb-2">Your Rights</h4>
            <p className="text-purple-700">You have the right to access, update, or delete your personal information. Contact us if you wish to exercise these rights.</p>
          </div>
        </div>
      )
    },
    {
      id: 'intellectual',
      title: '7. Intellectual Property Rights',
      content: (
        <div>
          <p className="mb-4">The service and its original content, features, and functionality are and will remain the exclusive property of Mannati Foundation and its licensors.</p>
          <p>Our trademarks, logos, and service marks displayed on the service are the property of the Foundation. You are not permitted to use these without our prior written consent.</p>
        </div>
      )
    },
    {
      id: 'limitation',
      title: '8. Limitation of Liability',
      content: (
        <div>
          <p className="mb-6">To the maximum extent permitted by applicable law, in no event shall Mannati Foundation, its affiliates, agents, directors, employees, suppliers, or licensors be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages.</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-4 my-6 rounded-r-lg">
            <h4 className="font-bold text-red-800 mb-2">Service Availability</h4>
            <p className="text-red-700">We strive to provide continuous service but cannot guarantee that our services will be uninterrupted or error-free.</p>
          </div>
        </div>
      )
    },
    {
      id: 'modifications',
      title: '9. Modifications to Terms',
      content: (
        <div>
          <p className="mb-4">We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.</p>
          <p>By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms.</p>
        </div>
      )
    },
    {
      id: 'contact',
      title: '10. Contact Information',
      content: (
        <div>
          <p className="mb-4">If you have any questions about these Terms and Conditions, please contact us:</p>
          
          <div className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded-r-lg">
            <h4 className="font-bold text-gray-800 mb-2">Get in Touch</h4>
            <div className="text-gray-700 space-y-1">
              <p>Email: legal@mannatifoundation.org</p>
              <p>Phone: +91 9471087724</p>
              <p>Address: Mannati Foundation Office, India</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-green-600 to-yellow-600 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Split Hero Section */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Legal Visual */}
        <div className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 flex items-center justify-center p-4 lg:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/40 via-transparent to-transparent" />
          
          <div className="relative z-10 max-w-md w-full">
            <div className="relative group">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&h=400&fit=crop&crop=center"
                alt="Legal documents and scales of justice"
                className="w-full h-80 sm:h-96 object-cover rounded-3xl border-4 border-yellow-200 shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-size='18' text-anchor='middle' dy='.3em' fill='%236b7280'%3ELegal Documents%3C/text%3E%3C/svg%3E";
                }}
              />
              
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-white/50">
                <h3 className="font-bold text-yellow-800 mb-2">Transparent & Fair</h3>
                <p className="text-sm text-gray-600">Our terms are designed to protect both our foundation and those we serve, ensuring transparency in all our operations.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="relative bg-gradient-to-br from-white via-yellow-50 to-orange-50 flex items-center p-4 lg:p-8">
          <div className="max-w-lg mx-auto">
            <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-6 transform hover:scale-105 transition-transform duration-300">
              Legal Information
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">
                Terms &
              </span>
              <br />
              <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                Conditions
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
              These terms and conditions outline the rules and regulations for the use of Mannati Foundation's services, website, and programs. By accessing our services, you agree to these terms.
            </p>
            
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <div className="font-semibold text-yellow-800">
                Last Updated: January 2025
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-2xl p-6 sm:p-8 lg:p-12">
            
            {/* Terms Sections */}
            <div className="space-y-12">
              {termsData.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  ref={el => sectionsRef.current[section.id] = el}
                  className={`
                    scroll-mt-8 transition-all duration-700 ease-out
                    ${visibleSections.has(section.id) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                    }
                  `}
                >
                  <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6 pb-3 border-b-2 border-gray-100">
                    {section.title}
                  </h2>
                  
                  <div className="text-gray-700 leading-relaxed space-y-4">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`
          fixed bottom-6 right-6 w-12 h-12 bg-green-600 hover:bg-green-700 
          text-white rounded-full shadow-2xl hover:shadow-green-500/40
          flex items-center justify-center transition-all duration-300
          hover:scale-110 z-40
          ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Demo Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Interactive Terms & Conditions Features
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-green-600">Page Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Split hero section with visual appeal</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Progress bar showing reading progress</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Smooth scroll animations on section reveals</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Back to top button with smart visibility</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-orange-600">Design Elements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Color-coded highlight boxes for important info</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Responsive layout adapting to all screen sizes</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Gradient text effects and modern typography</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span>Interactive hover effects and transitions</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-orange-50 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">Legal Content Highlights:</h4>
              <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                <div>✓ Comprehensive terms for all services</div>
                <div>✓ Clear donation and volunteer policies</div>
                <div>✓ Privacy and data protection guidelines</div>
                <div>✓ Contact information for legal inquiries</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;