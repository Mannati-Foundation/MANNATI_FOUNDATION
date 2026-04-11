import { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL;

export default function ManageDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await fetch(`${API}/api/donations/all`, {
          headers: { Authorization: localStorage.getItem("adminToken") },
        });
        const data = await res.json();
        if (mounted) setDonations(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load donations", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []);

  // Helper to format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const update = async (id, status) => {
    try {
      await fetch(`${API}/api/donations/status/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("adminToken"),
        },
        body: JSON.stringify({ status }),
      });
      setDonations((d) =>
        d.map((x) => (x._id === id ? { ...x, status } : x))
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const del = async (id) => {
    if (!window.confirm("Are you sure you want to delete this donation?"))
      return;
    try {
      await fetch(`${API}/api/donations/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: localStorage.getItem("adminToken") },
      });
      setDonations((d) => d.filter((x) => x._id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const downloadReceipt = (id) => {
    const token = localStorage.getItem("adminToken");

    fetch(`${API}/api/donations/receipt/${id}`, {
      headers: { Authorization: token },
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Donation_Receipt_${id}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      })
      .catch(() => alert("Failed to download receipt"));
  };

  if (loading)
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center text-green-700 font-semibold text-lg animate-pulse">
        Loading Donations...
      </div>
    );

  return (
    <div className="h-screen bg-gray-50 p-4 md:p-8 font-sans flex flex-col overflow-hidden">
      <div className="max-w-7xl mx-auto mb-6 w-full flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-md border-t-4 border-green-700 flex-shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-green-700">
            💰 Manage Donations
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track and verify financial contributions
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full flex-1 overflow-y-auto pb-10 custom-scrollbar">
        {donations.length === 0 && (
          <div className="text-center py-10 bg-white rounded-xl shadow-sm">
            <p className="text-gray-400">No donations found.</p>
          </div>
        )}

        {/* MOBILE VIEW */}
        <div className="md:hidden space-y-4">
          {donations.map((d) => (
            <div
              key={d._id}
              className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-600"></div>

              <div className="flex justify-between items-start mb-3 pl-2">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {d.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{d.mobile}</p>
                  <p className="text-gray-500 text-xs truncate max-w-[180px]">
                    {d.email}
                  </p>

                  {/* ✅ NEW PROPER DATE SECTION (FROM DATABASE) */}
                  <div className="mt-3 bg-gray-50 px-3 py-2 rounded-md text-sm">
                    <p className="text-gray-500 font-semibold">
                      📅 Donation Date:
                    </p>
                    <p className="text-gray-700">
                      {formatDate(d.date)}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-xl font-bold text-green-600">
                    ₹{d.amount}
                  </span>
                  <span
                    className={`mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${
                      d.status === "Approved"
                        ? "bg-green-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {d.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100 pl-2">
                {d.status !== "Approved" && (
                  <button
                    onClick={() => update(d._id, "Approved")}
                    className="bg-green-100 text-green-700 hover:bg-green-200 py-2 rounded font-bold text-sm transition"
                  >
                    ✓ Approve
                  </button>
                )}

                {d.status === "Approved" && (
                  <>
                    <button
                      onClick={() => update(d._id, "Pending")}
                      className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 py-2 rounded font-bold text-sm transition"
                    >
                      ✕ Unapprove
                    </button>

                    <button
                      onClick={() => downloadReceipt(d._id)}
                      className="bg-blue-100 text-blue-700 hover:bg-blue-200 py-2 rounded font-bold text-sm transition"
                    >
                      📄 Receipt
                    </button>
                  </>
                )}

                <button
                  onClick={() => del(d._id)}
                  className="bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded font-bold text-sm transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP VIEW */}
        <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-green-700 text-white sticky top-0 z-10">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Mode</th>
                  <th className="p-4">Transaction ID</th>
                  <th className="p-4">Purpose</th>
                  <th className="p-4">Date</th> {/* FROM DATABASE */}
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {donations.map((d) => (
                  <tr key={d._id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-semibold text-gray-800">
                      {d.name}
                    </td>
                    <td className="p-4 text-gray-600">{d.mobile}</td>
                    <td className="p-4 text-gray-500">{d.email}</td>
                    <td className="p-4 font-bold text-green-600">
                      ₹{d.amount}
                    </td>
                    <td className="p-4">{d.mode}</td>
                    <td className="p-4 text-xs text-gray-500 font-mono">
                      {d.transactionId}
                    </td>
                    <td className="p-4">{d.purpose}</td>

                    {/* ✅ DATE COLUMN FROM DATABASE */}
                    <td className="p-4 text-sm text-gray-500">
                      {formatDate(d.date)}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          d.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      {d.status !== "Approved" && (
                        <button
                          onClick={() => update(d._id, "Approved")}
                          className="bg-green-600 text-white px-3 py-1.5 rounded shadow hover:bg-green-700 transition text-sm"
                        >
                          Approve
                        </button>
                      )}

                      {d.status === "Approved" && (
                        <>
                          <button
                            onClick={() => update(d._id, "Pending")}
                            className="bg-yellow-500 text-white px-3 py-1.5 rounded shadow hover:bg-yellow-600 transition text-sm"
                          >
                            Unapprove
                          </button>

                          <button
                            onClick={() => downloadReceipt(d._id)}
                            className="bg-blue-600 text-white px-3 py-1.5 rounded shadow hover:bg-blue-700 transition text-sm"
                          >
                            PDF
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => del(d._id)}
                        className="bg-red-100 text-red-600 px-3 py-1.5 rounded hover:bg-red-200 transition text-sm font-bold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
