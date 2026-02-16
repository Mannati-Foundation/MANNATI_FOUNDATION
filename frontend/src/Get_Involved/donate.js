import React from 'react';
import { useNavigate } from 'react-router-dom';

const DonatePage = () => {
  const navigate = useNavigate();

  const donationAreas = [
    {
      id: 1,
      image: "/Image/education1.webp",
      title: "Education",
      description: "School supplies, tuition, and scholarships for underprivileged children."
    },
    {
      id: 2,
      image: "/Image/doctor1.webp",
      title: "Healthcare",
      description: "Free medical camps, medicines, and awareness programs."
    },
    {
      id: 3,
      image: "/Image/women.png",
      title: "Women & Youth Empowerment",
      description: "Skill training, mentorship, and livelihood opportunities."
    },
    {
      id: 4,
      image: "/Image/plant3.webp",
      title: "Environment",
      description: "Plantation drives, clean water initiatives, and sustainability programs."
    },
    {
      id: 5,
      image: "/Image/food1.webp",
      title: "Food & Relief",
      description: "Support for disaster-hit and undernourished communities."
    },
    {
      id: 6,
      image: "/Image/dog1.webp",
      title: "Animal Welfare (Dogs)",
      description: "Rescue, vaccination, sterilization, and adoption support for stray dogs. Community awareness, feeding drives, and emergency care with local vets."
    }
  ];

  const waysToGive = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=200&fit=crop&crop=center",
      title: "One-Time Donation",
      description: "Make an immediate impact with your gift. Perfect for special occasions or when you want to contribute to a specific cause.",
      example: "Any amount welcome - every rupee counts!"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=400&h=200&fit=crop&crop=center",
      title: "Monthly Giving",
      description: "Join our Circle of Hope by supporting us every month. Sustainable funding helps us plan better programs.",
      example: "₹500/month = ₹6,000 annual impact"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=200&fit=crop&crop=center",
      title: "Sponsor a Child/Family",
      description: "Directly change the life of someone in need. Get regular updates and build a personal connection.",
      example: "₹2,000/month sponsors a child's education"
    }
  ];

  const whyChooseUs = [
    {
      title: "100% Transparency",
      description: "Regular reports and updates on how your donation is being used with complete financial transparency."
    },
    {
      title: "Direct Impact",
      description: "Funds go where they are needed most, directly to the communities and causes that require support."
    },
    {
      title: "Community of Changemakers",
      description: "You become part of a community of people working together to create positive change in the world."
    }
  ];

  const handleFormSubmit = () => {
    // Changed from opening Google Form to navigating to the DonationForm route
    navigate("/donate-now");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-800 font-sans">
      
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-yellow-50 via-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/20 to-transparent"></div>
        
        <div className="flex items-center justify-center min-h-screen px-8 py-16">
          <div className="text-center max-w-4xl bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border-4 border-yellow-100 relative z-10">
            <div className="inline-block bg-yellow-700 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest mb-8">
              Mannati Foundation
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent">
              Your Gift Can Change a Life
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Every contribution brings hope to someone in need. When you donate, you are not just giving money.
            </p>
            <div className="bg-yellow-50 p-6 rounded-2xl border-l-4 border-green-600 text-lg font-semibold text-yellow-700 italic">
              You are giving hope. You are building futures. You are saving lives.
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-8 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-6">
                  Donate to Mannati Foundation
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  At Mannati Foundation, we believe in building stronger communities. We're dedicated to empowering minds through education, providing a safety net for families, and giving a voice to the voiceless in animal welfare. We work tirelessly to protect our planet and create a sustainable future for all.
                </p>

                <div className="bg-yellow-50 p-8 rounded-2xl border-4 border-yellow-200 text-center">
                  <h3 className="text-2xl font-bold text-yellow-700 mb-4">Every Contribution Matters</h3>
                  <p className="text-lg text-gray-700">
                    No contribution is too small. Even ₹100 can buy a child's school supplies, ₹500 can provide medical aid, and ₹1000 can sponsor meals for a family.
                  </p>
                </div>
              </div>

              {/* Where Your Donation Goes */}
              <div>
                <h3 className="text-3xl font-bold text-green-600 mb-8 text-center">
                  Where Your Donation Goes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {donationAreas.map((area) => (
                    <div key={area.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-yellow-100 hover:border-green-600 hover:shadow-xl transition-all duration-300">
                      <img 
                        src={area.image} 
                        alt={area.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-6">
                        <h4 className="text-lg font-bold text-yellow-700 mb-3">{area.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{area.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white rounded-3xl p-8 border-4 border-yellow-100 shadow-xl text-center lg:sticky lg:top-8">
              <h3 className="text-2xl font-bold text-yellow-700 uppercase tracking-wide mb-6">
                Scan to Donate
              </h3>
              
              <div className="bg-white rounded-2xl p-5 inline-block mb-6 shadow-lg border border-gray-200">
                <img 
                  src="/Image/QRCODE.jpg" 
                  alt="UPI QR Code for Donation" 
                  className="w-52 h-auto rounded-lg"
                />
              </div>
              
              <p className="text-gray-600 mb-8 leading-relaxed">
                Scan this QR code with any UPI payment app (PhonePe, Google Pay, Paytm, etc.) to make your donation instantly and securely.
              </p>
              
              <button
                onClick={handleFormSubmit}
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 px-6 rounded-full font-bold text-lg uppercase tracking-wide hover:from-green-700 hover:to-green-600 transition-all duration-300 shadow-lg hover:shadow-xl mb-6"
              >
                Submit Details After Payment
              </button>
              
              <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-green-600 text-sm font-semibold text-yellow-700">
                After making payment, please click the button above to submit your details for receipt and updates.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="py-16 px-8 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-green-600 to-yellow-700 bg-clip-text text-transparent">
            Ways to Give
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {waysToGive.map((way) => (
              <div key={way.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-yellow-100 hover:border-green-600 hover:shadow-xl transition-all duration-300">
                <img 
                  src={way.image} 
                  alt={way.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-yellow-700 mb-4">{way.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{way.description}</p>
                  <div className="bg-yellow-50 p-3 rounded-lg text-sm font-semibold text-yellow-700">
                    {way.example}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-8 bg-gradient-to-br from-gray-50 to-yellow-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-12">
            Why Donate to Mannati Foundation?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border-2 border-yellow-100 shadow-lg hover:border-green-600 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-green-600 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-8 bg-gradient-to-br from-green-600 to-yellow-700 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Together, We Can Create Change
          </h2>
          <p className="text-xl leading-relaxed mb-8 opacity-95">
            Together, we can create a world filled with hope, kindness, and opportunity. Your donation today becomes someone's hope tomorrow.
          </p>
          <div className="bg-white/20 p-8 rounded-2xl border-2 border-white/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-yellow-100 mb-4">
              Start Making a Difference Today
            </h3>
            <p className="text-lg opacity-95">
              Scan the QR code above to begin your journey of creating positive impact in communities worldwide.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DonatePage;