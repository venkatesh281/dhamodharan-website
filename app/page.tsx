"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import ProcessSection from "@/components/ProcessSection";
import ProductsSection from "@/components/ProductsSection";
import BulkSupplySection from "@/components/BulkSupplySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [preSelectedProduct, setPreSelectedProduct] = useState<
    string | undefined
  >(undefined);

  const handleEnquiryOpen = useCallback((productId?: string) => {
    setPreSelectedProduct(productId);
    setEnquiryOpen(true);
  }, []);

  const handleEnquiryClose = useCallback(() => {
    setEnquiryOpen(false);
    setPreSelectedProduct(undefined);
  }, []);

  return (
    <main>
      <Navbar onEnquiryOpen={() => handleEnquiryOpen()} />

      <HeroSection onEnquiryOpen={() => handleEnquiryOpen()} />

      <StorySection />

      <ProcessSection />

      <ProductsSection onEnquiryOpen={handleEnquiryOpen} />

      <BulkSupplySection onEnquiryOpen={() => handleEnquiryOpen()} />

      <ContactSection />

      <Footer />

      <FloatingWhatsApp />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={handleEnquiryClose}
        preSelectedProduct={preSelectedProduct}
      />
    </main>
  );
}
