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

const API = process.env.REACT_APP_API_URL;

export default function DashboardHome() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        // Core stats
        const statsRes = await fetch(`${API}/api/dashboard/stats`, {
          headers: { Authorization: localStorage.getItem("adminToken") },
        });
        const statsData = statsRes.ok ? await statsRes.json() : {};

        // Messages
        const msgRes = await fetch(`${API}/api/messages`);
        const messages = await msgRes.json();

        const msgApproved = messages.filter(
          m => m.status === "approved"
        ).length;

        const msgPending = messages.filter(
          m => m.status === "pending"
        ).length;

        // Gallery
        const galleryRes = await fetch(`${API}/api/gallery/all`);
        const gallery = await galleryRes.json();

        const totalImages = gallery.reduce(
          (sum, g) => sum + (g.images?.length || 0),
          0
        );

        const merged = {
          ...statsData,
          messagesTotal: messages.length,
          messagesApproved: msgApproved,
          messagesPending: msgPending,
          galleryEvents: gallery.length,
          galleryImages: totalImages,
        };

        if (mounted) setStats(merged);
      } catch (err) {
        console.error("Dashboard load failed", err);
      }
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
    { name: "Messages", count: stats.messagesTotal },
    { name: "Pending", count: stats.messagesPending },
    { name: "Gallery", count: stats.galleryEvents },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
        <Stat title="Volunteers" value={stats.volunteers} color="bg-green-100" />
        <Stat title="Donations" value={stats.donations} color="bg-blue-100" />
        <Stat title="Messages" value={stats.messagesTotal} color="bg-purple-100" />
        <Stat title="Pending Messages" value={stats.messagesPending} color="bg-yellow-100" />
        <Stat title="Gallery Events" value={stats.galleryEvents} color="bg-pink-100" />
        <Stat title="Images" value={stats.galleryImages} color="bg-orange-100" />
      </div>

      {/* BAR CHART */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Platform Overview
        </h2>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LIVE ACTIVITY */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Live Dashboard Activity
        </h2>

        <ul className="space-y-2 text-gray-600">
          <li>✅ {stats.volunteers} volunteers registered</li>
          <li>💰 {stats.donations} donations received</li>
          <li>📩 {stats.messagesTotal} messages received</li>
          <li>⏳ {stats.messagesPending} messages pending approval</li>
          <li>✔ {stats.messagesApproved} messages approved</li>
          <li>🖼 {stats.galleryEvents} gallery events created</li>
          <li>📸 {stats.galleryImages} total gallery images</li>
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
