import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT Selancar Tujuh Delapan | Selancar78 — Website Resmi Korporat",
  description:
    "Website resmi PT Selancar Tujuh Delapan (Selancar78). Profil perusahaan, visi dan misi, filosofi penamaan PT, serta informasi kontak resmi.",
  metadataBase: new URL("https://selancar78.com"),
  openGraph: {
    title: "PT Selancar Tujuh Delapan | Selancar78",
    description:
      "Profil resmi PT Selancar Tujuh Delapan — Melaju Stabil, Bertumbuh Berkelanjutan.",
    url: "https://selancar78.com",
    siteName: "Selancar78",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#1F1A17] antialiased">
        {children}
      </body>
    </html>
  );
}
