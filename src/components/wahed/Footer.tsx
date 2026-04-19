"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const footerRef = useRef(null);
  const footerInView = useInView(footerRef, { once: true, margin: "-50px" });

  return (
    <footer
      id="contact"
      className="relative pt-16 pb-8 border-t border-gold/10"
      style={{ background: "#0A0A0A" }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />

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
              إرث من العراقة والحرفية اليدوية الفاخرة. نصنع المسبحات بحب
              وإتقان منذ أكثر من ٢١ عامًا، مستلهمين من أرقى معايير الحرفية
              العثمانية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-cairo font-bold text-pearl mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-2">
              {["الرئيسية", "المقتنيات", "الفيديوهات", "تواصل معنا"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`/${link === "الرئيسية" ? "#hero" : link === "المقتنيات" ? "#products" : link === "الفيديوهات" ? "#videos" : "#contact"}`}
                      className="text-pearl-muted text-sm font-cairo hover:text-gold transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-cairo font-bold text-pearl mb-4">
              تواصل معنا
            </h3>
            <ul className="space-y-2 text-pearl-muted text-sm font-cairo">
              <li>واتساب: 201064433990</li>
              <li>القاهرة، مصر</li>
              <li>support@wahedbellah.com</li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="section-divider mb-6 opacity-30" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-pearl-muted/50 text-xs font-cairo">
            © {new Date().getFullYear()} وحد الله — جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-4">
            {/* Social Icons */}
            {["انستجرام", "فيسبوك", "تيك توك"].map((social) => (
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
  );
}
