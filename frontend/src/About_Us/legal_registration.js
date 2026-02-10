import React from 'react';

const LegalRegistrationPage = () => {
  const registrationDetails = [
    { icon: "fas fa-building", label: "Registered With", value: "Sub-Registrar" },
    { icon: "fas fa-certificate", label: "Type", value: "Trust" },
    { icon: "fas fa-hashtag", label: "Registration No", value: "7522" },
    { icon: "fas fa-gavel", label: "Act Name", value: "The Indian Trusts Act, 1882" },
    { icon: "fas fa-map-marker-alt", label: "City", value: "Patna" },
    { icon: "fas fa-map", label: "State", value: "Bihar" },
    { icon: "fas fa-calendar-check", label: "Date of Registration", value: "05-05-2025" }
  ];

  const officeBearers = [
    { name: "Manish Kumar Thakur", role: "DIRECTOR", icon: "fas fa-user-tie" },
    { name: "Aditi Kumari", role: "DIRECTOR", icon: "fas fa-user-tie" },
    { name: "Prakash Kumar", role: "Treasurer", icon: "fas fa-user-tie" }
  ];

  const workingSectors = [
    "Civic Issues",
    "Education & Literacy", 
    "Environment & Forests",
    "Health & Family Welfare",
    "Animal Welfare"
  ];

  const contactDetails = [
    {
      label: "Address",
      value: "FIRST Floor, O1, House of Prince Kumar, Main Road, Behind Blue Diamond Hospital, KRITINAGAR, B.H. Colony, Patna, Bihar - 800026"
    },
    {
      label: "Email",
      value: "support@mannatifoundation.org"
    },
    {
      label: "Mobile", 
      value: "9471087724"
    }
  ];

  return (
    <div className="font-sans leading-relaxed text-gray-700 bg-gradient-to-br from-yellow-50 via-yellow-25 to-white overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="h-screen min-h-96 bg-gradient-to-br from-amber-900 via-amber-800 via-yellow-200 via-yellow-100 to-yellow-50 flex items-center justify-center text-center text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-80">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-yellow-100/20 via-amber-800/20 to-transparent"></div>
          <div className="absolute top-20 left-48 w-40 h-40 bg-yellow-100/10 rounded-full"></div>
          <div className="absolute bottom-32 right-32 w-60 h-60 bg-yellow-100/8 rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl px-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-amber-800 bg-clip-text text-transparent">
            MANNATI FOUNDATION TRUST
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light text-gray-700">
            Registered under The Indian Trusts Act, 1882
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-20">
        
        {/* NPO Details Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-yellow-100 text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-800 to-amber-700 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg">
                <i className="fas fa-id-card"></i>
              </div>
              <div className="text-lg font-semibold text-amber-900 mb-2">DARPAN ID</div>
              <div className="text-2xl font-bold text-gray-800">BR/2025/0775515</div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-yellow-100 text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-800 to-amber-700 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="text-lg font-semibold text-amber-900 mb-2">Registration Date</div>
              <div className="text-2xl font-bold text-gray-800">14-08-2025</div>
            </div>
          </div>
        </section>

        {/* Registration Details */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-amber-900 relative">
            Registration Details
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-800 to-yellow-200 rounded-full"></div>
          </h2>
          <div className="bg-white rounded-3xl p-10 shadow-lg border border-yellow-100 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {registrationDetails.map((detail, index) => (
                <div key={index} className="flex items-center p-4 bg-yellow-50 rounded-xl transition-all duration-300 hover:bg-yellow-100 hover:translate-x-1 border-l-4 border-amber-800">
                  <i className={`${detail.icon} text-xl text-amber-800 mr-4 w-6`}></i>
                  <div>
                    <div className="text-sm text-amber-900 font-medium mb-1">{detail.label}</div>
                    <div className="text-lg font-semibold text-gray-800">{detail.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Office Bearers */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-amber-900 relative">
            Office Bearers
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-800 to-yellow-200 rounded-full"></div>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {officeBearers.map((bearer, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 text-center shadow-lg border border-yellow-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-50/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="w-18 h-18 bg-gradient-to-br from-amber-800 to-amber-700 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-6 shadow-lg">
                    <i className={bearer.icon}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{bearer.name}</h3>
                  <p className="text-lg text-amber-800 font-medium">{bearer.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Working Sectors */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-amber-900 relative">
            Working Sectors
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-800 to-yellow-200 rounded-full"></div>
          </h2>
          <div className="bg-white rounded-3xl p-10 shadow-lg border border-yellow-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {workingSectors.map((sector, index) => (
                <div key={index} className="flex items-center p-4 bg-yellow-50 rounded-xl transition-all duration-300 hover:bg-yellow-100 hover:translate-x-1">
                  <div className="w-5 h-5 bg-gradient-to-br from-amber-800 to-amber-700 rounded-full flex items-center justify-center text-white text-xs mr-4">
                    <i className="fas fa-check"></i>
                  </div>
                  <div className="font-medium text-gray-800">{sector}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-amber-900 relative">
            Contact Details
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-amber-800 to-yellow-200 rounded-full"></div>
          </h2>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-lg border border-yellow-200">
            {contactDetails.map((contact, index) => (
              <div key={index} className="flex items-start mb-8 last:mb-0 p-4 bg-yellow-25 rounded-xl transition-all duration-300 hover:bg-yellow-100 hover:-translate-y-1">
                <div className="flex-1">
                  <div className="text-lg font-semibold text-amber-900 mb-1">{contact.label}</div>
                  <div className="text-gray-800 leading-relaxed">{contact.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LegalRegistrationPage;