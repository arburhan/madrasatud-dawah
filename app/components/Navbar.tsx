"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, X, Menu } from "lucide-react";

const navLinks = [
  { href: "#about", label: "আমাদের সম্পর্কে" },
  { href: "#admission", label: "ভর্তি তথ্য" },
  { href: "#donation", label: "অনুদান" },
  { href: "#contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container-main flex justify-between items-center h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <Image
            src="/globe.svg"
            alt="Logo"
            width={32}
            height={32}
            className="opacity-80"
          />
          <span className="text-lg font-bold font-bengali text-emerald-800">
            মাদরাসাতুদ দাওয়াহ
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <a href="#donation" className="btn-primary btn-sm hidden md:inline-flex">
            <Heart size={14} /> দান করুন
          </a>

          {/* Hamburger */}
          <button
            className="flex md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={22} className="text-slate-700" />
            ) : (
              <Menu size={22} className="text-slate-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${isOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}

      </div>
    </nav>
  );
}
