"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import SearchOverlay from "./SearchOverlay";
import LoginModal from "./LoginModal";

const navLinks = [
  { label: "الواجهة", href: "/#hero" },
  { label: "فلسفتنا", href: "/#heritage" },
  { label: "جواهر الحرفة", href: "/#products" },
  { label: "المعرض ", href: "/#videos" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const pathname = require("next/navigation").usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;


  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-strong shadow-lg shadow-black/30" : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="/#hero" className="flex items-center gap-2 group relative h-16 sm:h-20 w-32 sm:w-40">
              <Image
                src="/images/logo.png"
                alt="وحد الله"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                priority
              />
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

            {/* Actions (Search, Login, Cart) */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search Icon */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-pearl-muted hover:text-gold transition-all duration-300 hover:scale-110"
                aria-label="بحث"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* User Icon */}
              <button
                onClick={() => setLoginOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-2 text-pearl-muted hover:text-gold transition-all duration-300 group"
                aria-label="تسجيل الدخول"
              >
                <User className="w-5 h-5 transition-transform group-hover:scale-110" />
                <span className="text-sm font-cairo font-medium">تسجيل دخول</span>
              </button>

              {/* Cart Button */}
              <button
                onClick={openCart}
                className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-cairo font-semibold bg-gold text-onyx hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                aria-label="فتح سلة المقتنيات"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:block">مقتنياتك</span>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold"
                    style={{
                      background: "linear-gradient(135deg, #8B0000, #DC143C)",
                      color: "#fff",
                      boxShadow: "0 2px 8px rgba(139,0,0,0.5)",
                    }}
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </button>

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

      {/* Overlays & Modals */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />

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
                <div className="relative h-12 w-32">
                  <Image
                    src="/images/logo.png"
                    alt="وحد الله"
                    fill
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-pearl-muted hover:text-gold transition-colors"
                  aria-label="إغلاق القائمة"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                {/* Mobile Search Input Prompt */}
                <button
                  onClick={() => { setMobileOpen(false); setSearchOpen(true); }}
                  className="flex items-center gap-3 w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-pearl/50 font-cairo text-sm mb-6"
                >
                  <Search className="w-4 h-4" />
                  ابحث عن سبحة...
                </button>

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

                {/* Mobile Login Link */}
                <motion.button
                  onClick={() => { setMobileOpen(false); setLoginOpen(true); }}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="text-xl font-cairo font-semibold text-gold py-5 flex items-center gap-3"
                >
                  <User className="w-5 h-5" />
                  حسابي
                </motion.button>
              </div>

              <motion.a
                href="/#products"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full text-lg font-cairo font-bold bg-gold text-onyx shadow-xl shadow-gold/10"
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
