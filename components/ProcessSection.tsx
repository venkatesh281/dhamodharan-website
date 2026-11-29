"use client";

import { motion } from "framer-motion";

export default function ProcessSection() {
  const steps = [
    {
      step: "Step 01",
      badge: "Step 01 • Selective Copra Grading",
      title: "Farm Harvesting & Selective Copra Grading",
      desc: "Mature coconuts are hand-harvested from our groves and dehusked to select dense, nutrient-rich copra for pressing.",
      image: "/images/sections/grove.webp",
      imagePosition: "bottom", // Content Top, Photo Bottom
      icon: (
        <svg
          className="w-8 h-8 text-[#2D6A4F]"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 28V12" />
          <path d="M16 12C12 7 6 8 4 10C8 12 12 13 16 12Z" />
          <path d="M16 12C20 7 26 8 28 10C24 12 20 13 16 12Z" />
          <path d="M16 15C13 18 9 20 5 21C8 18 12 16 16 15Z" />
          <path d="M16 15C19 18 23 20 27 21C24 18 20 16 16 15Z" />
          <circle cx="14" cy="14" r="2" fill="#2D6A4F" />
          <circle cx="18" cy="14" r="2" fill="#2D6A4F" />
        </svg>
      ),
    },
    {
      step: "Step 02",
      badge: "Step 02 • Dust-Free Solar Tunnel",
      title: "Enclosed Solar Tunnel Drying",
      desc: "Copra is dried naturally in high-efficiency enclosed solar greenhouse dryers, protecting it completely from moisture, dust, and contaminants.",
      image: "/images/sections/solar-dryer.webp",
      imagePosition: "top", // Photo Top, Content Bottom
      icon: (
        <svg
          className="w-8 h-8 text-[#2D6A4F]"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="16" cy="10" r="3.5" fill="#D4A017" stroke="#D4A017" />
          <path d="M16 3v2m0 10v2M9 10H7m18 0h-2m-2.5-5.5l-1.5 1.5m-7 7l-1.5 1.5m0-10l1.5 1.5m7 7l1.5 1.5" stroke="#D4A017" />
          <path d="M5 28V22C5 17.5 9.9 14 16 14C22.1 14 27 17.5 27 22V28" />
          <line x1="4" y1="28" x2="28" y2="28" />
          <line x1="16" y1="14" x2="16" y2="28" />
          <line x1="10" y1="17" x2="10" y2="28" />
          <line x1="22" y1="17" x2="22" y2="28" />
        </svg>
      ),
    },
    {
      step: "Step 03",
      badge: "Step 03 • Slow Wood-Pressed <40°C",
      title: "Rotary Mara Chekku Pressing",
      desc: "Cold-pressed at gentle low RPM in wood-lined churns to extract virgin coconut oil with zero heat generation, preserving natural vitamins and sweet aroma.",
      image: "/images/sections/modern-chekku.webp",
      imagePosition: "bottom", // Content Top, Photo Bottom
      icon: (
        <svg
          className="w-8 h-8 text-[#2D6A4F]"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 16C7 22 10.5 26 16 26C21.5 26 25 22 25 16H7Z" />
          <line x1="5" y1="16" x2="27" y2="16" />
          <path d="M16 6V16" strokeWidth="2.5" />
          <path d="M12 6H20" strokeWidth="2" />
          <path d="M16 21C16 21 18 19 18 18C18 16.9 17.1 16 16 16C14.9 16 14 16.9 14 18C14 19 16 21 16 21Z" fill="#D4A017" stroke="#D4A017" />
        </svg>
      ),
    },
    {
      step: "Step 04",
      badge: "Step 04 • Zero Chemical Bleaching",
      title: "Natural Sedimentation & Hygienic Bottling",
      desc: "Golden raw oil is rested in food-grade settling tanks under natural sunlight, then bottled and sealed for direct farm dispatch.",
      image: "/images/sections/pure-pouring.webp",
      imagePosition: "top", // Photo Top, Content Bottom
      icon: (
        <svg
          className="w-8 h-8 text-[#2D6A4F]"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="11" y="10" width="10" height="17" rx="3" />
          <path d="M13 10V6H19V10" />
          <line x1="12" y1="6" x2="20" y2="6" strokeWidth="2" />
          <path d="M16 15C16 15 18 17.5 18 19C18 20.1 17.1 21 16 21C14.9 21 14 20.1 14 19C14 17.5 16 15 16 15Z" fill="#D4A017" stroke="#D4A017" />
          <path d="M24 8L25 6L26 8L28 9L26 10L25 12L24 10L22 9L24 8Z" fill="#D4A017" stroke="none" />
        </svg>
      ),
    },
  ];

  return (
    <section id="process" className="py-24 md:py-32 bg-[#FFFFFF] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-golden-oil/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ─── 1. Asymmetric Top Header Row ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
        >
          {/* Left Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3EE] text-[#1B4332] text-xs font-bold tracking-wider uppercase mb-4 border border-emerald-950/10 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F]" />
              <span>THE MARA CHEKKU PROCESS</span>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 28, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B4332] leading-[1.15]"
              >
                From Coconut to
                <br />
                <span className="text-[#2D6A4F]">Liquid Gold</span>
              </motion.h2>
            </div>
          </div>

          {/* Right Side: English Summary & Pill CTA */}
          <div className="lg:max-w-md flex flex-col items-start lg:items-end gap-5">
            <p className="text-sm sm:text-base text-[#1B4332]/75 leading-relaxed text-left lg:text-right">
              Our traditional 4-step cold-pressed extraction preserves living vitamins, natural lauric acid, and the pure farm-fresh aroma of Tamil Nadu coconuts.
            </p>
            <a
              href="#products"
              className="relative overflow-hidden group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <span className="relative z-10">Explore Products</span>
              <span className="relative z-10 w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* ─── 2. Alternating Staggered 4-Card Grid ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {steps.map((item, i) => {
            const isContentTop = item.imagePosition === "bottom";

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex"
              >
                <div className="bg-[#ECF7F0] rounded-[28px] p-6 w-full flex flex-col justify-between text-center border border-emerald-950/8 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#2D6A4F]/25 transition-all duration-300 group">
                  
                  {/* CONTENT ON TOP (Card 1 & Card 3) */}
                  {isContentTop && (
                    <div className="flex flex-col items-center mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center mb-4 text-[#2D6A4F] group-hover:scale-105 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <h3 className="text-base font-extrabold text-[#1B4332] mb-2 leading-snug group-hover:text-[#2D6A4F] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#1B4332]/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  )}

                  {/* PHOTO BLOCK (Both Top and Bottom cards) */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/11] shadow-xs bg-white group/img">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.endsWith(".webp")) {
                          target.src = target.src.replace(".webp", ".jpg");
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

                    {/* Centered Top-Notched Pill Badge */}
                    <div className="absolute top-2.5 inset-x-0 flex justify-center z-10 pointer-events-none px-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#1B4332] text-[11px] font-bold shadow-md tracking-tight border border-emerald-950/10 backdrop-blur-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] animate-pulse" />
                        <span>{item.badge}</span>
                      </span>
                    </div>
                  </div>

                  {/* CONTENT ON BOTTOM (Card 2 & Card 4) */}
                  {!isContentTop && (
                    <div className="flex flex-col items-center mt-6">
                      <div className="w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center mb-4 text-[#2D6A4F] group-hover:scale-105 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <h3 className="text-base font-extrabold text-[#1B4332] mb-2 leading-snug group-hover:text-[#2D6A4F] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#1B4332]/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  )}

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
