import React, { useState, useEffect } from 'react';

const SaveEnvironmentPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [buttonClicks, setButtonClicks] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      setScrollProgress(scrollPercent);
      setShowBackToTop(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleButtonClick = (buttonId) => {
    setButtonClicks(prev => ({ ...prev, [buttonId]: true }));
    setTimeout(() => {
      setButtonClicks(prev => ({ ...prev, [buttonId]: false }));
    }, 2000);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const campaignData = [
    {
      id: 1,
      image: "/Image/plant3.webp",
      badge: "Active",
      badgeColor: "bg-green-600 text-white border-green-600",
      title: "Forest Conservation Initiative",
      description: "Protecting ancient forests and planting new trees to combat deforestation. Every tree planted helps restore biodiversity and reduce carbon emissions.",
      progress: 75
    },
    {
      id: 2,
      image: "/Image/ganga.webp",
      badge: "Urgent",
      badgeColor: "bg-red-600 text-white border-red-600",
      title: "Ganga Cleanup Project",
      description: "Removing plastic waste from our oceans and preventing marine pollution. Join us in protecting marine life and preserving ocean ecosystems.",
      progress: 45
    },
    {
      id: 3,
      image: "/Image/Rewnable.jpg",
      badge: "New",
      badgeColor: "bg-blue-600 text-white border-blue-600",
      title: "Renewable Energy Transition",
      description: "Supporting communities in adopting solar and wind energy solutions. Help us build a sustainable future powered by clean energy.",
      progress: 30
    },
    {
      id: 4,
      image: "/Image/plant4.webp",
      badge: "Featured",
      badgeColor: "bg-orange-600 text-white border-orange-600",
      title: "Wildlife Protection Program",
      description: "Safeguarding endangered species and their natural habitats. Your support helps protect biodiversity and preserve wildlife for future generations.",
      progress: 60
    },
    {
      id: 5,
      image: "/Image/plant3.webp",
      badge: "Growing",
      badgeColor: "bg-green-600 text-white border-green-600",
      title: "Sustainable Agriculture",
      description: "Promoting eco-friendly farming practices and supporting local farmers. Together we can create sustainable food systems that protect our environment.",
      progress: 85
    },
    {
      id: 6,
      image: "/Image/plant4.webp",
      badge: "Critical",
      badgeColor: "bg-red-700 text-white border-red-700",
      title: "Climate Action Network",
      description: "Building awareness and taking action against climate change. Join our global network of activists working towards a carbon-neutral future.",
      progress: 55
    }
  ];

  const impactData = [
    {
      icon: "🌳",
      title: "Carbon Reduction",
      description: "Our tree planting initiatives have removed over 1.2 million kg of CO₂ from the atmosphere, equivalent to taking 260 cars off the road for a year."
    },
    {
      icon: "🌊",
      title: "Ocean Conservation",
      description: "Through our cleanup efforts, we've removed 85 tons of plastic waste from oceans and waterways, protecting marine life and ecosystems."
    },
    {
      icon: "🦋",
      title: "Biodiversity Protection",
      description: "Our wildlife programs have helped protect 25 endangered species and restored over 10,000 acres of critical habitat."
    },
    {
      icon: "⚡",
      title: "Clean Energy",
      description: "We've helped 150 communities transition to renewable energy sources, reducing fossil fuel dependency and carbon emissions."
    }
  ];

  const statsData = [
    { number: "1000K+", label: "Trees Planted" },
    { number: "10000K", label: "CO₂ Reduced (kg)" },
    { number: "5", label: "Active Campaigns" }
  ];

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-white via-green-50 to-white overflow-x-hidden">
      
      

      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-green-50 via-green-25 to-white flex items-center justify-center text-center px-8 py-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-green-500 rounded-full opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-green-600 rounded-full opacity-20"></div>
          <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-green-400 rounded-full opacity-30"></div>
          <div className="absolute bottom-1/4 right-1/4 w-5 h-5 bg-green-500 rounded-full opacity-20"></div>
        </div>
        
        <div className="max-w-4xl relative z-10">
          <div className="inline-block bg-green-600 text-white px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
            🌱 Environmental Action
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-black mb-8 leading-tight bg-gradient-to-r from-green-600 via-green-500 to-green-800 bg-clip-text text-transparent">
            Save Our Planet
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-normal max-w-2xl mx-auto">
            Join our mission to protect and preserve the environment for future generations. 
            Together, we can make a lasting impact on climate change and environmental conservation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white bg-opacity-80 backdrop-blur-sm p-8 rounded-3xl border-2 border-green-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="text-4xl font-black text-green-600 mb-2">{stat.number}</div>
                <div className="text-gray-800 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns Section */}
      <section className="py-32 px-8 bg-gradient-to-br from-white to-green-25">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-green-600 mb-6">
              Active Environmental Campaigns
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our ongoing environmental initiatives and join the movement to create positive change for our planet.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12 mb-16">
            {campaignData.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border-2 border-green-100 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl group relative flex flex-col h-full">
                <div className="relative">
                  <img src={campaign.image} alt={campaign.title} className="w-full h-64 object-cover object-top" />
                  <div className={`absolute top-6 right-6 px-4 py-2 rounded-2xl text-sm font-bold border-2 ${campaign.badgeColor}`}>
                    {campaign.badge}
                  </div>
                </div>
                
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-green-600 mb-4 group-hover:text-green-700 transition-colors">
                    {campaign.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                    {campaign.description}
                  </p>
                  
                  <div className="mb-8">
                    <div className="flex justify-between mb-3">
                      <span className="font-semibold text-gray-800">Progress</span>
                      <span className="font-bold text-green-600">{campaign.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-green-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-600 to-green-500 rounded-full transition-all duration-1000"
                        style={{ width: `${campaign.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center ${
                        buttonClicks[`donate-${campaign.id}`] 
                          ? 'bg-green-700 text-white' 
                          : 'bg-green-600 hover:bg-green-700 text-white hover:-translate-y-1 hover:shadow-lg'
                      }`}
                      onClick={() => {
                        handleButtonClick(`donate-${campaign.id}`);
                        window.open('/getinvolved/donate', '_blank');
                      }}
                    >
                      {buttonClicks[`donate-${campaign.id}`] ? 'Opening...' : 'Donate Now'}
                    </button>
                    <button 
                      className="bg-green-50 hover:bg-green-600 text-green-600 hover:text-white px-8 py-4 border-2 border-green-600 rounded-2xl font-bold transition-all duration-300 hover:-translate-y-1 flex items-center justify-center"
                      onClick={() => window.open('/about', '_blank')}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-32 px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-green-600 mb-6">
              Our Environmental Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See how our campaigns are making a real difference in protecting and restoring our planet's ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {impactData.map((impact, index) => (
              <div key={index} className="bg-white p-12 rounded-3xl text-center border-2 border-green-100 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-xl group">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl border-3 border-green-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {impact.icon}
                </div>
                <h3 className="text-2xl font-bold text-green-600 mb-4 group-hover:text-green-700 transition-colors">
                  {impact.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {impact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-32 px-8 bg-gradient-to-br from-green-600 to-green-800 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-green-300 rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-green-300 rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8">
            Join the Environmental Movement
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed mb-12 opacity-95">
            Every action counts in the fight against climate change. Whether you donate, volunteer, or spread awareness, 
            you can make a meaningful difference in protecting our planet for future generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button 
              className="bg-green-50 hover:bg-white text-green-600 px-12 py-6 rounded-3xl font-bold text-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              onClick={() => window.open('/getinvolved/donate', '_blank')}
            >
              Start Supporting Today
            </button>
            <button 
              className="bg-transparent hover:bg-green-50 hover:text-green-600 text-white px-12 py-6 border-2 border-green-50 rounded-3xl font-bold text-xl transition-all duration-300 hover:-translate-y-1"
              onClick={() => window.open('/Get_Involved/volunteer.html', '_blank')}
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default SaveEnvironmentPage;