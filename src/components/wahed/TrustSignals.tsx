"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Shield, Truck, Lock, X, Quote, ZoomIn } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "أحمد المحمدي",
    role: "مهندس — القاهرة",
    text: "سبحة الـ48 عقيق يمني وصلتني بعد 3 أيام بس. التغليف كان محترم جدًا والمسبحة نفسها أثقل من المتوقع، يعني خامة حقيقية مش بلاستيك مغشوش. أول مرة أشتري من وحد الله ومتأكد إني هكرر التجربة.",
    rating: 5,
    image: "/images/feedback1.jpg",
    product: "سبحة عقيق يمني 48",
  },
  {
    name: "محمد عبدالعزيز",
    role: "طبيب أسنان — الإسكندرية",
    text: "كنت خايف أطلب أونلاين لأن المسباحة غالية ومحتاج أشوفها بعيني. لكن لما وصلت لقيتها أحلى من الصور. العدد ذهب عيار 21 زي ما اتفقنا بالظبط، وكان في شهادة أصالة مع الطلب. شغل محترم.",
    rating: 5,
    image: "/images/feedback2.png",
    product: "سبحة فاتوران ألماني",
  },
  {
    name: "خالد السيد",
    role: "صاحب شركة — دبي",
    text: "طلبت 3 سبح لتوزيعات في عزا. الواحد كان متوقع تأخير بس وصلوا قبل المعاد بيوم. كل واحدة في علبة خشب منفصلة وكيس جلد. التفاصيل دي فرقت معايا لأنها كانت هدايا.",
    rating: 5,
    image: "/images/feedback3.png",
    product: "3x سبحة كهرمان بلطقي",
  },
];

export default function TrustSignals() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<string>("");

  return (
    <>
      {/* Trust Signals */}
      <section className="relative pt-10 sm:pt-16 pb-20 sm:pb-28">
        <div className="section-divider mb-16" />

        <div
          ref={ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          {/* Testimonials */}
          <div id="testimonials" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center mb-16"
            >
              <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
                ✦ أصداء الثقة ✦
              </span>
              <h2 className="font-amiri text-3xl sm:text-4xl font-bold mb-12">
                <span className="text-gold-gradient">شهادات</span>{" "}
                <span className="text-pearl">عملائنا</span>
              </h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="glass rounded-2xl overflow-hidden hover:border-gold/20 transition-all duration-300"
              >
                {/* Screenshot Image with Full Display */}
                <div
                  className="relative h-64 sm:h-72 cursor-pointer group overflow-hidden bg-black/20"
                  onClick={() => {
                    setSelectedImage(t.image);
                    setSelectedName(t.name);
                  }}
                >
                  <Image
                    src={t.image}
                    alt={`صورة من ${t.name}`}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-onyx" />
                    </div>
                  </div>
                  {/* Product Tag */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-gold/90 text-onyx text-[10px] font-cairo font-semibold">
                    {t.product}
                  </div>
                </div>

                <div className="p-5">
                  {/* Quote Icon */}
                  <Quote className="w-6 h-6 text-gold/30 mb-2" />

                  <p className="text-pearl/80 text-sm font-cairo leading-relaxed mb-4">
                    {t.text}
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <span className="text-gold font-cairo font-bold text-sm">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-pearl font-cairo font-semibold text-sm">
                        {t.name}
                      </p>
                      <p className="text-pearl-muted text-xs font-cairo">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Screen Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => {
              setSelectedImage(null);
              setSelectedName("");
            }}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gold/90 hover:bg-gold flex items-center justify-center z-50 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
                setSelectedName("");
              }}
            >
              <X className="w-6 h-6 text-onyx" />
            </motion.button>

            {/* Customer Name */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 left-6 px-4 py-2 rounded-full bg-gold/20 border border-gold/30"
            >
              <span className="text-gold font-cairo font-semibold">
                صورة من {selectedName}
              </span>
            </motion.div>

            {/* Image Container with Scrolling */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar bg-onyx-medium rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[150vh]">
                <Image
                  src={selectedImage}
                  alt="صورة العميل"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>

            {/* Hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-6 text-pearl/50 text-sm font-cairo"
            >
              اضغط في أي مكان للإغلاق
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

