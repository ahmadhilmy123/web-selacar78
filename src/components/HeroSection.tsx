import React from "react";
import { ArrowRight } from "lucide-react";

const sectionIndex = [
  { num: "01", label: "Beranda", href: "#beranda" },
  { num: "02", label: "Visi & Misi", href: "#visi-misi" },
  { num: "03", label: "Penamaan PT", href: "#penamaan-pt" },
  { num: "04", label: "Info Kontak", href: "#kontak" },
];

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#14110F] text-white"
    >
      {/* Full-Bleed Architectural Corporate Photograph */}
      <img
        src="/images/hero-corporate.jpg"
        alt="Gedung korporat modern PT Selancar Tujuh Delapan"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Editorial Dark Vignette for Crisp Typography Legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(95deg, rgba(20, 17, 15, 0.88) 0%, rgba(20, 17, 15, 0.62) 48%, rgba(20, 17, 15, 0.28) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(20, 17, 15, 0.85) 0%, rgba(20, 17, 15, 0) 42%)",
        }}
      />

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24" />

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#6F4E37]" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C4C4C4]">
              PT Selancar Tujuh Delapan
            </p>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Melaju Stabil,
            <br />
            Membangun Nilai
            <br />
            <span className="font-normal text-[#C4C4C4]">Berkelanjutan.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Portal korporat resmi{" "}
            <span className="font-medium text-white">Selancar78</span>.
            Berlandaskan tata kelola perusahaan yang transparan, ketangkasan
            strategi, dan komitmen pertumbuhan jangka panjang.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#visi-misi"
              className="group inline-flex items-center gap-3 bg-[#6F4E37] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#543927]"
            >
              Selengkapnya
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#penamaan-pt"
              className="border-b border-[#C4C4C4]/70 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6E6E6] transition-colors hover:border-white hover:text-white"
            >
              Tentang Penamaan PT
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Institutional Navigation Strip (Adaro-Inspired) */}
      <div className="relative z-10 border-t border-white/15 bg-black/35 backdrop-blur-xs">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/15 px-6 sm:grid-cols-4 lg:px-10">
          {sectionIndex.map((item) => (
            <a
              key={item.num}
              href={item.href}
              className="group flex items-center justify-between px-4 py-5 first:pl-0 last:pr-0 transition-colors hover:bg-white/5"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-medium text-[#C4C4C4]/60">
                  {item.num}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90 group-hover:text-white">
                  {item.label}
                </span>
              </div>
              <span className="h-[2px] w-0 bg-[#6F4E37] transition-all group-hover:w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
