"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  const stats = [
    { value: "100%", label: "Pure & Cold-Pressed", sub: "கலப்படமற்ற தூய்மை" },
    { value: "0%", label: "Chemicals & Solvents", sub: "இரசாயனமற்றது" },
    { value: "Mara Chekku", label: "Traditional Wood Press", sub: "வாகை மரச்செக்கு" },
    { value: "Farm Direct", label: "Zero Middlemen", sub: "நேரடி விவசாய உற்பத்தி" },
  ];

  const highlights = [
    {
      title: "Direct Farm Harvest",
      desc: "Fresh mature coconuts and produce harvested daily from our own groves.",
    },
    {
      title: "Zero-Heat Wood Pressing",
      desc: "Slow-churned below 40°C in traditional vaagai wood chekku to protect vital nutrients.",
    },
    {
      title: "No Mineral Oil Blends",
      desc: "Zero chemical bleaching, artificial scents, or liquid paraffin adulteration.",
    },
    {
      title: "Daily Fresh Temple & Catering Produce",
      desc: "Pristine banana leaves, coconuts, and feast bananas dispatched direct to order.",
    },
  ];

  return (
    <section id="story" className="py-24 md:py-32 bg-[#FAF8F3] relative overflow-hidden">
      {/* Subtle organic background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-golden-oil/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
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
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-forest-green leading-[1.15] mb-5">
                From Our Groves
                <br />
                <span className="text-leaf-green">To Your Home</span>
              </h2>
              <p className="text-base text-forest-green/75 leading-relaxed mb-8">
                For generations, the Dhamodharan family has tended coconut palms
                and banana groves in the sunlit, fertile soils of Tamil Nadu.
                What began as traditional agriculture has blossomed into an
                uncompromising mission: reviving sacred Mara Chekku wood-pressing
                to bring living, unadulterated cold-pressed purity straight to your table.
              </p>
            </div>

            {/* 2x2 Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-leaf-green/10 shadow-sm hover:border-leaf-green/25 transition-all"
                >
                  <div className="text-xl sm:text-2xl font-black text-forest-green tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-leaf-green mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-forest-green/50 font-tamil mt-1">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#process"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md group w-fit"
            >
              <span>Explore The Process</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
            className="lg:col-span-5 relative pb-8 sm:pb-10"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Card 1: Top Wide Card (Grove) */}
              <div className="col-span-2 relative h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md group border border-leaf-green/10 bg-white">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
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
              <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-leaf-green/10 bg-white">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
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
              <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-leaf-green/10 bg-white">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-golden-oil/90 block">
                    Rotary Mara Chekku
                  </span>
                  <span className="text-xs font-semibold leading-tight block">
                    Cold-Pressed &lt;40°C
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Deep Forest-Green Badge Card */}
            <div className="absolute -bottom-3 sm:-bottom-4 -right-2 sm:-right-4 bg-[#1B4332] text-white p-4 sm:p-5 rounded-2xl shadow-xl border border-golden-oil/30 max-w-[220px] sm:max-w-[250px] z-20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-golden-oil/20 flex items-center justify-center flex-shrink-0 text-golden-oil">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6zm4.5 4h-2v-2h2v2zm0-4h-2V7h2v6z" opacity="0.3"/>
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A9.72 9.72 0 0012 21c5 0 9-4 9-9 0-1.5-.4-2.8-1-4h-3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-golden-oil tracking-wide">Embrace Tradition</div>
                  <div className="text-[11px] text-white/80 font-tamil">மரபு சார்ந்த தூய்மை</div>
                </div>
              </div>
              <p className="text-[11px] text-white/70 leading-snug">
                Zero heating, zero chemicals. Just 100% genuine farm produce.
              </p>
            </div>
          </motion.div>

          {/* ─── Column 3: Values & Checklist (lg:col-span-3) ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 flex flex-col justify-center pt-8 lg:pt-0"
          >
            <div className="bg-white/80 rounded-2xl p-6 sm:p-7 border border-leaf-green/10 shadow-sm">
              <h3 className="text-xl font-bold text-forest-green leading-snug mb-3">
                Rooted in Soil,
                <br />
                <span className="text-leaf-green">Crafted with Patience</span>
              </h3>
              <p className="text-xs sm:text-sm text-forest-green/70 leading-relaxed mb-6">
                Every drop of oil and every fresh harvest tells the story of our soil, sunlight, and mindful labor. We never rush nature — our wood chekku turns slowly at low RPM to ensure natural lauric acid, antioxidants, and pure aroma remain 100% intact.
              </p>

              <div className="space-y-4">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-leaf-green/15 text-leaf-green flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-forest-green">{item.title}</h4>
                      <p className="text-[11px] text-forest-green/60 leading-tight mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
