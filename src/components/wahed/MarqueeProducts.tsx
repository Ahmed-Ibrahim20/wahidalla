'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const marqueeItems = [
  { name: 'مجموعة الفاتوران الملكي', price: '٤,٥٠٠ ج.م', image: '/images/product-faturan.png' },
  { name: 'برنامج التغذية الروحية', price: '١٥٠ ج.م', image: '/images/gallery-2.png' },
  { name: 'سبحة الكهرمان الأصلي', price: '٣,٨٠٠ ج.م', image: '/images/product-amber.png' },
  { name: 'علبة هدايا فاخرة', price: '٢٥٠ ج.م', image: '/images/gallery-1.png' },
  { name: 'سبحة اليُسر السامية', price: '٦,٢٠٠ ج.م', image: '/images/product-yusr.png' },
  { name: 'طقم حماية المسبحة', price: '١٨٠ ج.م', image: '/images/product-ebony.png' },
];

function MarqueeItem({ item }: { item: (typeof marqueeItems)[0] }) {
  return (
    <div className="flex-shrink-0 w-64 sm:w-72 mx-3">
      <div className="glass rounded-2xl overflow-hidden group cursor-pointer hover:border-gold/30 transition-all duration-300">
        <div className="relative h-40 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 to-transparent" />
        </div>
        <div className="p-4 flex items-center justify-between">
          <div>
            <h4 className="text-pearl text-sm font-cairo font-semibold">{item.name}</h4>
            <p className="text-gold font-cairo font-bold mt-1">{item.price}</p>
          </div>
          <button
            className="px-4 py-2 rounded-full border border-gold/30 text-gold text-xs font-cairo font-semibold hover:bg-gold hover:text-onyx transition-all duration-300"
            aria-label={`أضف ${item.name} للسلة`}
          >
            أضف للسلة
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MarqueeProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Top & Bottom dividers */}
      <div className="section-divider mb-16" />
      <div className="section-divider mt-16" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        ref={ref}
        className="text-center mb-10"
      >
        <h2 className="font-amiri text-2xl sm:text-3xl font-bold">
          <span className="text-gold-gradient">المتجر</span>{' '}
          <span className="text-pearl">الحصري</span>
        </h2>
      </motion.div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Fade Edges */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-onyx to-transparent z-10 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-onyx to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee" style={{ width: 'max-content' }}>
          {/* Duplicate items for seamless loop */}
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <MarqueeItem key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
