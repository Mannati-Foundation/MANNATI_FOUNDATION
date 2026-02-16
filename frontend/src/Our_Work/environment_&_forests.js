import React from 'react';

const EnvironmentForestPage = () => {
  const environmentServices = [
    {
      id: 1,
      image: "/Imageourwork/env1.jpg",
      title: "Afforestation and Reforestation",
      description: "We organize large-scale tree plantation drives and encourage communities to participate in restoring degraded lands and increasing green cover."
    },
    {
      id: 2,
      image: "/Imageourwork/env2.jpg",
      title: "Forest Conservation Programs",
      description: "We work to protect existing forests, wildlife habitats, and natural ecosystems by creating awareness and supporting conservation activities."
    },
    {
      id: 3,
      image: "/Imageourwork/env3.jpg",
      title: "Community Awareness Campaigns",
      description: "We conduct educational workshops, eco-camps, and awareness drives to inspire people to adopt sustainable lifestyles and respect nature."
    },
    {
      id: 4,
      image: "/Imageourwork/env4.jpg",
      title: "Clean and Green Initiatives",
      description: "We lead cleanliness drives, promote waste management practices, and encourage the use of renewable energy to reduce environmental pollution."
    },
    {
      id: 5,
      image: "/Imageourwork/env5.jpg",
      title: "Water and Soil Conservation",
      description: "We support rainwater harvesting, watershed management, and soil protection programs to ensure the sustainability of our natural resources."
    },
    {
      id: 6,
      image: "/Imageourwork/env6.jpg",
      title: "Eco-friendly Alternatives",
      description: "We promote the use of biodegradable products, reduced plastic consumption, and green technologies that help minimize environmental damage."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Introduction Section */}
      <section className="py-16 px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto bg-yellow-50 rounded-3xl p-12">
          <div className="w-full md:w-1/2 lg:max-w-lg">
            <img 
              src="/Imageourwork/env.jpg" 
              alt="Environment and Forest" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='320' viewBox='0 0 400 320'%3E%3Crect width='400' height='320' fill='%23f0f9ff'/%3E%3Cpath d='M200 80c-40 0-80 20-80 60v80c0 40 40 60 80 60s80-20 80-60v-80c0-40-40-60-80-60z' fill='%2334d399'/%3E%3Cpath d='M200 100c-30 0-60 15-60 45v60c0 30 30 45 60 45s60-15 60-45v-60c0-30-30-45-60-45z' fill='%2310b981'/%3E%3Ctext x='50%25' y='90%25' font-size='16' text-anchor='middle' fill='%236b7280'%3EEnvironment & Forest%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Environment and Forest</h1>
            <div className="text-lg text-yellow-700 leading-relaxed space-y-4">
              <p>
                At Mannati Foundation, we believe that protecting the environment and conserving forests is not just
                a responsibility—it is a commitment to future generations. A healthy planet ensures a healthier life
                for all, and our actions today will determine the sustainability of tomorrow.
              </p>
              <p>
                Our mission goes beyond preservation. We strive to restore green cover, conserve natural resources,
                and protect biodiversity through awareness, community participation, and eco-friendly practices.
                From tree plantation drives and clean-up campaigns to promoting renewable energy and sustainable
                living, we work to combat climate change and inspire individuals to adopt environmentally conscious
                lifestyles.
              </p>
              <p>
                Together, we can nurture a greener, cleaner, and more sustainable world where people and nature
                coexist in harmony.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards - First Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {environmentServices.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-48">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23ecfdf5'/%3E%3Cpath d='M150 50c-20 0-40 10-40 30v40c0 20 20 30 40 30s40-10 40-30V80c0-20-20-30-40-30z' fill='%2334d399'/%3E%3Ctext x='50%25' y='90%25' font-size='14' text-anchor='middle' fill='%236b7280'%3E${service.title}%3C/text%3E%3C/svg%3E`;
                    }}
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
            src="/Imageourwork/envmiddle.webp" 
            alt="Environmental Conservation" 
            className="w-full h-64 md:h-96 object-cover object-top rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Crect width='800' height='400' fill='%23f0fdf4'/%3E%3Cpath d='M100 300c50-50 150-100 200-80s100 20 150-20 100-60 150-40 100 40 150 20v100H100z' fill='%2334d399'/%3E%3Cpath d='M150 280c40-40 120-80 160-60s80 16 120-16 80-48 120-32 80 32 120 16v80H150z' fill='%2310b981'/%3E%3Ccircle cx='200' cy='100' r='60' fill='%23fbbf24'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' fill='%236b7280'%3EEnvironmental Conservation%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>
      </section>

      {/* Services Cards - Second Row */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {environmentServices.slice(3, 6).map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-48">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23ecfdf5'/%3E%3Cpath d='M150 50c-20 0-40 10-40 30v40c0 20 20 30 40 30s40-10 40-30V80c0-20-20-30-40-30z' fill='%2334d399'/%3E%3Ctext x='50%25' y='90%25' font-size='14' text-anchor='middle' fill='%236b7280'%3E${service.title}%3C/text%3E%3C/svg%3E`;
                    }}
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
              src="/Imageourwork/envlast.jpg" 
              alt="Nature Conservation" 
              className="w-full h-48 md:h-80 object-cover object-top rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='320' viewBox='0 0 400 320'%3E%3Crect width='400' height='320' fill='%23f0fdf4'/%3E%3Cpath d='M200 80c-40 0-80 20-80 60v80c0 40 40 60 80 60s80-20 80-60v-80c0-40-40-60-80-60z' fill='%2334d399'/%3E%3Cpath d='M200 100c-30 0-60 15-60 45v60c0 30 30 45 60 45s60-15 60-45v-60c0-30-30-45-60-45z' fill='%2310b981'/%3E%3Cpath d='M160 140h80v20h-80z' fill='%23065f46'/%3E%3Cpath d='M170 160h60v20h-60z' fill='%23065f46'/%3E%3Ctext x='50%25' y='90%25' font-size='16' text-anchor='middle' fill='%236b7280'%3ENature Conservation%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
          <div className="w-full md:w-1/2 lg:max-w-2xl text-left">
            <h1 className="text-4xl font-bold text-green-600 mb-6">Protecting Nature, Preserving Tomorrow</h1>
            <div className="text-lg text-yellow-700 leading-relaxed space-y-4">
              <p>
                At <strong>Mannati Foundation</strong>, we are deeply committed to protecting nature, conserving
                forests, and fostering a sustainable environment for future generations. We believe that true progress lies in
                creating a balance between development and ecological preservation.
              </p>
              <p>
                Through initiatives such as <em>tree plantation drives, awareness campaigns, clean energy promotion,
                and community-led conservation projects</em>, we work hand in hand with people to safeguard
                biodiversity and restore our green cover. Our efforts are focused on inspiring individuals to embrace eco-friendly
                lifestyles and take responsibility for nurturing our planet.
              </p>
              <p>
                Together, we can ensure a <strong>greener, healthier, and more resilient tomorrow</strong>—one where
                humans and nature thrive in harmony.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EnvironmentForestPage;