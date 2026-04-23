'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Gem, Clock, Shield } from 'lucide-react';
import Image from 'next/image';

const milestones = [
  { year: '٢٠٠٣', label: 'بداية الرحلة', desc: 'أول ورشة صغيرة في إسطنبول' },
  { year: '٢٠٠٨', label: 'فاتوران نادر', desc: 'بدء استيراد أندر خامات الفاتوران' },
  { year: '٢٠١٣', label: 'توسع إقليمي', desc: 'شحن لجميع أنحاء الشرق الأوسط' },
  { year: '٢٠١٨', label: 'علامة تجارية', desc: 'تأسيس وحد الله كبراند فاخر' },
  { year: '٢٠٢٤', label: 'إرث مستمر', desc: 'أكثر من ٢,٥٠٠ عميل حول العالم' },
];

const stats = [
  { icon: Clock, value: '٢١+', label: 'سنة خبرة' },
  { icon: Gem, value: '١,٠٠٠+', label: 'مسبحة فاخرة' },
  { icon: Award, value: '١٠٠%', label: 'خامات أصلية' },
  { icon: Shield, value: '٢٤/٧', label: 'دعم VIP' },
];

export default function Heritage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="heritage" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-deep/10 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
            ✦ القصة ✦
          </span>
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gold-gradient">إرثٌ يُصنع</span>{' '}
            <span className="text-pearl">باليد</span>
          </h2>
          <p className="text-pearl-muted max-w-xl mx-auto font-cairo leading-relaxed">
            كل مسبحة تخرج من ورشاتنا تحمل روح ٢١ عامًا من الإتقان، معايير عثمانية
            صارمة، وحبّ لا ينتهي للحرفية اليدوية.
          </p>
        </motion.div>

        {/* Asymmetric Split */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative group"
          >
            <div className="relative overflow-hidden rounded-2xl h-[400px] sm:h-[500px]">
              <Image
                src="/images/heritage.png"
                alt="حرفي يصنع المسبحة يدويًا"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 via-transparent to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 sm:left-auto sm:-right-4 sm:bottom-8 glass rounded-2xl px-5 py-3">
              <p className="text-gold font-cairo font-bold text-lg">٢١+ سنة</p>
              <p className="text-pearl-muted text-xs font-cairo">من الإتقان</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="font-amiri text-2xl sm:text-3xl font-bold text-pearl leading-relaxed">
              من حيّ الفاتوران في إسطنبول، إلى يدك في كل مكان
            </h3>
            <div className="space-y-4 text-pearl-muted font-cairo leading-relaxed">
              <p>
                بدأت رحلتنا عام ٢٠٠٣ في ورشة صغيرة بحيّ الفاتوران الشهير في إسطنبول،
                حيث تعلمنا أسرار الصنعة من كبار الحرفيين الأتراك. كل حبة تُختار بعناية،
                وكل خيط يُربط بإتقان.
              </p>
              <p>
                نحن لا نبيع مسبحة — نحن نمنحك إرثًا. كل قطعة فريدة لا مثيل لها،
                مصنوعة من أندر الخامات في العالم: الفاتوران النادر، الكهرمان البلطقي
                الأصلي، واليُسر الثمين.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <stat.icon className="w-5 h-5 text-gold mx-auto mb-2" />
                  <p className="text-gold font-cairo font-bold text-xl">
                    {stat.value}
                  </p>
                  <p className="text-pearl-muted text-xs font-cairo">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="font-amiri text-2xl font-bold text-center text-gold-gradient mb-10">
            مسيرة العطاء
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-0 bottom-0 right-1/2 translate-x-1/2 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent hidden md:block" />

            <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-5 md:gap-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + i * 0.15, duration: 0.6 }}
                  className="relative text-center group"
                >
                  {/* Dot */}
                  <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold/40 border-2 border-gold group-hover:scale-150 transition-transform" />
                  {/* Mobile layout */}
                  <div className="md:hidden flex items-start gap-4 text-right">
                    <div className="flex-1 glass rounded-xl p-4">
                      <p className="text-gold font-cairo font-bold text-lg">{m.year}</p>
                      <p className="text-pearl font-cairo font-semibold text-sm">
                        {m.label}
                      </p>
                      <p className="text-pearl-muted text-xs font-cairo mt-1">
                        {m.desc}
                      </p>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-gold/60 border-2 border-gold mt-2 shrink-0" />
                  </div>
                  {/* Desktop layout */}
                  <div className="hidden md:block">
                    <div className="glass rounded-xl p-4 mt-6 hover:border-gold/30 transition-colors cursor-default">
                      <p className="text-gold font-cairo font-bold text-lg">{m.year}</p>
                      <p className="text-pearl font-cairo font-semibold text-sm mt-1">
                        {m.label}
                      </p>
                      <p className="text-pearl-muted text-xs font-cairo mt-1">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

