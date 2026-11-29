"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "@/data/catalog";

interface BulkSupplyProps {
  onEnquiryOpen: () => void;
}

export default function BulkSupplySection({ onEnquiryOpen }: BulkSupplyProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const bulkItems = [
    {
      title: "Wedding & Event Caterers",
      tamilTitle: "திருமண & விழா கேட்டரிங்",
      desc: "Daily fresh dining banana leaves (500+ leaves/bundle), bulk mature coconuts, and 15-litre Mara Chekku pure coconut oil tins for traditional feasts.",
      tag: "500+ Daily Leaves",
      categoryTag: "Wedding & Event Supply",
      caption: "500+ Fresh Dining Leaves & 15L Bulk Tins",
      image: "/images/sections/banana-leaves.webp",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 18h18" />
          <path d="M4 18a8 8 0 0 1 16 0" />
          <circle cx="12" cy="7" r="1.2" />
          <path d="M12 4v2" />
          <path d="M8 21h8" />
        </svg>
      ),
    },
    {
      title: "Hotels, Messes & Restaurants",
      tamilTitle: "உணவகங்கள் & மெஸ்",
      desc: "Dependable weekly recurring supply of cold-pressed cooking oil, fresh grated-grade coconuts, bananas, and tiffin leaves.",
      tag: "Weekly Scheduled Dispatch",
      categoryTag: "Hotels & Mess Kitchens",
      caption: "Weekly Scheduled Mill-to-Kitchen Dispatch",
      image: "/images/sections/oil-dispatch-rack.jpg",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
          <path d="M15 2v19" />
          <path d="M6 2v19" />
          <path d="M3 2v6a3 3 0 0 0 6 0V2" />
        </svg>
      ),
    },
    {
      title: "Temples & Religious Trusts",
      tamilTitle: "கோவில்கள் & அன்னதானம்",
      desc: "Sacred unadulterated pooja coconut oil, fresh whole coconuts for archana, and banana bunches for daily annadhanam rituals.",
      tag: "Purity Guaranteed",
      categoryTag: "Temples & Religious Trusts",
      caption: "Pure Pooja Oil, Coconuts & Festive Banana Trees",
      image: "/images/sections/coconuts.webp",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2c-.6 1.6-2 3-2 4.5a2 2 0 0 0 4 0C14 5 12.6 3.6 12 2z" />
          <path d="M4 14c0 3.3 3.6 6 8 6s8-2.7 8-6H4z" />
          <path d="M9 20v2h6v-2" />
          <circle cx="12" cy="14" r="0.75" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Retail Shops & Organic Stores",
      tamilTitle: "சில்லறை & இயற்கை அங்காடிகள்",
      desc: "Branded retail-ready Mara Chekku bottles (500ml, 1L, 2L, 5L) with barcode and tamper-evident seals. Lucrative distributor margins.",
      tag: "Retail Shelf Ready",
      categoryTag: "Retail & Organic Stores",
      caption: "Retail-Ready 500ml, 1L, 2L Bottles & Tins",
      image: "/images/sections/oil-display-rack.jpg",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l1.5-6h15L21 9" />
          <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
          <path d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" />
          <path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6" />
        </svg>
      ),
    },
  ];

  return (
    <section id="bulk" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* ─── Left Column: Content & Interactive Showcase (lg:col-span-5) ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-3">
                B2B & BULK SUPPLY • மொத்த கொள்முதல்
              </span>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl sm:text-4xl font-extrabold text-forest-green leading-tight mb-4"
                >
                  Trusted by Caterers,
                  <br />
                  <span className="text-leaf-green">Hotels & Temples</span>
                </motion.h2>
              </div>
              <p className="text-base text-forest-green/70 leading-relaxed mb-6">
                From 15-litre Mara Chekku bulk oil tins to 1,000+ dining banana
                leaf bundles, we power South India’s weddings, traditional messes,
                and temples directly from our farm gate without middleman markups.
              </p>
            </div>

            {/* Interactive Left Showcase Image with AnimatePresence */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-leaf-green/15 mb-8 bg-[#FAF8F3] aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={bulkItems[activeIndex].image}
                    alt={bulkItems[activeIndex].title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.endsWith(".webp")) {
                        target.src = target.src.replace(".webp", ".jpg");
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                  
                  {/* Bottom Caption & Badge */}
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                    <div className="pr-3">
                      <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                        {bulkItems[activeIndex].categoryTag}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white/95 leading-tight block mt-0.5">
                        {bulkItems[activeIndex].caption}
                      </span>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-forest-green/90 backdrop-blur-md font-tamil text-emerald-100 border border-emerald-400/20 shrink-0">
                      நேரடி விநியோகம்
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Indicator Pill */}
              <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-white/90 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>0{activeIndex + 1} / 04</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  "Bulk Wholesale Supply",
                  "15L Tins / Banana Leaves / Coconuts"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden group inline-flex items-center gap-2 px-6 py-3.5 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md hover:shadow-lg"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
                <svg
                  className="w-4 h-4 text-emerald-300 relative z-10"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <span className="relative z-10">WhatsApp for Wholesale Rates</span>
              </a>

              <button
                type="button"
                onClick={onEnquiryOpen}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-forest-green/30 text-forest-green font-semibold rounded-full hover:bg-forest-green/5 transition-all"
              >
                <span>Request B2B Quote</span>
              </button>
            </div>
          </motion.div>

          {/* ─── Right Column: 4 Interactive B2B Cards (lg:col-span-7) ─── */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {bulkItems.map((item, i) => {
              const isActive = activeIndex === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer select-none group ${
                    isActive
                      ? "border-[#1B4332] bg-white shadow-lg ring-1 ring-[#1B4332]/15 -translate-y-1"
                      : "bg-[#FAF8F3] border-leaf-green/12 hover:border-[#1B4332]/30 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div>
                    {/* Top Row: SVG Icon Badge + Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? "bg-[#1B4332] text-white shadow-sm"
                            : "bg-[#E8F3EE] text-[#1B4332] group-hover:bg-[#1B4332]/10"
                        }`}
                      >
                        {item.icon}
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#E8F3EE] text-[#1B4332] border border-[#1B4332]/20 font-extrabold"
                            : "bg-white text-forest-green border border-leaf-green/10"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-golden-oil block mb-0.5 font-tamil">
                      {item.tamilTitle}
                    </span>
                    <h3
                      className={`text-base font-bold mb-2 transition-colors ${
                        isActive ? "text-[#1B4332]" : "text-forest-green group-hover:text-leaf-green"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-forest-green/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Card Footer: Dispatch badge & direct enquire */}
                  <div className="mt-5 pt-3 border-t border-leaf-green/10 flex items-center justify-between text-[11px]">
                    <span className="text-forest-green/50">Direct Farm Dispatch</span>
                    <a
                      href={getWhatsAppUrl(`Wholesale Enquiry: ${item.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-bold text-forest-green group-hover:text-leaf-green inline-flex items-center gap-1 group/link"
                    >
                      <span>Enquire</span>
                      <span className="transition-transform group-hover/link:translate-x-0.5">→</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
