import React from 'react';

const InspirationPage = () => {
  const missionAreas = [
    {
      emoji: "📚",
      title: "Education for All",
      description: "Breaking cycles of poverty through foundational learning and equal opportunities for every child.",
      tag: "Foundation"
    },
    {
      emoji: "❤️",
      title: "Healthcare Access",
      description: "Bridging the gap in medical equity, ensuring quality care is a right, not a luxury.",
      tag: "Health"
    },
    {
      emoji: "🤝",
      title: "Community Growth",
      description: "Empowering local leadership to foster sustainable change from the heartbeat of the community.",
      tag: "Empowerment"
    },
    {
      emoji: "🌍",
      title: "Eco Stewardship",
      description: "Implementing green solutions and sustainable practices to protect our shared home.",
      tag: "Environment"
    },
    {
      emoji: "💪",
      title: "Women's Voice",
      description: "Transforming societies by investing in the economic and social potential of women.",
      tag: "Equality"
    },
    {
      emoji: "🐶",
      title: "Animal Welfare",
      description: "Providing sanctuary and a second chance at life for abandoned and stray animals.",
      tag: "Compassion"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCFCFA] text-slate-900 selection:bg-green-100 selection:text-green-900">
      {/* Google Fonts Import for Professional Typography */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
          .font-display { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Inter', sans-serif; }`}
      </style>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-green-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-amber-50 rounded-full blur-3xl opacity-60" />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Our Philanthropy</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-slate-900 mb-8 leading-[1.1]">
            The <span className="italic text-green-800">Inspiration</span> <br /> 
            of Mannati
          </h1>
          
          <p className="font-sans text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-light">
            Founded on the belief that true change begins with a single act of empathy. We turn collective compassion into measurable impact.
          </p>
        </div>
      </section>

      {/* --- THE SPARK SECTION --- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-green-100 to-amber-50 rounded-[2rem] -rotate-2" />
              <div className="relative bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100">
                <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-6">
                  The Spark that Ignited a Movement
                </h2>
                <p className="font-sans text-slate-600 leading-relaxed mb-0">
                  Mannati Foundation emerged from a quiet realization: the struggles of our neighbors aren't statistics—they are calls to action. We saw children without classrooms and mothers without resources, and we chose to stop looking away.
                </p>
              </div>
            </div>
            <div className="lg:pl-10">
              <blockquote className="border-l-4 border-green-600 pl-8">
                <p className="font-display text-2xl md:text-3xl italic text-slate-800 leading-snug">
                  "Rather than turning away, we chose to act. The pain of others became our purpose."
                </p>
                <footer className="mt-4 text-green-700 font-bold tracking-widest uppercase text-sm">— The Founders</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* --- MISSION GRID --- */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">Pillars of Impact</h2>
              <p className="text-slate-500 font-sans">Our inspiration manifests across six critical areas of human and environmental need.</p>
            </div>
            <div className="h-px flex-1 bg-slate-100 hidden md:block mx-10 mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border border-slate-100 shadow-2xl rounded-3xl overflow-hidden">
            {missionAreas.map((area, index) => (
              <div 
                key={index} 
                className="group bg-white p-12 hover:bg-slate-50 transition-all duration-500 relative overflow-hidden"
              >
                <div className="text-4xl mb-8 grayscale group-hover:grayscale-0 transition-all duration-500">
                  {area.emoji}
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-green-600 mb-3 block">
                  {area.tag}
                </span>
                <h3 className="font-display text-2xl text-slate-900 mb-4">{area.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{area.description}</p>
                
                {/* Subtle Hover Indicator */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-green-600 group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/20 blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-8">
              Be a part of the <span className="italic">legacy</span>
            </h2>
            <p className="text-slate-400 font-sans text-lg mb-12 max-w-xl mx-auto">
              Your support turns this inspiration into a tangible reality for thousands. Join our volunteer network today.
            </p>
            <button 
              className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold tracking-wide hover:bg-green-500 hover:text-white transition-all duration-300 shadow-xl"
              onClick={() => window.open('/getinvolved/volunteer', '_blank')}
            >
              Get Involved Now
            </button>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default InspirationPage;