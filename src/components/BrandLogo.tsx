import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="flex items-center gap-3.5 select-none">
      {/* Minimalist Architectural Monogram */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          stroke={isLight ? "#C4C4C4" : "#6F4E37"}
          strokeWidth="1.5"
        />
        <path
          d="M6 21C9.5 14.5 14.5 11.5 21 11.5C23.5 11.5 25.2 12.2 26.5 13.2"
          stroke={isLight ? "#FFFFFF" : "#241912"}
          strokeWidth="2"
          strokeLinecap="square"
        />
        <path
          d="M6 24.5C11 20 16.5 18 26 18"
          stroke="#6F4E37"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>

      {/* Clean Corporate Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-bold tracking-[0.14em] uppercase ${
            isLight ? "text-white" : "text-[#1A1512]"
          }`}
        >
          SELANCAR<span className={isLight ? "text-[#C4C4C4]" : "text-[#6F4E37]"}>78</span>
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.22em] ${
            isLight ? "text-[#C4C4C4]/75" : "text-[#6F4E37]"
          }`}
        >
          PT Selancar Tujuh Delapan
        </span>
      </div>
    </div>
  );
}
