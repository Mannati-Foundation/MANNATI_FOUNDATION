import React from 'react';

const FundraisingCampaignPage = () => {
  const supportAreas = [
    {
      id: 1,
      icon: "📚",
      title: "Free Education & Coaching",
      description: "Provide free education and coaching to underprivileged students, giving them the foundation for a brighter future.",
      gradient: "from-green-600 to-green-400",
      borderColor: "border-green-600"
    },
    {
      id: 2,
      icon: "🏥",
      title: "Healthcare Camps",
      description: "Offer healthcare camps and medical support in rural & slum areas where medical facilities are scarce.",
      gradient: "from-green-400 to-green-600",
      borderColor: "border-green-400"
    },
    {
      id: 3,
      icon: "🍲",
      title: "Food & Essential Supplies",
      description: "Distribute food, clothes, and essential supplies to needy families struggling with basic necessities.",
      gradient: "from-yellow-700 to-yellow-600",
      borderColor: "border-yellow-700"
    },
    {
      id: 4,
      icon: "👩‍🏫",
      title: "Women & Youth Empowerment",
      description: "Empower women and youth with skill training & employment opportunities for sustainable livelihoods.",
      gradient: "from-yellow-600 to-yellow-500",
      borderColor: "border-yellow-600"
    },
    {
      id: 5,
      icon: "🐾",
      title: "Rescue Dogs",
      description: "Provide safe shelter and care to abandoned and stray dogs, Distribute daily meals and clean water to hungry stray dogs.",
      gradient: "from-yellow-600 to-yellow-500",
      borderColor: "border-yellow-600"
    }
  ];

  const helpWays = [
    {
      id: 1,
      icon: "💵",
      title: "Donate",
      description: "Any amount helps us reach more lives. Every rupee counts towards creating positive change.",
      gradient: "from-green-600 to-green-400"
    },
    {
      id: 2,
      icon: "🤝",
      title: "Sponsor a Child",
      description: "Support a child's education and future. Be the reason someone achieves their dreams.",
      gradient: "from-yellow-700 to-yellow-600"
    },
    {
      id: 3,
      icon: "🎁",
      title: "In-kind Support",
      description: "Books, clothes, medicines, or resources are always welcome and deeply appreciated.",
      gradient: "from-green-400 to-green-600"
    },
    {
      id: 4,
      icon: "📢",
      title: "Spread the Word",
      description: "Share our mission with your friends & family. Help us reach more hearts and hands.",
      gradient: "from-yellow-600 to-yellow-800"
    }
  ];

  const handleFormSubmit = () => {
    window.open('https://forms.gle/X4ypdmWJr3xmZGMZ7', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-yellow-50 text-gray-800 font-sans">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-yellow-50 py-20 px-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-green-100/20 to-yellow-100/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-100/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-700 mb-6">
            Fundraising Campaign
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Building a society where no child is deprived of education, no family sleeps hungry, and no life is left behind.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="/getinvolved/donate" 
               className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-10 py-4 rounded-full font-semibold text-lg uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300">
              💵 Donate Now
            </a>
            <a href="/about" 
               className="inline-block bg-transparent border-2 border-yellow-700 text-yellow-700 px-10 py-4 rounded-full font-semibold text-lg uppercase tracking-wide hover:bg-yellow-700 hover:text-white transition-all duration-300">
              ✨ Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-white py-20 px-8 relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 via-yellow-700 to-green-400"></div>
        
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent">
            ✨ About Us
          </h2>
          
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-gray-50 to-white p-12 rounded-2xl shadow-lg border border-green-100">
            <p className="text-xl text-gray-700 leading-relaxed">
              Mannati Foundation is a registered trust dedicated to uplifting underprivileged communities through 
              <strong className="text-green-600"> education, healthcare, skill development, and social welfare programs</strong>. 
              Our mission is to bring hope, dignity, and opportunities to those who need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Need Support Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              💙 Why We Need Your Support
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every day, thousands of children, women, and families struggle without access to basic necessities. 
              With your contribution, we can:
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportAreas.map((area) => (
              <div key={area.id} 
                   className={`bg-white p-8 rounded-2xl shadow-lg text-center border-t-4 ${area.borderColor} border border-green-100 hover:shadow-xl transition-all duration-300`}>
                <div className={`w-20 h-20 bg-gradient-to-br ${area.gradient} rounded-full mx-auto mb-6 flex items-center justify-center text-3xl shadow-lg`}>
                  {area.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How You Can Help Section */}
      <section className="bg-gradient-to-br from-white to-yellow-50 py-20 px-8 relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-green-100/20 to-yellow-100/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              🌟 How You Can Help
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Your generosity can <strong className="text-green-600">change lives</strong>. Here's how you can contribute:
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpWays.map((way) => (
              <div key={way.id} 
                   className={`bg-gradient-to-br ${way.gradient} text-white p-8 rounded-2xl text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full transform translate-x-8 -translate-y-8"></div>
                <div className="text-4xl mb-4">{way.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{way.title}</h3>
                <p className="opacity-90 leading-relaxed">{way.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="bg-gradient-to-br from-yellow-800 to-yellow-700 text-white py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-700/10 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8 drop-shadow-lg">
            ❤️ Join Hands with Mannati Foundation
          </h2>
          <p className="text-xl mb-12 opacity-95 leading-relaxed drop-shadow-sm">
            Together, we can build a society where <strong>no child is deprived of education, no family sleeps hungry, and no life is left behind</strong>.
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-10 mb-12">
            <div className="inline-block bg-green-600 px-8 py-4 rounded-full mb-8 shadow-lg border border-white/30">
              <h3 className="text-2xl font-semibold">🎯 Scan to Donate</h3>
            </div>
            
            <div className="bg-white border-4 border-green-600 rounded-2xl p-6 mx-auto max-w-xs mb-8 shadow-lg hover:scale-105 transition-transform duration-300">
              <img src="/Image/QRCODE.jpg" 
                   alt="QR Code for UPI Payment" 
                   className="w-48 h-48 mx-auto mb-4 bg-white p-4 rounded-lg shadow-md"
              />
              <div className="text-gray-800 font-semibold">
                📱 UPI Payment<br />
                <span className="text-gray-600 text-sm font-normal">Scan with any UPI app to make donation</span>
              </div>
            </div>
            
            <p className="text-white/90 text-sm mb-6 px-4">
              Scan this QR code with any UPI payment app (PhonePe, Google Pay, Paytm, etc.) to make your donation instantly and securely.
            </p>
            
            <button
              onClick={handleFormSubmit}
              className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              📝 Submit Details After Payment
            </button>
            
            <div className="bg-red-900/20 text-white/90 text-sm p-4 rounded-lg border-l-4 border-green-400 mt-6">
              💡 After making payment, please click the button above to submit your details for receipt and updates.
            </div>
          </div>
          
          <div className="text-2xl font-semibold drop-shadow-lg">
            👉 <strong>Donate today. Support tomorrow. Change forever.</strong>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            🤝 Be the Change You Want to See
          </h3>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Every contribution, no matter how small, creates ripples of positive change. 
            Join thousands of compassionate hearts who are already making a difference.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a href="/getinvolved/donate" 
               className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-10 py-4 rounded-full font-semibold text-lg uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300">
              💖 Make a Donation
            </a>
            <a href="/contact" 
               className="inline-block bg-white border-2 border-yellow-700 text-yellow-700 px-10 py-4 rounded-full font-semibold text-lg uppercase tracking-wide hover:bg-yellow-700 hover:text-white transition-all duration-300">
              📞 Contact Us
            </a>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-600">
            <p className="text-lg text-gray-800 italic leading-relaxed">
              <strong>"The best way to find yourself is to lose yourself in the service of others."</strong><br />
              <span className="text-yellow-700 text-base">- Mahatma Gandhi</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FundraisingCampaignPage;