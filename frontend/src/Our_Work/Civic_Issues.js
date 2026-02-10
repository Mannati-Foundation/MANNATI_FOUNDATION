import React from 'react';

const CivicIssuesPage = () => {
  const civicServices = [
    {
      id: 1,
      image: "/Imageourwork/civic1.jpg",
      title: "Cleanliness and Sanitation",
      description: "We organize cleanliness drives, awareness campaigns, and waste management programs to ensure healthier and hygienic surroundings for everyone."
    },
    {
      id: 2,
      image: "/Imageourwork/civic2.jpg",
      title: "Traffic and Road Safety",
      description: "We conduct workshops and campaigns on safe driving, traffic rules, and pedestrian safety, aiming to reduce accidents and promote discipline on roads."
    },
    {
      id: 3,
      image: "/Imageourwork/civic3.jpg",
      title: "Public Infrastructure Support",
      description: "We work with local communities to improve access to clean water, sanitation, lighting, and public amenities, ensuring better quality of life."
    },
    {
      id: 4,
      image: "/Imageourwork/civic4.jpg",
      title: "Anti-Corruption Awareness",
      description: "We encourage transparency, honesty, and accountability through awareness drives and public discussions, empowering citizens to stand against corruption."
    },
    {
      id: 5,
      image: "/Imageourwork/civic5.jpg",
      title: "Urban Development and Sustainability",
      description: "We promote eco-friendly practices, green spaces, and sustainable solutions to make cities more livable for future generations."
    },
    {
      id: 6,
      image: "/Imageourwork/civic6.jpg",
      title: "Citizen Rights and Duties",
      description: "We spread awareness about fundamental rights and responsibilities, encouraging active public participation to strengthen democracy."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Introduction Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/civic.jpg" 
              alt="Civic Issues" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Civic Issues</h1>
            <div className="space-y-4 text-lg text-yellow-700 leading-relaxed">
              <p>
                At <strong>Mannati Foundation</strong>, we strongly believe that civic responsibility begins with
                each of us. Every individual has the power to contribute to positive change, and when we act together, we can
                transform our surroundings for the better.
              </p>
              <p>
                Our vision is to build <em>cleaner, safer, and more responsible communities</em> where citizens take
                pride in their environment and actively participate in its improvement. We focus not only on identifying
                civic problems such as waste management, sanitation, and public safety, but also on <strong>inspiring action and
                solutions</strong> that make a lasting difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards - First Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {civicServices.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-48">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-semibold text-green-600 mb-4">{service.title}</h3>
                  <p className="text-yellow-700 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transition Image */}
      <section className="py-8 px-8">
        <div className="max-w-6xl mx-auto">
          <img 
            src="/Imageourwork/civicmiddle.jpg" 
            alt="Civic Issues Programs" 
            className="w-full h-64 md:h-96 object-cover object-top rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Services Cards - Second Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {civicServices.slice(3, 6).map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-48">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-semibold text-green-600 mb-4">{service.title}</h3>
                  <p className="text-yellow-700 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row-reverse items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/civiclast.jpg" 
              alt="Civic Responsibility" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Building Civic Responsibility</h1>
            <p className="text-lg text-yellow-700 leading-relaxed">
              At Mannati Foundation, we believe that meaningful change starts with collective responsibility. Civic
              issues affect every one of us, and by working together, we can create cleaner surroundings, safer
              neighborhoods, and communities that thrive on respect and accountability.
              <br /><br />
              Our goal is not only to highlight challenges but also to inspire solutions—encouraging citizens to
              take part in shaping a society where responsibility, awareness, and action go hand in hand.
            </p>
          </div>
        </div>
      </section>

    
    </div>
  );
};

export default CivicIssuesPage;