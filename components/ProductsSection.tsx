"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  products,
  categoryLabels,
  getWhatsAppUrl,
  type Product,
  type ProductCategory,
} from "@/data/catalog";

function ProductIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    oil: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 8C20 8 14 16 14 22C14 25.3 16.7 28 20 28C23.3 28 26 25.3 26 22C26 16 20 8 20 8Z"
          fill="#D4A017"
          stroke="#D4A017"
          strokeWidth="1"
        />
        <circle cx="20" cy="22" r="2" fill="white" opacity="0.4" />
      </svg>
    ),
    coconut: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="22" r="10" fill="#8B6914" stroke="#6B4F12" strokeWidth="1.5" />
        <circle cx="17" cy="20" r="2" fill="#4A3610" />
        <circle cx="23" cy="20" r="2" fill="#4A3610" />
        <circle cx="20" cy="25" r="1.5" fill="#4A3610" />
        <path d="M14 14C16 8 20 6 24 8C22 6 18 4 14 8" stroke="#2D6A4F" strokeWidth="1.5" fill="#2D6A4F" />
      </svg>
    ),
    leaf: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M8 32C8 32 10 16 24 8C24 8 32 20 20 32C20 32 14 34 8 32Z"
          fill="#2D6A4F"
          stroke="#1B4332"
          strokeWidth="1"
        />
        <path d="M8 32C12 24 18 18 24 8" stroke="#1B4332" strokeWidth="1.5" fill="none" />
        <path d="M12 28C14 24 18 20 22 14" stroke="white" strokeWidth="0.8" fill="none" opacity="0.3" />
      </svg>
    ),
    banana: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M12 8C12 8 8 18 10 28C12 34 18 36 24 32C30 28 32 18 28 10C26 6 20 6 16 8"
          fill="#F4D03F"
          stroke="#D4A017"
          strokeWidth="1.5"
        />
        <path d="M14 10C14 10 12 20 14 28" stroke="#D4A017" strokeWidth="1" fill="none" opacity="0.5" />
      </svg>
    ),
    sapling: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <path d="M20 34V18" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 22C16 20 12 14 14 10C18 12 20 16 20 22Z" fill="#2D6A4F" />
        <path d="M20 18C24 16 28 10 26 6C22 8 20 12 20 18Z" fill="#1B4332" />
        <path d="M14 34H26" stroke="#8B6914" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };

  return <>{icons[icon] || icons.oil}</>;
}

interface ProductsSectionProps {
  onEnquiryOpen: (productId?: string) => void;
}

export default function ProductsSection({
  onEnquiryOpen,
}: ProductsSectionProps) {
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");

  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <section id="products" className="py-24 md:py-32 bg-pure-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-4">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            Farm-Fresh &
            <br />
            <span className="text-leaf-green">Pure Goodness</span>
          </h2>
          <p className="mt-5 text-base text-forest-green/60 leading-relaxed font-tamil">
            தாமோதரன் மரச்செக்கு எண்ணெய் & விவசாய விளைபொருட்கள்
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(
            Object.keys(categoryLabels) as Array<"all" | ProductCategory>
          ).map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === key
                  ? "bg-forest-green text-white shadow-md"
                  : "bg-white text-forest-green/70 border border-leaf-green/15 hover:bg-fresh-sage"
              }`}
            >
              {categoryLabels[key]}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquiry={() => onEnquiryOpen(product.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onEnquiry,
}: {
  product: Product;
  onEnquiry: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl p-7 border border-leaf-green/8 hover:border-leaf-green/20 shadow-sm hover:shadow-md transition-all group"
    >
      {/* Badge & Icon */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-16 h-16 rounded-2xl bg-fresh-sage flex items-center justify-center group-hover:scale-110 transition-transform">
          <ProductIcon icon={product.icon} />
        </div>
        {product.badge && (
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-golden-oil bg-golden-oil/10 rounded-full border border-golden-oil/20">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-forest-green mb-1 leading-snug">
        {product.name}
      </h3>
      <p className="text-xs text-leaf-green/50 font-tamil mb-3">
        {product.tamilName}
      </p>
      <p className="text-sm text-forest-green/55 leading-relaxed mb-4">
        {product.description}
      </p>

      {/* Variants */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {product.variants.map((v) => (
          <span
            key={v}
            className="px-2.5 py-1 text-[11px] font-medium text-forest-green/60 bg-pure-ivory rounded-full border border-leaf-green/8"
          >
            {v}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex gap-2">
        <a
          href={getWhatsAppUrl(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-forest-green text-white text-sm font-semibold rounded-xl hover:bg-leaf-green transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
          </svg>
          Enquire
        </a>
        <button
          onClick={onEnquiry}
          className="px-4 py-2.5 border border-forest-green/20 text-forest-green text-sm font-medium rounded-xl hover:bg-fresh-sage transition-colors"
        >
          Details
        </button>
      </div>
    </motion.div>
  );
}
