"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import BenefitsSection from "@/components/BenefitsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-soil-900 min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductShowcase />
      <BenefitsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
