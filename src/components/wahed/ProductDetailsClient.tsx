"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Plus,
  Minus,
  Star,
  Gem,
  Shield,
  Sparkles,
  CheckCircle2,
  Crown,
  Share2,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Truck,
  RefreshCw,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
} from "lucide-react";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { ProductData, MediaItem } from "@/types/product";
import RecommendedCard from "@/components/wahed/RecommendedCard";

interface ProductDetailsClientProps {
  product: ProductData;
  recommendedProducts: ProductData[];
}

// ─── Video Reel Component ────────────────────────────────────────────────────────
function VideoReel({
  url,
  poster,
  isActive,
}: {
  url: string;
  poster?: string;
  isActive: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current
          .play()
          .catch((err) => console.log("Autoplay blocked", err));
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-onyx-light/50 backdrop-blur-md">
          <div className="w-12 h-12 border-4 border-gold/20 border-t-gold rounded-full animate-spin" />
        </div>
      )}
      <video
        ref={videoRef}
        src={url}
        poster={poster}
        className="w-full h-full object-contain"
        loop
        muted={isMuted}
        playsInline
        onLoadStart={() => setIsLoading(true)}
        onLoadedData={() => setIsLoading(false)}
        onClick={togglePlay}
      />

      {/* Controls Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="flex justify-end gap-2 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>

        <div className="flex justify-center items-center pointer-events-none">
          {!isPlaying && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 rounded-full bg-gold/80 flex items-center justify-center text-onyx shadow-[0_0_30px_rgba(212,175,55,0.4)]"
            >
              <Play size={24} fill="currentColor" />
            </motion.div>
          )}
        </div>

        <div className="flex justify-between items-end pointer-events-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/20 backdrop-blur-md border border-gold/30">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-[10px] font-cairo text-gold font-bold uppercase tracking-widest">
              Live Reel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsClient({
  product,
  recommendedProducts,
}: ProductDetailsClientProps) {
  const router = useRouter();
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeMedia, setActiveMedia] = useState(0);
  const [activeTab, setActiveTab] = useState<"story" | "specs" | "shipping">(
    "story",
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const [addedAnim, setAddedAnim] = useState(false);

  // Use media array if available, otherwise fallback to images
  const mediaItems: MediaItem[] =
    product.media || product.images.map((img) => ({ type: "image", url: img }));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveMedia(0);
    setQuantity(1);
  }, [product.id]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")
        setActiveMedia((i) => (i + 1) % mediaItems.length);
      if (e.key === "ArrowRight")
        setActiveMedia((i) => (i - 1 + mediaItems.length) % mediaItems.length);
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [mediaItems.length]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        material: product.material,
        price: product.price,
        priceNumeric: product.priceNumeric,
        image: product.images[0],
      });
    }
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1500);
    openCart();
  };

  const prevMedia = () =>
    setActiveMedia((i) => (i - 1 + mediaItems.length) % mediaItems.length);
  const nextMedia = () => setActiveMedia((i) => (i + 1) % mediaItems.length);

  const handleShare = async () => {
    const shareData = {
      title: `${product.name} | وحد الله`,
      text: `اكتشف هذا المقتنى الفريد: ${product.name} من متجر وحد الله`,
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("تم نسخ رابط المنتج بنجاح لمشاركته!");
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError")
        console.error("Error sharing:", err);
    }
  };

  const tabs = [
    { key: "story", label: "قصة المقتنى" },
    { key: "specs", label: "المواصفات" },
    { key: "shipping", label: "الشحن والضمان" },
  ] as const;

  return (
    <>
      {/* Cinematic Media Overlay */}
      <AnimatePresence>
        {isZoomed && mediaItems[activeMedia].type === "image" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 cursor-zoom-out bg-black/95"
            onClick={() => setIsZoomed(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full h-full max-h-[90vh] max-w-[90vw]"
            >
              <Image
                src={mediaItems[activeMedia].url}
                alt={product.name}
                fill
                className="object-contain rounded-xl shadow-[0_0_80px_rgba(212,175,55,0.15)]"
              />
            </motion.div>
            <button
              className="absolute top-6 left-6 w-10 h-10 rounded-full flex items-center justify-center bg-gold/15 border border-gold/30"
              onClick={() => setIsZoomed(false)}
            >
              <span className="text-lg font-bold text-gold">✕</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen pt-20 bg-onyx">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 flex-wrap"
          >
            <button
              onClick={() => router.push("/")}
              className="font-cairo text-sm text-pearl-muted hover:text-gold transition-colors"
            >
              الرئيسية
            </button>
            <ChevronLeft className="w-3 h-3 text-gold/30" />
            <button
              onClick={() => router.push("/#products")}
              className="font-cairo text-sm text-pearl-muted hover:text-gold transition-colors"
            >
              المجموعة
            </button>
            <ChevronLeft className="w-3 h-3 text-gold/30" />
            <span className="font-cairo text-sm text-gold">{product.name}</span>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20">
            {/* ─── Media Gallery Section ─── */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="lg:sticky lg:top-24 self-start space-y-4"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[3/4] sm:aspect-square group bg-gradient-to-br from-[#1c1c1c] to-[#0f0f0f] border border-gold/20 shadow-2xl">
                {/* Navigation Buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevMedia();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 bg-black/70 border border-gold/30 backdrop-blur-md"
                >
                  <ChevronRight className="w-5 h-5 text-gold" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextMedia();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 bg-black/70 border border-gold/30 backdrop-blur-md"
                >
                  <ChevronLeft className="w-5 h-5 text-gold" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`media-${activeMedia}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="relative w-full h-full"
                  >
                    {mediaItems[activeMedia].type === "image" ? (
                      <div
                        className="w-full h-full cursor-zoom-in"
                        onClick={() => setIsZoomed(true)}
                      >
                        <Image
                          src={mediaItems[activeMedia].url}
                          alt={product.name}
                          fill
                          className="object-cover"
                          priority
                        />
                        <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-gold/25 backdrop-blur-md">
                          <ZoomIn className="w-3 h-3 text-gold" />
                          <span className="text-[10px] font-cairo text-gold/80">
                            تكبير
                          </span>
                        </div>
                      </div>
                    ) : (
                      <VideoReel
                        url={mediaItems[activeMedia].url}
                        poster={mediaItems[activeMedia].poster}
                        isActive={true}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Overlays */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_90%,rgba(212,175,55,0.1)_0%,transparent_70%)]" />

                {product.badge && (
                  <div className="absolute top-5 right-5 z-10 px-4 py-1.5 rounded-full text-xs font-cairo font-bold text-white bg-gradient-to-r from-crimson to-[#DC143C] shadow-lg">
                    {product.badge}
                  </div>
                )}

                {/* Media Indicator Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                  {mediaItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveMedia(i)}
                      className="transition-all duration-500 rounded-full h-1.5"
                      style={{
                        width: activeMedia === i ? "24px" : "8px",
                        background:
                          activeMedia === i
                            ? "#D4AF37"
                            : "rgba(255,255,255,0.2)",
                        boxShadow:
                          activeMedia === i
                            ? "0 0 10px rgba(212,175,55,0.5)"
                            : "none",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {mediaItems.map((item, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveMedia(i)}
                    className={`relative w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden transition-all duration-300 border-2 ${activeMedia === i ? "border-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "border-white/5"}`}
                  >
                    {item.type === "image" ? (
                      <Image
                        src={item.url}
                        alt={`${product.name} ${i}`}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full relative">
                        {item.poster && (
                          <Image
                            src={item.poster}
                            alt="Video Poster"
                            fill
                            className="object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Play size={20} className="text-white fill-white" />
                        </div>
                      </div>
                    )}
                    {activeMedia !== i && (
                      <div className="absolute inset-0 bg-black/20" />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* ─── Product Info Section ─── */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.15,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="space-y-8 pt-2"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-cairo tracking-wider bg-gold/10 border border-gold/25 text-gold">
                    <Gem className="w-3 h-3" />
                    {product.material}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-gold/20"}`}
                        />
                      ))}
                    </div>
                    <span className="font-cairo text-sm font-bold text-gold">
                      {product.rating}
                    </span>
                    <span className="font-cairo text-xs text-pearl-muted">
                      ({product.reviewCount} تقييم)
                    </span>
                  </div>
                </div>

                <h1 className="font-amiri text-4xl sm:text-5xl font-bold leading-tight text-pearl">
                  {product.name}
                </h1>

                <div className="flex items-end justify-between border-b border-white/5 pb-6">
                  <div className="space-y-1">
                    <p className="text-xs font-cairo text-pearl-muted/50 uppercase tracking-widest">
                      القيمة الحصرية
                    </p>
                    <p className="font-cairo font-bold text-5xl text-gold-gradient">
                      {product.price}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleShare}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group hover:border-gold/30 transition-all duration-300"
                  >
                    <Share2 className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                  </motion.button>
                </div>
              </div>

              {/* Tabs System */}
              <div className="glass-morphism rounded-3xl p-6 border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="flex gap-1 mb-8 p-1 rounded-2xl bg-black/30 border border-white/5">
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-cairo font-bold transition-all duration-500 ${activeTab === tab.key ? "bg-gold/90 text-onyx shadow-[0_4px_15px_rgba(212,175,55,0.3)]" : "text-pearl-muted hover:text-pearl"}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="min-h-[160px]"
                  >
                    {activeTab === "story" && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-gold" />
                          <span className="text-xs font-cairo font-bold tracking-[0.2em] text-gold uppercase">
                            The Legacy
                          </span>
                        </div>
                        <p className="font-cairo text-lg leading-relaxed text-pearl/80 first-letter:text-3xl first-letter:font-bold first-letter:text-gold">
                          {product.longDescription}
                        </p>
                      </div>
                    )}
                    {activeTab === "specs" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {product.details.map((detail, i) => (
                          <motion.div
                            key={detail}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center gap-3 py-4 px-5 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/20 transition-all duration-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-gold/60" />
                            <span className="font-cairo text-sm text-pearl/90">
                              {detail}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    )}
                    {activeTab === "shipping" && (
                      <div className="grid grid-cols-1 gap-3">
                        {[
                          {
                            icon: Truck,
                            title: "توصيل ملكي مجاني",
                            desc: "تغليف فاخر يصلك خلال ٤٨ ساعة",
                          },
                          {
                            icon: Shield,
                            title: "ضمان الإرث",
                            desc: "شهادة أصالة مدى الحياة لكل مقتنى",
                          },
                        ].map(({ icon: Icon, title, desc }, i) => (
                          <motion.div
                            key={title}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-5 p-4 rounded-2xl bg-gold/5 border border-gold/10"
                          >
                            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
                              <Icon className="w-5 h-5 text-gold" />
                            </div>
                            <div>
                              <p className="font-cairo text-sm font-bold text-pearl mb-0.5">
                                {title}
                              </p>
                              <p className="font-cairo text-xs text-pearl-muted/70">
                                {desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Purchase Controls */}
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-8">
                  <span className="font-cairo text-sm font-bold text-pearl-muted uppercase tracking-widest">
                    الكمية
                  </span>
                  <div className="flex items-center rounded-2xl overflow-hidden border border-white/10 bg-white/5 p-1">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Minus className="w-5 h-5 text-gold" />
                    </motion.button>
                    <span className="w-16 text-center font-cairo font-bold text-2xl text-pearl">
                      {quantity}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Plus className="w-5 h-5 text-gold" />
                    </motion.button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    animate={addedAnim ? { scale: [1, 1.03, 1] } : {}}
                    onClick={handleAddToCart}
                    className="flex-[2] flex items-center justify-center gap-4 py-5 rounded-2xl font-cairo font-bold text-lg bg-gold-gradient text-onyx shadow-[0_20px_50px_rgba(212,175,55,0.3)] relative overflow-hidden group"
                  >
                    <ShoppingBag className="w-6 h-6 relative z-10" />
                    <span className="relative z-10">
                      {addedAnim
                        ? "✓ تمت الإضافة بنجاح"
                        : "أضف لمقتنياتك الفاخرة"}
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleAddToCart();
                      router.push("/checkout");
                    }}
                    className="flex-1 py-5 rounded-2xl font-cairo font-bold text-sm bg-white/5 border border-white/10 text-pearl hover:bg-white/10 hover:border-gold/30 transition-all duration-300"
                  >
                    دفع سريع
                  </motion.button>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {[
                  { icon: Shield, label: "أصالة مطلقة" },
                  { icon: Crown, label: "إصدار ملكي" },
                  { icon: Truck, label: "شحن VIP" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5"
                  >
                    <Icon className="w-5 h-5 text-gold/40" />
                    <span className="font-cairo text-[10px] text-pearl-muted font-bold uppercase tracking-widest">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recommendations Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 mt-12 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 text-center space-y-4"
          >
            <span className="text-gold text-xs font-cairo font-bold tracking-[0.3em] uppercase">
              Selection
            </span>
            <h2 className="font-amiri text-5xl font-bold text-pearl">
              قطع قد تليق بك
            </h2>
            <div className="w-24 h-1 bg-gold/20 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recommendedProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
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
