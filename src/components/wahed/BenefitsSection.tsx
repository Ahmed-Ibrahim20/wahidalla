"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, CloudLightning, Sun } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "راحة القلب",
    desc: "كلمة (أستغفر الله) تريح القلب والنفس وتقربك من الله، وتمنحك راحة داخلية لم تكن تتخيلها.",
  },
  {
    icon: CloudLightning,
    title: "تفريج الهموم",
    desc: "قد تكون السبحة هي السبب الخفي في تفريج همك وإزالة ما يثقل الصدر في زحام الدنيا.",
  },
  {
    icon: Sun,
    title: "سعة الرزق",
    desc: "بكثرة الاستغفار تُفتح أبواب السماء، وتتيسر الأرزاق وتفيض البركات في حياتك اليومية.",
  },
];

export default function BenefitsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="benefits"
      className="relative py-20 sm:py-32 overflow-hidden bg-alabaster"
    >
      <div className="absolute top-0 right-1/4 w-1/3 h-1/2 bg-gold/5 blur-[120px] pointer-events-none rounded-full" />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
            ✦ الأثر الروحي ✦
          </span>
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-medium mb-6">
            <span className="text-ink">كلمة خفيفة..</span>{" "}
            <span className="text-gold border-b border-gold/30 pb-2">
              تغير تفاصيل حياتك
            </span>
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto font-cairo text-lg leading-relaxed">
            السبحة ليست مجرد مظهر أو إكسسوار، بل هي دافع ورفيق يذكرك دائماً
            بالاستغفار والتسبيح في أوقات الغفلة.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8" dir="rtl">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="bg-white p-10 rounded-[2rem] border border-stone/20 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
              style={{ boxShadow: `0 2px 16px var(--shadow-onyx-light)` }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = `0 20px 40px var(--shadow-onyx-dark)`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow = `0 2px 16px var(--shadow-onyx-light)`)
              }
            >
              <div
                className="absolute -right-10 -top-10 w-32 h-32 rounded-full blur-[40px] transition-all duration-500"
                style={{
                  background: `radial-gradient(circle, var(--overlay-gold-10), var(--overlay-gold-05))`,
                }}
              />
              <div className="w-16 h-16 rounded-xl bg-alabaster flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-gold/20 relative z-10 shadow-sm mx-auto sm:mx-0">
                <b.icon className="w-8 h-8 text-gold" />
              </div>
              <h3 className="font-amiri text-2xl font-medium text-ink mb-4 relative z-10 text-center sm:text-right">
                {b.title}
              </h3>
              <p className="text-ink-muted font-cairo leading-relaxed relative z-10 text-center sm:text-right">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
