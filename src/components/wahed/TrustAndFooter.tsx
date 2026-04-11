'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Shield, Truck, Lock, Mail, ArrowLeft, Check } from 'lucide-react';

const trustFeatures = [
  {
    icon: Shield,
    title: 'ضمان أصالة الخامات',
    desc: 'شهادة أصالة مع كل مسبحة',
  },
  {
    icon: Truck,
    title: 'شحن دولي آمن',
    desc: 'توصيل مضمون لأي مكان في العالم',
  },
  {
    icon: Lock,
    title: 'دفع مشفّر',
    desc: 'حماية كاملة لبياناتك المالية',
  },
];

const testimonials = [
  {
    name: 'أبو عبدالله',
    role: 'رجل أعمال — الرياض',
    text: 'سبحة الفاتوران الملكية فاقت كل توقعاتي. الجودة والتفاصيل لا تُصدق. شكرًا وحد الله على هذا الإرث.',
    rating: 5,
  },
  {
    name: 'محمد حسن',
    role: 'جامعي — القاهرة',
    text: 'أفضل مسبحة امتلكتها في حياتي. الإحساس بالحبات في اليد شيء مختلف تمامًا. أنصح بشدة.',
    rating: 5,
  },
  {
    name: 'خالد العمري',
    role: 'طبيب — جدة',
    text: 'طلبت سبحتين كهربان ووصلت في تغليف فاخر جدًا. خدمة VIP حقيقية من البداية للنهاية.',
    rating: 5,
  },
];

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="glass rounded-2xl p-6 sm:p-8 max-w-lg mx-auto text-center">
      <Mail className="w-8 h-8 text-gold mx-auto mb-4" />
      <h3 className="font-amiri text-xl sm:text-2xl font-bold text-gold-gradient mb-3">
        انضم لصفوة المقتنين
      </h3>
      <p className="text-pearl-muted text-sm font-cairo mb-6">
        كن أول من يعرف عن الإصدارات المحدودة والعروض الحصرية
      </p>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center gap-2 text-gold font-cairo"
        >
          <Check className="w-5 h-5" />
          <span>شكرًا لك! تم تسجيلك بنجاح</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني"
            required
            dir="ltr"
            className="flex-1 px-5 py-3 rounded-full bg-onyx-light border border-gold/10 text-pearl placeholder:text-pearl-muted/50 font-cairo text-sm focus:outline-none focus:border-gold/40 transition-colors"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold text-onyx font-cairo font-bold text-sm hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            اشترك الآن
            <ArrowLeft className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}

export default function TrustAndFooter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const footerRef = useRef(null);
  const footerInView = useInView(footerRef, { once: true, margin: '-50px' });

  return (
    <>
      {/* Trust Signals */}
      <section className="relative py-20 sm:py-28">
        <div className="section-divider mb-16" />

        <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Trust Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20"
          >
            {trustFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass rounded-2xl p-6 text-center group hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                  <f.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-cairo font-bold text-pearl mb-2">{f.title}</h3>
                <p className="text-pearl-muted text-sm font-cairo">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
              ✦ آراء العملاء ✦
            </span>
            <h2 className="font-amiri text-3xl sm:text-4xl font-bold mb-12">
              <span className="text-gold-gradient">ماذا يقول</span>{' '}
              <span className="text-pearl">عملاؤنا</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="glass rounded-2xl p-6 hover:border-gold/20 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg
                      key={j}
                      className="w-4 h-4 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-pearl/80 text-sm font-cairo leading-relaxed mb-5">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="text-gold font-cairo font-bold text-sm">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-pearl font-cairo font-semibold text-sm">
                      {t.name}
                    </p>
                    <p className="text-pearl-muted text-xs font-cairo">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Newsletter */}
          <NewsletterForm />
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer id="contact" className="relative pt-16 pb-8 border-t border-gold/10">
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/10 to-transparent" />

        <div
          ref={footerRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={footerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12"
          >
            {/* Brand */}
            <div className="md:col-span-2">
              <h2 className="font-amiri text-3xl font-bold text-gold-gradient mb-4">
                وحد الله
              </h2>
              <p className="text-pearl-muted font-cairo text-sm leading-relaxed max-w-md">
                إرث من العراقة والحرفية اليدوية الفاخرة. نصنع المسبحات بحب وإتقان
                منذ أكثر من ٢١ عامًا، مستلهمين من أرقى معايير الحرفية العثمانية.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-cairo font-bold text-pearl mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                {['الرئيسية', 'المقتنيات', 'الفيديوهات', 'تواصل معنا'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link === 'الرئيسية' ? 'hero' : link === 'المقتنيات' ? 'products' : link === 'الفيديوهات' ? 'videos' : 'contact'}`}
                        className="text-pearl-muted text-sm font-cairo hover:text-gold transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-cairo font-bold text-pearl mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-pearl-muted text-sm font-cairo">
                <li>واتساب: 01064433990</li>
                <li>القاهرة، مصر</li>
                <li>support@wahedbellah.com</li>
              </ul>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <div className="section-divider mb-6" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-pearl-muted/50 text-xs font-cairo">
              © {new Date().getFullYear()} وحد الله — جميع الحقوق محفوظة
            </p>
            <div className="flex items-center gap-4">
              {/* Social Icons */}
              {['انستجرام', 'فيسبوك', 'تيك توك'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-pearl-muted/40 hover:text-gold text-xs font-cairo transition-colors"
                  aria-label={social}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
