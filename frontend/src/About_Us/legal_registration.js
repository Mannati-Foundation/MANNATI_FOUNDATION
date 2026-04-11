import React from 'react';

const LegalRegistrationPage = () => {
  const registrationDetails = [
    { icon: "fas fa-landmark", label: "Authority", value: "Sub-Registrar" },
    { icon: "fas fa-file-contract", label: "Entity Type", value: "Trust" },
    { icon: "fas fa-fingerprint", label: "Registration No", value: "7522" },
    { icon: "fas fa-balance-scale", label: "Governing Act", value: "The Indian Trusts Act, 1882" },
    { icon: "fas fa-map-marker-alt", label: "Jurisdiction", value: "Patna, Bihar" },
    { icon: "fas fa-calendar-alt", label: "Date Established", value: "May 02, 2025" }
  ];

  const officeBearers = [
    { name: "Manish Kumar Thakur", role: "Managing Treasure", icon: "fas fa-user-tie", desc: "Executive Oversight" },
    { name: "Aditi Kumari", role: "Executive Treasure", icon: "fas fa-user-tie", desc: "Strategic Planning" },
    { name: "Prakash Kumar", role: "Executive Treasure", icon: "fas fa-wallet", desc: "Financial Governance" }
  ];

  const workingSectors = [
    { title: "Civic Issues", icon: "fa-users-cog" },
    { title: "Education & Literacy", icon: "fa-book-reader" },
    { title: "Environment & Forests", icon: "fa-leaf" },
    { title: "Health & Family Welfare", icon: "fa-heartbeat" },
    { title: "Animal Welfare", icon: "fa-paw" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Professional Font Import */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap');
          .font-heading { font-family: 'Playfair Display', serif; }
          .font-main { font-family: 'Inter', sans-serif; }`}
      </style>

      {/* --- MINIMALIST HERO --- */}
      <section className="relative py-24 px-6 bg-slate-900 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/10 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Compliance & Transparency</span>
          <h1 className="font-heading text-4xl md:text-6xl text-white mb-6 leading-tight">
            Legal Registration <br />& <span className="italic text-amber-400">Governance</span>
          </h1>
          <p className="font-main text-slate-400 max-w-2xl text-lg font-light leading-relaxed">
            The Mannati Foundation Trust is a legally recognized non-profit entity committed to statutory compliance and ethical operation under the Indian regulatory framework.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        {/* --- KEY IDENTIFIERS BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-white p-8 flex items-center gap-6">
            <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 text-2xl">
              <i className="fas fa-id-badge"></i>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Certificate No.</p>
              <p className="text-2xl font-main font-bold text-slate-900 tracking-tight">IN-BR-2500845323</p>
            </div>
          </div>
          <div className="bg-white p-8 flex items-center gap-6">
            <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 text-2xl">
              <i className="fas fa-check-circle"></i>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Registration Status</p>
              <p className="text-2xl font-main font-bold text-slate-900 tracking-tight">Active / Verified</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mt-20">
          
          {/* --- LEFT: LEGAL DATA TABLE --- */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-3xl mb-8 flex items-center gap-4">
              Statutory Details
              <div className="h-px flex-1 bg-slate-100"></div>
            </h2>
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {registrationDetails.map((detail, idx) => (
                    <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                      <td className="py-5 px-8 w-12 text-slate-400">
                        <i className={detail.icon}></i>
                      </td>
                      <td className="py-5 px-4 font-semibold text-slate-500 text-sm uppercase tracking-wider w-48">
                        {detail.label}
                      </td>
                      <td className="py-5 px-8 font-main font-medium text-slate-900">
                        {detail.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* --- WORKING SECTORS --- */}
            <h2 className="font-heading text-3xl mt-16 mb-8 flex items-center gap-4">
              Mission Scope
              <div className="h-px flex-1 bg-slate-100"></div>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {workingSectors.map((sector, idx) => (
                <div key={idx} className="p-6 bg-white border border-slate-100 rounded-2xl hover:border-amber-200 hover:shadow-md transition-all group">
                  <i className={`fas ${sector.icon} text-amber-500 mb-4 block text-xl group-hover:scale-110 transition-transform`}></i>
                  <span className="font-main font-semibold text-slate-800 text-sm leading-tight block">{sector.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* --- RIGHT: LEADERSHIP & CONTACT --- */}
          <div className="space-y-12">
            {/* Leadership */}
            <div>
              <h2 className="font-heading text-2xl mb-8">Board of Trustees</h2>
              <div className="space-y-4">
                {officeBearers.map((bearer, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center">
                      <i className={bearer.icon}></i>
                    </div>
                    <div>
                      <h4 className="font-main font-bold text-slate-900 leading-none mb-1">{bearer.name}</h4>
                      <p className="text-xs text-amber-600 font-bold uppercase tracking-widest">{bearer.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Contact Box */}
            <div className="bg-amber-50 rounded-[2rem] p-8 border border-amber-100">
              <h2 className="font-heading text-2xl mb-6 text-amber-900">Registered Office</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <i className="fas fa-map-marked-alt text-amber-600 mt-1"></i>
                  <p className="text-sm text-slate-700 leading-relaxed font-main">
                   Bhootnath Rd, behind Blue Diamond Hospital Kriti Nagar, Agamkuan, Vijay Nagar Patna, Bihar 800026 — India
                  </p>
                </div>
                <div className="pt-4 border-t border-amber-200/50 space-y-3">
                  <a href="mailto:support@mannatifoundation.org" className="flex items-center gap-3 text-sm font-semibold text-slate-800 hover:text-amber-700 transition-colors">
                    <i className="fas fa-envelope text-amber-600"></i>
                    support@mannatifoundation.org
                  </a>
                  <a href="tel:9471087724" className="flex items-center gap-3 text-sm font-semibold text-slate-800 hover:text-amber-700 transition-colors">
                    <i className="fas fa-phone-alt text-amber-600"></i>
                    +91 94710 87724
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>


    </div>
  );
};

export default LegalRegistrationPage;