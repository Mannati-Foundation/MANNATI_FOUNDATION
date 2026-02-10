import { useState } from "react";

export default function DonationForm() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    amount: "",
    mode: "UPI",
    transactionId: "",
    purpose: "",
    date: "", // ✅ NEW DATE FIELD
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/donations/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Donation failed");

      // Show Thank You Popup
      setShowPopup(true);

      // Clear form
      setForm({
        name: "",
        mobile: "",
        email: "",
        amount: "",
        mode: "UPI",
        transactionId: "",
        purpose: "",
        date: "", // ✅ RESET DATE ALSO
      });
    } catch (err) {
      alert("❌ Donation Failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-3 py-8">
      {/* THANK YOU POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-scale">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-green-700 mb-2">
              Thank You for Your Donation!
            </h2>
            <p className="text-gray-600 mb-6">
              Your contribution is greatly appreciated and will help us make a
              difference.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-xl sm:max-w-2xl rounded-3xl shadow-xl p-6 sm:p-10 space-y-5"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-green-700 text-center mb-4">
          💰 Make a Donation
        </h1>

        <Input
          value={form.name}
          label="Donor Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <Input
          value={form.mobile}
          label="Mobile Number"
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />

        <Input
          value={form.email}
          type="email"
          label="Email Address"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <Input
          value={form.amount}
          type="number"
          label="Donation Amount (₹)"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        {/* ✅ NEW DATE INPUT ADDED */}
        <Input
          value={form.date}
          type="date"
          label="Donation Date"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <div>
          <label className="block font-semibold mb-1">Payment Mode</label>
          <select
            value={form.mode}
            className="w-full border rounded-xl p-3"
            onChange={(e) => setForm({ ...form, mode: e.target.value })}
          >
            <option>UPI</option>
            <option>Card</option>
            <option>Net Banking</option>
          </select>
        </div>

        <Input
          value={form.transactionId}
          label="Transaction ID"
          onChange={(e) =>
            setForm({ ...form, transactionId: e.target.value })
          }
        />

        <div>
          <label className="block font-semibold mb-1">
            Purpose of Donation
          </label>
          <select
            value={form.purpose}
            className="w-full border rounded-xl p-3"
            onChange={(e) =>
              setForm({ ...form, purpose: e.target.value })
            }
            required
          >
            <option value="">-- Select Cause --</option>
            <option>Education Support</option>
            <option>Health & Medical</option>
            <option>Food Distribution</option>
            <option>Women Empowerment</option>
            <option>Environment Protection</option>
          </select>
        </div>

        <button className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 text-lg transition">
          Submit & Pay
        </button>
      </form>
    </div>
  );
}

function Input({ label, type = "text", value, onChange }) {
  return (
    <div>
      <label className="block mb-1 font-semibold">{label}</label>
      <input
        value={value}
        type={type}
        onChange={onChange}
        className="w-full border rounded-xl p-3"
        required
      />
    </div>
  );
}
