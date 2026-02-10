import { useState } from "react";

export default function VolunteerForm() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    skills: "",
    message: "",
    date: ""
  });

  const [showPopup, setShowPopup] = useState(false); // ✅ Popup state

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/volunteers/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    // Reset form
    setForm({ 
      name: "", mobile: "", email: "", 
      address: "", skills: "", message: "", date: "" 
    });

    // Show Thank You popup
    setShowPopup(true);
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-3">

      {/* ✅ THANK YOU POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 text-center max-w-sm shadow-xl">
            <h2 className="text-2xl font-bold text-green-700 mb-3">🎉 Thank You!</h2>
            <p className="text-gray-700 mb-5">
              Your volunteer application has been submitted successfully.  
              Our team will get back to you soon.
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white w-full max-w-xl rounded-3xl shadow-xl p-8 space-y-5">
        <h1 className="text-3xl font-bold text-green-700 text-center">
          🤝 Become a Volunteer
        </h1>

        <Input label="Full Name" value={form.name} 
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <Input label="Mobile" value={form.mobile} 
          onChange={e => setForm({ ...form, mobile: e.target.value })} />

        <Input type="email" label="Email" value={form.email} 
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <Input label="Address" value={form.address} 
          onChange={e => setForm({ ...form, address: e.target.value })} />

        <Input label="Skills" value={form.skills} 
          onChange={e => setForm({ ...form, skills: e.target.value })} />

        <div>
          <label className="font-semibold">Why you want to join?</label>
          <textarea
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
            required
          ></textarea>
        </div>

        <div>
          <label className="font-semibold">Availability Date</label>
          <input
            type="date"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            required
          />
        </div>

        <button className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-colors">
          Submit Application
        </button>
      </form>
    </div>
  );
}

function Input({ label, type = "text", value, onChange }) {
  return (
    <div>
      <label className="font-semibold">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required
        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}
