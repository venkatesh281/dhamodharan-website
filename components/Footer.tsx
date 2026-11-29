"use client";

import {
  CONTACT_PERSON,
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER_DISPLAY,
  SECONDARY_PHONE,
  SECONDARY_PHONE_DISPLAY,
  EMAIL_ADDRESS,
  FARM_ADDRESS,
} from "@/data/catalog";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#183628] text-white overflow-hidden">
      {/* ─── Seamless Soft Blend from Contact Section (#FAF8F3) ─── */}
      <div className="absolute top-0 inset-x-0 h-12 sm:h-16 bg-gradient-to-b from-[#FAF8F3] to-transparent pointer-events-none z-10" />

      {/* ─── Farmland Landscape Background (/images/sections/footer-farm-bg.png) ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/images/sections/footer-farm-bg.png"
          alt="Dhamodharan Farmland Landscape"
          className="w-full h-full object-cover object-top select-none"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.endsWith(".webp")) {
              target.src = "/images/sections/footer.webp";
            }
          }}
        />
        {/* Subtle Atmospheric Gradient blending seamlessly into #183628 */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#183628]/60 via-40% to-[#183628]/95 to-85%" />
      </div>

      {/* ─── 4 Columns & Copyright Bar ─── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-44 md:pt-52 lg:pt-64 pb-16">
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
            <ul className="space-y-2 text-sm text-white/70">
              <li>Pure Coconut Oil — 500 ml Bottle</li>
              <li>Pure Coconut Oil — 1 Litre Bottle</li>
              <li>Pure Coconut Oil — 2 Litre Bottle</li>
              <li>Bulk Supply — 5L / 15L Bulk Tin</li>
            </ul>
          </div>

          {/* Col 3: Farm Produce */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-golden-oil uppercase tracking-wider">
              Farm Produce
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Fresh Mature & Tender Coconuts</li>
              <li>Banana Leaves / வாழை இலை</li>
              <li>Farm-Fresh Bananas / வாழைப்பழம்</li>
              <li>Banana Saplings / வாழை கன்றுகள்</li>
              <li>Ash Gourd & Lemons / பூசணி & எலுமிச்சை</li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-golden-oil uppercase tracking-wider">
              Direct Farm Contact
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-white/70">
              {/* Contact Person */}
              <div className="text-white font-bold text-sm">
                {CONTACT_PERSON} <span className="text-xs text-golden-oil font-normal font-tamil">(உரிமையாளர் / Owner)</span>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-[#25D366] shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-golden-oil transition-colors font-medium"
                >
                  {WHATSAPP_NUMBER_DISPLAY} <span className="text-[11px] text-[#25D366]">(WhatsApp)</span>
                </a>
              </div>

              {/* Direct Call Voice Only */}
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                <a
                  href={`tel:+91${SECONDARY_PHONE}`}
                  className="hover:text-golden-oil transition-colors font-medium"
                >
                  {SECONDARY_PHONE_DISPLAY} <span className="text-[11px] text-amber-300">(Call Only - Not on WhatsApp)</span>
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hover:text-golden-oil transition-colors break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>

              {/* Physical Address */}
              <div className="flex items-start gap-2.5 pt-1">
                <svg
                  className="w-4 h-4 mt-1 text-golden-oil shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span className="leading-snug text-white/60 text-xs">
                  <span className="text-golden-oil font-semibold">Shop Address:</span> {FARM_ADDRESS}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {year} Dhamodharan Farms. All rights reserved. Owner: {CONTACT_PERSON}.
          </p>
          <p className="text-xs text-white/30">
            Pure Mara Chekku Oils & Farm Produce • Shop & Dispatch: Paramakudi, Tamil Nadu.
          </p>
        </div>
      </div>
    </footer>
  );
}
