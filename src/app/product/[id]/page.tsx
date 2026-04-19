"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag, Plus, Minus, Star, ArrowRight, Gem, Shield,
  Package, Sparkles, CheckCircle2, Crown, Heart, Share2,
  ZoomIn, ChevronLeft, ChevronRight, Truck, RefreshCw,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductData, allProducts } from "@/data/products";
import RecommendedCard from "@/components/wahed/RecommendedCard";

// ─── Main PDP Component ─────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"story" | "specs" | "shipping">("story");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [addedAnim, setAddedAnim] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const productId = Number(params.id);
  const product = allProducts.find((p) => p.id === productId);

  // Recommended: same category, exclude current
  const recommended = allProducts
    .filter((p) => p.id !== productId && p.category === product?.category)
    .slice(0, 4);

  const fallbackRecommended = allProducts
    .filter((p) => p.id !== productId)
    .slice(0, 4);

  const recommendedProducts = recommended.length >= 2 ? recommended : fallbackRecommended;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveImage(0);
    setQuantity(1);
  }, [productId]);

  // Keyboard navigation for image gallery
  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setActiveImage(i => (i + 1) % product.images.length);
      if (e.key === "ArrowRight") setActiveImage(i => (i - 1 + product.images.length) % product.images.length);
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20" style={{ background: "#0A0A0A" }}>
        <Gem className="w-16 h-16 mb-6" style={{ color: "rgba(212,175,55,0.2)" }} />
        <p className="font-amiri text-2xl mb-3" style={{ color: "#F5F0E8" }}>المنتج غير موجود</p>
        <p className="font-cairo text-sm mb-8" style={{ color: "rgba(160,152,136,0.6)" }}>
          ربما انتهت الكمية أو تم سحب القطعة
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/#products")}
          className="flex items-center gap-2 px-6 py-3 rounded-full font-cairo font-bold"
          style={{ background: "linear-gradient(135deg, #D4AF37, #B8860B)", color: "#0A0A0A", boxShadow: "0 8px 30px rgba(212,175,55,0.3)" }}
        >
          <ArrowRight className="w-4 h-4" />
          العودة للمجموعة
        </motion.button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({ id: product.id, name: product.name, material: product.material, price: product.price, priceNumeric: product.priceNumeric, image: product.images[0] });
    }
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1500);
    openCart();
  };

  const prevImage = () => setActiveImage(i => (i - 1 + product.images.length) % product.images.length);
  const nextImage = () => setActiveImage(i => (i + 1) % product.images.length);

  const handleShare = async () => {
    const shareData = {
      title: `${product.name} | وحد الله`,
      text: `اكتشف هذا المقتنى الفريد: ${product.name} من متجر وحد الله`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("تم نسخ رابط المنتج بنجاح لمشاركته!");
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error("Error sharing:", err);
      }
    }
  };

  const tabs = [
    { key: "story", label: "قصة المقتنى" },
    { key: "specs", label: "المواصفات" },
    { key: "shipping", label: "الشحن والضمان" },
  ] as const;

  return (
    <>
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 cursor-zoom-out"
            style={{ background: "rgba(0,0,0,0.95)" }}
            onClick={() => setIsZoomed(false)}
          >
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              src={product.images[activeImage]}
              alt={product.name}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
              style={{ boxShadow: "0 0 80px rgba(212,175,55,0.15)" }}
            />
            <button
              className="absolute top-6 left-6 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)" }}
              onClick={() => setIsZoomed(false)}
            >
              <span className="text-lg font-bold" style={{ color: "#D4AF37" }}>✕</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen pt-20" style={{ background: "#0A0A0A" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 flex-wrap"
          >
            <button
              onClick={() => router.push("/")}
              className="font-cairo text-sm transition-colors duration-200 hover:text-[#D4AF37]"
              style={{ color: "rgba(160,152,136,0.6)" }}
            >
              الرئيسية
            </button>
            <ChevronLeft className="w-3 h-3" style={{ color: "rgba(212,175,55,0.3)" }} />
            <button
              onClick={() => router.push("/#products")}
              className="font-cairo text-sm transition-colors duration-200 hover:text-[#D4AF37]"
              style={{ color: "rgba(160,152,136,0.6)" }}
            >
              المجموعة
            </button>
            <ChevronLeft className="w-3 h-3" style={{ color: "rgba(212,175,55,0.3)" }} />
            <span className="font-cairo text-sm" style={{ color: "#D4AF37" }}>
              {product.name}
            </span>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="lg:sticky lg:top-24 self-start space-y-4"
            >
              <div
                ref={imageRef}
                className="relative overflow-hidden rounded-3xl aspect-square group cursor-zoom-in"
                style={{
                  background: "linear-gradient(145deg, #1c1c1c, #0f0f0f)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,175,55,0.04) inset",
                }}
                onClick={() => setIsZoomed(true)}
              >
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  style={{ background: "rgba(10,10,10,0.7)", border: "1px solid rgba(212,175,55,0.3)", backdropFilter: "blur(10px)" }}
                  aria-label="الصورة السابقة"
                >
                  <ChevronRight className="w-4 h-4" style={{ color: "#D4AF37" }} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  style={{ background: "rgba(10,10,10,0.7)", border: "1px solid rgba(212,175,55,0.3)", backdropFilter: "blur(10px)" }}
                  aria-label="الصورة التالية"
                >
                  <ChevronLeft className="w-4 h-4" style={{ color: "#D4AF37" }} />
                </button>
                <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(10,10,10,0.7)", border: "1px solid rgba(212,175,55,0.25)", backdropFilter: "blur(10px)" }}
                >
                  <ZoomIn className="w-3 h-3" style={{ color: "#D4AF37" }} />
                  <span className="text-[10px] font-cairo" style={{ color: "rgba(212,175,55,0.8)" }}>تكبير</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`img-${activeImage}`}
                    src={product.images[activeImage]}
                    alt={`${product.name} - صورة ${activeImage + 1}`}
                    initial={{ opacity: 0, scale: 1.04, x: 10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.97, x: -10 }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at 50% 90%, rgba(212,175,55,0.07) 0%, transparent 65%)" }}
                />
                {product.badge && (
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="absolute top-5 right-5 z-10 px-4 py-1.5 rounded-full text-xs font-cairo font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #8B0000, #DC143C)", boxShadow: "0 4px 20px rgba(139,0,0,0.45)" }}
                  >
                    {product.badge}
                  </motion.div>
                )}
                {product.limited && (
                  <div
                    className="absolute bottom-5 right-5 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-cairo font-semibold"
                    style={{ background: "rgba(10,10,10,0.8)", backdropFilter: "blur(20px)", border: "1px solid rgba(212,175,55,0.35)", color: "#D4AF37" }}
                  >
                    <Crown className="w-3 h-3" />
                    إصدار محدود
                  </div>
                )}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={(e) => { e.stopPropagation(); setActiveImage(i); }}
                      className="transition-all duration-300 rounded-full"
                      style={{
                        width: activeImage === i ? "20px" : "6px",
                        height: "6px",
                        background: activeImage === i ? "#D4AF37" : "rgba(212,175,55,0.35)",
                      }}
                      aria-label={`صورة ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveImage(i)}
                    className="relative aspect-square rounded-xl overflow-hidden transition-all duration-300"
                    style={{
                      border: activeImage === i ? "2px solid #D4AF37" : "2px solid rgba(212,175,55,0.12)",
                      boxShadow: activeImage === i ? "0 0 20px rgba(212,175,55,0.35), 0 0 0 4px rgba(212,175,55,0.08)" : "none",
                    }}
                    aria-label={`عرض الصورة ${i + 1}`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                    {activeImage !== i && (
                      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.35)" }} />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-7 pt-2"
            >
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-cairo tracking-wider"
                  style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.25)", color: "#D4AF37" }}
                >
                  <Gem className="w-3 h-3" />
                  {product.material}
                </span>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4"
                        style={{
                          color: i < Math.floor(product.rating) ? "#D4AF37" : "rgba(212,175,55,0.18)",
                          fill: i < Math.floor(product.rating) ? "#D4AF37" : "transparent",
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-cairo text-sm font-bold" style={{ color: "#D4AF37" }}>{product.rating}</span>
                  <span className="font-cairo text-xs" style={{ color: "rgba(160,152,136,0.7)" }}>
                    ({product.reviewCount} تقييم)
                  </span>
                </div>
              </div>

              <h1 className="font-amiri text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight" style={{ color: "#F5F0E8" }}>
                {product.name}
              </h1>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-cairo" style={{ color: "rgba(160,152,136,0.5)" }}>السعر</p>
                  <p
                    className="font-cairo font-bold text-4xl"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37, #E8D48B 60%, #D4AF37)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {product.price}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleShare}
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group"
                    style={{
                      background: "rgba(212,175,55,0.06)",
                      border: "1px solid rgba(212,175,55,0.2)",
                    }}
                    aria-label="مشاركة المنتج"
                  >
                    <Share2 className="w-5 h-5 transition-colors duration-300 group-hover:text-[#D4AF37]" style={{ color: "rgba(212,175,55,0.5)" }} />
                  </motion.button>
                </div>
              </div>

              <div className="h-px" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.35), rgba(212,175,55,0.08), transparent)" }} />

              <div>
                <div className="flex gap-1 mb-5 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.08)" }}>
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className="flex-1 py-2 px-3 rounded-lg text-xs font-cairo font-medium transition-all duration-300"
                      style={{
                        background: activeTab === tab.key
                          ? "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(184,134,11,0.1))"
                          : "transparent",
                        color: activeTab === tab.key ? "#D4AF37" : "rgba(160,152,136,0.6)",
                        border: activeTab === tab.key ? "1px solid rgba(212,175,55,0.3)" : "1px solid transparent",
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "story" && (
                    <motion.div
                      key="story"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4" style={{ color: "#D4AF37" }} />
                        <span className="text-xs font-cairo font-semibold tracking-widest" style={{ color: "rgba(212,175,55,0.7)" }}>
                          ✦ الحكاية ✦
                        </span>
                      </div>
                      <p className="font-cairo text-base leading-loose" style={{ color: "rgba(235,228,215,0.85)", lineHeight: "2" }}>
                        {product.longDescription}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "specs" && (
                    <motion.div
                      key="specs"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-2"
                    >
                      {product.details.map((detail, i) => (
                        <motion.div
                          key={detail}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.07 }}
                          className="flex items-center gap-3 py-3 px-4 rounded-xl"
                          style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.1)" }}
                        >
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#D4AF37" }} />
                          <span className="font-cairo text-sm" style={{ color: "rgba(240,235,225,0.85)" }}>{detail}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "shipping" && (
                    <motion.div
                      key="shipping"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      {[
                        { icon: Truck, title: "شحن مجاني لجميع أنحاء مصر", desc: "توصيل خلال ٢–٥ أيام عمل" },
                        { icon: Shield, title: "ضمان الأصالة مدى الحياة", desc: "كل قطعة مرفقة بشهادة أصالة موثقة" },
                        { icon: Package, title: "تغليف فاخر احترافي", desc: "صندوق هدايا فاخر قابل للتخصيص" },
                        { icon: RefreshCw, title: "سياسة الاستبدال", desc: "استبدال مجاني خلال ١٤ يوم" },
                      ].map(({ icon: Icon, title, desc }, i) => (
                        <motion.div
                          key={title}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="flex items-start gap-4 py-3 px-4 rounded-xl"
                          style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.1)" }}
                        >
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.25)" }}>
                            <Icon className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                          </div>
                          <div>
                            <p className="font-cairo text-sm font-semibold mb-0.5" style={{ color: "#F5F0E8" }}>{title}</p>
                            <p className="font-cairo text-xs" style={{ color: "rgba(160,152,136,0.7)" }}>{desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-px" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.35), rgba(212,175,55,0.08), transparent)" }} />

              <div className="space-y-4">
                <div className="flex items-center gap-5">
                  <span className="font-cairo text-sm font-medium" style={{ color: "rgba(160,152,136,0.8)" }}>الكمية</span>
                  <div
                    className="flex items-center rounded-2xl overflow-hidden"
                    style={{ border: "1px solid rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.04)" }}
                  >
                    <motion.button
                      whileHover={{ backgroundColor: "rgba(212,175,55,0.15)" }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-11 h-11 flex items-center justify-center transition-colors duration-200"
                      aria-label="تقليل الكمية"
                    >
                      <Minus className="w-4 h-4" style={{ color: "#D4AF37" }} />
                    </motion.button>
                    <span className="w-14 text-center font-cairo font-bold text-xl" style={{ color: "#F5F0E8" }}>
                      {quantity}
                    </span>
                    <motion.button
                      whileHover={{ backgroundColor: "rgba(212,175,55,0.15)" }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-11 h-11 flex items-center justify-center transition-colors duration-200"
                      aria-label="زيادة الكمية"
                    >
                      <Plus className="w-4 h-4" style={{ color: "#D4AF37" }} />
                    </motion.button>
                  </div>
                  {quantity > 1 && (
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="font-cairo text-sm"
                      style={{ color: "rgba(212,175,55,0.7)" }}
                    >
                      الإجمالي: {(product.priceNumeric * quantity).toLocaleString("ar-EG")} ج.م
                    </motion.span>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 16px 50px rgba(212,175,55,0.45)" }}
                  whileTap={{ scale: 0.97 }}
                  animate={addedAnim ? { scale: [1, 1.05, 1] } : {}}
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-3 py-[18px] rounded-2xl font-cairo font-bold text-lg transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37 0%, #B8860B 50%, #D4AF37 100%)",
                    backgroundSize: "200% 100%",
                    color: "#0A0A0A",
                    boxShadow: "0 12px 40px rgba(212,175,55,0.3), 0 0 0 1px rgba(212,175,55,0.5) inset",
                  }}
                  id="pdp-add-to-cart"
                >
                  {!addedAnim && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                    />
                  )}
                  <ShoppingBag className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">
                    {addedAnim ? "✓ تمت الإضافة!" : "أضف لمقتنياتك"}
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { handleAddToCart(); router.push("/checkout"); }}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-cairo font-semibold text-sm transition-all duration-300"
                  style={{
                    background: "rgba(212,175,55,0.06)",
                    border: "1px solid rgba(212,175,55,0.25)",
                    color: "#D4AF37",
                  }}
                >
                  إتمام الطلب مباشرة
                </motion.button>
              </div>

              <div
                className="grid grid-cols-3 gap-3 py-4 px-3 rounded-2xl"
                style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.1)" }}
              >
                {[
                  { icon: Shield, label: "ضمان الأصالة" },
                  { icon: Package, label: "تغليف فاخر" },
                  { icon: Truck, label: "شحن مجاني" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                    <Icon className="w-4 h-4" style={{ color: "rgba(212,175,55,0.65)" }} />
                    <span className="font-cairo text-[11px]" style={{ color: "rgba(160,152,136,0.7)" }}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.25))" }} />
            <Sparkles className="w-4 h-4" style={{ color: "rgba(212,175,55,0.4)" }} />
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.25), transparent)" }} />
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="mb-10 text-center space-y-3"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-cairo tracking-widest"
              style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", color: "rgba(212,175,55,0.8)" }}
            >
              ✦ مقتنيات مختارة لك ✦
            </span>
            <h2 className="font-amiri text-3xl sm:text-4xl font-bold" style={{ color: "#F5F0E8" }}>
              قد ينال إعجابك
            </h2>
            <p className="font-cairo text-sm max-w-md mx-auto" style={{ color: "rgba(160,152,136,0.7)" }}>
              مجموعة مختارة بعناية من نفس الفئة تناسب ذوقك الرفيع
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              >
                <RecommendedCard product={p} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
