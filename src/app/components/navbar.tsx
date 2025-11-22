"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "Features", "Community", "Blog", "Pricing"];

  return (
    <header className="w-full bg-white">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <Image
            src="/logo.svg"  
            alt="Nexcent Logo"
            width={120}
            height={60}
          />
          
        </div>
        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-700 hover:text-gray-900 transition"
            >
              {item}
            </a>
          ))}

          <button className="bg-[#43A046] px-5 py-2 rounded-md text-white font-medium flex items-center gap-2">
            Register Now
            <span>→</span>
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 bg-white shadow-sm">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-gray-700 text-lg"
            >
              {item}
            </a>
          ))}

          <button className="bg-[#43A046] w-full px-5 py-3 rounded-md text-white font-medium flex items-center justify-center gap-2">
            Register Now <span>→</span>
          </button>
        </div>
      )}
    </header>
  );
}
