import React, { useState, useEffect } from 'react';

const MissionPage = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ students: 0, camps: 0, teachers: 0, communities: 0 });

  const stats = [
    { key: 'students', label: 'Students Supported', target: 100 },
    { key: 'camps', label: 'Healthcare Camps', target: 5 },
    { key: 'teachers', label: 'Teachers Trained', target: 20 },
    { key: 'communities', label: 'Communities Reached', target: 10 }
  ];

  const values = [
    {
      icon: '🤝',
      title: 'Empowering Communities',
      description: 'By providing access to education, vocational training, and livelihood opportunities, we aim to help individuals become self-reliant and confident contributors to society.'
    },
    {
      icon: '🎓',
      title: 'Quality Education for All',
      description: 'Every child deserves the right to learn. We support initiatives that ensure children, especially from underprivileged backgrounds, receive quality education, mentorship, and the resources they need to succeed.'
    },
    {
      icon: '👩‍👧',
      title: 'Women & Youth Upliftment',
      description: 'We believe that empowering women and nurturing young minds are the cornerstones of a stronger society. Through skill-building programs, awareness campaigns, and leadership opportunities, we create paths for growth and independence.'
    },
    {
      icon: '🩺',
      title: 'Health & Well-being',
      description: 'Good health is the foundation of a good life. We organize medical camps, health awareness drives, and support initiatives to ensure accessible healthcare for the underserved.'
    },
    {
      icon: '🌱',
      title: 'Environmental Care',
      description: 'A healthy planet means a healthy future. We actively engage in tree plantation drives, cleanliness campaigns, and awareness programs to promote sustainable living and environmental responsibility.'
    },
    {
      icon: '👐',
      title: 'Humanitarian Support',
      description: 'We extend our helping hands during natural disasters, emergencies, and crises, ensuring food, shelter, and essential aid reach those who need it the most.'
    }
  ];

  const whyWeDoIt = [
    { emoji: '❤️', text: 'Because we believe that every life matters' },
    { emoji: '✨', text: 'Because hope can transform communities' },
    { emoji: '🤝', text: 'Because kindness can change the world' }
  ];

  useEffect(() => {
    const animateStats = () => {
      if (statsAnimated) return;
      
      setStatsAnimated(true);
      stats.forEach((stat) => {
        let current = 0;
        const increment = stat.target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: stat.target }));
            clearInterval(timer);
          } else {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
          }
        }, 40);
      });
    };

    // Trigger animation on component mount with a delay
    const timeout = setTimeout(animateStats, 1000);
    return () => clearTimeout(timeout);
  }, [statsAnimated]);

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-gray-50">
      
      {/* Hero Section */}
      <section className="mt-20 py-16 bg-gradient-to-r from-green-400 to-green-500 text-white text-center">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-4">
            Empowering Communities Through Education
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Building hope, dignity, and opportunity for every life we touch
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Image Container */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute w-72 h-48 bg-green-400 rounded-2xl -top-5 -left-5 z-0"></div>
                <img 
                  src="/Image/manish_thakur.jpg" 
                  alt="Manish Thakur" 
                  className="relative z-10 w-96 h-72 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-8 left-5 bg-green-400 text-white p-6 rounded-xl z-20 shadow-xl">
                  <div className="text-xl font-bold mb-1">Manish Thakur</div>
                  <div className="text-sm opacity-90">Founder & CEO, Mannati Foundation</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:pl-8">
              <div className="text-6xl text-green-400 leading-none mb-4">"</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Our Mission</h2>
              <p className="text-lg leading-relaxed text-gray-600 mb-8">
                At Mannati Foundation, our mission is to bring hope, dignity, and opportunity to every life we 
                touch. We believe that true progress begins when communities are empowered, children are educated, 
                women are uplifted, and every individual is given the chance to live with respect and purpose.
                <br /><br />
                We work with compassion, commitment, and integrity to address some of society's most pressing 
                challenges — from poverty and illiteracy to healthcare, skill development, and environmental 
                sustainability.
              </p>
              <button 
                className="inline-block bg-gradient-to-r from-green-400 to-green-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              >
                Join Our Mission
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-700 text-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-8">
                <span className="block text-4xl md:text-5xl font-bold text-green-400 mb-4">
                  {animatedStats[stat.key]}+
                </span>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-3xl md:text-4xl text-center text-gray-800 mb-16">✨ What We Strive For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-10 rounded-2xl text-center shadow-lg transition-all duration-300 hover:-translate-y-2 border-t-4 border-green-400"
              >
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Do It Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-12 shadow-lg relative overflow-hidden">
            
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-green-500 to-amber-800 rounded-full opacity-10"></div>
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-gradient-to-br from-amber-800 to-green-500 rounded-full opacity-10"></div>

            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-12">Why We Do It</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {whyWeDoIt.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-white p-8 rounded-2xl shadow-md border-l-4 border-green-500 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="text-4xl mb-4">{item.emoji}</div>
                    <p className="text-lg text-amber-800 font-semibold">
                      Because we believe that <strong className="text-green-600">{item.text.split('that ')[1]}</strong>
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-2xl shadow-xl mb-12">
                <p className="text-xl leading-relaxed">
                  At <strong className="text-2xl">Mannati Foundation</strong>, we don't just dream of a better tomorrow — 
                  <span className="block mt-3 font-bold text-xl text-yellow-300">we work for it today.</span>
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-amber-800">
                <p className="text-xl font-semibold text-green-600 mb-2">
                  👉 Join us in our journey of change
                </p>
                <p className="text-lg text-amber-800 mb-6">
                  Together, we can create a brighter, kinder, and more inclusive world
                </p>
                <button 
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  onClick={() => window.open('/getinvolved/volunteer', '_blank')}
                >
                  Get Involved
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionPage;