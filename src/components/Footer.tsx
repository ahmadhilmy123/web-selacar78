import React from "react";
import { ArrowUp } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const navigationLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Visi & Misi", href: "#visi-misi" },
  { label: "Penamaan PT", href: "#penamaan-pt" },
  { label: "Info Kontak", href: "#kontak" },
];

const corporateLinks = [
  { label: "Tata Kelola Perusahaan", href: "#visi-misi" },
  { label: "Filosofi & Identitas", href: "#penamaan-pt" },
  { label: "Korespondensi Resmi", href: "#kontak" },
  {
    label: "selancar78.com",
    href: "https://selancar78.com",
    external: true,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#14110F] text-[#C4C4C4]">
      {/* Thin Corporate Top Rule */}
      <div className="flex h-[3px] w-full">
        <div className="w-2/3 bg-[#6F4E37]" />
        <div className="w-1/3 bg-[#C4C4C4]" />
      </div>

      {/* Main Adaro-Style Structured Corporate Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Overview & Official Verification Notice */}
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#C4C4C4]/75">
              PT Selancar Tujuh Delapan (Selancar78) menjalankan kegiatan usaha
              dengan mengedepankan tata kelola perusahaan yang baik, integritas,
              serta komitmen menciptakan nilai jangka panjang.
            </p>

            {/* Adaro-style Official Notice / Anti-Fraud Disclaimer */}
            <div className="mt-7 border-l-2 border-[#6F4E37] pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                Pemberitahuan Resmi
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C4C4C4]/70">
                Seluruh korespondensi resmi perusahaan hanya menggunakan domain{" "}
                <span className="text-white">@selancar78.com</span>. Harap
                waspada terhadap segala bentuk informasi atau penawaran yang
                mengatasnamakan PT Selancar Tujuh Delapan di luar kanal resmi.
              </p>
            </div>
          </div>

          {/* Column 2: Navigasi */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Navigasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#C4C4C4]/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Korporasi */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Korporasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {corporateLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-[#C4C4C4]/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kantor & Kontak */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Kontak Resmi
            </h3>
            <div className="mt-5 space-y-3.5 text-sm text-[#C4C4C4]/75">
              <p>
                PT Selancar Tujuh Delapan
                <br />
                Jakarta, Indonesia
              </p>
              <div className="space-y-1">
                <a
                  href="mailto:info@Selancar78.com"
                  className="block text-white hover:underline"
                >
                  info@Selancar78.com
                </a>
                <a
                  href="mailto:nama@selancar78.com"
                  className="block text-[#C4C4C4]/80 hover:text-white hover:underline"
                >
                  nama@selancar78.com
                </a>
              </div>
              <a
                href="https://selancar78.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[#C4C4C4]/80 hover:text-white hover:underline"
              >
                https://selancar78.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-[#C4C4C4]/60 sm:flex-row lg:px-10">
          <p>
            &copy; {year} PT Selancar Tujuh Delapan. Seluruh hak cipta
            dilindungi.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#penamaan-pt" className="hover:text-white">
              Ketentuan Penggunaan
            </a>
            <a href="#kontak" className="hover:text-white">
              Kebijakan Privasi
            </a>
            <a
              href="#beranda"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#C4C4C4]"
            >
              Ke Atas
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
