import React, { useState, useEffect } from 'react';

const PeopleBehindPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const teamLeaders = [
    {
      name: "Mr. Manish Kumar Thakur",
      role: "President",
      image: "/Image/manish_thakur.jpg",
      tagline: "Driving the mission with vision and dedication.",
      description: "A dynamic and visionary leader with a passion for innovation and development. Mr. Thakur has established and leads multiple ventures spanning IT services, infrastructure, and social welfare. His leadership combines technical expertise with business acumen to foster growth and client satisfaction."
    },
    {
      name: "Mrs. Aditi Kumari", 
      role: "Secretary",
      image: "/Image/aditi Thakur.jpg",
      tagline: "Strengthening programs and partnerships.",
      description: "A committed changemaker who brings a wealth of knowledge and compassion to every organization she leads. Mrs. Aditi Kumari plays a pivotal role in strategic operations, team development, and community engagement initiatives across all ventures.",
      reverse: true
    },
    {
      name: "Mr. Prakash Kumar",
      role: "Treasurer", 
      image: null,
      tagline: "Ensuring every project impacts lives meaningfully.",
      description: "A dynamic and visionary leader with a passion for innovation and development. Mr. Kumar has established and leads multiple ventures spanning IT services, infrastructure, and social welfare. His leadership combines technical expertise with business acumen to foster growth and client satisfaction."
    }
  ];

  const groundLevelTeam = [
    {
      title: "Community Coordinators",
      subtitle: "Connecting Communities",
      image: "/Image/pb1.webp",
      description: "Our community coordinators serve as the vital bridge between the Mannati Foundation and the villages and towns we serve. They understand local needs, build trust, and ensure our programs reach those who need them most.",
      features: [
        "Building relationships with local leaders and families",
        "Identifying community needs and priorities", 
        "Coordinating program implementation and follow-up",
        "Facilitating communication between communities and our team",
        "Ensuring cultural sensitivity and local engagement"
      ]
    },
    {
      title: "Healthcare Volunteers",
      subtitle: "Healing Communities", 
      image: "/Image/pb3.webp",
      description: "Dedicated medical professionals and volunteers who bring essential healthcare services directly to underserved communities. They organize medical camps, health awareness programs, and provide critical care where it's needed most.",
      features: [
        "Organizing mobile medical camps in remote areas",
        "Conducting health screenings and basic treatments",
        "Providing health education and awareness programs", 
        "Training local health workers and volunteers",
        "Emergency response and disaster relief medical aid"
      ]
    },
    {
      title: "Education Mentors",
      subtitle: "Empowering Minds",
      image: "/Image/pb2.webp", 
      description: "Passionate educators who believe every child deserves quality education. Our mentors work with children and youth to provide learning opportunities, skill development, and guidance for a brighter future.",
      features: [
        "Conducting educational workshops and classes",
        "Providing one-on-one tutoring and mentorship",
        "Developing innovative learning materials and methods",
        "Supporting children with special educational needs",
        "Creating safe learning environments for all students"
      ]
    },
    {
      title: "Skill Trainers", 
      subtitle: "Building Futures",
      image: "/Image/pb4.webp",
      description: "Expert trainers who empower women and youth with practical skills and vocational training. They help individuals develop marketable abilities that lead to sustainable employment and economic independence.",
      features: [
        "Vocational training in trades and crafts",
        "Digital literacy and computer skills training",
        "Entrepreneurship development programs",
        "Financial literacy and business planning", 
        "Job placement assistance and career guidance"
      ]
    }
  ];

  const volunteerTypes = [
    {
      title: "Individual Volunteers",
      description: "Students, professionals, and retirees who dedicate their time and skills to support our programs and make a direct impact in communities."
    },
    {
      title: "Family Supporters", 
      description: "Families who participate together in our events, donate resources, and help spread awareness about our cause in their communities."
    },
    {
      title: "Educational Institutions",
      description: "Schools, colleges, and universities that collaborate with us to provide learning opportunities and academic support to underserved children."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % groundLevelTeam.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % groundLevelTeam.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + groundLevelTeam.length) % groundLevelTeam.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="font-sans leading-relaxed text-gray-800 bg-gradient-to-br from-white via-yellow-50 to-gray-50">
      
      {/* Page Header */}
      <header className="w-full py-16 bg-gray-50 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-600 to-amber-800 bg-clip-text text-transparent mb-4">
          People Behind Mannati Foundation
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-amber-800 font-medium">
          👥 Together, We Make Change Possible
        </p>
      </header>

      <div className="max-w-6xl mx-auto px-8">
        
        {/* Introduction */}
        <p className="text-center max-w-4xl mx-auto mb-16 text-lg md:text-xl text-gray-600 leading-relaxed py-8">
          At the heart of Mannati Foundation are passionate individuals who believe in change, dedicate their time, and work tirelessly to bring hope to communities. From our founders and leaders to volunteers and supporters, every hand and every heart makes a difference.
        </p>

        {/* Founder's Message */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-12 md:p-16 shadow-lg relative overflow-hidden">
            <div className="absolute top-5 left-5 text-8xl text-green-600 opacity-10">"</div>
            <div className="relative z-10">
              <p className="text-xl md:text-2xl leading-relaxed text-gray-700 mb-8 italic">
                "Mannati Foundation was born out of a simple belief – that every life matters and every act of kindness has the power to create ripples of change. I started this journey with a dream of building a society where no one is left behind. Today, that dream is shared by so many people who walk with us on this path of compassion, hope, and service."
              </p>
              <p className="text-lg md:text-xl text-green-600 font-semibold text-right">
                — Mr. Manish Kumar Thakur, Founder, Mannati Foundation
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl text-green-600 font-bold mb-8 text-center relative">
            🏛️ Leadership Team
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-green-600 to-amber-800 rounded-full"></div>
          </h2>
          <p className="text-center max-w-4xl mx-auto mb-12 text-lg text-gray-600 leading-relaxed">
            The guiding force of Mannati Foundation, bringing vision, strategy, and direction to our initiatives:
          </p>

          <div className="space-y-16">
            {teamLeaders.map((leader, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className={`flex flex-col lg:flex-row items-center p-10 gap-10 bg-yellow-50 ${leader.reverse ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Profile Card */}
                  <div className="flex-shrink-0 bg-white p-8 rounded-3xl text-center shadow-md">
                    <div className="w-48 h-48 mx-auto mb-6 rounded-full border-4 border-green-600 overflow-hidden shadow-lg">
                      {leader.image ? (
                        <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center text-white text-6xl">
                          👤
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">{leader.name}</h3>
                    <div className="bg-green-600 text-white inline-block px-6 py-2 rounded-full font-semibold mb-4 text-sm">
                      {leader.role}
                    </div>
                    <p className="text-gray-600 text-sm">{leader.tagline}</p>
                  </div>

                  {/* Member Info */}
                  <div className="flex-1 text-center lg:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-6">{leader.name}</h2>
                    <p className="text-lg leading-relaxed text-gray-600">
                      {leader.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ground-Level Heroes */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-amber-800 to-amber-900 text-white py-16 px-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-100/10 to-transparent"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center relative z-10 text-yellow-100">
              Our Team – Ground-Level Heroes
            </h2>
            <p className="text-lg md:text-xl text-center mb-12 opacity-90 relative z-10 max-w-4xl mx-auto">
              Behind every project are the dedicated individuals who turn ideas into action
            </p>
            
            {/* Slider */}
            <div className="relative max-w-5xl mx-auto z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-96">
                
                {/* Image */}
                <div className="relative rounded-2xl overflow-hidden h-80 shadow-lg border-3 border-yellow-100/30">
                  <img 
                    src={groundLevelTeam[currentSlide].image} 
                    alt={groundLevelTeam[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-yellow-100">
                    {groundLevelTeam[currentSlide].title}
                  </h3>
                  <p className="text-lg mb-4 font-medium uppercase tracking-wide opacity-80">
                    {groundLevelTeam[currentSlide].subtitle}
                  </p>
                  <p className="text-lg leading-relaxed mb-6 text-white/90">
                    {groundLevelTeam[currentSlide].description}
                  </p>
                  <ul className="space-y-2">
                    {groundLevelTeam[currentSlide].features.map((feature, idx) => (
                      <li key={idx} className="text-white/80 flex items-start">
                        <span className="text-yellow-300 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-6 mt-10">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full bg-yellow-100/20 border-2 border-yellow-100/30 text-yellow-100 flex items-center justify-center text-2xl hover:bg-yellow-100/30 transition-all duration-300"
                >
                  ‹
                </button>
                
                <div className="flex gap-3">
                  {groundLevelTeam.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentSlide === index ? 'bg-yellow-100 scale-125' : 'bg-yellow-100/40'
                      }`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full bg-yellow-100/20 border-2 border-yellow-100/30 text-yellow-100 flex items-center justify-center text-2xl hover:bg-yellow-100/30 transition-all duration-300"
                >
                  ›
                </button>
              </div>

              <p className="text-lg text-center mt-8 opacity-90 max-w-4xl mx-auto text-white">
                Each of them is a changemaker, bringing hope to the people we serve.
              </p>
            </div>
          </div>
        </section>

        {/* Volunteers & Supporters */}
        <section className="mb-20 relative">
          <div className="text-center py-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-amber-800 bg-clip-text text-transparent mb-8">
              🙌 Our Volunteers & Supporters
            </h2>
            
            <p className="text-lg md:text-xl text-amber-800 leading-relaxed mb-8 max-w-4xl mx-auto">
              The true strength of Mannati Foundation lies in the hearts of our volunteers and supporters. From students and professionals to families and organizations, they stand with us in making a difference.
            </p>
            
            <button 
              className="inline-block bg-gradient-to-r from-green-600 via-green-500 to-amber-800 text-white px-12 py-6 rounded-full text-xl font-bold mb-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative overflow-hidden group"
              onClick={() => window.open('/getinvolved/volunteer', '_blank')}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
              <span className="relative z-10">Wall of Gratitude</span>
            </button>
            
            <p className="text-lg text-amber-800 mb-12 max-w-4xl mx-auto">
              We dedicate this space to every volunteer, donor, and partner who has been part of our journey.
            </p>

            {/* Volunteer Types */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {volunteerTypes.map((type, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-white to-yellow-50 p-8 rounded-3xl shadow-lg border-2 border-transparent hover:border-green-600/30 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 to-amber-800"></div>
                  <h3 className="text-xl font-bold text-green-600 mb-4">{type.title}</h3>
                  <p className="text-amber-800 leading-relaxed">{type.description}</p>
                </div>
              ))}
            </div>

            {/* Thank You Section */}
            <div className="bg-gradient-to-br from-green-600/10 to-amber-800/10 p-10 rounded-3xl border-2 border-green-600/20">
              <h3 className="text-2xl md:text-3xl font-bold text-green-600 mb-6">
                Every Act of Kindness Matters
              </h3>
              <p className="text-lg text-amber-800 leading-relaxed max-w-3xl mx-auto">
                Whether you've volunteered for an hour, donated a rupee, or simply shared our story, you've contributed to positive change. Together, we're building a more compassionate and equitable world, one act of kindness at a time.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PeopleBehindPage;