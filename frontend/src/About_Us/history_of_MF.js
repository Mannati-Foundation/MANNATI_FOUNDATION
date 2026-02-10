import React from 'react';

const InspirationPage = () => {
  const missionAreas = [
    {
      emoji: "📚",
      title: "Education for All",
      description: "Every child deserves the chance to learn, grow, and reach their full potential. We believe education is the foundation of hope and the pathway to breaking cycles of poverty."
    },
    {
      emoji: "❤️",
      title: "Healthcare Access",
      description: "Health is a human right, not a privilege. We work tirelessly to ensure that quality healthcare reaches those who need it most, regardless of their economic circumstances."
    },
    {
      emoji: "🤝",
      title: "Community Empowerment",
      description: "Strong communities are built on mutual support and shared dreams. We empower local leaders and communities to create sustainable change from within."
    },
    {
      emoji: "🌍",
      title: "Environmental Stewardship",
      description: "We believe in protecting our planet for future generations. Our environmental initiatives focus on sustainable practices and green solutions for communities."
    },
    {
      emoji: "💪",
      title: "Women's Empowerment",
      description: "When we empower women, we transform entire communities. Our programs focus on education, skill development, and economic opportunities for women."
    },
    {
      emoji: "🐶",
      title: "Dog Rescue",
      description: "Every dog deserves love, care, and a safe home. We work tirelessly to rescue, protect, and rehabilitate stray and abandoned dogs, giving them a second chance at life."
    }
  ];

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-white via-yellow-50 to-yellow-100 min-h-screen overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="py-20 md:py-32 text-center relative bg-gradient-to-br from-white via-yellow-50 to-yellow-100 overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute -top-1/2 -right-20 w-96 h-96 bg-gradient-radial from-green-500/10 via-amber-800/5 to-transparent rounded-full"></div>
        <div className="absolute -bottom-1/3 -left-16 w-72 h-72 bg-gradient-radial from-amber-800/8 via-green-500/5 to-transparent rounded-full"></div>
        
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className="text-6xl md:text-7xl mb-8 animate-pulse">🌟</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-green-600 via-amber-800 to-green-500 bg-clip-text text-transparent leading-tight">
            Inspiration of Mannati Foundation
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 font-light">
            Where compassion meets action, dreams become reality
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8">
        
        {/* The Spark Section */}
        <section className="py-20">
          <div className="bg-yellow-100 rounded-3xl p-12 md:p-16 shadow-xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/5 rounded-full"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-8 text-center">
                ✨ The Spark That Ignited a Movement
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-gray-800 text-center max-w-4xl mx-auto">
                The Mannati Foundation was born from a simple yet powerful realization — that true change begins with empathy. Our founders were ordinary people who were deeply moved by the struggles they saw every day: children eager to learn but without schools, mothers sacrificing their dreams to feed their families, and communities left behind without healthcare, resources, or opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* Highlight Box */}
        <section className="py-8">
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-12 md:p-16 rounded-2xl text-center shadow-2xl transform hover:scale-105 transition-all duration-300">
            <p className="text-xl md:text-2xl font-semibold leading-relaxed">
              Rather than turning away, they chose to act. The pain of others became their purpose, and what started as a small group effort soon transformed into a collective vision.
            </p>
          </div>
        </section>

        {/* Why We Do What We Do Section */}
        <section className="py-20">
          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl p-12 md:p-16 shadow-lg relative overflow-hidden">
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-800/5 rounded-full"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-8 text-center">
                🌱 Why We Do What We Do
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-gray-800 text-center max-w-4xl mx-auto">
                The inspiration of the Mannati Foundation does not come from statistics or policies. It comes from people — from their struggles, resilience, and dreams. Every story we encounter strengthens our determination.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Areas Grid */}
        <section className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {missionAreas.map((area, index) => (
              <div 
                key={index} 
                className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border-t-4 border-green-600 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-amber-800"></div>
                <div className="text-5xl md:text-6xl text-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {area.emoji}
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-800 mb-6 text-center">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Second Highlight Box */}
        <section className="py-8">
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-12 md:p-16 rounded-2xl text-center shadow-2xl transform hover:scale-105 transition-all duration-300">
            <p className="text-xl md:text-2xl font-semibold leading-relaxed">
              This vision was the seed of the Mannati Foundation — a promise to transform compassion into meaningful, lasting action.
            </p>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20">
          <div className="text-center bg-yellow-100 rounded-3xl p-12 md:p-16 shadow-lg">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-green-600 to-amber-800 bg-clip-text text-transparent relative">
              Join Our Mission
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-green-600 to-amber-800 rounded-full"></div>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Together, we can turn inspiration into impact and dreams into reality.
            </p>
            <button 
              className="inline-block px-12 py-6 bg-gradient-to-r from-green-600 to-green-500 text-white text-lg md:text-xl font-semibold rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl relative overflow-hidden group"
              onClick={() => window.open('/getinvolved/volunteer', '_blank')}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
              <span className="relative z-10">Be Part of the Change</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InspirationPage;