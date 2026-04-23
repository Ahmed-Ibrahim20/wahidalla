"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ShoppingBag, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { allProducts } from "@/data/products";
import { ProductData } from "@/types/product";
import { useRouter } from "next/navigation";


interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductData[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = allProducts.filter(
        (p) =>
          p.name.includes(query) ||
          p.material.includes(query) ||
          p.category.includes(query as any)
      );
      setResults(filtered.slice(0, 6));
    } else {
      setResults([]);
    }
  }, [query]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-onyx/95 backdrop-blur-xl flex flex-col"
        >
          {/* Header */}
          <div className="border-b border-gold/10 p-4 sm:p-6">
            <div className="max-w-4xl mx-auto flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  autoFocus
                  type="text"
                  placeholder="ابحث عن سبحتك المفضلة (فاتوران، كهرمان، يُسر...)"
                  className="w-full bg-onyx-light border border-gold/20 rounded-2xl py-4 pr-12 pl-4 text-pearl placeholder:text-pearl/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all font-cairo"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button
                onClick={onClose}
                className="p-3 rounded-2xl bg-gold/10 text-gold hover:bg-gold/20 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              {query.trim().length > 0 ? (
                results.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {results.map((product, i) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => {
                          router.push(`/product/${product.id}`);
                          onClose();
                        }}
                        className="group flex gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 cursor-pointer hover:border-gold/30 hover:bg-white/10 transition-all"
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-onyx flex-shrink-0 border border-white/5 relative">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="80px"
                          />
                        </div>

                        <div className="flex flex-col justify-center">
                          <h4 className="font-amiri text-lg text-pearl group-hover:text-gold transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-gold/80 text-sm font-cairo">
                            {product.price}
                          </p>
                          <span className="text-pearl/40 text-[10px] font-cairo mt-1">
                            {product.material}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <p className="text-pearl/40 font-cairo">لم نجد نتائج مطابقة لـ "{query}"</p>
                  </div>
                )
              ) : (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-gold/50 text-xs font-cairo tracking-widest uppercase mb-4">
                      قسم مشهور
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {["فاتوران", "كهرمان", "أحجار كريمة", "يُسر", "خشب"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setQuery(cat)}
                          className="px-4 py-2 rounded-full bg-gold/5 border border-gold/10 text-pearl/80 text-sm font-cairo hover:bg-gold/20 hover:text-gold transition-all"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
