"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

// ─── Clean Rolling Number Counter ───
function RollingCounter({
  target,
  from = 0,
  duration = 1.2,
  prefix = "",
  suffix = "",
}: {
  target: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, target, {
        duration,
        ease: [0.16, 1, 0.3, 1], // Restrained, smooth ease-out
        onUpdate: (latest) => {
          setDisplayValue(Math.round(latest));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, from, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StorySection() {
  const stats = [
    {
      num: "01",
      counter: { target: 100, suffix: "%", from: 0 },
      label: "Pure & Cold-Pressed",
      sub: "கலப்படமற்ற தூய்மை",
      tag: "Zero Adulteration",
    },
    {
      num: "02",
      counter: { target: 0, suffix: "%", from: 25 },
      label: "Chemicals & Solvents",
      sub: "இரசாயனமற்றது",
      tag: "Zero Preservatives",
    },
    {
      num: "03",
      counter: { prefix: "<", target: 40, suffix: "°C", from: 0 },
      label: "Traditional Wood Press",
      sub: "வாகை மரச்செக்கு",
      tag: "Cold-Pressed <40°C",
    },
    {
      num: "04",
      counter: { target: 100, suffix: "%", from: 0 },
      label: "Direct From Farm",
      sub: "நேரடி விவசாய உற்பத்தி",
      tag: "Farm Direct",
    },
  ];

  const highlights = [
    {
      num: "01",
      title: "Direct Farm Harvest",
      sub: "நேரடி அறுவடை",
      desc: "Fresh mature coconuts and produce harvested daily from our own Paramakudi & Tamil Nadu groves.",
      tag: "Farm Gate Fresh",
    },
    {
      num: "02",
      title: "Zero-Heat Wood Pressing",
      sub: "வெப்பமற்ற பாரம்பரிய பிழிதல்",
      desc: "Slow-churned below 40°C in traditional vaagai wood chekku to protect vital natural lauric acid and antioxidants.",
      tag: "Living Nutrients",
    },
    {
      num: "03",
      title: "No Mineral Oil Blends",
      sub: "கலப்படமற்ற இயற்கை எண்ணெய்",
      desc: "Zero chemical bleaching, artificial scents, or liquid paraffin adulteration. Pure golden sunlight settling.",
      tag: "Unrefined Purity",
    },
    {
      num: "04",
      title: "Daily Temple & Catering Produce",
      sub: "திருவிழா & சுபகாரிய விநியோகம்",
      desc: "Pristine dining banana leaves, mature coconuts, and feast bananas dispatched direct to order for South Indian weddings.",
      tag: "Wholesale Ready",
    },
  ];

  return (
    <section id="story" className="py-24 md:py-32 bg-[#FAF8F3] relative overflow-hidden">
      {/* Subtle organic background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-golden-oil/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* ─── Column 1: Story & Stats (lg:col-span-4) ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-3">
                OUR HERITAGE • எங்கள் பாரம்பரியம்
              </span>

              {/* Masked Editorial Heading Reveal */}
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-forest-green leading-[1.15] mb-5"
                >
                  From Our Groves
                  <br />
                  <span className="text-leaf-green">To Your Home</span>
                </motion.h2>
              </div>

              <p className="text-base text-forest-green/75 leading-relaxed mb-8">
                For generations, the Dhamodharan family has tended coconut palms
                and banana groves in the fertile soils of Tamil Nadu.
                What began as traditional agriculture has blossomed into an
                uncompromising mission: reviving sacred Mara Chekku wood-pressing
                to bring living, unadulterated cold-pressed purity straight to your table.
              </p>
            </div>

            {/* 4 Refined Editorial Stat Cards (2x2 Grid) with Rolling Counters */}
            <div className="grid grid-cols-2 gap-3.5 mb-8">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-emerald-950/10 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-[#2D6A4F]/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-black text-golden-oil tracking-widest uppercase">
                        {stat.num}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-leaf-green/30 group-hover:bg-leaf-green transition-colors" />
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-forest-green tracking-tight group-hover:text-leaf-green transition-colors">
                      <RollingCounter
                        target={stat.counter.target}
                        from={stat.counter.from}
                        prefix={stat.counter.prefix}
                        suffix={stat.counter.suffix}
                        duration={1.2}
                      />
                    </div>
                    <div className="text-xs font-bold text-forest-green/85 mt-1 leading-snug">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-forest-green/55 font-tamil mt-0.5">
                      {stat.sub}
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-emerald-950/5">
                    <span className="inline-block text-[10px] font-bold text-leaf-green px-2 py-0.5 rounded-md bg-leaf-green/10">
                      {stat.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Primary CTA with Subtle Diagonal Sheen Sweep */}
            <a
              href="#process"
              className="relative overflow-hidden group inline-flex items-center gap-2 px-6 py-3.5 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md hover:shadow-lg w-fit"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <span className="relative z-10">Explore The Process</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>

          {/* ─── Column 2: Bento Image Collage (lg:col-span-5) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Top Wide Card (Grove) */}
              <div className="sm:col-span-2 relative h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md group border border-emerald-950/10 bg-white hover:-translate-y-1 hover:shadow-xl hover:border-[#2D6A4F]/30 transition-all duration-300">
                <img
                  src="/images/sections/grove.webp"
                  alt="Dhamodharan generational coconut & banana palm groves"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.endsWith(".webp")) {
                      target.src = target.src.replace(".webp", ".jpg");
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider uppercase text-golden-oil/90 block">
                      Generational Groves
                    </span>
                    <span className="text-sm font-semibold">Our Tamil Nadu Palm Sanctuary</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-tamil">
                    நேரடி தோட்டம்
                  </span>
                </div>
              </div>

              {/* Card 2: Bottom-Left Card (Solar Tunnel Drying) */}
              <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md group border border-emerald-950/10 bg-white hover:-translate-y-1 hover:shadow-xl hover:border-[#2D6A4F]/30 transition-all duration-300">
                <img
                  src="/images/sections/solar-dryer.webp"
                  alt="Enclosed solar tunnel copra drying"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.endsWith(".webp")) {
                      target.src = target.src.replace(".webp", ".jpg");
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-golden-oil/90 block">
                    Solar Greenhouse
                  </span>
                  <span className="text-xs font-semibold leading-tight block">
                    Dust-Free Copra Drying
                  </span>
                </div>
              </div>

              {/* Card 3: Bottom-Right Card (Modern Rotary Mara Chekku) */}
              <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md group border border-emerald-950/10 bg-white hover:-translate-y-1 hover:shadow-xl hover:border-[#2D6A4F]/30 transition-all duration-300">
                <img
                  src="/images/sections/modern-chekku.webp"
                  alt="Rotary Mara Chekku cold pressing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.endsWith(".webp")) {
                      target.src = target.src.replace(".webp", ".jpg");
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-golden-oil/90 block">
                    Rotary Mara Chekku
                  </span>
                  <span className="text-xs font-semibold leading-tight block">
                    Cold-Pressed &lt;40°C
                  </span>
                </div>
              </div>

              {/* Card 4: DEDICATED Forest-Green Bento Card */}
              <div className="sm:col-span-2 bg-[#1B4332] text-white p-5 sm:p-6 rounded-2xl border border-golden-oil/35 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-golden-oil/20 flex items-center justify-center flex-shrink-0 text-golden-oil border border-golden-oil/30">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6zm4.5 4h-2v-2h2v2zm0-4h-2V7h2v6z" opacity="0.3"/>
                        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A9.72 9.72 0 0012 21c5 0 9-4 9-9 0-1.5-.4-2.8-1-4h-3z" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-black text-golden-oil tracking-wider uppercase">
                          Embrace Tradition
                        </span>
                        <span className="text-xs text-white/70 font-tamil">• மரபு சார்ந்த தூய்மை</span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/85 font-medium mt-1 leading-snug">
                        Zero heating, zero chemicals. 100% genuine farm-to-family purity.
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 self-start sm:self-auto">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-golden-oil text-xs font-bold border border-golden-oil/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-golden-oil animate-pulse" />
                      Living Nutrients
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ─── Column 3: 4 Refined Editorial Highlight Cards (lg:col-span-3) ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 flex flex-col justify-center"
          >
            <div className="mb-4">
              <h3 className="text-xl font-bold text-forest-green leading-snug">
                Rooted in Soil,
                <br />
                <span className="text-leaf-green">Crafted with Patience</span>
              </h3>
              <p className="text-xs text-forest-green/70 leading-relaxed mt-2 mb-4">
                We never rush nature — our wood chekku turns slowly at low RPM so every micronutrient and sweet farm aroma stays alive.
              </p>
            </div>

            <div className="space-y-3">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/95 rounded-2xl p-4 border border-emerald-950/10 shadow-sm hover:-translate-y-1 hover:shadow-md hover:border-[#2D6A4F]/30 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-black text-golden-oil tracking-wider uppercase">
                      PRINCIPLE {item.num}
                    </span>
                    <span className="text-[10px] font-bold text-leaf-green px-2 py-0.5 rounded-md bg-leaf-green/10">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-forest-green group-hover:text-leaf-green transition-colors">
                    {item.title}
                  </h4>
                  <div className="text-[10px] font-medium text-forest-green/55 font-tamil mb-1">
                    {item.sub}
                  </div>
                  <p className="text-[11px] text-forest-green/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
