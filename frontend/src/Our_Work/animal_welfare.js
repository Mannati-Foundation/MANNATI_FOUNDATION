import React from 'react';

const AnimalWelfarePage = () => {
  const welfareServices = [
    {
      id: 1,
      image: "/Imageourwork/animalShelter.jpg",
      title: "Animal Shelters",
      description: "Establishing shelters for stray, abandoned, and injured animals to provide food, care, and medical support."
    },
    {
      id: 2,
      image: "/Imageourwork/vcare.jpg",
      title: "Veterinary Care",
      description: "Organizing free veterinary health camps, vaccinations, and sterilization programs for pets and street animals."
    },
    {
      id: 3,
      image: "/Imageourwork/widlifeprotection.jpg",
      title: "Wildlife Protection", 
      description: "Supporting conservation efforts for endangered species, preventing illegal hunting, and safeguarding natural habitats."
    },
    {
      id: 4,
      image: "/Imageourwork/feedingpro.jpg",
      title: "Feeding Programs",
      description: "Arranging community-driven feeding initiatives to ensure no stray animal goes hungry."
    },
    {
      id: 5,
      image: "/Imageourwork/awareness.jpg",
      title: "Awareness Campaigns",
      description: "Educating communities on animal rights, responsible pet ownership, and the importance of biodiversity."
    },
    {
      id: 6,
      image: "/Imageourwork/animal_welfare.jpg",
      title: "Rescue & Rehabilitation",
      description: "Rescuing mistreated, trafficked, or circus animals and rehabilitating them in safe environments."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Introduction Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/aw.jpg" 
              alt="Animal Welfare" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Animal Welfare</h1>
            <p className="text-lg text-yellow-700 leading-relaxed">
              At Mannati Foundation, we are committed to protecting and caring for animals by providing shelter,
              medical care, and promoting compassion through community-driven initiatives and awareness campaigns.
              Our dedicated efforts focus on ensuring the well-being of stray, abandoned, and injured animals
              through comprehensive programs that include veterinary care, feeding initiatives, and wildlife
              protection. We work tirelessly to raise awareness about animal rights, advocate against cruelty, and
              foster a culture of empathy and responsibility towards all living beings. Join us in our mission to
              create a world where animals are treated with the respect and care they deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Services Cards - First Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {welfareServices.slice(0, 3).map((service) => (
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
            src="/Imageourwork/widllifemiddle.jpg" 
            alt="Wildlife Protection" 
            className="w-full h-64 md:h-96 object-cover object-top rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Services Cards - Second Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {welfareServices.slice(3, 6).map((service) => (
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
              src="/Imageourwork/aw2.jpg" 
              alt="Animal Welfare Support" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Make a Difference Today</h1>
            <p className="text-lg text-yellow-700 leading-relaxed">
              At Mannati Foundation, we believe every life deserves compassion and care. With your support, we can
              continue to provide shelter, medical care, and a voice for animals in need. Join us in our mission
              to create a world where all animals are treated with respect and kindness.
              <br /><br />
              Together, we can turn compassion into action. Support animal welfare today.
            </p>
          </div>
        </div>
      </section>

   
    </div>
  );
};

export default AnimalWelfarePage;