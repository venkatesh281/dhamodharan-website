"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onEnquiryOpen: () => void;
}

export default function Navbar({ onEnquiryOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Story", href: "#story" },
    { label: "Mara Chekku Process", href: "#process" },
    { label: "Our Products", href: "#products" },
    { label: "Bulk Supply", href: "#bulk" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[#F5F2EB]/90 border-b border-emerald-900/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            {/* SVG Logo: coconut palm leaf + golden oil drop */}
            <svg
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              {/* Palm leaf */}
              <path
                d="M12 32C8 26 6 18 10 10C14 14 18 20 16 28"
                stroke="#1B4332"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M14 30C12 24 14 16 20 10C20 16 20 24 16 30"
                stroke="#2D6A4F"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Oil drop */}
              <path
                d="M28 16C28 16 24 22 24 26C24 28.8 25.8 31 28 31C30.2 31 32 28.8 32 26C32 22 28 16 28 16Z"
                fill="#D4A017"
                stroke="#D4A017"
                strokeWidth="0.5"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="text-forest-green font-bold text-lg tracking-tight">
                Dhamodharan
              </span>
              <span className="text-[10px] text-leaf-green/70 font-tamil mt-0.5">
                தாமோதரன்
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm text-forest-green/75 hover:text-forest-green font-medium transition-colors rounded-lg hover:bg-fresh-sage/60"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onEnquiryOpen}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-forest-green text-white text-sm font-semibold rounded-full hover:bg-leaf-green transition-colors shadow-md hover:shadow-lg"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
              Enquire Now
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-forest-green"
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {mobileOpen ? (
                  <path
                    d="M6 6L18 18M6 18L18 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#F5F2EB]/95 backdrop-blur-lg border-b border-emerald-900/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-forest-green/80 hover:text-forest-green hover:bg-fresh-sage/50 rounded-lg transition-colors font-medium text-sm"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onEnquiryOpen();
                }}
                className="w-full mt-2 px-5 py-3 bg-forest-green text-white font-semibold rounded-full text-sm"
              >
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
