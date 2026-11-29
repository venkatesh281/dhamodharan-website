"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  products,
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER_DISPLAY,
  CONTACT_PERSON,
} from "@/data/catalog";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedProduct?: string;
  preSelectedVariant?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  preSelectedProduct,
  preSelectedVariant,
}: EnquiryModalProps) {
  const [selectedProduct, setSelectedProduct] = useState(
    preSelectedProduct || products[0].id
  );

  const activeProduct =
    products.find((p) => p.id === selectedProduct) || products[0];

  const [selectedVariant, setSelectedVariant] = useState(
    preSelectedVariant || activeProduct.variants[0] || ""
  );
  const [orderType, setOrderType] = useState<"retail" | "bulk">("retail");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  // Sync pre-selected product & variant
  useEffect(() => {
    if (preSelectedProduct) {
      setSelectedProduct(preSelectedProduct);
      const match = products.find((p) => p.id === preSelectedProduct);
      if (preSelectedVariant) {
        setSelectedVariant(preSelectedVariant);
      } else if (match && match.variants.length > 0) {
        setSelectedVariant(match.variants[0]);
      }
    }
  }, [preSelectedProduct, preSelectedVariant]);

  // When selectedProduct changes in dropdown, reset variant
  const handleProductChange = (productId: string) => {
    setSelectedProduct(productId);
    const match = products.find((p) => p.id === productId);
    if (match && match.variants.length > 0) {
      setSelectedVariant(match.variants[0]);
    }
  };

  const handleSubmit = () => {
    const typeLabel =
      orderType === "retail"
        ? "Retail (Home Use)"
        : "Bulk / Wholesale (Catering, Hotel, Temple, Shop)";

    let message = `🌿 *Dhamodharan Farms Enquiry*\n\n`;
    message += `*Product:* ${activeProduct.name}\n`;
    if (selectedVariant) message += `*Pack / Variety:* ${selectedVariant}\n`;
    message += `*Enquiry Type:* ${typeLabel}\n`;
    if (name.trim()) message += `*Name:* ${name.trim()}\n`;
    if (quantity.trim()) message += `*Quantity / Notes:* ${quantity.trim()}\n`;
    message += `\nPlease share availability and pricing. Thank you!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-forest-green/40 backdrop-blur-sm" />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden my-8 z-10"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-leaf-green/10 bg-[#FAF8F3]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-forest-green">
                    Direct Farm Enquiry
                  </h3>
                  <p className="text-xs text-leaf-green font-tamil mt-0.5">
                    தாமோதரன் பண்ணை நேரடி விலை & இருப்பு விவரங்கள்
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-forest-green/10 transition-colors text-forest-green/60"
                  aria-label="Close modal"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Product select */}
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Select Product
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm font-medium"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.tamilName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pack Size / Variant Pills */}
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-2">
                  Pack Size / Variety
                </label>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                        selectedVariant === variant
                          ? "bg-forest-green text-white shadow-sm ring-2 ring-forest-green/30"
                          : "bg-[#FAF8F3] text-forest-green/80 hover:bg-leaf-green/10 border border-leaf-green/15"
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              {/* Order type */}
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Enquiry Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["retail", "bulk"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        orderType === type
                          ? "bg-forest-green text-white border-forest-green shadow-sm"
                          : "bg-white text-forest-green/70 border-leaf-green/20 hover:bg-[#FAF8F3]"
                      }`}
                    >
                      {type === "retail"
                        ? "🏠 Retail (Home Use)"
                        : "🏭 Bulk / Wholesale"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ramesh Kumar"
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green placeholder:text-forest-green/35 focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-xs font-bold text-forest-green uppercase tracking-wider mb-1.5">
                  Estimated Quantity / Specific Request
                </label>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 2 Litres, 500 Leaves, 20 Coconuts, or Weekly Supply"
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-[#FAF8F3] text-forest-green placeholder:text-forest-green/35 focus:outline-none focus:ring-2 focus:ring-leaf-green/40 text-sm"
                />
              </div>
            </div>

            {/* Footer with WhatsApp Direct Action */}
            <div className="px-6 py-4 border-t border-leaf-green/10 bg-[#FAF8F3]">
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg text-sm"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                <span>Send Enquiry to {CONTACT_PERSON} (WhatsApp)</span>
              </button>
              <p className="text-[11px] text-center text-forest-green/60 mt-2 font-medium">
                Direct to {WHATSAPP_NUMBER_DISPLAY} • Instant farm availability & wholesale pricing
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
