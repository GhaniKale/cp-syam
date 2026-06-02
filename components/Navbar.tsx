"use client";
import React, { useState } from "react";
import { Phone, ShieldCheck, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Tentang", href: "#about" },
  { name: "Layanan", href: "#services" },
  { name: "Legalitas", href: "#legalitas" },
  { name: "Negara Tujuan", href: "#countries" },
  { name: "Proses", href: "#process" },
  { name: "Struktur", href: "#struktur" },
  { name: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <ShieldCheck className="w-9 h-9 text-[#FF7300]" />
          <span className="font-extrabold text-xl lg:text-2xl text-[#173E2A] tracking-tight">
            PT. Syam Indo Corpora
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-5 text-[15px] font-semibold text-[#173E2A]">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-[#FF7300] transition-colors duration-200 px-1 py-1"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/6281315281136"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-[#173E2A] to-[#0C2336] text-white px-5 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:from-[#285943] hover:to-[#173E2A] transition-all duration-300"
        >
          <Phone size={16} /> WhatsApp Kami
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="w-7 h-7 text-[#173E2A]" />
          ) : (
            <Menu className="w-7 h-7 text-[#173E2A]" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <ul className="flex flex-col py-4 px-6 gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-4 rounded-xl text-[#173E2A] font-semibold hover:bg-[#f0faf5] hover:text-[#FF7300] transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mt-3">
              <a
                href="https://wa.me/6281315281136"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#173E2A] to-[#0C2336] text-white px-5 py-3 rounded-full font-semibold shadow-lg"
              >
                <Phone size={16} /> WhatsApp Kami
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
