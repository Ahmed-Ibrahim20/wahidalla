"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({
  end,
  duration = 2,
}: {
  end: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let startTime: number;
      let animationFrame: number;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min(
          (timestamp - startTime) / (duration * 1000),
          1,
        );

        const easeOutQuad = progress * (2 - progress);
        setCount(Math.floor(easeOutQuad * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        }
      };

      animationFrame = requestAnimationFrame(step);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString("ar-EG")}</span>;
}

const visibleText = `السبحة هي بوصلة التائهين.. حين تضل بك السبل في دروب الدنيا، أمسك سبحتك في إيدك وغمّض عينك، ودع حباتها توصلك إلى حيث يسكن الحبيب النبي ﷺ. هي الحبيبة وصديقة الصمت، حين تعجز الكلمات عن وصف ما في قلوبنا، وتتحدث حباتها لغة يفهمها خالق النبض وحده (الله جل وعلا).

وهي أيضاً الحبيبة التي تضبط إيقاع النفس؛ فمن تعوّد على رفقتها صار قلبه لا يهدأ إلا بذكر الله، وصارت روحه لا تألف إلا السكينة. ومن تعلقت به سبحته، تعلق ذكر الله بقلبه، ومن أكثر تدوير حبات سبحته، كثرت فتوحات الله على بصيرته وطريقه.

السبحة ليست في نوع حبات الخشب أو جوهرها وشكلها، ولكن في الحرارة التي تكتسبها الحبات من لهيب شوق الذاكر، فتصبح قطعة من كيانه. من حمل سبحته بصدق، حملت روحه أسرار الوصال. إن السبحة تألف صاحبها فتصبح بين يديه طبع يقينه؛ إذا أمسكها وهو مضطرب هدأت نفسه، وإذا حملها وهو وحيد استأنس بالله.`;

const expandedText = `السبحة إذا ارتبطت بصاحبها تعتبر كأنها كائن حي، فهي تشعر بصاحبها وهو أيضاً يشعر بها؛ تناديه ويناجيها، ويُسِرّ إليها بما لا ينطق به لمخلوق على وجه الأرض. إنها الحبيبة التي تُسكت الغضب، والرفيق التي تشارك الحزن والهم والفرح، والحبيبة المخلصة التي تمد لك بالأسرار وهي صامتة.

السبحة أعمق بكثير من كونها عدداً أو أذكاراً.. السبحة قصة عشق لا يفهمها إلا الأشخاص الطيبين المخلصين لله عز وجل، لكن لا يفهمها الخبيث أو الجبان أو الخائن أو المنافق.

السبحة تذكرة حافلة بالذكر.. مجرد كلمة واحدة مثل "أستغفر الله العظيم" أو "اللهم صل على سيدنا محمد في الأولين والآخرين"، خفيفة على اللسان وثقيلة في الميزان، وتريح النفس والقلب وتقربك من الله عز وجل، ومن الممكن أن تكون سبباً في سعة الرزق وفرج الهم وراحة البال لدرجة لا تتخيلها بحياتك.

والأثر العظيم بلغة الأرقام:
في يومنا ١٤٤٠ دقيقة.. دقيقة واحدة فقط تمنحك جبالاً من الحسنات وأشجاراً في الجنة:

٦٠ تسبيحة في الدقيقة
× ١٠ حسنات لكل تسبيحة
= ٦٠٠ حسنة في الدقيقة الواحدة!

بعملية حسابية بسيطة، دقائق قليلة يومياً قد تثمر عن مئات الآلاف من الحسنات. تخيل أثرها على مدار سنوات عمرك!`;

const fullText = `${visibleText}

${expandedText}`;

function StoriesSection({ inView }: { inView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full">
      {/* Full Story Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="overflow-hidden"
      >
        <motion.div
          className="bg-gradient-to-b from-gold/15 via-white/10 to-white/5 backdrop-blur-2xl border-2 border-gold/40 rounded-3xl p-10 space-y-6 shadow-2xl shadow-gold/20 max-w-4xl mx-auto"
          initial={{ y: -30 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Story Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center border-b border-gold/20 pb-6"
          >
            <motion.div
              className="inline-flex items-center gap-2 mb-3"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-gold font-cairo font-bold text-2xl">
                ماهو التوصيف الوظيفي للسبحه{" "}
              </span>
            </motion.div>
          
          </motion.div>

          {/* Visible Story Content */}
          <motion.div className="space-y-5">
            {visibleText.split("\n\n").map((paragraph, idx) => (
              <motion.p
                key={`visible-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.05 }}
                className="text-mist/90 font-cairo text-base leading-relaxed first:indent-0 indent-8 text-right"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Dots and Read More Button */}
          {!expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="space-y-4"
            >
              {/* Dots */}
              <div className="flex items-center justify-center gap-2">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/30" />
                <motion.p
                  className="text-gold/60 font-cairo text-lg font-semibold"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  •••
                </motion.p>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/30" />
              </div>

              {/* Read More Button */}
              <motion.div className="flex justify-center">
                <motion.button
                  onClick={() => setExpanded(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-flex items-center gap-2 px-8 py-3 rounded-full font-cairo font-bold text-base bg-gradient-to-r from-gold via-gold-light to-gold text-onyx shadow-xl shadow-gold/40 overflow-hidden border border-gold/50 transition-all duration-300 hover:shadow-gold/60 hover:border-gold"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
                    animate={{ x: ["−100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                  <span className="relative z-10">عرض المزيد</span>
                  
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* Expanded Content */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={
              expanded
                ? { opacity: 1, height: "auto" }
                : { opacity: 0, height: 0 }
            }
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 80,
              damping: 15,
            }}
            className="overflow-hidden space-y-5"
          >
            {expandedText.split("\n\n").map((paragraph, idx) => (
              <motion.p
                key={`expanded-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                animate={
                  expanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                }
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.05 }}
                className="text-mist/90 font-cairo text-base leading-relaxed first:indent-0 indent-8 text-right"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Close Button */}
            <motion.div
              className="flex justify-center pt-4"
              initial={{ opacity: 0 }}
              animate={expanded ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.button
                onClick={() => setExpanded(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 rounded-full font-cairo text-sm text-gold border border-gold/50 hover:border-gold hover:bg-gold/10 transition-all"
              >
                إغلاق
              </motion.button>
            </motion.div>
          </motion.div>

        
          {/* Decorative Bottom Line */}
          <motion.div
            className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
            animate={{ width: ["0%", "100%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function CounterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="counter" className="relative  bg-charcoal overflow-hidden">
      {/* Background Subtle Solid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, var(--onyx), var(--onyx-medium), var(--onyx))`,
        }}
      />

      <div
        ref={ref}
        className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center"
        dir="rtl"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="text-center mb-16 sm:mb-20"
          ></motion.div>
        </motion.div>

        <StoriesSection inView={inView} />
      </div>
    </section>
  );
}
