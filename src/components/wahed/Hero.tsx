"use client";

import { motion } from "framer-motion";
import { Play, ChevronDown, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-onyx"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.png"
          alt="سبح فاخرة"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Enhanced Overlays with stronger gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/75 via-onyx/60 to-onyx/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-emerald-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-l from-emerald-deep/25 via-transparent to-gold/15" />
        {/* Radial vignette for depth */}
        <div
          className="absolute inset-0 bg-radial-gradient opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)",
          }}
        />
      </div>

      {/* Enhanced Floating decorative elements */}
      {/* Golden orb - main accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 2.5, delay: 0.2 }}
        className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-gold via-gold/60 to-gold/30 blur-[100px] shadow-2xl"
      />
      {/* Emerald accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 3, delay: 0.5 }}
        className="absolute bottom-1/4 right-5 w-56 h-56 rounded-full bg-gradient-to-tl from-emerald-deep via-emerald-deep/50 to-transparent blur-[120px] shadow-2xl"
      />
      {/* Secondary gold accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2.8, delay: 0.8 }}
        className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-gold/40 blur-[80px]"
      />
      {/* Floating particles effect */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full border border-gold/20 shadow-lg shadow-gold/10"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Pre-heading with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-gold" />
          </motion.div>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold/80 to-gold/60 text-sm sm:text-base font-cairo font-bold tracking-widest drop-shadow-lg">
            {" "}
            اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ{" "}
          </p>
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, -180, -360] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-gold" />
          </motion.div>
        </motion.div>

        {/* Main Headline with enhanced gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="font-amiri text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8"
        >
          <motion.span
            className="text-yellow-400 drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
            animate={{
              textShadow: [
                "0 0 30px rgba(255,215,0,0.3)",
                "0 0 50px rgba(255,215,0,0.6)",
                "0 0 30px rgba(255,215,0,0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            السِّبْحَةُ هِيَ صَدِيقَةُ الصَّمْتِ…
          </motion.span>
          <br />
          <motion.span
            className="text-yellow-300 drop-shadow-[0_0_20px_rgba(255,235,59,0.4)]"
            animate={{
              textShadow: [
                "0 0 20px rgba(255,235,59,0.3)",
                "0 0 40px rgba(255,235,59,0.5)",
                "0 0 20px rgba(255,235,59,0.3)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          >
            حِينَ تَعْجِزُ الْكَلِمَاتُ عَنْ وَصْفِ مَا فِي الْقَلْبِ.
          </motion.span>
        </motion.h1>

        {/* Sub-headline with better contrast */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-pearl/95 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-cairo drop-shadow-lg"
        >
          مش مجرد خرز وشكل و"ستايل لايف".. السبحة دي كائن حي بيحس بيك وتناجيه.
          هي الحبيبة المخلصة اللي بتسكن الغضب وتشاركك الهم والفرح، وقصة عشق لا
          يفهمها إلا المخلصين. تذكرة دايماً بالذكر، ممكن تكون سبب في فرج ورزق
          وراحة عمرك ما تخيلتها.
          <br className="hidden sm:block" />
        </motion.p>

        {/* Enhanced CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA - Enhanced */}
          <motion.a
            href="#products"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 60px rgba(212,175,55,0.6)",
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-bold bg-gradient-to-r from-gold to-gold-light text-onyx hover:text-onyx transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)] overflow-hidden"
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
              style={{ animation: "shimmer 2s infinite" }}
            />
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
          </motion.a>

          {/* Secondary CTA - Enhanced */}
          <motion.button
            onClick={() => scrollTo("videos")}
            whileHover={{ scale: 1.05, borderColor: "rgba(212,175,55,1)" }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-6 py-4 rounded-full text-sm font-cairo font-medium text-gold border-2 border-gold/40 hover:border-gold/80 hover:bg-gold/10 transition-all duration-300 backdrop-blur-sm"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-gold/60 group-hover:border-gold group-hover:bg-gold/10 transition-all heartbeat shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Play className="w-4 h-4 fill-gold text-gold mr-[-2px]" />
            </span>
            اكتشف أسرار الفاتوران
          </motion.button>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gold/60 text-xs font-cairo mb-2"
          >
            اسحب للأسفل
          </motion.div>
          <ChevronDown className="w-6 h-6 text-gold/80 drop-shadow-lg" />
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1"
          >
            <ChevronDown className="w-5 h-5 text-gold/50" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.3),
                        0 0 60px rgba(212, 175, 55, 0.15);
          }
          50% { 
            box-shadow: 0 0 50px rgba(212, 175, 55, 0.5),
                        0 0 80px rgba(212, 175, 55, 0.25);
          }
        }
        
        .pulse-gold {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }
        
        .heartbeat {
          animation: heartbeat 1.2s ease-in-out infinite;
        }
        
        @keyframes heartbeat {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 0 0 10px rgba(212, 175, 55, 0.2);
          }
          25% { 
            transform: scale(1.05);
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
          }
          50% { 
            transform: scale(1);
            box-shadow: 0 0 15px rgba(212, 175, 55, 0.3);
          }
        }
      `}</style>
    </section>
  );
}
