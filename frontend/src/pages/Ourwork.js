import React, { useState, useEffect } from 'react';

const OurWorkPage = () => {
  // ... Existing Data ...
  const workAreas = [
    {
      icon: "🏛️",
      title: "CIVIC ISSUES",
      description: "Strengthening democracy and civic engagement through community organizing, policy advocacy, and citizen empowerment initiatives.",
      features: [
        "Community awareness campaigns",
        "Voter education and registration", 
        "Local government engagement",
        "Policy research and advocacy",
        "Civic leadership development"
      ]
    },
    {
      icon: "📚",
      title: "EDUCATION & LITERACY",
      description: "Empowering communities through quality education, literacy programs, and skill development opportunities for all ages.",
      features: [
        "Adult literacy programs",
        "Digital skills training",
        "Scholarship programs", 
        "Teacher training initiatives",
        "Educational infrastructure support"
      ]
    },
    {
      icon: "🌲",
      title: "ENVIRONMENT & FOREST",
      description: "Protecting our planet through conservation efforts, sustainable practices, and environmental awareness programs.",
      features: [
        "Reforestation projects",
        "Wildlife conservation",
        "Sustainable agriculture training",
        "Climate change education",
        "Waste management solutions"
      ]
    },
    {
      icon: "🏥", 
      title: "HEALTH & FAMILY WELFARE",
      description: "Ensuring access to quality healthcare and promoting family wellness through comprehensive health programs.",
      features: [
        "Mobile health clinics",
        "Maternal and child care",
        "Mental health awareness",
        "Nutrition programs",
        "Health education workshops"
      ]
    },
    {
      icon: "🐾",
      title: "ANIMAL WELFARE", 
      description: "Protecting and caring for animals through rescue operations, veterinary care, and advocacy for animal rights.",
      features: [
        "Animal rescue and rehabilitation",
        "Veterinary care services",
        "Animal rights advocacy",
        "Pet adoption programs",
        "Wildlife protection initiatives"
      ]
    }
  ];

  const stats = [
    { number: "10+", label: "Lives Transformed" },
    { number: "5+", label: "Communities Served" },
    { number: "100+", label: "Trees Planted" },
    { number: "100+", label: "Animals Rescued" }
  ];

  // ==========================================
  // HELPER: SAFE IMAGE URL HANDLER
  // ==========================================
  // This prevents crashes if:
  // 1. The image is missing (undefined)
  // 2. The image is a string (Old Format)
  // 3. The image is an object (New Format)
  const getImageUrl = (img) => {

  if (!img) return "/Image/placeholder.jpg";

  // If backend sends full Cloudinary URL
  if (typeof img === "string" && img.startsWith("http"))
    return img;

  if (img.url && img.url.startsWith("http"))
    return img.url;

  // fallback for old local uploads
  if (img.path)
    return `http://localhost:5000${img.path}`;

  return "/Image/placeholder.jpg";
};


  // ==========================================
  // NEW SECTION: GALLERY DATA (FETCH FROM API)
  // ==========================================
  const [galleryEvents, setGalleryEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/gallery/all")
      .then(res=>res.json())
      .then(setGalleryEvents);
  }, []);

  // State for the Popup Modal
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Modal Logic
  const openGallery = (event) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
    document.body.style.overflow = "hidden"; // Prevent scrolling background
  };

  const closeGallery = () => {
    setSelectedEvent(null);
    document.body.style.overflow = "auto"; // Restore scrolling
  };

  const nextImage = (e) => {
    if(e) e.stopPropagation();
    if (selectedEvent) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedEvent.images.length);
    }
  };

  const prevImage = (e) => {
    if(e) e.stopPropagation();
    if (selectedEvent) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedEvent.images.length) % selectedEvent.images.length);
    }
  };

  // Keyboard Navigation Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedEvent) return;
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedEvent]);

  // ==========================================
  // MAIN RENDER
  // ==========================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-800 font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white to-gray-50">
        
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-32 h-32 top-1/4 left-1/12 rounded-full bg-green-100/20 border-2 border-yellow-200/30"></div>
          <div className="absolute w-20 h-48 top-1/3 right-1/12 rounded-3xl bg-green-200/10 border-2 border-yellow-300/20"></div>
          <div className="absolute w-24 h-24 bottom-1/4 left-1/12 bg-yellow-100/20 border-2 border-green-200/30" 
               style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
          <div className="absolute w-36 h-20 bottom-1/3 right-1/6 rounded-full bg-green-100/20 border-2 border-yellow-200/30"></div>
        </div>

        {/* Floating Images */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <img src="/Image/ourworkdoctor.webp" alt="Healthcare work" 
               className="absolute w-64 h-48 top-12 left-8 rounded-2xl shadow-2xl border-4 border-green-400 object-cover opacity-80 transform -rotate-6" />
          <img src="/Image/ourworkdog.jpeg" alt="Animal welfare" 
               className="absolute w-56 h-40 top-20 right-12 rounded-2xl shadow-2xl border-4 border-yellow-600 object-cover opacity-80 transform rotate-6" />
          <img src="/Image/ourworkfood.webp" alt="Food programs" 
               className="absolute w-60 h-44 bottom-20 left-12 rounded-2xl shadow-2xl border-4 border-green-600 object-cover opacity-80 transform rotate-3" />
          <img src="/Image/ouwworkfood.webp" alt="Community work" 
               className="absolute w-52 h-38 bottom-28 right-16 rounded-2xl shadow-2xl border-4 border-yellow-700 object-cover opacity-80 transform -rotate-5" />
        </div>

        {/* Hero Content */}
        <div className="text-center z-10 max-w-4xl px-8">
          <p className="text-lg font-medium text-yellow-700 mb-8 tracking-widest uppercase">
            TRANSFORMING COMMUNITIES
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none">
            <span className="block bg-gradient-to-r from-green-600 via-green-700 to-green-800 bg-clip-text text-transparent">
              OUR WORK
            </span>
            <span className="block bg-gradient-to-r from-yellow-600 via-yellow-700 to-orange-600 bg-clip-text text-transparent">
              OUR IMPACT
            </span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Discover how we're creating lasting change across five key areas that matter most to communities worldwide.
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* NEW SECTION: EVENT SUMMARY & POPUP */}
      {/* ========================================= */}
      <section className="py-24 px-8 max-w-7xl mx-auto bg-gradient-to-b from-white to-gray-50">
        <div className="text-center mb-16">
          <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest mb-4 shadow-md">
            Social Activities
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent leading-tight">
            Field Work & Stories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A glimpse into our recent events. Click "View Gallery" to see full photo stories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryEvents.map((event) => (
            <div key={event._id} className="bg-white rounded-3xl shadow-lg border border-green-100 overflow-hidden hover:shadow-2xl hover:border-green-600 transition-all duration-300 flex flex-col h-full">
              
              {/* Static Cover Image */}
              <div className="h-64 overflow-hidden relative group cursor-pointer" onClick={() => openGallery(event)}>
                <img 
                  // SAFE FIX: Uses helper function to prevent crash on undefined/empty
                  src={getImageUrl(event.images?.[0])}
 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <span className="text-white font-bold text-lg border-2 border-white px-4 py-2 rounded-full backdrop-blur-sm">
                      View Gallery ({event.images.length})
                   </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-green-700 mb-1">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span className="mr-3 flex items-center">📍 {event.location}</span>
                    <span className="flex items-center">📅 {event.date}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {event.description}
                </p>
                
                <button 
                  onClick={() => openGallery(event)}
                  className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-green-600 to-yellow-600 hover:from-green-700 hover:to-yellow-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                >
                  View Full Gallery ({event.images.length} Photos)
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* ========================================= */}

      {/* Work Areas Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-block bg-yellow-700 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
            OUR FOCUS AREAS
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent leading-tight">
            MAKING A DIFFERENCE
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Through dedicated programs and community partnerships, we address the most pressing challenges facing society today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
          {workAreas.map((area, index) => (
            <div key={index} 
                 className="bg-white rounded-3xl p-8 text-center border-2 border-green-100 shadow-lg hover:shadow-2xl hover:border-green-600 hover:-translate-y-2 hover:scale-105 transition-all duration-300 group">
              <div className="text-6xl mb-6 block filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                {area.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-green-600 uppercase tracking-wide relative">
                {area.title}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-yellow-700 to-green-600 rounded-full mt-2"></div>
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                {area.description}
              </p>
              <ul className="text-left space-y-3">
                {area.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-gray-700 relative pl-6 font-medium">
                    <span className="absolute left-0 text-green-600 font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-green-600 via-green-700 to-yellow-700 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/15 rounded-full"></div>
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-white/20 rounded-full"></div>
          <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-white/15 rounded-full"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-12 text-shadow">
            OUR IMPACT BY NUMBERS
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} 
                   className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 hover:-translate-y-2 hover:scale-105 hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-black mb-2 text-white drop-shadow-lg">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-white/90 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-gray-50 to-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent leading-tight">
            JOIN OUR MISSION
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-12 max-w-3xl mx-auto">
            Every contribution, no matter how small, creates ripples of positive change. Together, we can build a better tomorrow for all.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="/getinvolved/donate" 
               className="inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-full font-bold text-xl uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 group">
              <span>Donate Now</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            
            <a href="/getinvolved/volunteer" 
               className="inline-flex items-center gap-4 px-12 py-6 bg-transparent border-3 border-yellow-700 text-yellow-700 rounded-full font-bold text-xl uppercase tracking-wide transition-all duration-300 hover:bg-yellow-700 hover:text-white hover:scale-105 hover:shadow-2xl hover:-translate-y-1 group">
              <span>Volunteer With Us</span>
              <span className="group-hover:rotate-45 transition-transform duration-300">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* POPUP MODAL COMPONENT */}
      {/* ========================================= */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 animate-fadeIn">
          
          {/* Modal Header / Close */}
          <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center text-white z-10">
            <div className="bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
              <h3 className="font-bold text-yellow-400">{selectedEvent.title}</h3>
              <p className="text-xs text-gray-300">Image {currentImageIndex + 1} of {selectedEvent.images.length}</p>
            </div>
            <button 
              onClick={closeGallery}
              className="text-white bg-black/50 hover:bg-white hover:text-black rounded-full p-3 transition-all duration-300 backdrop-blur-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main Image Container */}
          <div className="relative w-full h-full max-w-6xl max-h-[85vh] flex items-center justify-center">
            
            {/* Left Arrow */}
            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-8 text-white/80 hover:text-white p-4 z-10 transition-transform hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Image */}
            <img 
              // SAFE FIX: Uses helper function to prevent crash on undefined/empty
              src={getImageUrl(selectedEvent.images?.[currentImageIndex])} 
              alt={`${selectedEvent.title} ${currentImageIndex + 1}`} 
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />

            {/* Right Arrow */}
            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-8 text-white/80 hover:text-white p-4 z-10 transition-transform hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 flex space-x-3">
            {selectedEvent.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex ? 'bg-yellow-500 w-8' : 'bg-white/30 hover:bg-white/60'
                }`}
              ></button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default OurWorkPage;