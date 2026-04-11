'use client';

import { motion } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.png"
          alt="سبح فاخرة"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/70 via-onyx/50 to-onyx" />
        <div className="absolute inset-0 bg-gradient-to-l from-emerald-deep/20 via-transparent to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-gold blur-[80px]"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 2, delay: 1.5 }}
        className="absolute bottom-1/3 right-10 w-48 h-48 rounded-full bg-emerald-deep blur-[100px]"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Pre-heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-gold/70 text-sm sm:text-base font-cairo font-medium tracking-widest mb-6"
        >
          أکثر من ٢١ عامًا من الحرفية العثمانية الفاخرة
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="font-amiri text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8"
        >
          <span className="text-gold-gradient">عراقة الماضي</span>
          <br />
          <span className="text-pearl">وسكينة الحاضر</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-pearl-muted text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-cairo"
        >
          صيغت حبةً حبة لتليق بجلال الذكر.
          <br className="hidden sm:block" />
          فاتوران نادر، كهرمان أصلي، ويُسر ثمين — من قلب إسطنبول إلى يدك.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <a
            href="#products"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-bold bg-gold text-onyx hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] pulse-gold"
          >
            اقتنِ إرثك الآن
            <svg
              className="w-4 h-4 transform rotate-180 group-hover:-translate-x-1 transition-transform"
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

          {/* Secondary CTA - Play Video */}
          <button
            onClick={() => scrollTo('videos')}
            className="group inline-flex items-center gap-3 px-6 py-4 rounded-full text-sm font-cairo font-medium text-gold border border-gold/30 hover:border-gold/60 hover:bg-gold/5 transition-all duration-300"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-gold/60 group-hover:border-gold transition-colors heartbeat">
              <Play className="w-4 h-4 fill-gold text-gold mr-[-2px]" />
            </span>
            اكتشف أسرار الفاتوران
          </button>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-12 sm:mt-16 inline-flex items-center gap-4 px-6 py-3 rounded-2xl glass"
        >
          <span className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-4 h-4 text-gold"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </span>
          <span className="text-pearl-muted text-xs sm:text-sm font-cairo">
            <span className="text-gold font-semibold">٤.٩</span> من أكثر من{' '}
            <span className="text-pearl font-semibold">٢,٥٠٠+</span> عميل سعيد
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-gold/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
