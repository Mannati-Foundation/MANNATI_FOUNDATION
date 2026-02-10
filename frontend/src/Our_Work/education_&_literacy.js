import React from 'react';

const EducationLiteracyPage = () => {
  const educationServices = [
    {
      id: 1,
      image: "/Imageourwork/edu1.jpg",
      title: "Schools and Institutions",
      description: "We establish and support schools, colleges, and training centers – from early childhood learning to higher education – ensuring affordable and inclusive access."
    },
    {
      id: 2,
      image: "/Imageourwork/edu2.jpg",
      title: "Free & Affordable Education",
      description: "We provide free or low-cost education to children from poor, disabled, and underprivileged backgrounds, giving them equal opportunities to grow."
    },
    {
      id: 3,
      image: "/Imageourwork/edu3.jpg",
      title: "Scholarships and Financial Aid",
      description: "We offer scholarships, stipends, and financial assistance to deserving students, including support for higher studies in India and abroad."
    },
    {
      id: 4,
      image: "/Imageourwork/edu4.jpg",
      title: "Student Support Facilities",
      description: "We help students with travel, lodging, books, and learning materials to make their educational journey smooth and stress-free."
    },
    {
      id: 5,
      image: "/Imageourwork/env5.jpg",
      title: "Skill Development & Vocational Training",
      description: "We appoint qualified teachers and organize vocational training programs to equip youth with practical skills for employment and entrepreneurship."
    },
    {
      id: 6,
      image: "/Imageourwork/edu6.jpg",
      title: "Educational Publications",
      description: "We publish and distribute books, journals, newsletters, and study materials to spread knowledge and encourage continuous learning."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Introduction Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/edu.jpg" 
              alt="Education and Literacy" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Education and Literacy</h1>
            <p className="text-lg text-yellow-700 leading-relaxed">
              At Mannati Foundation, we strongly believe that education is the most powerful tool to transform
              lives, uplift communities, and break the cycle of poverty. Education not only opens doors to
              opportunities but empowers individuals to shape a brighter and more sustainable future.
              Our mission is to make quality education and literacy accessible to every child, especially those
              from underprivileged backgrounds, ensuring that no child is left behind in the journey of learning.
              By providing resources, guidance, and support, we strive to nurture young minds, ignite curiosity,
              and build the foundation for lifelong growth and success.
            </p>
          </div>
        </div>
      </section>

      {/* Services Cards - First Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationServices.slice(0, 3).map((service) => (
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
            src="/Imageourwork/edumiddle.jpg" 
            alt="Education Programs" 
            className="w-full h-64 md:h-96 object-cover object-top rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Services Cards - Second Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationServices.slice(3, 6).map((service) => (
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
              src="/Imageourwork/edu7.jpg" 
              alt="Bright Future Through Education" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Together for a Brighter Tomorrow</h1>
            <p className="text-lg text-yellow-700 leading-relaxed">
              At Mannati Foundation, we believe that education is the first step toward lasting change. By
              supporting literacy and learning, we are not just shaping young minds—we are shaping the future of
              our communities.
              <br /><br />
              Join us in our mission to ensure that every child has the opportunity to learn, grow, and succeed.
              Together, we can create a world where knowledge empowers, opportunities multiply, and dreams come
              true.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EducationLiteracyPage;