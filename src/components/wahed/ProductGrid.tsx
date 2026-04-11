'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShoppingBag, Info, Flame, Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  material: string;
  price: string;
  image: string;
  badge?: string;
  story: string;
  details: string[];
  limited?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'سبحة الفاتوران الملكية',
    material: 'فاتوران أصلي نادر',
    price: '٤,٥٠٠ ج.م',
    image: '/images/product-faturan.png',
    badge: 'إصدار محدود',
    story: 'أندر خامات الفاتوران في العالم، مستخرجة من قطع أثرية عثمانية أصلية يعود تاريخها إلى أكثر من ١٠٠ عام.',
    details: ['٣٣ حبة', 'عداد ذهب عيار ١٨', 'زخرفة يدوية', 'علبة فاخرة'],
    limited: true,
  },
  {
    id: 2,
    name: 'سبحة الكهرمان البلطقي',
    material: 'كهرمان بحر البلطيق',
    price: '٣,٨٠٠ ج.م',
    image: '/images/product-amber.png',
    badge: 'نفدت الكمية تقريبًا',
    story: 'كهرمان بلطقي أصلي مع شموليات طبيعية فريدة، كل حبة تحمل قصة ملايين السنين.',
    details: ['٩٩ حبة', 'تسليك فضة عيار ٩٢٥', 'شهادة أصالة', 'تغليف هدايا VIP'],
  },
  {
    id: 3,
    name: 'سبحة اليُسر السامية',
    material: 'يُسر طبيعي ثمين',
    price: '٦,٢٠٠ ج.م',
    image: '/images/product-yusr.png',
    story: 'اليُسر من أثمن الأحجار الكريمة، تُعرف بلمعانها الفريد وصلابتها الاستثنائية.',
    details: ['٣٣ حبة', 'عداد ذهب مع خاتم', 'نقش يدوي', 'ضمان مدى الحياة'],
    limited: true,
  },
  {
    id: 4,
    name: 'سبحة الأبنوس الذهبي',
    material: 'أبنوس مع تذهيب يدوي',
    price: '٢,٩٥٠ ج.م',
    image: '/images/product-ebony.png',
    story: 'أبنوس أفريقي فاخر مع تذهيب يدوي بخطوط عثمانية كلاسيكية، قطعة فنية بامتياز.',
    details: ['٩٩ حبة', 'تذهيب ذهب ٢٤ قيراط', 'حفر باليد', 'كيس مخمل'],
  },
];

function CountdownTimer() {
  const [time, setTime] = useState({ hours: 5, minutes: 47, seconds: 32 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-1 text-xs font-cairo" dir="ltr">
      <span className="text-gold font-mono font-bold">{pad(time.hours)}</span>
      <span className="text-gold/50">:</span>
      <span className="text-gold font-mono font-bold">{pad(time.minutes)}</span>
      <span className="text-gold/50">:</span>
      <span className="text-gold font-mono font-bold">{pad(time.seconds)}</span>
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className="perspective-1000 group"
      onMouseEnter={() => {
        if (window.innerWidth >= 768) setFlipped(true);
      }}
      onMouseLeave={() => {
        if (window.innerWidth >= 768) setFlipped(false);
      }}
    >
      <div
        ref={cardRef}
        className={`relative w-full h-[440px] sm:h-[480px] transition-transform duration-700 preserve-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-onyx-light border border-gold/10 product-card">
          {/* Image */}
          <div className="relative h-56 sm:h-64 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx-light via-transparent to-transparent" />

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-crimson/90 backdrop-blur-sm">
                <Flame className="w-3 h-3 text-gold" />
                <span className="text-xs font-cairo font-semibold text-pearl">
                  {product.badge}
                </span>
              </div>
            )}

            {/* Info Toggle (Mobile) */}
            <button
              onClick={() => setFlipped(!flipped)}
              className="md:hidden absolute top-3 left-3 p-2 rounded-full glass"
              aria-label="تفاصيل"
            >
              <Info className="w-4 h-4 text-gold" />
            </button>

            {/* Countdown for limited items */}
            {product.limited && (
              <div className="absolute bottom-3 right-3 flex items-center gap-2 glass rounded-full px-3 py-1.5">
                <span className="text-[10px] text-pearl-muted font-cairo">ينتهي خلال</span>
                <CountdownTimer />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-5 flex flex-col flex-1">
            <p className="text-gold/60 text-xs font-cairo mb-1">{product.material}</p>
            <h3 className="font-amiri text-lg font-bold text-pearl mb-2 leading-relaxed">
              {product.name}
            </h3>
            <div className="mt-auto flex items-center justify-between">
              <div>
                <p className="text-gold font-cairo font-bold text-xl">{product.price}</p>
              </div>
              <button
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold text-onyx text-sm font-cairo font-bold hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                aria-label={`أضف ${product.name} للسلة`}
              >
                <ShoppingBag className="w-4 h-4" />
                أضف للسلة
              </button>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-onyx-light border border-gold/20">
          <div className="h-full p-6 flex flex-col justify-center items-center text-center">
            <Star className="w-8 h-8 text-gold mb-4" />
            <h3 className="font-amiri text-xl font-bold text-gold mb-4">
              {product.name}
            </h3>
            <p className="text-pearl-muted text-sm font-cairo leading-relaxed mb-6">
              {product.story}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {product.details.map((d) => (
                <span
                  key={d}
                  className="px-3 py-1 rounded-full border border-gold/20 text-gold/70 text-xs font-cairo"
                >
                  {d}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold font-cairo font-bold text-2xl">
                {product.price}
              </span>
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-onyx text-sm font-cairo font-bold hover:bg-gold-light transition-all"
                aria-label={`أضف ${product.name} للسلة`}
              >
                <ShoppingBag className="w-4 h-4" />
                أضف للسلة
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="products" className="relative py-20 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx via-emerald-deep/5 to-onyx" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
            ✦ المقتنيات ✦
          </span>
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gold-gradient">جواهر</span>{' '}
            <span className="text-pearl">الحرفية</span>
          </h2>
          <p className="text-pearl-muted max-w-xl mx-auto font-cairo">
            كل قطعة إرث فريد. اختر مسبحتك من مجموعة حصرية تليق بمكانتك.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
