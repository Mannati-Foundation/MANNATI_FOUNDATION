import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const API = "http://localhost:5000";

export default function DashboardHome() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const res = await fetch(`${API}/api/dashboard/stats`, {
        headers: { Authorization: localStorage.getItem("adminToken") },
      });
      const data = await res.json();
      if (mounted) setStats(data);
    };

    load();

    const interval = setInterval(load, 10000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  if (!stats)
    return (
      <div className="p-10 text-gray-400 text-center animate-pulse">
        Loading dashboard...
      </div>
    );

  const chartData = [
    { name: "Volunteers", count: stats.volunteers },
    { name: "Donations", count: stats.donations },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* ✅ UPDATED TOP STAT CARDS (ONLY 2 CARDS NOW) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Stat
          title="Volunteers"
          value={stats.volunteers}
          color="bg-green-100"
        />
        <Stat
          title="Donations"
          value={stats.donations}
          color="bg-blue-100"
        />
      </div>

      {/* BAR CHART SECTION (UNCHANGED) */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Volunteers vs Donations (Overview)
        </h2>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LIVE ACTIVITY SECTION (ALREADY CLEAN) */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Live Dashboard Activity
        </h2>

        <ul className="space-y-2 text-gray-600">
          <li>✅ {stats.volunteers} total volunteers registered</li>
          <li>💰 {stats.donations} total donations received</li>
        </ul>
      </div>
    </div>
  );
}

function Stat({ title, value, color }) {
  return (
    <div
      className={`${color} rounded-xl shadow-md p-6 text-center transform transition hover:scale-105`}
    >
      <h3 className="text-gray-600 font-medium">{title}</h3>
      <p className="text-3xl font-bold text-green-700 mt-2">{value}</p>
    </div>
  );
}
