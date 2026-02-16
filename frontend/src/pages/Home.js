import React, { useState, useEffect } from 'react';

const MannatiFoundation = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const slideItems = [
    { image: '/Image/homeeducation.webp', title: 'Education for All', text: 'Providing quality education to underprivileged children' },
    { image: '/Image/homehealrhcare.jpg', title: 'Healthcare Access', text: 'Medical camps and health awareness programs' },
    { image: '/Image/homefood.jpg', title: 'Food Security', text: 'Community kitchens feeding those in need' },
    { image: '/Image/plant4.webp', title: 'Environmental Care', text: 'Tree plantation and waste management initiatives' },
    { image: '/Image/education1.webp', title: 'Skill Development', text: 'Empowering communities through vocational training' },
    { image: '/Image/women.png', title: 'Women Empowerment', text: 'Supporting women\'s rights and opportunities' },
  ];

  const workCards = [
    {
      icon: '📚',
      title: 'EDUCATION & LITERACY',
      description: 'We believe education transforms lives. Through literacy programs, scholarships, and skill development, we empower children and adults with knowledge, opening doors to brighter opportunities.'
    },
    {
      icon: '🌍',
      title: 'CIVIC ISSUES',
      description: 'We actively address civic challenges by promoting cleanliness, awareness, and community participation. Our efforts focus on building safer, healthier, and more responsible neighborhoods for all citizens.'
    },
    {
      icon: '🌱',
      title: 'ENVIRONMENT & FORESTS',
      description: 'Our foundation promotes sustainability through tree plantations, waste management, and awareness drives. We work to protect forests, conserve biodiversity, and encourage eco-friendly practices for a greener planet.'
    },
    {
      icon: '🏥',
      title: 'HEALTH & FAMILY WELFARE',
      description: 'Ensuring better healthcare access, maternal and child welfare, nutrition support, and awareness programs to strengthen families, improve lifestyles, and build healthier, empowered communities.'
    },
    {
      icon: '🐾',
      title: 'ANIMAL WELFARE',
      description: 'We are committed to animal protection by rescuing, feeding, and providing medical aid to stray and abandoned animals. We also spread awareness about kindness towards all living beings.'
    },
    {
      icon: '👷',
      title: 'LABOUR & EMPLOYMENT',
      description: 'We support workers by promoting fair wages, safe workplaces, and skill development programs. Our initiatives create sustainable employment opportunities and empower individuals to achieve financial independence.'
    }
  ];

  const goals = [
    {
      icon: '🎓',
      title: 'Education Access',
      description: 'Establish 50 learning centers and provide education to 10,000+ children by 2025, ensuring no child is left behind due to financial constraints.'
    },
    {
      icon: '🍽️',
      title: 'Food Security',
      description: 'Eliminate hunger in target communities by providing nutritious meals to 15,000+ people daily through community kitchens.'
    },
    {
      icon: '💪',
      title: 'Women Empowerment',
      description: 'Empower 5,000+ women through skill development, financial literacy, and entrepreneurship programs to achieve economic independence.'
    },
    {
      icon: '🌱',
      title: 'Environmental Impact',
      description: 'Plant 100,000+ trees and implement sustainable practices in 200+ communities to combat climate change and environmental degradation.'
    },
    {
      icon: '🤝',
      title: 'Community Building',
      description: 'Build self-sustaining communities by training 1,000+ local leaders and establishing community-driven development programs.'
    },
    {
      icon: '🐾',
      title: 'Rescue Dog',
      description: 'Provide daily nutritious meals to 200+ stray dogs through community feeding programs to fight hunger.'
    }
  ];

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="font-sans bg-white text-gray-800 overflow-x-hidden">
      {/* Hero Section - Updated with more visible images */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-yellow-50/30 to-white pt-20 md:pt-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-amber-50/50"></div>
        </div>

        {/* Geometric Elements */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute w-32 h-32 top-32 left-10 border-2 border-green-300/40 rounded-full"></div>
          <div className="absolute w-24 h-24 top-52 right-16 border-2 border-amber-300/40 rounded-full"></div>
          <div className="absolute w-20 h-20 bottom-40 left-20 border-2 border-green-300/40 rounded-full"></div>
          <div className="absolute w-16 h-16 top-40 right-32 border-2 border-amber-300/40 rounded-full"></div>
        </div>

        {/* Background Images - More Visible */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute w-80 h-56 top-20 left-4 rounded-3xl overflow-hidden opacity-30 border-4 border-green-200/50 shadow-2xl transform -rotate-12 hover:opacity-40 transition-all duration-500">
            <img 
              src="/Image/homedog2.webp" 
              alt="Education Program" 
              className="w-full h-full object-cover filter saturate-110 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent"></div>
          </div>
          
          <div className="absolute w-72 h-48 bottom-24 right-8 rounded-3xl overflow-hidden opacity-30 border-4 border-amber-200/50 shadow-2xl transform rotate-12 hover:opacity-40 transition-all duration-500">
            <img 
              src="/Image/homefood1.jpg" 
              alt="Community Support" 
              className="w-full h-full object-cover filter saturate-110 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent"></div>
          </div>

          <div className="absolute w-64 h-44 top-1/2 right-4 rounded-3xl overflow-hidden opacity-25 border-4 border-green-200/50 shadow-2xl transform -rotate-6 hover:opacity-35 transition-all duration-500">
            <img 
              src="/Image/homeeducation.webp" 
              alt="Healthcare Program" 
              className="w-full h-full object-cover filter saturate-110 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent"></div>
          </div>

          <div className="absolute w-60 h-40 bottom-1/3 left-8 rounded-3xl overflow-hidden opacity-25 border-4 border-amber-200/50 shadow-2xl transform rotate-8 hover:opacity-35 transition-all duration-500">
            <img 
              src="/Image/plant4.webp" 
              alt="Environmental Care" 
              className="w-full h-full object-cover filter saturate-110 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent"></div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none z-15">
          <div className="absolute top-32 right-24 w-12 h-12 bg-gradient-to-r from-green-400 to-green-300 rounded-full opacity-60 animate-bounce shadow-lg"></div>
          <div className="absolute bottom-48 left-32 w-8 h-8 bg-gradient-to-r from-amber-400 to-amber-300 rounded-full opacity-60 animate-pulse shadow-lg"></div>
          <div className="absolute top-1/2 left-16 w-10 h-10 bg-gradient-to-r from-green-300 to-amber-300 rounded-full opacity-60 animate-bounce delay-1000 shadow-lg"></div>
        </div>

        {/* Hero Content */}
        <div className="text-center z-20 max-w-5xl px-8 py-16">
          <h2 className="text-lg font-semibold text-green-600 mb-6 tracking-wide uppercase">MANNATI FOUNDATION</h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-gray-900">
            <span className="bg-gradient-to-r from-green-600 via-gray-800 to-green-600 bg-clip-text text-transparent">
              BUILDING HOPE
            </span>
            <br />
            <span className="text-gray-800">CHANGING LIVES</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Our foundation is dedicated to empowering communities, supporting education, healthcare, and spreading kindness where it's needed most.
          </p>
          <div className="flex gap-4 sm:gap-6 justify-center flex-wrap">
            <a 
              href="/getinvolved/donate" 
              className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white rounded-full font-semibold text-sm sm:text-base uppercase tracking-wide transition-all duration-300 hover:bg-green-700 hover:shadow-lg transform hover:scale-105"
            >
              <span>Donate for Cause</span>
              <span>→</span>
            </a>
            <button 
              onClick={() => window.location.href = '/getinvolved/volunteer'}
              className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white text-green-600 border-2 border-green-600 rounded-full font-semibold text-sm sm:text-base uppercase tracking-wide transition-all duration-300 hover:bg-green-600 hover:text-white hover:shadow-lg transform hover:scale-105"
            >
              <span>Join as a Volunteer</span>
              <span>↗</span>
            </button>
          </div>
        </div>

        {/* Subtle Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/10 z-19"></div>
      </section>

      {/* Sliding Images Section */}
      <section className="py-24 bg-gradient-to-br from-yellow-100 to-white overflow-hidden relative">
        <div className="absolute inset-0 bg-radial-gradient opacity-30"></div>
        <div className="relative z-20">
          <div className="text-center mb-16 max-w-4xl mx-auto px-8">
            <div className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              OUR IMPACT
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-600 to-amber-700 bg-clip-text text-transparent leading-tight">
              See Our Work in Action
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Witness the transformative power of community support through our ongoing projects and initiatives that are making real differences in people's lives.
            </p>
          </div>

          <div className="h-80 sm:h-96 relative overflow-hidden rounded-3xl shadow-2xl mx-4 sm:mx-8 border-2 sm:border-3 border-yellow-200">
            <div className="flex animate-slide-infinite w-full">
              {[...slideItems, ...slideItems].map((item, index) => (
                <div key={index} className="min-w-64 sm:min-w-72 h-80 sm:h-96 mr-4 sm:mr-5 rounded-2xl overflow-hidden relative shadow-xl border-2 sm:border-3 border-yellow-200 transition-all duration-300 hover:scale-105 hover:border-green-400">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter saturate-110 contrast-105 transition-all duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 sm:p-8 text-white transform translate-y-full transition-transform duration-300 hover:translate-y-0">
                    <div className="text-lg sm:text-xl font-bold mb-2">{item.title}</div>
                    <div className="text-sm opacity-90">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-8 bg-gradient-to-br from-white to-yellow-50 relative">
        <div className="absolute inset-0 bg-radial-gradient opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-20">
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block bg-amber-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 sm:mb-10 shadow-lg">
              OUR MISSION
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 bg-gradient-to-r from-green-600 to-amber-700 bg-clip-text text-transparent leading-tight">
              Transforming Lives Through Compassion
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We are committed to creating sustainable change by addressing the fundamental needs of education, healthcare, and community empowerment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24 items-center mt-16 sm:mt-20">
            <div className="max-w-2xl">
              <p className="text-xl sm:text-2xl text-gray-800 leading-relaxed mb-8 sm:mb-10 font-medium">
                Our mission is to bridge the gap between privilege and need, creating pathways for underserved communities to access education, healthcare, and opportunities for growth.
              </p>

              <ul className="space-y-4 sm:space-y-6 mb-10 sm:mb-12">
                {[
                  'Provide quality education to children who lack access to proper schooling facilities',
                  'Deliver healthcare services and medical support to remote and underserved areas',
                  'Ensure food security through community kitchens and nutrition programs',
                  'Empower women and marginalized groups through skill development initiatives',
                  'Promote environmental conservation and sustainable living practices',
                  'Build resilient communities that can thrive independently'
                ].map((point, index) => (
                  <li key={index} className="flex items-start text-base sm:text-lg text-gray-600 leading-relaxed">
                    <span className="text-xl sm:text-2xl mr-3 sm:mr-4 flex-shrink-0">🌱</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a 
                href="/about" 
                className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-2"
              >
                Learn More About Our Mission
              </a>
            </div>

            <div className="relative">
              <div className="relative h-[500px] sm:h-[600px] w-full max-w-lg mx-auto">
                <img 
                  src="/Image/homedog2.webp" 
                  alt="Community Program" 
                  className="absolute w-72 sm:w-80 h-56 sm:h-64 top-0 left-0 rounded-3xl shadow-2xl transition-all duration-300 filter saturate-110 contrast-105 border-4 border-green-300 transform -rotate-3 z-30 hover:scale-105"
                />
                <img 
                  src="/Image/homefood2.jpeg" 
                  alt="Healthcare Initiative" 
                  className="absolute w-64 sm:w-72 h-48 sm:h-56 bottom-20 right-5 rounded-3xl shadow-2xl transition-all duration-300 filter saturate-110 contrast-105 border-4 border-amber-300 transform rotate-5 z-20 hover:scale-105"
                />
                <img 
                  src="/Image/homeplant1.jpg" 
                  alt="Education Program" 
                  className="absolute w-56 sm:w-64 h-40 sm:h-48 bottom-0 left-12 rounded-3xl shadow-2xl transition-all duration-300 filter saturate-110 contrast-105 border-4 border-green-600 transform -rotate-2 z-10 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Goals Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-8 bg-gradient-to-br from-yellow-100 to-white relative">
        <div className="absolute inset-0 bg-radial-gradient opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-20">
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block bg-green-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 sm:mb-10 shadow-lg">
              OUR GOALS
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 bg-gradient-to-r from-amber-700 to-green-600 bg-clip-text text-transparent leading-tight">
              Building a Better Tomorrow
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our strategic goals focus on creating lasting impact through sustainable programs that address the root causes of inequality and empower communities to thrive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mt-16 sm:mt-20">
            {goals.map((goal, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 border-2 border-yellow-200 relative overflow-hidden shadow-lg hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:border-green-600 group">
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-green-100/20 to-transparent transition-all duration-700 group-hover:left-full"></div>
                <span className="text-5xl sm:text-6xl mb-6 sm:mb-8 block drop-shadow-lg">{goal.icon}</span>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-4 sm:mb-6 text-green-600 uppercase tracking-wide">{goal.title}</h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg mb-6 sm:mb-8">{goal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24 items-center">
            <div className="relative transition-all duration-500 hover:scale-105 order-2 lg:order-1">
              <div className="relative h-[400px] sm:h-[520px] w-full max-w-lg mx-auto">
                <div className="absolute w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-gradient-to-r from-green-100/20 via-amber-100/15 to-transparent rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 blur-3xl animate-pulse"></div>
                <img 
                  src="/Image/homefood.jpg" 
                  alt="Music Education" 
                  className="absolute w-72 sm:w-80 h-52 sm:h-60 top-0 left-0 rounded-3xl shadow-2xl z-30 opacity-100 border-4 border-amber-300 transform -rotate-6 transition-all duration-300 hover:scale-105 hover:shadow-3xl"
                />
                <img 
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop" 
                  alt="Students Learning" 
                  className="absolute w-64 sm:w-72 h-44 sm:h-52 bottom-15 right-7 rounded-3xl shadow-2xl z-20 opacity-100 border-4 border-green-300 transform rotate-7 transition-all duration-300 hover:scale-105 hover:shadow-3xl"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-block bg-amber-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-6 sm:mb-8 shadow-lg">
                INTRODUCTION ↑
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 text-gray-800 leading-tight">QUICK INTRO</h2>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                We are a non-profit organization devoted to creating meaningful change by providing education, healthcare, food, and empowerment opportunities to underserved communities. Our mission is rooted in compassion and equality, ensuring that every individual, regardless of background, has access to the resources needed to live with dignity. We work tirelessly to break cycles of poverty, promote self-reliance, and build stronger, more inclusive communities. Through collective action, awareness, and sustainable programs, we aim to transform lives, inspire hope, and create a future where everyone has an equal chance to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-8 bg-gradient-to-br from-white to-yellow-100 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block bg-amber-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 sm:mb-10 shadow-lg">
              OUR WORK ↓
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 bg-gradient-to-r from-green-600 to-amber-700 bg-clip-text text-transparent leading-tight">
              OUR IMPACT AREAS
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We focus on creating sustainable solutions that address the root causes of inequality 
              and empower communities to build their own futures through comprehensive, earth-conscious programs 
              that honor both humanity and nature.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mt-16 sm:mt-20">
            {workCards.map((card, index) => (
              <div key={index} className="bg-white rounded-3xl p-10 sm:p-14 text-center transition-all duration-300 border-2 border-green-100/50 relative overflow-hidden shadow-lg hover:-translate-y-3 hover:scale-105 hover:shadow-2xl hover:border-green-600 group">
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-amber-100/20 to-transparent transition-all duration-700 group-hover:left-full"></div>
                <span className="text-5xl sm:text-6xl mb-8 sm:mb-10 block drop-shadow-lg animate-bounce">{card.icon}</span>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-4 sm:mb-6 text-green-600 uppercase tracking-wide">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed text-base sm:text-lg">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moving Forward Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-8 bg-gradient-to-br from-yellow-50 to-white text-center relative">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block bg-amber-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 sm:mb-10 shadow-lg">
            MOVING FORWARD ↓
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-10 sm:mb-14 bg-gradient-to-r from-green-600 to-amber-700 bg-clip-text text-transparent leading-tight">
            JOIN OUR MISSION
          </h2>
        </div>
        <a 
          href="/getinvolved/volunteer" 
          className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-12 sm:px-16 py-4 sm:py-6 rounded-full font-bold text-lg sm:text-xl uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
        >
          GET INVOLVED TODAY
        </a>
      </section>

      <style jsx>{`
        @keyframes slide-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-256px * 6 - 96px)); }
        }
        
        @media (min-width: 640px) {
          @keyframes slide-infinite {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-288px * 6 - 120px)); }
          }
        }
        
        .animate-slide-infinite {
          animation: slide-infinite 25s linear infinite;
        }
        
        .bg-radial-gradient {
          background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
        }
      `}</style>
    </div>
  );
};

export default MannatiFoundation;