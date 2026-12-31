import React from "react";

const misiItems = [
  {
    number: "01",
    title: "Tata Kelola Transparan",
    description:
      "Menjalankan bisnis secara terbuka, taat aturan, dan dapat dipertanggungjawabkan.",
  },
  {
    number: "02",
    title: "Kualitas Kerja Terukur",
    description:
      "Menjaga ketepatan waktu, standar mutu, dan konsistensi hasil di setiap proyek.",
  },
  {
    number: "03",
    title: "Adaptif Terhadap Perubahan",
    description:
      "Bergerak cepat mengikuti kebutuhan pasar dan pembaruan teknologi.",
  },
  {
    number: "04",
    title: "Kemitraan Jangka Panjang",
    description:
      "Membangun kerja sama yang jujur dan saling menguntungkan bersama seluruh mitra.",
  },
];

export function VisiMisiSection() {
  return (
    <section id="visi-misi" className="bg-white">
      {/* Full-Width Photographic Visi Banner */}
      <div className="relative overflow-hidden bg-[#14110F] py-24 text-white sm:py-32">
        <img
          src="/images/visi-horizon.jpg"
          alt="Cakrawala laut tenang PT Selancar Tujuh Delapan"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, rgba(20, 17, 15, 0.88) 0%, rgba(20, 17, 15, 0.65) 55%, rgba(20, 17, 15, 0.4) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#6F4E37]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C4C4C4]">
                  02 / Visi &amp; Misi
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Visi Perusahaan
              </h2>
            </div>

            <div className="border-l border-[#C4C4C4]/35 pl-6 lg:col-span-8 lg:pl-10">
              <blockquote
                className="text-2xl font-normal leading-relaxed text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                &ldquo;Tumbuh sebagai perusahaan yang dapat diandalkan, lincah
                menghadapi perubahan, dan memberi dampak nyata bagi mitra serta
                industri.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </div>

      {/* Misi — Clean Annual-Report Editorial Table */}
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
              Misi
            </span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#1A1512] sm:text-3xl">
              Cara Kami Bekerja
            </h3>
          </div>

          <div className="divide-y divide-[#C4C4C4]/70 border-y border-[#C4C4C4]/70 lg:col-span-8">
            {misiItems.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="text-sm font-bold tracking-[0.15em] text-[#6F4E37] sm:col-span-2">
                  {item.number}
                </span>
                <h4 className="text-base font-bold text-[#1A1512] sm:col-span-4">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-[#524943] sm:col-span-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
