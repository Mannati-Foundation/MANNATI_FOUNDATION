import React, { useState, useEffect } from 'react';

const VisionPage = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    teachers: 0,
    healthcare: 0,
    skills: 0
  });

  const statsData = [
    { key: 'students', icon: '👩‍🎓', number: 100, label: 'Students Supported', note: '*Academic Year 2023-24' },
    { key: 'teachers', icon: '🧑‍🏫', number: 20, label: 'Teachers Trained', note: '*Professional Development Programs' },
    { key: 'healthcare', icon: '🩺', number: 5, label: 'Healthcare Camps', note: '*Rural & Urban Communities' },
    { key: 'skills', icon: '🏅', number: 100, label: 'Skill Certifications', note: '*Vocational Training Programs' }
  ];

  const initiatives = [
    {
      icon: '🎓',
      title: 'Education Excellence',
      description: 'Comprehensive programs to improve learning outcomes through teacher training, digital literacy, and infrastructure development in schools.'
    },
    {
      icon: '🐾',
      title: 'Animal Welfare',
      description: 'Implementing street dog care programs including feeding drives, rescue operations, vaccination, and awareness campaigns to promote compassion and coexistence'
    },
    {
      icon: '🛠️',
      title: 'Skill Development',
      description: 'Vocational training programs and entrepreneurship support to create sustainable livelihood opportunities for youth and adults.'
    },
    {
      icon: '🌍',
      title: 'Green Bihar (Plantation & Environment)',
      description: 'Driving large-scale plantation programs, waste reduction initiatives, and awareness campaigns on renewable energy to create a greener and sustainable Bihar.'
    },
    {
      icon: '✊',
      title: 'Women Empowerment',
      description: 'Programs focused on women\'s education, leadership development, and economic independence through skill training and microfinance support.'
    },
    {
      icon: '🏘️',
      title: 'Community Building',
      description: 'Strengthening communities by promoting cultural activities, awareness programs, and collaborative social initiatives for holistic development.'
    }
  ];

  useEffect(() => {
    const animateStats = () => {
      if (statsAnimated) return;
      
      setStatsAnimated(true);
      statsData.forEach((stat) => {
        let current = 0;
        const increment = stat.number / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.number) {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: stat.number }));
            clearInterval(timer);
          } else {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
          }
        }, 40);
      });
    };

    const timeout = setTimeout(animateStats, 1000);
    return () => clearTimeout(timeout);
  }, [statsAnimated]);

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-white">
      
      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-8 py-12">
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
          
          {/* Vision Section */}
          <section className="bg-gradient-to-br from-amber-800 to-amber-900 text-white p-12 rounded-2xl shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">🎯 Our Vision</h2>
            <div className="text-lg leading-relaxed text-center">
              <p className="mb-6">
                Mannati Foundation is dedicated to building inclusive and empowered communities through education, healthcare, environmental protection, and animal welfare.
              </p>
              <p className="mb-6">
                We work across literacy, youth development, women's empowerment, and rural upliftment, ensuring equal opportunities for growth and dignity for all. Through collaboration with local stakeholders and government bodies, we design sustainable programs that create meaningful and measurable social impact.
              </p>
              <p className="font-semibold">
                Our vision is a just and equitable society where every individual can learn, grow, and thrive with dignity.
              </p>
            </div>
          </section>

          {/* Stats Section */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {animatedStats[stat.key]}+
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.note}</div>
              </div>
            ))}
          </section>
        </div>

        {/* Key Initiatives Section */}
        <section className="mt-20">
          <h2 className="text-3xl md:text-4xl text-center text-gray-800 font-bold mb-12">Our Key Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <div 
                key={index}
                className="bg-white p-10 rounded-2xl shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="w-18 h-18 bg-gradient-to-br from-green-600 to-green-700 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl text-white">
                  {initiative.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{initiative.title}</h3>
                <p className="text-gray-600 leading-relaxed">{initiative.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Call to Action Section */}
      <section className="bg-green-600 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Us in Building This Vision</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">
            Together, we can create the change we want to see in the world. Every contribution, big or small, brings
            us closer to our vision.
          </p>
          <button 
            className="inline-block bg-gradient-to-r from-orange-400 to-orange-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            onClick={() => window.open('/getinvolved', '_blank')}
          >
            Get Involved Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default VisionPage;