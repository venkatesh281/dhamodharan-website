"use client";

import HeroBottleScroll from "./HeroBottleScroll";

interface HeroSectionProps {
  onEnquiryOpen: () => void;
}

export default function HeroSection({ onEnquiryOpen }: HeroSectionProps) {
  return (
    <div className="relative bg-[#F5F2EB]">
      <HeroBottleScroll onEnquiryOpen={onEnquiryOpen} />
    </div>
  );
}
