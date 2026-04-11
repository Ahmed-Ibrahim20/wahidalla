'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'إرثنا', href: '#heritage' },
  { label: 'المقتنيات', href: '#products' },
  { label: 'فيديوهات', href: '#videos' },
  { label: 'تواصل', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-strong shadow-lg shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 group">
              <span className="font-amiri text-2xl sm:text-3xl font-bold text-gold-gradient group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.5)] transition-all duration-300">
                وحد الله
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-cairo font-medium text-pearl-muted hover:text-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 right-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA + Cart */}
            <div className="flex items-center gap-3">
              <a
                href="#products"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-cairo font-semibold bg-gold text-onyx hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                <ShoppingBag className="w-4 h-4" />
                اقتنِ إرثك
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 text-pearl-muted hover:text-gold transition-colors"
                aria-label="فتح القائمة"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-onyx/95 backdrop-blur-xl"
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex items-center justify-between mb-12">
                <span className="font-amiri text-2xl font-bold text-gold-gradient">
                  وحد الله
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-pearl-muted hover:text-gold transition-colors"
                  aria-label="إغلاق القائمة"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="text-3xl font-amiri font-bold text-pearl hover:text-gold transition-colors py-3 border-b border-gold/10"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <motion.a
                href="#products"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full text-lg font-cairo font-bold bg-gold text-onyx"
              >
                <ShoppingBag className="w-5 h-5" />
                اقتنِ إرثك الآن
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
