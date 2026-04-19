"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShoppingBag,
  Flame,
  Star,
  ChevronLeft,
  Crown,
  Gem,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectCoverflow,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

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



function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      material: product.material,
      price: product.price,
      priceNumeric: product.priceNumeric,
      image: product.image,
    });
  };

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDetails(!showDetails);
  };

  const handleNavigateToPDP = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDetails(false);
      }}
      onClick={handleNavigateToPDP}
    >
      {/* Main Card Container */}
      <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-2xl overflow-hidden border border-[#D4AF37]/20 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        {/* Image Section with Flip Effect */}
        <div className="relative h-64 overflow-hidden">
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
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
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
            <motion.div
              animate={{ rotate: showDetails ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Star className="w-4 h-4 text-[#D4AF37]" />
            </motion.div>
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

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#0a0a0a] text-sm font-cairo font-bold shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition-all duration-300"
              id={`marquee-add-to-cart-${product.id}`}
            >
              <ShoppingBag className="w-4 h-4" />
             ضف لمقتنياتك
            </motion.button>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
}

export default function MarqueeProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative  bg-[#0a0a0a] overflow-hidden">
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
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            {/* <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-2xl shadow-[#D4AF37]/30">
              <Crown className="w-8 h-8 text-[#0a0a0a]" />
            </div> */}
          </motion.div>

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

        {/* Swiper Carousel with Side Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          {/* Swiper Container with large padding on both sides */}
          <div className="px-8 sm:px-8 lg:px-8 xl:px-8 ">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              initialSlide={0}
              slidesPerView="auto"
              dir="rtl"
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 300,
                modifier: 1,
                slideShadows: false,
              }}
              navigation={{
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }}
              pagination={{
                clickable: true,
                el: ".swiper-pagination-custom",
                bulletClass: "swiper-pagination-bullet-custom",
                bulletActiveClass: "swiper-pagination-bullet-active-custom",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                reverseDirection: false,
              }}
              loop={true}
              speed={800}
              className="pb-12!"
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 20 },
                480: { slidesPerView: 1.2, spaceBetween: 25 },
                640: { slidesPerView: 1.5, spaceBetween: 30 },
                768: { slidesPerView: 2, spaceBetween: 35 },
                1024: { slidesPerView: 2.5, spaceBetween: 40 },
                1280: { slidesPerView: 3, spaceBetween: 50 },
              }}
            >
              {bestProducts.map((product) => (
                <SwiperSlide
                  key={product.id}
                  className="w-[280px] sm:w-[320px]!"
                >
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Left Arrow - Outside swiper */}
          <button className="swiper-button-prev-custom absolute -left-2 sm:-left-4 lg:-left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-110 transition-all duration-300 group">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#0a0a0a] group-hover:-translate-x-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Arrow - Outside swiper */}
          <button className="swiper-button-next-custom absolute -right-2 sm:-right-4 lg:-right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-110 transition-all duration-300 group">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#0a0a0a] group-hover:translate-x-0.5 transition-transform rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Pagination Dots - Centered Below */}
          <div className="swiper-pagination-custom flex items-center justify-center gap-3 mt-8" />
        </motion.div>
      </div>

      {/* Swiper Custom Styles */}
      <style>{`
        .swiper-pagination-bullet-custom {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.3);
          border: 2px solid rgba(212, 175, 55, 0.5);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-custom:hover {
          background: rgba(212, 175, 55, 0.6);
          transform: scale(1.2);
        }
        .swiper-pagination-bullet-active-custom {
          background: #D4AF37 !important;
          border-color: #D4AF37;
          transform: scale(1.3);
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
        }
        .swiper-button-prev-custom::after,
        .swiper-button-next-custom::after {
          display: none;
        }
        .swiper-button-disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
      `}</style>
    </section>
  );
}
