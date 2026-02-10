import React from 'react';

const HealthFamilyWelfarePage = () => {
  const healthServices = [
    {
      id: 1,
      image: "/Imageourwork/health2.jpg",
      title: "Healthcare Services",
      description: "We provide free or low-cost medical check-ups, treatments, and health camps to ensure accessible healthcare for underprivileged communities."
    },
    {
      id: 2,
      image: "/Imageourwork/health3.jpg",
      title: "Family Welfare Programs",
      description: "We promote family planning, maternal and child health, and nutrition programs to support healthy families and reduce health disparities."
    },
    {
      id: 3,
      image: "/Imageourwork/health1.jpg",
      title: "Health Awareness Campaigns",
      description: "We conduct workshops and campaigns to educate communities on preventive healthcare, hygiene, and disease prevention."
    },
    {
      id: 4,
      image: "/Imageourwork/health4.jpg",
      title: "Mental Health Support",
      description: "We offer counseling services and mental health awareness programs to address emotional well-being and reduce stigma."
    },
    {
      id: 5,
      image: "/Imageourwork/health5.jpg",
      title: "Mobile Medical Units",
      description: "We deploy mobile medical units to reach remote areas, providing essential healthcare services to underserved populations."
    },
    {
      id: 6,
      image: "/Imageourwork/health6.jpg",
      title: "Nutrition and Wellness",
      description: "We distribute nutritional supplements and promote wellness programs to improve overall health and combat malnutrition."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Introduction Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/health.jpg" 
              alt="Health and Family Welfare" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Health and Family Welfare</h1>
            <div className="text-lg text-yellow-700 leading-relaxed space-y-4">
              <p>
                At <strong>Mannati Foundation</strong>, we believe that access to quality healthcare is a
                fundamental right that transforms lives, empowers families, and strengthens entire communities. Good
                health is the foundation of progress, and we are dedicated to making healthcare affordable,
                accessible, and inclusive for all.
              </p>
              <p>
                Our mission is to provide <em>comprehensive health services, awareness programs, and family welfare
                initiatives</em> that prioritize the needs of the underprivileged. From organizing <strong>free
                medical camps, maternal and child care programs, vaccination drives, and nutrition awareness
                campaigns</strong> to supporting mental well-being, we strive to ensure a healthier society.
              </p>
              <p>
                Together, we can create a future where every individual, regardless of background, has the
                opportunity to live a life of health, dignity, and well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards - First Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthServices.slice(0, 3).map((service) => (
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
            src="/Imageourwork/healthmiddle.jpg" 
            alt="Health Programs" 
            className="w-full h-64 md:h-96 object-cover object-top rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Services Cards - Second Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthServices.slice(3, 6).map((service) => (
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
              src="/Imageourwork/healthlast.jpg" 
              alt="Healthier Tomorrow" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Towards a Healthier Tomorrow</h1>
            <div className="text-lg text-yellow-700 leading-relaxed space-y-4">
              <p>
                At <strong>Mannati Foundation</strong>, we believe that good health and family welfare are the
                foundations of a stronger society. Through healthcare access, awareness, and support, we strive to ensure that no one
                is left behind.
              </p>
              <p>
                Together, we can create a future where every individual lives with dignity, every family feels
                secure, and communities grow healthier and stronger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Button */}
      
    </div>
  );
};

export default HealthFamilyWelfarePage;