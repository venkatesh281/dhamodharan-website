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
      desc: "Daily banana leaves (500+), coconuts, and 15L Mara Chekku oil tins for authentic South Indian feast preparations.",
      icon: "🎊",
    },
    {
      title: "Hotels & Restaurants",
      desc: "Consistent weekly supply of cooking oil, fresh coconuts, bananas, and banana leaves for your kitchen needs.",
      icon: "🏨",
    },
    {
      title: "Temples & Institutions",
      desc: "Bulk coconuts, banana leaves, and pure oil for daily pooja, annadhanam, and festival requirements.",
      icon: "🛕",
    },
    {
      title: "Retail Shops & Distributors",
      desc: "Branded Mara Chekku coconut oil in multiple pack sizes for your store shelves. Attractive bulk pricing available.",
      icon: "🏪",
    },
  ];

  return (
    <section id="bulk" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-4">
              B2B & Bulk Supply
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forest-green leading-tight mb-5">
              Trusted by Caterers,
              <br />
              <span className="text-leaf-green">Hotels & Temples</span>
            </h2>
            <p className="text-base text-forest-green/60 leading-relaxed mb-8 max-w-lg">
              We supply banana leaves, coconuts, bananas, and 15-litre Mara
              Chekku oil tins in bulk — daily, weekly, or for special events.
              Reliable farm-direct sourcing with competitive wholesale rates.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  "Bulk / Wholesale Supply",
                  "Multiple products"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-forest-green text-white font-semibold rounded-full hover:bg-leaf-green transition-all shadow-lg"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                WhatsApp for Bulk Rates
              </a>
              <button
                onClick={onEnquiryOpen}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-forest-green/20 text-forest-green font-semibold rounded-full hover:bg-fresh-sage transition-all"
              >
                Send Enquiry Form
              </button>
            </div>
          </motion.div>

          {/* Right: Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {bulkItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-pure-ivory rounded-xl p-5 border border-leaf-green/8 hover:border-golden-oil/30 transition-colors"
              >
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <h4 className="text-sm font-bold text-forest-green mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-forest-green/55 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
