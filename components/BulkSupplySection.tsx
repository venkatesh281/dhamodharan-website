"use client";

import { motion } from "framer-motion";
import { getWhatsAppUrl } from "@/data/catalog";

interface BulkSupplyProps {
  onEnquiryOpen: () => void;
}

export default function BulkSupplySection({ onEnquiryOpen }: BulkSupplyProps) {
  const bulkItems = [
    {
      title: "Wedding & Event Caterers",
      tamilTitle: "திருமண & விழா கேட்டரிங்",
      desc: "Daily fresh dining banana leaves (500+ leaves/bundle), bulk mature coconuts, and 15-litre Mara Chekku pure coconut oil tins for traditional feasts.",
      icon: "🎊",
      tag: "500+ Daily Leaves",
    },
    {
      title: "Hotels, Messes & Restaurants",
      tamilTitle: "உணவகங்கள் & மெஸ்",
      desc: "Dependable weekly recurring supply of cold-pressed cooking oil, fresh grated-grade coconuts, bananas, and tiffin leaves.",
      icon: "🏨",
      tag: "Weekly Scheduled Dispatch",
    },
    {
      title: "Temples & Religious Trusts",
      tamilTitle: "கோவில்கள் & அன்னதானம்",
      desc: "Sacred unadulterated pooja coconut oil, fresh whole coconuts for archana, and banana bunches for daily annadhanam rituals.",
      icon: "🛕",
      tag: "Purity Guaranteed",
    },
    {
      title: "Retail Shops & Organic Stores",
      tamilTitle: "சில்லறை & இயற்கை அங்காடிகள்",
      desc: "Branded retail-ready Mara Chekku bottles (500ml, 1L, 2L, 5L) with barcode and tamper-evident seals. Lucrative distributor margins.",
      icon: "🏪",
      tag: "Retail Shelf Ready",
    },
  ];

  return (
    <section id="bulk" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-leaf-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* ─── Left Column: Content & Featured Display Image (lg:col-span-5) ─── */}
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
              <h2 className="text-3xl sm:text-4xl font-extrabold text-forest-green leading-tight mb-4">
                Trusted by Caterers,
                <br />
                <span className="text-leaf-green">Hotels & Temples</span>
              </h2>
              <p className="text-base text-forest-green/70 leading-relaxed mb-6">
                From 15-litre Mara Chekku bulk oil tins to 1,000+ dining banana
                leaf bundles, we power South India’s weddings, traditional messes,
                and temples directly from our farm gate without middleman markups.
              </p>
            </div>

            {/* Featured Photo: Retail Rack & Wholesale Stock */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-leaf-green/15 group mb-8 bg-[#FAF8F3]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/sections/oil-display-rack.webp"
                  alt="Dhamodharan Mara Chekku oil retail display and bulk dispatch rack"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.endsWith(".webp")) {
                      target.src = target.src.replace(".webp", ".jpg");
                    }
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <span className="text-[11px] font-bold text-golden-oil uppercase tracking-wider block">
                    Retail & Wholesale Dispatch
                  </span>
                  <span className="text-xs font-semibold">Ready Stocks for Immediate Delivery</span>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-forest-green/90 backdrop-blur-md font-tamil">
                  நேரடி விநியோகம்
                </span>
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
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-md group"
              >
                <svg
                  className="w-4 h-4 text-emerald-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <span>WhatsApp for Wholesale Rates</span>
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

          {/* ─── Right Column: 4 Category Cards (lg:col-span-7) ─── */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {bulkItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#FAF8F3] rounded-2xl p-6 border border-leaf-green/12 hover:border-golden-oil/40 hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{item.icon}</span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-forest-green border border-leaf-green/10">
                      {item.tag}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-golden-oil block mb-0.5 font-tamil">
                    {item.tamilTitle}
                  </span>
                  <h3 className="text-base font-bold text-forest-green mb-2 group-hover:text-leaf-green transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-forest-green/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-leaf-green/10 flex items-center justify-between text-[11px]">
                  <span className="text-forest-green/50">Direct Farm Dispatch</span>
                  <a
                    href={getWhatsAppUrl(`Wholesale Enquiry: ${item.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-forest-green group-hover:text-leaf-green inline-flex items-center gap-1"
                  >
                    <span>Enquire</span>
                    <span>→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
