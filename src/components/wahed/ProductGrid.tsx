"use client";

import { useState, useEffect, useRef, memo, useMemo, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ShoppingBag, Flame, Star, ChevronLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { allProducts } from "@/data/products";
import { ProductData } from "@/types/product";


const categories = ["الكل", "فاتوران", "كهرمان", "أحجار كريمة", "يُسر", "خشب"];

function CountdownTimer() {
  const [time, setTime] = useState({ hours: 5, minutes: 47, seconds: 32 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-1 text-xs font-cairo" dir="ltr">
      <span className="text-gold font-mono font-bold">{pad(time.hours)}</span>
      <span className="text-gold/50">:</span>
      <span className="text-gold font-mono font-bold">{pad(time.minutes)}</span>
      <span className="text-gold/50">:</span>
      <span className="text-gold font-mono font-bold">{pad(time.seconds)}</span>
    </div>
  );
}

const ProductCard = memo(function ProductCard({
  product,
}: {
  product: ProductData;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      addItem({
        id: product.id,
        name: product.name,
        material: product.material,
        price: product.price,
        priceNumeric: product.priceNumeric,
        image: product.images[0],
      });
    },
    [addItem, product]
  );

  const handleFlip = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDetails((prev) => !prev);
  }, []);

  const handleNavigateToPDP = useCallback(() => {
    router.push(`/product/${product.id}`);
  }, [router, product.id]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDetails(false);
      }}
      onClick={handleNavigateToPDP}
    >
      {/* Main Card Container */}
      <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-2xl overflow-hidden border border-[#D4AF37]/20 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] h-full flex flex-col">
        {/* Image Section with Flip Effect */}
        <div className="relative h-64 overflow-hidden flex-shrink-0">
          {/* Front Image */}
          <motion.div
            animate={{
              rotateY: showDetails ? 180 : 0,
              opacity: showDetails ? 0 : 1,
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />

            {/* Shine Effect on Hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
              initial={{ x: "-100%" }}
              animate={{ x: isHovered ? "100%" : "-100%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Back - Product Details */}
          <motion.div
            animate={{
              rotateY: showDetails ? 0 : -180,
              opacity: showDetails ? 1 : 0,
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-5 flex flex-col justify-center"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Star className="w-6 h-6 text-[#D4AF37] mx-auto mb-3" />
            <p className="text-[#D4AF37]/80 text-xs font-cairo leading-relaxed text-center mb-4">
              {product.story}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {product.details.map((d) => (
                <span
                  key={d}
                  className="px-2.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-cairo"
                >
                  {d}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#8B0000] to-[#DC143C] shadow-lg z-10">
              <Flame className="w-3 h-3 text-white" />
              <span className="text-[10px] font-cairo font-bold text-white tracking-wide">
                {product.badge}
              </span>
            </div>
          )}

          {/* Limited Countdown */}
          {product.limited && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5 border border-[#D4AF37]/30 z-10">
              <span className="text-[10px] text-white/70 font-cairo">
                ينتهي خلال
              </span>
              <CountdownTimer />
            </div>
          )}

          {/* Flip Button */}
          <button
            onClick={handleFlip}
            className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-[#D4AF37]/30 flex items-center justify-center transition-all duration-300 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37] z-20"
          >
            <motion.div
              animate={{ rotate: showDetails ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </motion.div>
          </button>
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-3 flex-1 flex flex-col">
          {/* Material Tag */}
          <p className="text-[#D4AF37]/60 text-[11px] font-cairo tracking-wider uppercase">
            {product.material}
          </p>

          {/* Product Name — Clickable to PDP */}
          <h3
            onClick={handleNavigateToPDP}
            className="font-amiri text-lg font-bold text-white leading-relaxed group-hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer hover:underline underline-offset-2 flex-1"
          >
            {product.name}
          </h3>

          {/* Price & CTA Row */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 font-cairo">
                السعر
              </span>
              <span className="text-[#D4AF37] font-cairo font-bold text-xl">
                {product.price}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0a0a0a] text-sm font-cairo font-bold shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition-all duration-300"
              id={`add-to-cart-${product.id}`}
            >
              <ShoppingBag className="w-4 h-4" />
              اطلب نسختك
            </motion.button>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
});


export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filteredProducts = useMemo(
    () => allProducts.filter(
      (p) => selectedCategory === "الكل" || p.category === selectedCategory,
    ),
    [selectedCategory]
  );

  return (
    <section
      id="products"
      className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Elegant Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Decorative Top Element */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </motion.div>

          <span className="inline-block px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-cairo tracking-widest mb-6">
            ✦ المقتنيات الحصرية ✦
          </span>

          <h2 className="font-amiri text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F5E6C8] to-[#D4AF37]">
              جواهر
            </span>
            <span className="text-white mx-3">|</span>
            <span className="text-white/90">الحرفية</span>
          </h2>

          <p className="text-white/60 max-w-lg mx-auto font-cairo text-lg leading-relaxed">
            كل قطعة إرث فريد. اختر مسبحتك من مجموعة حصرية تليق بمكانتك.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-cairo font-semibold transition-all duration-500 whitespace-nowrap border ${
                selectedCategory === cat
                  ? "bg-gold text-onyx border-gold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  : "bg-white/5 text-pearl/60 border-white/10 hover:border-gold/30 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid - 4 Columns */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-white/40 font-cairo text-lg">
              لم نجد مقتنيات حالياً في هذا التصنيف.
            </p>
          </motion.div>
        )}

        {/* Show More Button - Centered */}
        {filteredProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-[#D4AF37]/50 text-[#D4AF37] font-cairo font-bold text-lg hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/30"
            >
              <span>عرض المزيد</span>
              <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
