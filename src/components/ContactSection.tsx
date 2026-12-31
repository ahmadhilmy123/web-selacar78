"use client";

import React, { useState } from "react";

export function ContactSection() {
  const [formState, setFormState] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(
      formState.subjek || "Pesan — Selancar78.com"
    );
    const body = encodeURIComponent(
      `Nama: ${formState.nama}\nEmail: ${formState.email}\n\nPesan:\n${formState.pesan}`
    );
    window.location.href = `mailto:info@Selancar78.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontak" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Clean Corporate Location & Hours */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#6F4E37]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
                04 / Kontak
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1512] sm:text-4xl">
              Info Kontak
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#524943]">
              Kirimkan pertanyaan atau keperluan kerja sama melalui formulir di
              samping. Tim kami siap merespons pada jam kerja.
            </p>

            <div className="mt-10 divide-y divide-[#C4C4C4]/75 border-y border-[#C4C4C4]/75">
              <div className="py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F4E37]">
                  Kantor Pusat
                </p>
                <p className="mt-1.5 text-sm text-[#1A1512]">
                  PT Selancar Tujuh Delapan — Jakarta, Indonesia
                </p>
              </div>
              <div className="py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F4E37]">
                  Jam Kerja
                </p>
                <p className="mt-1.5 text-sm text-[#1A1512]">
                  Senin – Jumat, 08.30 – 17.00 WIB
                </p>
              </div>
            </div>
          </div>

          {/* Right: Minimalist Form */}
          <div className="lg:col-span-7 lg:pl-8 lg:pt-10">
            <h3 className="text-xl font-bold text-[#1A1512]">Kirim Pesan</h3>

            <form onSubmit={handleSubmit} className="mt-8 space-y-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nama"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#524943]"
                  >
                    Nama
                  </label>
                  <input
                    id="nama"
                    type="text"
                    required
                    value={formState.nama}
                    onChange={(e) =>
                      setFormState({ ...formState, nama: e.target.value })
                    }
                    placeholder="Nama lengkap"
                    className="mt-2 w-full border-b border-[#C4C4C4] bg-transparent pb-3 text-sm text-[#1A1512] placeholder-[#8E8E8E] outline-none transition-colors focus:border-[#6F4E37]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#524943]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="nama@email.com"
                    className="mt-2 w-full border-b border-[#C4C4C4] bg-transparent pb-3 text-sm text-[#1A1512] placeholder-[#8E8E8E] outline-none transition-colors focus:border-[#6F4E37]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subjek"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#524943]"
                >
                  Subjek
                </label>
                <input
                  id="subjek"
                  type="text"
                  required
                  value={formState.subjek}
                  onChange={(e) =>
                    setFormState({ ...formState, subjek: e.target.value })
                  }
                  placeholder="Perihal pesan"
                  className="mt-2 w-full border-b border-[#C4C4C4] bg-transparent pb-3 text-sm text-[#1A1512] placeholder-[#8E8E8E] outline-none transition-colors focus:border-[#6F4E37]"
                />
              </div>

              <div>
                <label
                  htmlFor="pesan"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#524943]"
                >
                  Pesan
                </label>
                <textarea
                  id="pesan"
                  rows={4}
                  required
                  value={formState.pesan}
                  onChange={(e) =>
                    setFormState({ ...formState, pesan: e.target.value })
                  }
                  placeholder="Tulis pesan Anda..."
                  className="mt-2 w-full resize-none border-b border-[#C4C4C4] bg-transparent pb-3 text-sm text-[#1A1512] placeholder-[#8E8E8E] outline-none transition-colors focus:border-[#6F4E37]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="submit"
                  className="bg-[#6F4E37] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#543927]"
                >
                  Kirim Pesan
                </button>
                {submitted && (
                  <span className="text-xs text-[#6F4E37]">
                    Membuka aplikasi email...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
