import React, { useState } from 'react';

const PartnershipPage = () => {
  const [donateClicked, setDonateClicked] = useState({});

  const handleDonateClick = (program) => {
    setDonateClicked(prev => ({ ...prev, [program]: true }));
    // Simulate redirect to donation page
    window.open('/getinvolved/donate', '_blank');
    setTimeout(() => {
      setDonateClicked(prev => ({ ...prev, [program]: false }));
    }, 3000);
  };

  const programsData = [
    {
      title: "Education Excellence Fund",
      
      description: "Support our comprehensive and holistic preventive programs for educational development. Our initiatives focus on reaching every child in need, ensuring that everyone gets the education they deserve.",
      id: "education"
    },
    {
      title: "Community Development Initiative", 
      description: "Support our sustainable and holistic preventive programs focused on community development. Mannating growth opportunities to rural communities so that every family can live healthy and educated lives.",
      id: "community"
    },
    {
      title: "Healthcare Access Program",
      description: "Support scholarships for healthcare services from local health and medical practitioners, and to help them overcome the health challenges they face today.",
      id: "healthcare"
    }
  ];

  const impactAreas = [
    {
      title: "Education Development",
      description: "Supporting educational infrastructure, teacher training programs, and scholarship initiatives to ensure quality education reaches underserved communities."
    },
    {
      title: "Healthcare Access",
      description: "Providing medical assistance, health awareness programs, and emergency healthcare support during crisis situations."
    },
    {
      title: "Community Empowerment", 
      description: "Building capacity of local communities through skill development, awareness programs, and sustainable livelihood initiatives."
    }
  ];

  const galleryImages = [
    { src: "/Image/IMG1.png", alt: "Community Training Session" },
    { src: "/Image/IMG2.png", alt: "Teacher Development Program" },
    { src: "/Image/IMG.png", alt: "Virtual Partnership Meeting" }
  ];

  return (
    <div className="font-sans leading-relaxed text-gray-800">
      
      {/* Header Banner */}
      <section className="relative bg-gradient-to-br from-green-600 to-amber-800 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'url(/Image/IMG3.webp)', backgroundSize: 'contain', backgroundPosition: 'top'}}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-5">
          <div className="relative bg-gray-100 py-16 px-5 text-center rounded-lg">
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-800 uppercase tracking-wide">
              Mannati Foundations Partnership
            </h1>
            {/* Shape Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
              <svg className="relative block w-full h-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16 py-5">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 mb-4">
              Empowering Communities Through Education & Development
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-amber-800 mx-auto mt-4 mb-8 rounded-full"></div>
          </div>

          <div className="mb-12">
            <h3 className="text-green-600 text-3xl mb-6 text-center font-normal">Building Stronger Communities Together</h3>
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              To ensure all stakeholders and partners we work with have a strong community development and education focus embedded in their work, Mannati Foundations is partnering with leading organizations to strengthen the civil society network across India. Our foundation, in its quest for nation building, has been a valuable partner to various NGOs and community organizations.
            </p>
          </div>

          <div className="mb-12">
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              Towards this end, Mannati Foundations is supporting the formation of community networks and confederations who will be working to protect and promote human rights by addressing issues of poverty alleviation, healthcare access, education inequality, and sustainable development.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-green-600 text-3xl mb-6 text-center font-normal">Educational Excellence & Community Development</h3>
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              This partnership with various organizations is enabling Mannati Foundations to produce path-breaking and enlightening research on target issues. We focus on developing master trainers who will ensure correct knowledge is imparted to community groups on various government laws and schemes which can prove to be beneficial for marginalized communities. Through our training programs, more than 2,500 community members have been sensitized so far.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-green-600 text-3xl mb-6 text-center font-normal">Teacher Training & School Development</h3>
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              Under this partnership, a comprehensive training module for teachers "Safety and Security of Children in Schools" has been developed, which has been useful during training of 3,200 government school teachers across multiple states and training of 180 teachers in rural areas in 2024.
            </p>
          </div>

          {/* Image Gallery */}
          <div className="my-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {galleryImages.map((image, index) => (
                <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-green-600">
                  <div 
                    className="w-full h-64 bg-cover bg-top flex items-center justify-center text-white text-lg"
                    style={{ backgroundImage: `url(${image.src})` }}
                    aria-label={image.alt}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-green-600 text-3xl mb-6 text-center font-normal">Healthcare & Emergency Response</h3>
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              Since the onset of COVID-19 pandemic, our foundation has been a key supporter of healthcare initiatives which has played an instrumental role in relief and adequate response to children in need during the times of crisis in various states across the country.
            </p>
          </div>

          <div className="mb-12">
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              Under various partnerships, Mannati Foundations has been able to distribute healthcare kits to community centers and provide essential supplies. We've also supported the use of modern technology to facilitate remote learning and telehealth services in rural institutions.
            </p>
          </div>

          <div className="mb-12">
            <p className="text-lg leading-relaxed text-gray-600 mb-5 text-justify">
              Community centers supported by our foundation have been strengthened through effective counseling sessions for families as well as provision of emergency support to vulnerable populations across different regions.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Details */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-center mb-12 text-green-600 text-4xl font-semibold">Partnership Impact Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-green-600 hover:border-amber-800 flex flex-col h-full">
                <h4 className="text-green-600 hover:text-amber-800 text-2xl mb-4 font-semibold transition-colors duration-300">
                  {area.title}
                </h4>
                <p className="text-gray-600 leading-relaxed flex-grow">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-gradient-to-br from-green-600 to-amber-800 text-white py-20 mt-16">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-center text-4xl mb-12 uppercase tracking-widest font-bold">Support Our Foundation Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
            {programsData.map((program, index) => (
              <article key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-10 text-center border border-white border-opacity-20 transition-all duration-300 hover:bg-white hover:text-green-600 hover:-translate-y-2 group flex flex-col h-full">
                <h3 className="text-2xl mb-5 text-white group-hover:text-amber-800 transition-colors duration-300">
                  {program.title}
                </h3>
                <p className="text-base leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                <div className="mt-auto">
                  <button 
                    className="bg-gradient-to-r from-amber-800 to-green-600 hover:from-green-600 hover:to-amber-800 text-white px-8 py-3 rounded-full text-base font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-amber-800 group-hover:text-white w-full"
                    onClick={() => handleDonateClick(program.id)}
                  >
                    {donateClicked[program.id] ? 'REDIRECTING...' : 'DONATE'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white flex items-center py-8">
        <div className="max-w-7xl mx-auto px-5 flex flex-col lg:flex-row items-center">
          <div className="flex-1 lg:pr-8 mb-8 lg:mb-0">
            <img src="/Image/img5.jpg" alt="Mannati Foundation Partnership" className="w-full h-auto rounded-lg shadow-lg object-cover object-top" />
          </div>
          <div className="flex-1">
            <h2 className="mb-4 text-black text-3xl font-bold">Partner with Mannati Foundation</h2>
            <p className="text-xl mb-8 text-black opacity-90 leading-relaxed">
              Join hands with Mannati Foundation to drive meaningful change. Your partnership, no matter the scale, fuels our mission to transform lives and communities.
            </p>
            <a href="/contact" className="inline-block px-6 py-3 bg-white text-amber-800 no-underline rounded-lg font-bold border-2 border-amber-800 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-800 hover:text-white hover:shadow-lg">
              Become a Partner Today
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnershipPage;