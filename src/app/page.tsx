import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VisiMisiSection } from "@/components/VisiMisiSection";
import { PenamaanPtSection } from "@/components/PenamaanPtSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <VisiMisiSection />
        <PenamaanPtSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
