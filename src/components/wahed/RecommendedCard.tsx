"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductData } from "@/data/products";

export default function RecommendedCard({ product }: { product: ProductData }) {
  const router = useRouter();
  const { addItem } = useCart();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="group cursor-pointer relative rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #1a1a1a, #0f0f0f)",
        border: "1px solid rgba(212,175,55,0.15)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
      }}
      onClick={() => router.push(`/product/${product.id}`)}
    >
      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ border: "1px solid rgba(212,175,55,0.4)", boxShadow: "0 0 30px rgba(212,175,55,0.1) inset" }}
      />

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #0f0f0f 0%, transparent 50%)" }} />
        {/* Shine */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -skew-x-12"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        />
        {product.badge && (
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-cairo font-bold text-white"
            style={{ background: "linear-gradient(135deg, #8B0000, #DC143C)" }}
          >
            {product.badge}
          </div>
        )}
        {/* Rating overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1">
          <Star className="w-3 h-3" style={{ color: "#D4AF37", fill: "#D4AF37" }} />
          <span className="text-[10px] font-cairo font-bold" style={{ color: "#D4AF37" }}>
            {product.rating}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        <p className="text-[10px] font-cairo tracking-wider" style={{ color: "rgba(212,175,55,0.6)" }}>
          {product.material}
        </p>
        <h4 className="font-amiri text-sm font-bold leading-snug group-hover:text-[#D4AF37] transition-colors duration-300" style={{ color: "#F5F0E8" }}>
          {product.name}
        </h4>
        <div className="flex items-center justify-between pt-1">
          <span className="font-cairo font-bold text-base" style={{ color: "#D4AF37" }}>
            {product.price}
          </span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              addItem({
                id: product.id,
                name: product.name,
                material: product.material,
                price: product.price,
                priceNumeric: product.priceNumeric,
                image: product.images[0],
              });
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(184,134,11,0.1))",
              border: "1px solid rgba(212,175,55,0.35)",
            }}
            aria-label={`إضافة ${product.name} للسلة`}
          >
            <ShoppingBag className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
          </motion.button>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className="h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
      />
    </motion.div>
  );
}
