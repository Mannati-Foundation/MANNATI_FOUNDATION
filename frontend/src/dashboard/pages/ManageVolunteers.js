import { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL;

export default function ManageVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadVolunteers = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        if (!token) return (window.location.href = "/login");

        const res = await fetch(`${API}/api/volunteers/all`, {
          headers: { Authorization: token },
        });

        if (!res.ok) throw new Error("Unauthorized");

        const data = await res.json();

        if (isMounted) {
          setVolunteers(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      } catch (err) {
        localStorage.removeItem("adminToken");
        window.location.href = "/login";
      }
    };

    loadVolunteers();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`${API}/api/volunteers/status/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Update failed");

      setVolunteers((v) =>
        v.map((x) => (x._id === id ? { ...x, status } : x))
      );
    } catch (err) {
      alert("Status update failed");
    }
  };

  const deleteVolunteer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this volunteer?"))
      return;

    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`${API}/api/volunteers/${id}`, {
        method: "DELETE",
        headers: { Authorization: token },
      });

      if (!res.ok) throw new Error("Delete failed");

      setVolunteers((v) => v.filter((x) => x._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const escapeCSV = (value) => {
    if (!value) return "";
    if (typeof value === "string" && value.includes(",")) {
      return `"${value}"`;
    }
    return value;
  };

  const downloadExcel = () => {
    if (volunteers.length === 0) {
      alert("No data to download");
      return;
    }

    const headers = ["Name,Mobile,Email,Skills,Date,Status"];

    const rows = volunteers.map(
      (v) =>
        `${escapeCSV(v.name)},${escapeCSV(v.mobile)},${escapeCSV(
          v.email
        )},${escapeCSV(v.skills)},${escapeCSV(v.date)},${escapeCSV(
          v.status
        )}`
    );

    const csvContent = [headers, ...rows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "volunteers_data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-green-700 font-semibold text-lg animate-pulse">
        Loading Volunteers...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-md border-t-4 border-green-700">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-700">
            🤝 Volunteers Applications
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage and review volunteer requests
          </p>
        </div>

        <button
          onClick={downloadExcel}
          className="mt-4 md:mt-0 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition transform hover:scale-105 flex items-center gap-2"
        >
          Download Excel
        </button>
      </div>

      {volunteers.length === 0 && (
        <div className="text-center py-10 bg-white rounded-xl shadow-sm max-w-6xl mx-auto">
          <p className="text-gray-400">No volunteers found.</p>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* MOBILE VIEW */}
        <div className="md:hidden space-y-4">
          {volunteers.map((v) => (
            <div
              key={v._id}
              className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {v.name}
                  </h3>
                  <p className="text-green-700 text-sm">{v.mobile}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-bold text-white ${
                    v.status === "Approved"
                      ? "bg-green-600"
                      : v.status === "Rejected"
                      ? "bg-red-600"
                      : "bg-yellow-500"
                  }`}
                >
                  {v.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => updateStatus(v._id, "Approved")}
                  className="bg-green-100 text-green-700 hover:bg-green-200 py-2 rounded font-bold text-sm transition"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateStatus(v._id, "Rejected")}
                  className="bg-red-100 text-red-700 hover:bg-red-200 py-2 rounded font-bold text-sm transition"
                >
                  Reject
                </button>
                <button
                  onClick={() => deleteVolunteer(v._id)}
                  className="bg-gray-100 text-gray-700 hover:bg-gray-200 py-2 rounded font-bold text-sm transition"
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
              <thead className="bg-green-700 text-white">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Skills</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {volunteers.map((v) => (
                  <tr key={v._id} className="hover:bg-green-50">
                    <td className="p-4">{v.name}</td>
                    <td className="p-4">{v.mobile}</td>
                    <td className="p-4">{v.email}</td>
                    <td className="p-4">{v.skills}</td>
                    <td className="p-4">{v.date}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                          v.status === "Approved"
                            ? "bg-green-600"
                            : v.status === "Rejected"
                            ? "bg-red-600"
                            : "bg-yellow-500"
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => updateStatus(v._id, "Approved")}
                        className="bg-green-600 text-white px-3 py-1.5 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(v._id, "Rejected")}
                        className="bg-red-600 text-white px-3 py-1.5 rounded"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => deleteVolunteer(v._id)}
                        className="bg-gray-600 text-white px-3 py-1.5 rounded"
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
