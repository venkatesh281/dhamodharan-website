"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, WHATSAPP_NUMBER } from "@/data/catalog";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedProduct?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  preSelectedProduct,
}: EnquiryModalProps) {
  const [selectedProduct, setSelectedProduct] = useState(
    preSelectedProduct || products[0].id
  );
  const [orderType, setOrderType] = useState<"retail" | "bulk">("retail");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = () => {
    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    const typeLabel =
      orderType === "retail"
        ? "Retail (Home Use)"
        : "Bulk / Wholesale (Catering, Hotel, Shop)";

    let message = `🌿 *Dhamodharan Farms Enquiry*\n\n`;
    message += `*Product:* ${product.name}\n`;
    message += `*Type:* ${typeLabel}\n`;
    if (name) message += `*Name:* ${name}\n`;
    if (quantity) message += `*Quantity:* ${quantity}\n`;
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-forest-green/30 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-fresh-sage">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-forest-green">
                    Quick Enquiry
                  </h3>
                  <p className="text-sm text-leaf-green/60 mt-0.5 font-tamil">
                    விசாரணை படிவம்
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-fresh-sage transition-colors text-forest-green/50"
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

            {/* Form */}
            <div className="px-6 py-5 space-y-4">
              {/* Product select */}
              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Product
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-pure-ivory/50 text-forest-green focus:outline-none focus:ring-2 focus:ring-leaf-green/30 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.tamilName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Order type */}
              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Order Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["retail", "bulk"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setOrderType(type)}
                      className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                        orderType === type
                          ? "bg-forest-green text-white border-forest-green"
                          : "bg-white text-forest-green/70 border-leaf-green/20 hover:bg-fresh-sage/50"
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
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-pure-ivory/50 text-forest-green placeholder:text-leaf-green/30 focus:outline-none focus:ring-2 focus:ring-leaf-green/30 text-sm"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-forest-green mb-1.5">
                  Quantity / Requirement
                </label>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 10 Litres, 500 Leaves, 50 kg"
                  className="w-full px-4 py-2.5 rounded-xl border border-leaf-green/20 bg-pure-ivory/50 text-forest-green placeholder:text-leaf-green/30 focus:outline-none focus:ring-2 focus:ring-leaf-green/30 text-sm"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6">
              <button
                onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold rounded-xl transition-colors shadow-lg text-sm"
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
                Send via WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
