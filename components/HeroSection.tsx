"use client";

import HeroBottleScroll from "./HeroBottleScroll";

interface HeroSectionProps {
  onEnquiryOpen: () => void;
}

export default function HeroSection({ onEnquiryOpen }: HeroSectionProps) {
  return (
    <div className="relative w-full inset-0 bg-[#F5F2EB] overflow-x-clip m-0 p-0 border-0">
      <HeroBottleScroll onEnquiryOpen={onEnquiryOpen} />
    </div>
  );
}
