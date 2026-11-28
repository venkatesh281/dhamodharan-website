"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { WHATSAPP_NUMBER } from "@/data/catalog";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let msg = `🌿 *Dhamodharan Farms — Website Enquiry*\n\n`;
    if (formData.name) msg += `*Name:* ${formData.name}\n`;
    if (formData.phone) msg += `*Phone:* ${formData.phone}\n`;
    if (formData.message) msg += `*Message:* ${formData.message}\n`;
    msg += `\nPlease get back to me. Thank you!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-pure-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            Direct From
            <br />
            <span className="text-leaf-green">Our Farm</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {/* Phone/WhatsApp card */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 bg-white rounded-2xl border border-leaf-green/10 hover:border-[#25D366]/30 hover:shadow-md transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#25D366]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-forest-green">
                  WhatsApp / Call
                </h4>
                <p className="text-sm text-forest-green/60">+91 98765 43210</p>
                <p className="text-xs text-leaf-green/40 mt-0.5">
                  Tap to chat directly
                </p>
              </div>
            </a>

            {/* Location card */}
            <div className="flex items-center gap-5 p-6 bg-white rounded-2xl border border-leaf-green/10">
              <div className="w-14 h-14 rounded-xl bg-fresh-sage flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-forest-green"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-forest-green">
                  Farm Location
                </h4>
                <p className="text-sm text-forest-green/60">
                  Dhamodharan Farms, Tamil Nadu, India
                </p>
                <p className="text-xs text-leaf-green/40 mt-0.5">
                  Farm visits by appointment
                </p>
              </div>
            </div>

            {/* Hours card */}
            <div className="flex items-center gap-5 p-6 bg-white rounded-2xl border border-leaf-green/10">
              <div className="w-14 h-14 rounded-xl bg-fresh-sage flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-forest-green"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-forest-green">
                  Business Hours
                </h4>
                <p className="text-sm text-forest-green/60">
                  Monday – Saturday: 7 AM – 7 PM
                </p>
                <p className="text-xs text-leaf-green/40 mt-0.5">
                  Sunday: By appointment only
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 border border-leaf-green/10 shadow-sm"
          >
            <h3 className="text-lg font-bold text-forest-green mb-6">
              Send us a Message
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/15 bg-pure-ivory/50 text-forest-green placeholder:text-leaf-green/30 focus:outline-none focus:ring-2 focus:ring-leaf-green/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/15 bg-pure-ivory/50 text-forest-green placeholder:text-leaf-green/30 focus:outline-none focus:ring-2 focus:ring-leaf-green/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Your Requirement
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us what products you need, quantities, delivery details..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-leaf-green/15 bg-pure-ivory/50 text-forest-green placeholder:text-leaf-green/30 focus:outline-none focus:ring-2 focus:ring-leaf-green/20 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-forest-green hover:bg-leaf-green text-white font-bold rounded-xl transition-colors shadow-md text-sm"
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
                Send via WhatsApp
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
