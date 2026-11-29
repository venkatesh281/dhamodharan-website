"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { flagship, getWhatsAppUrl } from "@/data/catalog";

interface HeroTextOverlaysProps {
  scrollYProgress: MotionValue<number>;
  onEnquiryOpen: () => void;
}

export default function HeroTextOverlays({
  scrollYProgress,
  onEnquiryOpen,
}: HeroTextOverlaysProps) {
  const sections = flagship.storySections;

  // Block 1: Initial view (0 - 0.22)
  // Fully visible from 0 to 0.16, then gracefully fades and slides up by 0.22
  const op1 = useTransform(scrollYProgress, [0, 0.16, 0.22], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.16, 0.22], [0, 0, -20]);

  // Block 2: Step 01 - Coconut Groves (0.24 - 0.48)
  const op2 = useTransform(scrollYProgress, [0.22, 0.26, 0.44, 0.48], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.22, 0.26, 0.44, 0.48], [20, 0, 0, -20]);

  // Block 3: Step 02 - Slow Pressed Mara Chekku (0.50 - 0.74)
  const op3 = useTransform(scrollYProgress, [0.48, 0.52, 0.70, 0.74], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.48, 0.52, 0.70, 0.74], [20, 0, 0, -20]);

  // Block 4: Step 03 & 04 - Pure & Holistic Wellness (0.76 - 1.00)
  // Fully visible (opacity: 1) all the way to 1.00 without fading out
  const op4 = useTransform(scrollYProgress, [0.74, 0.78, 1.0], [0, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.74, 0.78, 1.0], [20, 0, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-visible">
      {/* ── Block 1: Hero Banner (Initial View) ── */}
      <motion.div
        style={{ opacity: op1, y: y1 }}
        className="absolute inset-x-0 bottom-0 h-[48dvh] flex flex-col justify-center px-5 pb-8 text-left lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-[44%] lg:pt-28 lg:pl-12 xl:pl-20 lg:pr-6 lg:items-start lg:justify-center lg:text-left pointer-events-none overflow-visible"
      >
        <div className="w-full max-w-lg lg:max-w-none pointer-events-auto overflow-visible">
          <div className="space-y-2.5 sm:space-y-3.5 lg:space-y-5">
            {/* Tamil Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 lg:px-4 lg:py-1.5 rounded-full bg-fresh-sage/90 border border-leaf-green/20">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-golden-oil animate-pulse" />
              <span className="text-[11px] lg:text-xs font-semibold text-forest-green font-tamil">
                தாமோதரன் மரச்செக்கு எண்ணெய்
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold lg:font-extrabold text-[#1B4332] leading-tight lg:leading-[1.12] tracking-tight">
              Pure Cold-Pressed
              <br />
              <span className="text-leaf-green">Coconut Oil</span>
            </h1>

            {/* Subtitle / body text */}
            <p className="text-sm lg:text-lg text-[#374151] lg:text-forest-green/75 max-w-md leading-relaxed">
              {flagship.tagline}
            </p>

            {/* Highlights pills */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {flagship.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2.5 py-0.5 lg:px-3 lg:py-1 text-[11px] lg:text-xs font-medium text-forest-green bg-fresh-sage/80 rounded-full border border-leaf-green/15"
                >
                  {h}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getWhatsAppUrl(flagship.englishName)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden group inline-flex items-center gap-2 px-4 py-2.5 lg:px-6 lg:py-3.5 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md text-xs sm:text-sm"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="shrink-0 relative z-10"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <span className="relative z-10">Enquire on WhatsApp</span>
              </a>
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 lg:px-6 lg:py-3.5 border-2 border-forest-green/20 text-forest-green font-semibold rounded-full hover:bg-fresh-sage/60 transition-all text-xs sm:text-sm"
              >
                Explore Products
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M7 17l9.2-9.2M17 17V8H8" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Block 2: Direct From Coconut Groves (0.24 - 0.48) ── */}
      <motion.div
        style={{ opacity: op2, y: y2 }}
        className="absolute inset-x-0 bottom-0 h-[48dvh] flex flex-col justify-center px-5 pb-8 text-left lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-[44%] lg:pt-28 lg:pl-12 xl:pl-20 lg:pr-6 lg:items-start lg:justify-center lg:text-left pointer-events-none overflow-visible"
      >
        <div className="w-full max-w-lg lg:max-w-none pointer-events-auto overflow-visible">
          <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
            <span className="inline-block text-[11px] lg:text-xs font-bold text-golden-oil uppercase tracking-widest">
              Stage 01 • Sourcing
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold lg:font-extrabold text-[#1B4332] leading-tight">
              {sections[0].title}
            </h2>
            <p className="text-sm lg:text-base text-[#374151] lg:text-forest-green/75 max-w-md leading-relaxed">
              {sections[0].description}
            </p>
            <div className="w-12 lg:w-16 h-0.5 lg:h-1 bg-gradient-to-r from-golden-oil to-transparent rounded-full" />
            <p className="text-xs text-leaf-green/70 font-tamil">
              இயற்கையான சூரிய ஒளியில் உலர்த்தப்பட்ட சிறந்த கொப்பரை
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Block 3: Slow-Pressed in Mara Chekku (0.50 - 0.74) ── */}
      <motion.div
        style={{ opacity: op3, y: y3 }}
        className="absolute inset-x-0 bottom-0 h-[48dvh] flex flex-col justify-center px-5 pb-8 text-left lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-[44%] lg:pt-28 lg:pl-12 xl:pl-20 lg:pr-6 lg:items-start lg:justify-center lg:text-left pointer-events-none overflow-visible"
      >
        <div className="w-full max-w-lg lg:max-w-none pointer-events-auto overflow-visible">
          <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
            <span className="inline-block text-[11px] lg:text-xs font-bold text-golden-oil uppercase tracking-widest">
              Stage 02 • Traditional Extraction
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold lg:font-extrabold text-[#1B4332] leading-tight">
              {sections[1].title}
            </h2>
            <p className="text-sm lg:text-base text-[#374151] lg:text-forest-green/75 max-w-md leading-relaxed">
              {sections[1].description}
            </p>
            <div className="w-12 lg:w-16 h-0.5 lg:h-1 bg-gradient-to-r from-leaf-green to-transparent rounded-full" />
            <p className="text-xs text-leaf-green/70 font-tamil">
              மரச்செக்கு அரைப்பில் இயற்கை சத்துக்கள் பாதுகாக்கப்படுகின்றன
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Block 4: Pure, Unfiltered & Holistic Wellness (0.78 - 1.00) ── */}
      <motion.div
        style={{ opacity: op4, y: y4 }}
        className="absolute inset-x-0 bottom-0 h-[48dvh] flex flex-col justify-center px-5 pb-8 text-left lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-[44%] lg:pt-28 lg:pl-12 xl:pl-20 lg:pr-6 lg:items-start lg:justify-center lg:text-left pointer-events-none overflow-visible"
      >
        <div className="w-full max-w-lg lg:max-w-none pointer-events-auto overflow-visible">
          <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
            <span className="inline-block text-[11px] lg:text-xs font-bold text-golden-oil uppercase tracking-widest">
              Pure & Natural • Liquid Gold
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold lg:font-extrabold text-[#1B4332] leading-tight">
              {sections[2].title}
            </h2>
            <p className="text-sm lg:text-base text-[#374151] lg:text-forest-green/75 max-w-md leading-relaxed">
              {sections[2].description} {sections[3].description}
            </p>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <button
                onClick={onEnquiryOpen}
                className="relative overflow-hidden group inline-flex items-center gap-2 px-4 py-2.5 lg:px-6 lg:py-3 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md text-xs sm:text-sm"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
                <span className="relative z-10">Enquire for Bottles / Cans</span>
              </button>
              <a
                href={`https://wa.me/${flagship.whatsappNumber}?text=${encodeURIComponent(
                  "Hi! I'd like to order / enquire about Dhamodharan Pure Mara Chekku Coconut Oil."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 lg:px-5 lg:py-3 border border-forest-green/20 text-forest-green font-semibold rounded-full hover:bg-fresh-sage/60 transition-all text-xs sm:text-sm"
              >
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
