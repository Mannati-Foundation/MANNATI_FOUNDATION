import React, { useEffect, useMemo, useState } from "react";

export default function AdminDonationsStyleMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const loadMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/messages");
      const data = await res.json();
      setMessages(data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const approve = async id => {
    await fetch(`http://localhost:5000/api/messages/${id}/approve`, {
      method: "PATCH",
    });
    loadMessages();
  };

  const unapprove = async id => {
    await fetch(`http://localhost:5000/api/messages/${id}/unapprove`, {
      method: "PATCH",
    });
    loadMessages();
  };

  const remove = async id => {
    if (!window.confirm("Delete message?")) return;
    await fetch(`http://localhost:5000/api/messages/${id}`, {
      method: "DELETE",
    });
    loadMessages();
  };

  const filteredMessages = useMemo(() => {
    return messages.filter(m => {
      const text = `${m.firstName} ${m.lastName} ${m.email} ${m.subject}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesFilter = filter === "all" ? true : m.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [messages, search, filter]);

  const statusBadge = status => {
    if (status === "approved")
      return "bg-green-100 text-green-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-2 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* HEADER CARD */}
        <div className="bg-white rounded-2xl shadow-md border-t-4 border-green-700 p-6 mb-6">
          <h1 className="text-xl md:text-3xl font-bold text-green-700 flex items-center gap-2">
            💰 Manage Messages
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Review, approve and manage incoming contact messages
          </p>
        </div>

        {/* FILTER BAR */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <input
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full md:w-80 outline-green-700"
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full md:w-48 outline-green-700"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* CONTENT AREA */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : filteredMessages.length === 0 ? (
            <div className="p-8 text-center">No messages found</div>
          ) : (
            <>
              {/* DESKTOP TABLE (Hidden on Mobile) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-green-700 text-white">
                    <tr>
                      <th className="p-3 text-left">Name</th>
                      <th className="p-3 text-left">Email</th>
                      <th className="p-3 text-left">Phone</th>
                      <th className="p-3 text-left">Subject</th>
                      <th className="p-3 text-left">Message</th>
                      <th className="p-3 text-left">Date</th>
                      <th className="p-3 text-left">Status</th>
                      <th className="p-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMessages.map(m => (
                      <tr key={m._id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{m.firstName} {m.lastName}</td>
                        <td className="p-3">{m.email}</td>
                        <td className="p-3">{m.phone}</td>
                        <td className="p-3">{m.subject}</td>
                        <td className="p-3 max-w-xs truncate">{m.message}</td>
                        <td className="p-3 whitespace-nowrap">{new Date(m.createdAt).toLocaleDateString()}</td>
                        <td className="p-3">
                          <span className={`px-3 py-1 rounded-md text-xs font-semibold ${statusBadge(m.status)}`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="p-3 space-x-2 whitespace-nowrap">
                          {m.status === "pending" ? (
                            <button onClick={() => approve(m._id)} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md transition">Approve</button>
                          ) : (
                            <button onClick={() => unapprove(m._id)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md transition">Unapprove</button>
                          )}
                          <button onClick={() => remove(m._id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md transition">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE VIEW (Hidden on Desktop) */}
              <div className="md:hidden divide-y">
                {filteredMessages.map(m => (
                  <div key={m._id} className="p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{m.firstName} {m.lastName}</h3>
                        <p className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${statusBadge(m.status)}`}>
                        {m.status}
                      </span>
                    </div>

                    <div className="text-sm text-gray-600">
                      <p><strong>Email:</strong> {m.email}</p>
                      <p><strong>Phone:</strong> {m.phone}</p>
                      <p className="mt-1"><strong>Sub:</strong> {m.subject}</p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 italic border">
                      "{m.message}"
                    </div>

                    <div className="flex gap-2 pt-2">
                      {m.status === "pending" ? (
                        <button onClick={() => approve(m._id)} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium">Approve</button>
                      ) : (
                        <button onClick={() => unapprove(m._id)} className="flex-1 bg-yellow-500 text-white py-2 rounded-lg text-sm font-medium">Unapprove</button>
                      )}
                      <button onClick={() => remove(m._id)} className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}