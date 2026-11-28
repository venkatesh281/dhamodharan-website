"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CONTACT_PERSON,
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER_DISPLAY,
  SECONDARY_PHONE,
  SECONDARY_PHONE_DISPLAY,
  EMAIL_ADDRESS,
  FARM_ADDRESS,
} from "@/data/catalog";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let msg = `🌿 *Dhamodharan Farms — Direct Enquiry*\n\n`;
    msg += `*To:* ${CONTACT_PERSON}\n`;
    if (formData.name.trim()) msg += `*Customer Name:* ${formData.name.trim()}\n`;
    if (formData.phone.trim()) msg += `*Contact Phone:* ${formData.phone.trim()}\n`;
    if (formData.message.trim()) msg += `*Requirement:* ${formData.message.trim()}\n`;
    msg += `\nPlease share availability, pricing, and dispatch timeline. Thank you!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-3">
            Direct Farm Contact • நேரடி தொடர்பு
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            Direct From <span className="text-leaf-green">Our Farm</span>
          </h2>
          <p className="mt-4 text-base text-forest-green/70 leading-relaxed max-w-xl mx-auto">
            Connect directly with our farm coordinator for retail supply, catering orders, and wholesale Mara Chekku tin dispatches.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* ─── Left Column: 2 Clean Contact / Dispatch Cards (lg:col-span-7) ─── */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Card 1: T. Bala Murali — WhatsApp & Direct Call */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-emerald-950/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-emerald-950/8">
                <div className="w-12 h-12 rounded-xl bg-forest-green/10 flex items-center justify-center text-forest-green flex-shrink-0">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-golden-oil uppercase tracking-wider">
                    Farm & Dispatch Coordinator
                  </div>
                  <h3 className="text-xl font-extrabold text-forest-green">
                    {CONTACT_PERSON}
                  </h3>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* WhatsApp Channel */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#25D366] bg-[#25D366]/15 px-2 py-0.5 rounded">
                      WhatsApp Orders
                    </span>
                    <svg className="w-4 h-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                    </svg>
                  </div>
                  <div className="font-extrabold text-forest-green text-base group-hover:text-[#25D366] transition-colors">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </div>
                  <div className="text-[11px] text-forest-green/65 mt-1 font-medium">
                    Tap to chat on WhatsApp (Instant replies)
                  </div>
                </a>

                {/* Direct Voice Call Only Channel */}
                <a
                  href={`tel:+91${SECONDARY_PHONE}`}
                  className="p-4 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] hover:bg-forest-green/5 transition-colors block group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-500/15 px-2 py-0.5 rounded">
                      Direct Call Only
                    </span>
                    <svg className="w-4 h-4 text-forest-green" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </div>
                  <div className="font-extrabold text-forest-green text-base group-hover:text-leaf-green transition-colors">
                    {SECONDARY_PHONE_DISPLAY}
                  </div>
                  <div className="text-[11px] text-amber-900/80 font-bold mt-1">
                    Direct Call Only — Not on WhatsApp
                  </div>
                </a>
              </div>
            </div>

            {/* Card 2: Farm & Mill Location — Paramakudi */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-emerald-950/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-emerald-950/8">
                <div className="w-12 h-12 rounded-xl bg-golden-oil/15 flex items-center justify-center text-golden-oil flex-shrink-0">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-golden-oil uppercase tracking-wider">
                    Production & Dispatch Center
                  </div>
                  <h3 className="text-xl font-extrabold text-forest-green">
                    Farm & Mill Location — Paramakudi
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {/* Physical Address */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-forest-green">Postal & Dispatch Address</div>
                    <p className="text-xs sm:text-sm text-forest-green/75 leading-relaxed mt-0.5">
                      {FARM_ADDRESS}
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-forest-green">Official Email</div>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="text-xs sm:text-sm text-leaf-green font-semibold hover:underline block mt-0.5"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>

                {/* Operating Timings */}
                <div className="flex items-start gap-3 pt-2 border-t border-emerald-950/8">
                  <div className="w-5 h-5 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 13H11v-6h1.5v6zm0-8H11V5h1.5v2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-forest-green">Mill Timings: </span>
                    <span className="text-xs text-forest-green/75">
                      Monday – Saturday, 7:00 AM – 7:00 PM (Wholesale pickups welcome)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ─── Right Column: Quick WhatsApp Message Form (lg:col-span-5) ─── */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-emerald-950/10 shadow-sm"
          >
            <div className="mb-6">
              <span className="text-[11px] font-bold text-golden-oil uppercase tracking-wider block mb-1">
                Fast Enquiry
              </span>
              <h3 className="text-xl font-bold text-forest-green">
                Send a Direct Message
              </h3>
              <p className="text-xs text-forest-green/65 mt-1 font-tamil">
                உடனடி வாட்ஸ்அப் தகவல் படிவம்
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Ramesh Kumar"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green placeholder:text-forest-green/35 focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Your Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="e.g., 9876543210"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green placeholder:text-forest-green/35 focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Your Requirement (Oils / Leaves / Coconuts)
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us what products, pack sizes (500ml, 1L, 2L, 5L/15L Bulk), or catering leaf quantities you need..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green placeholder:text-forest-green/35 focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-forest-green hover:bg-leaf-green text-white font-bold rounded-xl transition-all shadow-md text-sm"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-emerald-300"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <span>Send Enquiry to {CONTACT_PERSON}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
