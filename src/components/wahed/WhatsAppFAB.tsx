'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFAB() {
  const whatsappNumber = '201064433990';
  const message = encodeURIComponent('السلام عليكم، أريد الاستفسار عن المسبحات الفاخرة.');
  const pathname = require("next/navigation").usePathname();

  if (pathname?.startsWith("/admin")) return null;


  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:scale-110 transition-all duration-300 group"
      aria-label="تواصل عبر واتساب"
    >
      <MessageCircle className="w-6 h-6" />

      {/* Notification Dot */}
      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-crimson border-2 border-onyx pulse-gold" />

      {/* Tooltip */}
      <span className="absolute left-full mr-3 px-3 py-1.5 rounded-lg bg-onyx-light border border-gold/20 text-pearl text-xs font-cairo whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        خدمة VIP على مدار الساعة
      </span>
    </motion.a>
  );
}
