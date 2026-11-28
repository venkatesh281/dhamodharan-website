"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/catalog";

export default function ProcessSection() {
  const stepHighlights = [
    "Selective Copra Grading",
    "Dust-Free Solar Tunnel",
    "Slow Wood-Pressed <40°C",
    "Zero Chemical Bleaching",
  ];

  return (
    <section id="process" className="py-24 md:py-32 bg-[#FFFFFF] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-golden-oil/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-3">
            The Mara Chekku Process • பாரம்பரிய செய்முறை
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            From Coconut to{" "}
            <span className="text-leaf-green">Liquid Gold</span>
          </h2>
          <p className="mt-4 text-base text-forest-green/65 leading-relaxed max-w-2xl mx-auto">
            Our traditional 4-step cold-pressed journey preserves every delicate
            nutrient, natural antioxidant, and the unforgettable aroma of fresh Tamil Nadu coconuts.
          </p>
        </motion.div>

        {/* 4-Step Process Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex"
            >
              <div className="bg-[#FAF8F3] rounded-2xl p-4 sm:p-5 w-full flex flex-col border border-leaf-green/10 hover:border-golden-oil/40 hover:shadow-xl transition-all duration-300 group">
                {/* Photographic Header */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-white/50 shadow-inner">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.endsWith(".webp")) {
                        target.src = target.src.replace(".webp", ".jpg");
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Step Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-forest-green/90 backdrop-blur-md text-white text-[11px] font-bold shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-golden-oil animate-pulse" />
                    <span>STEP 0{step.step}</span>
                  </div>

                  {/* Highlight pill inside image */}
                  <div className="absolute bottom-2.5 left-3 right-3 text-white text-[11px] font-medium drop-shadow-sm truncate">
                    {stepHighlights[i]}
                  </div>
                </div>

                {/* Subtitle */}
                <div className="text-[11px] font-bold text-golden-oil uppercase tracking-wider mb-1">
                  {step.subtitle}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-forest-green mb-2.5 leading-snug group-hover:text-leaf-green transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-forest-green/70 leading-relaxed flex-grow">
                  {step.description}
                </p>

                {/* Bottom subtle indicator */}
                <div className="mt-4 pt-3 border-t border-leaf-green/10 flex items-center justify-between text-[11px] text-forest-green/50">
                  <span className="font-semibold text-leaf-green">100% Traditional</span>
                  <span>Pure & Raw</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
