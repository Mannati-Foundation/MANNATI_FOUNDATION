import React, { useState, useEffect } from 'react';

const MissionPage = () => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ 
    students: 0, 
    camps: 0, 
    teachers: 0, 
    communities: 0 
  });

  const stats = [
    { key: 'students', label: 'Students Supported', target: 100, suffix: '+' },
    { key: 'camps', label: 'Healthcare Camps', target: 5, suffix: '' },
    { key: 'teachers', label: 'Teachers Trained', target: 20, suffix: '+' },
    { key: 'communities', label: 'Impact Areas', target: 10, suffix: '+' }
  ];

  const values = [
    { icon: '🤝', title: 'Empowering Communities', description: 'Providing access to vocational training and livelihood opportunities to build self-reliant contributors to society.' },
    { icon: '🎓', title: 'Quality Education', description: 'Ensuring children from underprivileged backgrounds receive mentorship and the resources they need to succeed.' },
    { icon: '👩‍👧', title: 'Women & Youth', description: 'Creating paths for growth and independence through skill-building programs and leadership opportunities.' },
    { icon: '🩺', title: 'Health & Well-being', description: 'Organizing medical camps and health awareness drives to ensure accessible healthcare for the underserved.' },
    { icon: '🌱', title: 'Environmental Care', description: 'Engaging in plantation drives and cleanliness campaigns to promote sustainable living and responsibility.' },
    { icon: '👐', title: 'Humanitarian Support', description: 'Extending aid during natural disasters and crises, ensuring essential supplies reach those in need.' }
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
        const duration = 2000;
        const stepTime = 50;
        const increment = stat.target / (duration / stepTime);
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: stat.target }));
            clearInterval(timer);
          } else {
            setAnimatedStats(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
          }
        }, stepTime);
      });
    };
    const timeout = setTimeout(animateStats, 500);
    return () => clearTimeout(timeout);
  }, [statsAnimated]);

  return (
    <div className="bg-white font-sans text-slate-900 selection:bg-green-100 selection:text-green-900 overflow-x-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-[0.2em] text-green-700 uppercase bg-green-100 rounded-full">
            Our Mission
          </span>
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Empowering Communities Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-500">Action & Education</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
            We don't just dream of a better tomorrow; we work to build hope, dignity, and opportunity for every life we touch today.
          </p>
        </div>
      </section>

      {/* 2. Founder Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white">
                <img 
                  src="/Image/manish_thakur.jpg" 
                  alt="Founder" 
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -right-4 md:right-0 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl max-w-xs">
                <h4 className="text-xl font-bold">Manish Thakur</h4>
                <p className="text-green-400 text-sm font-medium uppercase tracking-wider mb-3">Managing Trustee</p>
                <div className="h-0.5 w-12 bg-green-500" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="w-20 h-1 bg-green-600 rounded-full" />
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Progress begins when people are <span className="italic font-serif">empowered.</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  At Mannati Foundation, our mission is to bring hope and dignity to every life we touch. We believe true progress begins when children are educated and women are uplifted.
                </p>
                <p>
                  We work with compassion and integrity to address society's most pressing challenges—from poverty and illiteracy to healthcare and sustainability.
                </p>
              </div>
       

            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Stats Section */}
      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group border-slate-800 last:border-0 md:border-r last:md:border-r-0">
                <div className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter group-hover:text-green-400 transition-colors">
                  {animatedStats[stat.key]}{stat.suffix}
                </div>
                <div className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Values Bento Grid */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">What We Strive For</h2>
            <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Six pillars of our sustainable impact strategy</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="group p-10 rounded-[2.5rem] border border-slate-100 hover:border-green-200 hover:bg-green-50/30 transition-all duration-500 shadow-sm"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform duration-500">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-green-700">{value.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why We Do It Section */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 text-slate-900">Why We Do It</h2>
          <div className="grid grid-cols-1 gap-4 mb-16">
            {whyWeDoIt.map((item, index) => (
              <div key={index} className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border-l-8 border-green-500 hover:shadow-md transition-shadow">
                <span className="text-3xl">{item.emoji}</span>
                <p className="text-xl font-semibold text-slate-800 text-left">
                  <span className="text-green-600">{item.text}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Optimized CTA Section - Adjusted with Smaller Responsive Text */}
      <section className="py-20 px-4 md:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            {/* Made this text smaller as requested */}
            <h2 className="text-xl md:text-3xl font-bold text-white mb-8 leading-relaxed tracking-tight max-w-3xl mx-auto">
              At <span className="text-green-400">Mannati Foundation</span>, we don't just dream of a better tomorrow — <span className="bg-gradient-to-r from-green-300 to-emerald-500 bg-clip-text text-transparent">we work for it today.</span>
            </h2>
            
            
          </div>
        </div>
      </section>

    

      <style jsx global>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default MissionPage;