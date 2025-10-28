"use client";

import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#1c2342] sticky top-0 z-50 bg-[#0b1021]/90 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8">
        <a href="/" className="text-xl md:text-2xl font-bold tracking-tight text-emerald-400">
          School Catalog
        </a>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a
            href="/addSchool"
            className="hover:text-emerald-400 transition-colors"
          >
            Add School
          </a>
          <a
            href="/showSchools"
            className="hover:text-emerald-400 transition-colors"
          >
            Show Schools
          </a>
        </nav>

        <button
          className="md:hidden text-gray-300 hover:text-emerald-400 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#1c2342] bg-[#0b1021] px-4 py-3 space-y-2">
          <a
            href="/addSchool"
            className="block text-gray-300 hover:text-emerald-400"
          >
            Add School
          </a>
          <a
            href="/showSchools"
            className="block text-gray-300 hover:text-emerald-400"
          >
            Show Schools
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
