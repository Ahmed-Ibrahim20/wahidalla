"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, LazyMotion, domAnimation } from "framer-motion";
import { Play, ChevronDown, Sparkles } from "lucide-react";
import Image from "next/image";

// Subscribe to reduced motion preference using useSyncExternalStore
const subscribeToReducedMotion = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const getReducedMotionServerSnapshot = () => false;

export default function Hero() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: reducedMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: reducedMotion ? 0.1 : 0.6 },
  };

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-onyx"
      >
        {/* Background Image - Optimized with Next.js Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt="خلفية مسبحة فاخرة"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="100vw"
          />
          {/* Simplified Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-onyx/80 via-onyx/60 to-onyx/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-emerald-deep/10" />
        </div>

        {/* Static decorative elements (CSS only) */}
        <div className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-gold via-gold/60 to-gold/30 blur-[100px] opacity-20" />
        <div className="absolute bottom-1/4 right-5 w-56 h-56 rounded-full bg-gradient-to-tl from-emerald-deep via-emerald-deep/50 to-transparent blur-[120px] opacity-15" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {/* Pre-heading */}
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <p className="text-gold text-sm sm:text-base font-cairo font-bold tracking-widest drop-shadow-lg">
              اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
            </p>
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            {...fadeInUp}
            transition={{
              ...fadeInUp.transition,
              delay: 0.4,
              duration: reducedMotion ? 0.1 : 0.8,
            }}
            className="font-amiri text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8"
          >
            <span className="text-yellow-400 drop-shadow-[0_0_30px_rgba(255,215,0,0.5)] hero-glow">
              السِّبْحَةُ هِيَ صَدِيقَةُ الصَّمْتِ…
            </span>
            <br />
            <span className="text-yellow-300 drop-shadow-[0_0_20px_rgba(255,235,59,0.4)] hero-glow-delayed">
              حِينَ تَعْجِزُ الْكَلِمَاتُ عَنْ وَصْفِ مَا فِي الْقَلْبِ.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.6 }}
            className="text-pearl/95 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-cairo drop-shadow-lg"
          >
            مش مجرد خرز وشكل و"ستايل لايف".. السبحة دي كائن حي بيحس بيك وتناجيه.
            هي الحبيبة المخلصة اللي بتسكن الغضب وتشاركك الهم والفرح، وقصة عشق لا
            يفهمها إلا المخلصين.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#products"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-bold bg-gradient-to-r from-gold to-gold-light text-onyx hover:text-onyx transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)] overflow-hidden hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] hover:scale-105"
            >
              <span className="relative z-10">اقتنِ إرثك الآن</span>
              <svg
                className="w-4 h-4 transform rotate-180 group-hover:-translate-x-1 transition-transform relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>

            <button
              onClick={() => scrollTo("videos")}
              className="group relative inline-flex items-center gap-3 px-6 py-4 rounded-full text-sm font-cairo font-medium text-gold border-2 border-gold/40 hover:border-gold/80 hover:bg-gold/10 transition-all duration-300 backdrop-blur-sm hover:scale-105"
            >
              <span className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-gold/60 group-hover:border-gold group-hover:bg-gold/10 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] heartbeat">
                <Play className="w-4 h-4 fill-gold text-gold mr-[-2px]" />
              </span>
              اكتشف أسرار الفاتوران
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in">
          <div className="flex flex-col items-center scroll-bounce">
            <span className="text-gold/60 text-xs font-cairo mb-2">
              اسحب للأسفل
            </span>
            <ChevronDown className="w-6 h-6 text-gold/80 drop-shadow-lg" />
            <ChevronDown className="w-5 h-5 text-gold/50 -mt-2" />
          </div>
        </div>

        <style>{`
          .hero-glow { animation: textGlow 3s ease-in-out infinite; }
          .hero-glow-delayed { animation: textGlow 3s ease-in-out infinite 0.5s; }
          @keyframes textGlow {
            0%, 100% { text-shadow: 0 0 30px rgba(255,215,0,0.3); }
            50% { text-shadow: 0 0 50px rgba(255,215,0,0.6); }
          }
          @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.05); }
            50% { transform: scale(1); }
          }
          .heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }
          .scroll-bounce { animation: scrollBounce 2.5s ease-in-out infinite; }
          @keyframes scrollBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(10px); }
          }
          .animate-fade-in { animation: fadeIn 1s ease-out 1.5s both; }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>
      </section>
    </LazyMotion>
  );
}
