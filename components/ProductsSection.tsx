"use client";

import { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  products,
  categoryLabels,
  getWhatsAppUrl,
  type Product,
  type ProductCategory,
} from "@/data/catalog";

interface ProductsSectionProps {
  onEnquiryOpen: (productId?: string, variant?: string) => void;
}

// ─── 3D Perspective Tilt Card Component ───
function TiltProductCard({
  product,
  onEnquiryOpen,
}: {
  product: Product;
  onEnquiryOpen: (id: string, variant?: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0] || ""
  );

  // Mouse tilt physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-7, 7]);

  // Spotlight coordinates
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseRelX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseRelY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(mouseRelX);
    y.set(mouseRelY);
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 0.18,
    });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setSpotlightPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl h-full"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="bg-white rounded-2xl border border-leaf-green/12 p-5 sm:p-6 h-full flex flex-col justify-between shadow-sm hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
      >
        {/* Dynamic radial spotlight reflection */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: spotlightPos.opacity,
            background: `radial-gradient(circle 260px at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(212,160,23,0.3), transparent 70%)`,
          }}
        />

        <div>
          {/* Studio Image Pedestal */}
          <div
            className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-[#FAF8F3] border border-leaf-green/8 shadow-inner flex items-center justify-center"
            style={{ transform: "translateZ(20px)" }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith(".webp")) {
                  target.src = target.src.replace(".webp", ".jpg");
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-forest-green/90 backdrop-blur-md text-white text-[11px] font-bold tracking-wide shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-golden-oil animate-pulse" />
                <span>{product.badge}</span>
              </div>
            )}

            {/* Category tag */}
            <div className="absolute bottom-2.5 right-3 text-[11px] px-2.5 py-0.5 rounded-md bg-white/85 backdrop-blur-md text-forest-green font-semibold">
              {categoryLabels[product.category] || "Farm Direct"}
            </div>
          </div>

          {/* Bilingual Titles */}
          <div style={{ transform: "translateZ(25px)" }}>
            <span className="text-[12px] font-bold text-golden-oil uppercase tracking-wider block mb-1 font-tamil">
              {product.tamilName}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-forest-green mb-2.5 leading-snug group-hover:text-leaf-green transition-colors">
              {product.name}
            </h3>
            <p className="text-xs sm:text-[13px] text-forest-green/70 leading-relaxed mb-4 line-clamp-3">
              {product.description}
            </p>
          </div>

          {/* Pack sizes / Varieties interactive selector */}
          <div
            className="mb-5"
            style={{ transform: "translateZ(22px)" }}
          >
            <div className="text-[11px] font-bold text-forest-green/60 uppercase tracking-wider mb-2">
              Available Packs & Varieties:
            </div>
            <div className="flex flex-wrap gap-1.5 relative">
              {product.variants.map((variant) => {
                const isSelected = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`relative text-[11px] px-2.5 py-1 rounded-lg font-medium transition-colors z-10 ${
                      isSelected
                        ? "text-white font-semibold"
                        : "text-forest-green/80 hover:text-forest-green bg-[#FAF8F3] hover:bg-leaf-green/10 border border-leaf-green/10"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={
                          product.id.includes("coconut-oil")
                            ? "selectedOilSize"
                            : `selectedVariant-${product.id}`
                        }
                        className="absolute inset-0 bg-forest-green rounded-lg -z-10 shadow-sm"
                        transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      />
                    )}
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons: WhatsApp & Modal Enquiry */}
        <div
          className="pt-4 border-t border-leaf-green/10 flex flex-col sm:flex-row gap-2.5"
          style={{ transform: "translateZ(30px)" }}
        >
          <a
            href={getWhatsAppUrl(product.name, selectedVariant)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group/btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-forest-green text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-leaf-green transition-all shadow-md hover:shadow-lg"
          >
            <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
            <svg
              className="w-4 h-4 text-emerald-300 relative z-10"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
            </svg>
            <span className="relative z-10">WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => onEnquiryOpen(product.id, selectedVariant)}
            className="px-3.5 py-2.5 rounded-xl border border-forest-green/20 text-forest-green hover:bg-[#FAF8F3] text-xs sm:text-sm font-semibold transition-colors"
          >
            Quick Quote
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Products Section ───
export default function ProductsSection({
  onEnquiryOpen,
}: ProductsSectionProps) {
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");

  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <section id="products" className="py-24 md:py-32 bg-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-3">
            Pure Farm Harvest • எங்கள் விளைபொருட்கள்
          </span>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: 28, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight"
            >
              Farm-Fresh & <span className="text-leaf-green">Pure Goodness</span>
            </motion.h2>
          </div>
          <p className="mt-4 text-base text-forest-green/70 leading-relaxed font-tamil">
            தாமோதரன் மரச்செக்கு எண்ணெய் & இயற்கை விவசாய விளைபொருட்கள்
          </p>
          <p className="mt-1 text-xs text-forest-green/55">
            100% Direct farm harvest • Wholesale & retail supply across Tamil Nadu
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14">
          {(
            Object.keys(categoryLabels) as Array<"all" | ProductCategory>
          ).map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === key
                  ? "bg-forest-green text-white shadow-md shadow-forest-green/20"
                  : "bg-white text-forest-green/70 border border-leaf-green/15 hover:bg-leaf-green/5"
              }`}
            >
              {categoryLabels[key]}
            </button>
          ))}
        </div>

        {/* 3D Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filtered.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="h-full"
              >
                <TiltProductCard
                  product={product}
                  onEnquiryOpen={onEnquiryOpen}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
