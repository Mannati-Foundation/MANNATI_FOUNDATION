import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-yellow-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100/20 via-transparent to-yellow-100/20"></div>
        </div>
        
        <div className="text-center z-10 max-w-4xl px-8">
          <p className="text-lg font-medium text-yellow-700 mb-6 tracking-widest uppercase">
            WHO WE ARE
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none">
            <span className="block bg-gradient-to-r from-green-600 via-green-700 to-green-800 bg-clip-text text-transparent">
              BUILDING HOPE,
            </span>
            <span className="block bg-gradient-to-r from-yellow-600 via-yellow-700 to-orange-600 bg-clip-text text-transparent">
              CHANGING LIVES
            </span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            We are a dedicated team of changemakers committed to creating sustainable solutions
            that empower communities and build a better tomorrow for all.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-white to-yellow-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-700 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              OUR MISSION ↓
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
              EMPOWERING COMMUNITIES
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our mission is to create lasting positive change through education, healthcare,
              and sustainable development programs that honor both humanity and our planet.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-16">
            <div className="space-y-8">
              <h3 className="text-3xl font-black text-green-600 mb-8">
                A WORLD WHERE EVERYONE THRIVES
              </h3>
              <p className="text-lg leading-relaxed text-gray-600 mb-8">
                Founded with the belief that every individual deserves access to quality education, healthcare, and equal opportunities, Mannati Foundation works to bridge gaps in communities and build a sustainable future. We design initiatives that address immediate needs while creating long-term capacity for growth, resilience, and self-reliance.
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                Our approach combines grassroots engagement with evidence-based solutions, ensuring every initiative delivers meaningful and measurable impact. By empowering local leaders and fostering sustainable programs, we create lasting change that continues to uplift communities for generations.
              </p>
            </div>
            
            <div className="relative">
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-yellow-300 hover:shadow-3xl transition-shadow duration-300">
                <img 
                  src="/Image/vollenter.jpg" 
                  alt="Community empowerment" 
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h4 className="text-2xl font-bold mb-2">COMMUNITY IMPACT</h4>
                    <p className="text-lg">Working hand-in-hand with local communities to create sustainable change that lasts for generations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-700 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              OUR VALUES ↓
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
              WHAT DRIVES US
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our core values guide every decision we make and every program we implement,
              ensuring that our work remains authentic, effective, and sustainable.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "📖",
                title: "Education for All",
                description: "We believe knowledge is the key to breaking cycles of poverty. Our programs focus on making education accessible, especially for first-generation learners."
              },
              {
                icon: "🐾",
                title: "Care with Compassion",
                description: "From rescuing and feeding stray dogs to promoting kindness towards animals, we stand for a community where every being is valued."
              },
              {
                icon: "🙌",
                title: "Empowering Communities",
                description: "We engage with local people, listen to their needs, and create opportunities that bring dignity, growth, and self-reliance."
              },
              {
                icon: "✨",
                title: "Hope & Humanity",
                description: "Every initiative we take is rooted in empathy and the belief that small actions, when multiplied, create big change."
              },
              {
                icon: "🤝",
                title: "Strengthening Communities",
                description: "Building supportive networks where people uplift and empower each other."
              },
              {
                icon: "🌍",
                title: "Global Vision",
                description: "While we work locally, we think globally. Our programs are designed to scale and adapt to different contexts, creating worldwide networks of positive change."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 text-center border-2 border-green-100 shadow-lg hover:shadow-xl hover:border-green-600 transition-all duration-300">
                <span className="text-6xl mb-6 block">{value.icon}</span>
                <h3 className="text-xl font-bold mb-4 text-green-600 uppercase tracking-wide">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-yellow-50 to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-700 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              OUR TEAM ↓
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
              MEET THE CHANGEMAKERS
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our diverse team brings together decades of experience in international development,
              education, healthcare, and environmental conservation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: "/Image/manish_thakur.jpg",
                name: "Mr. Manish Kumar Thakur",
                role: "DIRECTOR",
                bio: "Mr. Thakur, a visionary leader, drives innovation across IT, infrastructure, and social welfare, blending technical expertise with business acumen to achieve growth and impact."
              },
              {
                image: "/Image/aditi Thakur.jpg",
                name: "Mrs. Aditi Kumari",
                role: "DIRECTOR",
                bio: "Mrs. Aditi Kumari, a dedicated changemaker, drives strategic operations, team growth, and community engagement with knowledge and compassion, making a lasting impact across all ventures."
              },
              {
                image: "im/manish Thakur.jpg",
                name: "Mr. Prakash Kumar",
                role: "HEALTHCARE LEAD",
                bio: "A public health specialist with extensive field experience, Dr. Okafor designs and implements our healthcare initiatives in underserved communities."
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg border-3 border-transparent hover:border-green-600 hover:shadow-2xl transition-all duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-8 text-center">
                  <h3 className="text-xl font-bold text-green-600 mb-2">{member.name}</h3>
                  <p className="text-yellow-700 font-semibold uppercase tracking-wide text-sm mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-green-800 via-green-600 to-yellow-700 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16">
            <div className="inline-block bg-white text-green-600 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              OUR IMPACT ↓
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
              BY THE NUMBERS
            </h2>
            <p className="text-xl text-black/90 max-w-3xl mx-auto leading-relaxed">
              These numbers represent real lives changed, communities empowered,
              and hope restored across the globe.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "100+", label: "LIVES IMPACTED" },
              { number: "3+", label: "COUNTRIES SERVED" },
              { number: "5+", label: "ACTIVE PROGRAMS" },
              { number: "98%", label: "SUCCESS RATE" }
            ].map((stat, index) => (
              <div key={index} className="p-8">
                <div className="text-4xl md:text-5xl font-black mb-4 text-white drop-shadow-lg">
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

      {/* CTA Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-white to-gray-50 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="inline-block bg-yellow-700 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8 shadow-lg">
              JOIN US ↓
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
              BE PART OF THE CHANGE
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
              Whether through volunteering, donating, or partnering with us,
              there are many ways to join our mission of building a better world.
            </p>
          </div>
          
          <a 
            href="/getinvolved/volunteer" 
            className="inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-full font-bold text-xl uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <span>GET INVOLVED TODAY</span>
            <span>→</span>
          </a>
        </div>
      </section>

     
    </div>
  );
};

export default AboutPage;