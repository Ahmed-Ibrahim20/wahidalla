"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";


export default function ؤ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      className="relative  sm:py-20 overflow-hidden bg-alabaster"
    >
      {/* Background Accent */}
      <div className="absolute inset-0 bg-alabaster pointer-events-none" />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-block mb-7 text-2xl sm:text-2xl md:text-2xl px-6 py-3 text-white text-sm font-cairo tracking-widest mb-4 rounded-full shadow-lg shadow-gold/30 border-2 border-gold/50">
            ✦ رسالة من القلب ✦
          </span>
          <h2 className="font-amiri text-1xl sm:text-2xl md:text-3xl font-medium mb-6 flex items-center justify-center gap-3 flex-wrap">
            <span className="text-[#B8860B] font-bold drop-shadow-sm">
              السَّبْحَةُ هِيَ صَدِيقَةُ الصَّمْتِ حِينَ تَعْجَزُ الْكَلِمَاتُ
              عَنْ وَصْفِ مَا فِي الْقَلْبِ
              <br /> تَتَحَدَّثُ حَبَّاتُهَا لُغَةً يَفْهَمُهَا خَالِقُ
              النَّبْضِ وَحْدَهُ
            </span>
          </h2>
        </motion.div>

        {/* Asymmetric Split (Image on right conceptually, text left) */}
        <div
          className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center "
          dir="rtl"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
            className="relative group order-1 md:order-1"
          >
            <div
              className="relative overflow-hidden rounded-2xl border-stone/40 border bg-cashmere p-2 mx-auto max-w-lg"
              style={{ boxShadow: `0 20px 60px var(--shadow-onyx-light)` }}
            >
              <div className="relative h-[450px] sm:h-[550px] overflow-hidden rounded-xl">
                <Image
                  src="/images/heritage.png"
                  alt="السبحة الإسلامية"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 filter saturate-[1.05] contrast-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `var(--overlay-onyx-10)` }}
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, delay: 0.4, ease: "easeInOut" }}
            className="space-y-6 order-2 md:order-2"
          >
            <div className="relative py-8 px-6 overflow-hidden  from-gold/5 via-transparent to-gold/10">
              {/* Opening pale yellow quote */}
              <span
                className="block text-6xl sm:text-7xl font-amiri leading-none mb-2"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFC107 50%, #FFEB3B 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ❝
              </span>
              <p
                className="font-amiri text-2xl sm:text-3xl md:text-4xl leading-relaxed relative z-10 font-bold tracking-wide"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFC107 50%, #FFEB3B 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "2px 2px 4px rgba(255, 215, 0, 0.4)",
                }}
              >
                السَّبْحَةُ إِنِ ارْتَبَطَتْ بِصَاحِبِهَا أَصْبَحَتْ كَائِنًا
                حَيًّا يَشْعُرُ بِهِ وَيُنَاجِيهِ. هِيَ الْحَبِيبَةُ الَّتِي
                تَسْكُنُ الْغَضَبَ وَالضِّيقَ، وَتُشَارِكُكَ الْهَمَّ
                وَالْفَرَحَ.
              </p>
              <br />
              <p
                className="font-cairo text-xl sm:text-2xl leading-relaxed relative z-10 font-semibold tracking-wide mt-4"
                style={{
                  background:
                    "linear-gradient(90deg, #FFD700 0%, #FFC107 50%, #FFEB3B 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "1px 1px 3px rgba(255, 215, 0, 0.35)",
                }}
              >
                الْحَبِيبَةُ الْمُخْلِصَةُ الَّتِي تَتَبَدَّلُ مَعَهَا
                الْأَسْرَارُ وَهِيَ صَامِتَةٌ.. هِيَ قِصَّةُ عِشْقٍ لَا
                يَفْهَمُهَا إِلَّا الْمُخْلِصُونَ الْمُحِبُّونَ لِلذِّكْرِ.
              </p>
              {/* Closing pale yellow quote */}
              <span
                className="block text-6xl sm:text-7xl font-amiri leading-none mt-2 text-left"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFC107 50%, #FFEB3B 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ❞
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
