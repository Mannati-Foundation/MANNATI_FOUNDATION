import React from "react";

// Simple Icons (No external libraries needed)
const MenuIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

export default function Topbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="px-4 h-16 flex items-center justify-between max-w-7xl mx-auto">
        {/* LEFT: Logo & Mobile Toggle */}
        <div className="flex items-center gap-4">
          {/* Hamburger Menu (Mobile) */}
          <button className="p-2 rounded-md text-gray-600 hover:bg-gray-100 md:hidden">
            <MenuIcon />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">
              Admin<span className="text-green-600">Panel</span>
            </span>
          </div>
        </div>

        {/* RIGHT: Profile Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 pl-4 sm:border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-gray-900">
                Admin User
              </div>
              <div className="text-xs text-gray-500">View Profile</div>
            </div>
            <img
              className="h-9 w-9 rounded-full bg-gray-200 object-cover"
              src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff"
              alt="Avatar"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
