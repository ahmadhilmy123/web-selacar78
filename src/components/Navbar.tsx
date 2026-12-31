"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Visi & Misi", href: "#visi-misi" },
  { label: "Penamaan PT", href: "#penamaan-pt" },
  { label: "Info Kontak", href: "#kontak" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#C4C4C4]/60 bg-white/95 backdrop-blur-sm"
          : "border-b border-white/15 bg-gradient-to-b from-black/55 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#beranda" aria-label="Beranda PT Selancar Tujuh Delapan">
          <BrandLogo variant={isScrolled ? "dark" : "light"} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Navigasi Utama">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#6F4E37] after:transition-all hover:after:w-full ${
                isScrolled
                  ? "text-[#1A1512] hover:text-[#6F4E37]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Minimal Corporate Link */}
        <div className="hidden md:block">
          <a
            href="#kontak"
            className={`inline-block border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
              isScrolled
                ? "border-[#6F4E37] bg-[#6F4E37] text-white hover:bg-[#543927]"
                : "border-[#C4C4C4]/70 bg-transparent text-white hover:border-[#6F4E37] hover:bg-[#6F4E37]"
            }`}
          >
            Hubungi Kami
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center p-2 md:hidden ${
            isScrolled ? "text-[#1A1512]" : "text-white"
          }`}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C4C4C4]/40 bg-white px-6 py-6 md:hidden">
          <nav className="flex flex-col divide-y divide-[#C4C4C4]/30">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1512] hover:text-[#6F4E37]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
