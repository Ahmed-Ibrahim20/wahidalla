"use client";

import { useState, useRef, useCallback, useEffect, memo } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingBag, Flame, Star, ChevronLeft, Gem } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface Product {
  id: number;
  name: string;
  material: string;
  price: string;
  priceNumeric: number;
  image: string;
  badge?: string;
  story: string;
  details: string[];
  limited?: boolean;
}

const bestProducts: Product[] = [
  {
    id: 101,
    name: "سبحة الماس التركي",
    material: "ماس خام طبيعي",
    price: "٢٥,٠٠٠ ج.م",
    priceNumeric: 25000,
    image: "/images/product-faturan.png",
    badge: "الأفضل على الإطلاق",
    story:
      "ماس خام من مناجم تركيا، أندر خامة في العالم. كل حبة مفحوصة من معهد GIA. إصدار محدود ١٠ قطع فقط.",
    details: ["٣٣ حبة", "تقسيم ذهب عيار ٢٤", "شهادة GIA", "صندوق خشب كرز"],
    limited: true,
  },
  {
    id: 102,
    name: "سبحة الزمرد الكولومبي",
    material: "زمرد Muzo نادر",
    price: "١٨,٥٠٠ ج.م",
    priceNumeric: 18500,
    image: "/images/product-amber.png",
    badge: "VIP Premium",
    story:
      "زمرد Muzo من كولومبيا، أخضر غامق طبيعي بدون معالجة. الوزن الكلي ٢٥٠ قيراط.",
    details: ["٣٣ حبة", "عداد ذهب مرصع", "تقرير AGL", "علبة ذهبية"],
    limited: true,
  },
  {
    id: 103,
    name: "سبحة الياقوت البورمي",
    material: "ياقوت Pigeon Blood",
    price: "١٥,٠٠٠ ج.م",
    priceNumeric: 15000,
    image: "/images/product-yusr.png",
    badge: "Pigeon Blood",
    story:
      "ياقوت بورمي أحمر قاني Pigeon Blood، أندر درجة في عالم الياقوت. لم يتم تسخينه.",
    details: ["٣٣ حبة", "تسليك ذهب عيار ٢٢", "شهادة SSEF", "كيس جلد تمساح"],
    limited: true,
  },
  {
    id: 104,
    name: "سبحة الياقوت الأزرق السيلاني",
    material: "ياقوت أزرق نادر",
    price: "١٢,٨٠٠ ج.م",
    priceNumeric: 12800,
    image: "/images/product-ebony.png",
    badge: "Royal Blue",
    story:
      "ياقوت أزرق من سريلانكا، لونه Royal Blue المعتمد. وزن الحبة الواحدة ٥ قيراط.",
    details: ["٣٣ حبة", "تقسيم ذهب أبيض", "تقرير GRS", "صندوق مخمل"],
  },
  {
    id: 105,
    name: "سبحة الفاتوران العثماني",
    material: "فاتوران أحمر نادر",
    price: "٩,٥٠٠ ج.م",
    priceNumeric: 9500,
    image: "/images/product-faturan.png",
    badge: "قطعة أثرية",
    story:
      "فاتوران أحمر عثماني أصلي، عمره يتجاوز ١٠٠ عام. من مقتنيات قصر تاريخي.",
    details: ["٣٣ حبة", "عداد فضة مرصع", "شهادة أصالة", "صندوق خشب زان"],
    limited: true,
  },
  {
    id: 106,
    name: "سبحة الكهرمان البلطقي",
    material: "كهرمان بحر البلطيق",
    price: "٧,٨٠٠ ج.م",
    priceNumeric: 7800,
    image: "/images/product-amber.png",
    badge: "نادر",
    story: "كهرمان بلطقي أبيض شفاف، يحتوي على حشرات محفوظة منذ ملايين السنين.",
    details: ["٩٩ حبة", "تسليك ذهب عيار ١٨", "تقرير معملي", "علبة جلد طبيعي"],
  },
  {
    id: 107,
    name: "سبحة اليُسر السامي",
    material: "يُسر طبيعي ثمين",
    price: "١١,٥٠٠ ج.م",
    priceNumeric: 11500,
    image: "/images/product-yusr.png",
    badge: "VIP",
    story:
      "يُسر من أثمن الأحجار الكريمة، يُعرف بلمعانه الفريد وصلابته الاستثنائية.",
    details: ["٣٣ حبة", "عداد ذهب مع خاتم", "نقش يدوي", "ضمان مدى الحياة"],
    limited: true,
  },
  {
    id: 108,
    name: "سبحة السندلس الهندي",
    material: "سندلس أحمر هندي",
    price: "٨,٢٠٠ ج.م",
    priceNumeric: 8200,
    image: "/images/product-ebony.png",
    badge: "عطري",
    story: "سندلس أحمر من غابات ميسور الهندية، رائحته تدوم لأكثر من ٥٠ عامًا.",
    details: ["٣٣ حبة", "تقسيم ذهبي", "زيت عطري ملحق", "صندوق أرز لبناني"],
  },
];

