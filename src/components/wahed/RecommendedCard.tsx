"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShoppingBag, Star } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { ProductData } from "@/types/product";

export default function RecommendedCard({ product }: { product: ProductData }) {
  const router = useRouter();
  const { addItem } = useCart();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="group cursor-pointer relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border border-gold/15 shadow-xl"
      onClick={() => router.push(`/product/${product.id}`)}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.1)_inset]" />

      <div className="relative h-44 overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1">
          <Star className="w-3 h-3 text-gold fill-gold" />
          <span className="text-[10px] font-cairo font-bold text-gold">{product.rating}</span>
        </div>
        {product.badge && (
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-cairo font-bold text-white bg-gradient-to-r from-crimson to-[#DC143C]">
            {product.badge}
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <p className="text-[10px] font-cairo tracking-wider text-gold/60">{product.material}</p>
        <h4 className="font-amiri text-sm font-bold leading-snug group-hover:text-gold transition-colors text-pearl">{product.name}</h4>
        <div className="flex items-center justify-between pt-1">
          <span className="font-cairo font-bold text-base text-gold">{product.price}</span>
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
            className="w-8 h-8 rounded-full flex items-center justify-center bg-gold/10 border border-gold/35"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-gold" />
          </motion.button>
        </div>
      </div>
      <div className="h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </motion.div>
  );
}

