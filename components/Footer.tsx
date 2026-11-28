"use client";

import { WHATSAPP_NUMBER } from "@/data/catalog";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#143326] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Heritage */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <svg
                width="32"
                height="32"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 32C8 26 6 18 10 10C14 14 18 20 16 28"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M14 30C12 24 14 16 20 10C20 16 20 24 16 30"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M28 16C28 16 24 22 24 26C24 28.8 25.8 31 28 31C30.2 31 32 28.8 32 26C32 22 28 16 28 16Z"
                  fill="#D4A017"
                />
              </svg>
              <div>
                <div className="font-bold text-lg">Dhamodharan</div>
                <div className="text-xs text-white/50 font-tamil">
                  தாமோதரன் மரச்செக்கு எண்ணெய் & விவசாய விளைபொருட்கள்
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Rooted in Tamil Nadu&apos;s rich agricultural heritage.
              Generations of coconut & banana farming, now bringing pure Mara
              Chekku oils directly from our groves to your home.
            </p>
          </div>

          {/* Col 2: Mara Chekku Oils */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-golden-oil uppercase tracking-wider">
              Mara Chekku Oils
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>Pure Coconut Oil — 500 ml</li>
              <li>Pure Coconut Oil — 1 Litre</li>
              <li>Pure Coconut Oil — 5 Litre Can</li>
              <li>Bulk Supply — 15 Litre Tin</li>
            </ul>
          </div>

          {/* Col 3: Farm Produce */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-golden-oil uppercase tracking-wider">
              Farm Produce
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>Fresh Mature & Tender Coconuts</li>
              <li>Banana Leaves / வாழை இலை</li>
              <li>Farm-Fresh Bananas / வாழைப்பழம்</li>
              <li>Banana Saplings / வாழை கன்றுகள்</li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-golden-oil uppercase tracking-wider">
              Direct Farm Contact
            </h4>
            <div className="space-y-3 text-sm text-white/70">
              <div className="flex items-start gap-2.5">
                <svg
                  className="w-4 h-4 mt-0.5 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>
                  Dhamodharan Farms
                  <br />
                  Tamil Nadu, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  className="hover:text-golden-oil transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span>Open: Mon–Sat, 7 AM – 7 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {year} Dhamodharan Farms. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Pure from our farm. Direct to your home.
          </p>
        </div>
      </div>
    </footer>
  );
}