// Memoized Product Card for performance
const ProductCard = memo(function ProductCard({
  product,
}: {
  product: Product;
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
        image: product.image,
      });
    },
    [addItem, product],
  );

  const handleFlip = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDetails((prev) => !prev);
  }, []);

  const handleNavigateToPDP = useCallback(() => {
    router.push(`/product/${product.id}`);
  }, [router, product.id]);

  return (
    <div
      className="group relative cursor-pointer flex-shrink-0 w-[280px] sm:w-[320px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDetails(false);
      }}
      onClick={handleNavigateToPDP}
    >
      <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-2xl overflow-hidden border border-[#D4AF37]/20 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        {/* Image Section with Flip Effect */}
        <div className="relative h-64 overflow-hidden">
          {/* Front Image */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              showDetails ? "opacity-0 rotate-y-180" : "opacity-100 rotate-y-0"
            }`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 280px, 320px"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />

            {/* Shine Effect on Hover - CSS only */}
            <div
              className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-transform duration-700 ${
                isHovered ? "translate-x-full" : "-translate-x-full"
              }`}
            />
          </div>

          {/* Back - Product Details */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-5 flex flex-col justify-center transition-all duration-500 ${
              showDetails ? "opacity-100 rotate-y-0" : "opacity-0 -rotate-y-180"
            }`}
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
          </div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#8B0000] to-[#DC143C] shadow-lg">
              <Flame className="w-3 h-3 text-white" />
              <span className="text-[10px] font-cairo font-bold text-white tracking-wide">
                {product.badge}
              </span>
            </div>
          )}

          {/* Flip Button */}
          <button
            onClick={handleFlip}
            className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-[#D4AF37]/30 flex items-center justify-center transition-all duration-300 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37] z-20"
          >
            <div
              className={`transition-transform duration-300 ${showDetails ? "rotate-180" : ""}`}
            >
              <Star className="w-4 h-4 text-[#D4AF37]" />
            </div>
          </button>
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-3">
          <p className="text-[#D4AF37]/60 text-[11px] font-cairo tracking-wider uppercase">
            {product.material}
          </p>

          <h3 className="font-amiri text-lg font-bold text-white leading-relaxed group-hover:text-[#D4AF37] transition-colors duration-300">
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

            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0a0a0a] text-sm font-cairo font-bold shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition-all duration-300 hover:scale-105 active:scale-95"
              id={`marquee-add-to-cart-${product.id}`}
            >
              <ShoppingBag className="w-4 h-4" />
              ضف لمقتنياتك
            </button>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
});

export default function MarqueeProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      direction: "rtl",
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      {/* Background Pattern */}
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#B8860B]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-sm font-cairo tracking-widest mb-4">
            ✦ المجموعة المميزة ✦
          </span>

          <h2 className="font-amiri text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FF8C00]">
              الأفضل
            </span>
            <span className="text-white mx-3">|</span>
            <span className="text-white/90">على الإطلاق</span>
          </h2>

          <p className="text-white/50 max-w-md mx-auto font-cairo text-base">
            قطع نادرة من الأحجار الكريمة والماس الخام
          </p>

          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <Gem className="w-4 h-4 text-[#D4AF37]" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Embla Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Left Arrow */}
          <button
            onClick={scrollPrev}
            className="absolute -left-2 sm:-left-4 lg:-left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-110 transition-all duration-300 group"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#0a0a0a] group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={scrollNext}
            className="absolute -right-2 sm:-right-4 lg:-right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-110 transition-all duration-300 group"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#0a0a0a] rotate-180 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden px-8" ref={emblaRef}>
            <div className="flex gap-4 sm:gap-6">
              {bestProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {bestProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                  selectedIndex === index
                    ? "bg-[#D4AF37] border-[#D4AF37] scale-125 shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                    : "bg-[#D4AF37]/30 border-[#D4AF37]/50 hover:bg-[#D4AF37]/60"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
