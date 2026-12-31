import React from "react";

const namingElements = [
  {
    code: "01",
    term: "PT (Perseroan Terbatas)",
    description:
      "Badan hukum resmi yang menjadi dasar legalitas, kepastian usaha, dan akuntabilitas perusahaan.",
  },
  {
    code: "02",
    term: "Selancar",
    description:
      "Mencerminkan kelincahan membaca momentum, keseimbangan saat menghadapi tantangan, dan kecepatan melaju.",
  },
  {
    code: "03",
    term: "78 (Tujuh Delapan)",
    description:
      "Simbol arah yang matang dan kesinambungan usaha yang terus bergerak maju tanpa henti.",
  },
];

export function PenamaanPtSection() {
  return (
    <section
      id="penamaan-pt"
      className="border-y border-[#C4C4C4]/60 bg-[#F5F4F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Vertical Architectural Photograph */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1512]">
              <img
                src="/images/pt-architecture.jpg"
                alt="Interior arsitektur korporat PT Selancar Tujuh Delapan"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#524943]">
              <span>PT Selancar Tujuh Delapan</span>
              <span>Selancar78.com</span>
            </div>
          </div>

          {/* Right: Editorial Breakdown of PT Naming */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#6F4E37]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
                03 / Penamaan PT
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1512] sm:text-4xl">
              PT Selancar Tujuh Delapan
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A423C]">
              Nama <strong className="font-semibold text-[#1A1512]">Selancar78</strong>{" "}
              dibangun dari tiga unsur sederhana yang menggambarkan identitas
              dan cara kerja perusahaan kami.
            </p>

            {/* Hairline-Separated Naming Pillars */}
            <div className="mt-10 divide-y divide-[#C4C4C4] border-y border-[#C4C4C4]">
              {namingElements.map((item) => (
                <div
                  key={item.code}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="text-xs font-bold tracking-[0.15em] text-[#6F4E37] sm:col-span-2">
                    {item.code}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-bold text-[#1A1512]">
                      {item.term}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#524943]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
