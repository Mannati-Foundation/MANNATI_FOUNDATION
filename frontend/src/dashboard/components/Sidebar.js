import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = (path) =>
    `block px-4 py-3 rounded-lg transition mb-1 font-medium ${
      pathname === path
        ? "bg-white text-green-700 shadow-sm"
        : "text-white hover:bg-white/20"
    }`;

  return (
    <>
      {/* Mobile Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-[60] bg-green-700 text-white p-2 rounded-md shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      )}

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-gradient-to-b from-green-600 to-green-800
          text-white shadow-xl
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:sticky lg:top-0
        `}
      >
        <div className="p-5 h-full flex flex-col overflow-y-auto">

          {/* Header */}
          <div className="flex justify-between items-center mb-8 shrink-0">
            <h2 className="text-2xl font-bold tracking-wide">
              Mannati Admin
            </h2>

            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-white hover:text-green-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 flex-grow">

            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className={linkClass("/admin")}
            >
              Dashboard
            </Link>

            <Link
              to="/admin/gallery"
              onClick={() => setIsOpen(false)}
              className={linkClass("/admin/gallery")}
            >
              Add Activity Photos
            </Link>

            <Link
              to="/admin/team"
              onClick={() => setIsOpen(false)}
              className={linkClass("/admin/team")}
            >
              Volunteers
            </Link>

            <Link
              to="/admin/donations"
              onClick={() => setIsOpen(false)}
              className={linkClass("/admin/donations")}
            >
              Donations
            </Link>

            {/* 📩 Admin Messages */}
            <Link
              to="/admin/messages"
              onClick={() => setIsOpen(false)}
              className={linkClass("/admin/messages")}
            >
              Messages
            </Link>

          </nav>

          {/* Logout */}
          <div className="mt-auto pt-6 border-t border-green-700/50 shrink-0">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={linkClass("/")}
            >
              Logout
            </Link>
          </div>

        </div>
      </aside>
    </>
  );
}
