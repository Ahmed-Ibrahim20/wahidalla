"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Facebook, Youtube, Instagram, Send, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/profile.php?id=61577708948940",
    color: "#1877F2",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/wahedellah0/",
    color: "#E4405F",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com/@wahedellah1?si=EXRp07_0bCa_hn7Z",
    color: "#FF0000",
  },
  {
    name: "TikTok",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47V18.77a6.738 6.738 0 01-6.74 6.74c-1.4 0-2.8-.41-3.99-1.18a6.737 6.737 0 01-2.75-5.56 6.738 6.738 0 016.74-6.74c.15 0 .3 0 .45.02V16.23c-.15-.02-.3-.02-.45-.02a2.674 2.674 0 00-2.67 2.67c0 1.47 1.2 2.67 2.67 2.67s2.67-1.2 2.67-2.67V.02z" />
      </svg>
    ),
    url: "https://www.tiktok.com/@wahedellah?is_from_webapp=1&sender_device=pc",
    color: "#000000",
  },
];

export default function Footer() {
  const footerRef = require("react").useRef(null);
  const footerInView = require("framer-motion").useInView(footerRef, { once: true, margin: "-100px" });
  const pathname = require("next/navigation").usePathname();

  if (pathname?.startsWith("/admin")) return null;


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative pt-24 pb-12 overflow-hidden"
      style={{ background: "#050505" }}
      suppressHydrationWarning
    >

      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={footerInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20"
        >
          {/* Brand & Vision */}
          <motion.div variants={itemVariants} className="md:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-amiri text-4xl font-bold text-gold-gradient tracking-tight">
                وحد الله
              </h2>
              <div className="h-1 w-20 bg-gold/20 rounded-full" />
            </div>
            <p className="text-pearl-muted font-cairo text-lg leading-relaxed max-w-md">
              حيث يلتقي الإيمان بالفن. نحن نؤمن أن كل مسبحة هي رحلة روحية فريدة،
              لذلك نصنعها بأيدي أمهر الحرفيين لنمنحك إرثاً يتوارثه الأجيال.
            </p>

            {/* Hyper-Premium Social Links */}
            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Wahed Bellah on ${social.name}`}
                  whileHover={{ y: -8, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="group relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                >
                  <social.icon className="w-5 h-5 text-pearl-muted group-hover:text-gold transition-colors" />
                  <div className="absolute inset-0 rounded-2xl bg-gold/0 group-hover:bg-gold/5 transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div variants={itemVariants} className="md:col-span-3 space-y-8">
            <h3 className="font-cairo font-bold text-pearl text-xl relative inline-block">
              استكشاف
              <div className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold/30" />
            </h3>
            <ul className="space-y-4">
              {[
                { name: "الرئيسية", href: "#hero" },
                { name: "المقتنيات الفاخرة", href: "#products" },
                { name: "قصة الإرث", href: "#heritage" },
                { name: "آراء النخبة", href: "#testimonials" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-pearl-muted hover:text-gold font-cairo text-sm transition-all duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/20 group-hover:bg-gold transition-colors" />
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Luxury Contact */}
          <motion.div variants={itemVariants} className="md:col-span-4 space-y-8">
            <h3 className="font-cairo font-bold text-pearl text-xl relative inline-block">
              تواصل حصري
              <div className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold/30" />
            </h3>
            <div className="space-y-6">
              <a href="tel:+201064433990" className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-[10px] font-cairo text-gold/60 uppercase tracking-widest">واتساب VIP</p>
                  <p className="text-pearl font-cairo font-medium">201064433990+</p>
                </div>
              </a>
              <a href="mailto:support@wahedbellah.com" className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-[10px] font-cairo text-gold/60 uppercase tracking-widest">البريد الرسمي</p>
                  <p className="text-pearl font-cairo font-medium">support@wahedbellah.com</p>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-[10px] font-cairo text-gold/60 uppercase tracking-widest">الموقع</p>
                  <p className="text-pearl font-cairo font-medium">القاهرة، جمهورية مصر العربية</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Cinematic Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <p suppressHydrationWarning className="text-pearl-muted/40 text-xs font-cairo tracking-wide uppercase">
              © {new Date().getFullYear()} Wahed Bellah — The Pinnacle of Craftsmanship
            </p>

          </div>

          <div className="flex items-center gap-8">
            {["Terms", "Privacy", "Shipping", "Returns"].map((legal) => (
              <a
                key={legal}
                href="#"
                className="text-[10px] text-pearl-muted/30 hover:text-gold uppercase tracking-[0.2em] font-cairo transition-colors"
              >
                {legal}
              </a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/5 border border-gold/10"
          >
            <span className="text-[10px] font-cairo text-gold/60 uppercase tracking-widest">Premium Experience</span>
          </motion.div>
        </div>
      </div>

      {/* Luxury Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />
    </footer>
  );
}

