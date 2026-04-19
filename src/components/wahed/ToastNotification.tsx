"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ToastNotification() {
  const { toast, dismissToast } = useCart();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: -80, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -60, scale: 0.92 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="fixed top-24 left-1/2 z-[200] -translate-x-1/2 pointer-events-auto"
        >
          <div
            className="relative flex items-center gap-4 px-6 py-4 rounded-2xl overflow-hidden min-w-[320px] max-w-[480px]"
            style={{
              background: "rgba(10, 10, 10, 0.75)",
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              border: "1px solid rgba(212, 175, 55, 0.35)",
              boxShadow:
                "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.1) inset, 0 0 30px rgba(212,175,55,0.08)",
            }}
          >
            {/* Gold shimmer line at top */}
            <div
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(212,175,55,0.8), transparent)",
              }}
            />

            {/* Check Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, duration: 0.4, type: "spring", stiffness: 260, damping: 18 }}
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.25), rgba(184,134,11,0.15))",
                border: "1px solid rgba(212,175,55,0.5)",
              }}
            >
              <CheckCircle2 className="w-5 h-5" style={{ color: "#D4AF37" }} />
            </motion.div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p
                className="text-xs font-cairo mb-0.5"
                style={{ color: "rgba(212,175,55,0.7)" }}
              >
                ✦ تمت الإضافة بنجاح
              </p>
              <p
                className="text-sm font-cairo font-semibold leading-snug truncate"
                style={{ color: "#F5F0E8" }}
              >
                تمت إضافة{" "}
                <span style={{ color: "#D4AF37" }}>{toast.productName}</span>{" "}
                إلى مقتنياتك بنجاح
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={dismissToast}
              className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/10"
              aria-label="إغلاق الإشعار"
            >
              <X className="w-3.5 h-3.5" style={{ color: "rgba(160,152,136,0.8)" }} />
            </button>

            {/* Progress Bar */}
            <motion.div
              className="absolute bottom-0 left-0 h-[2px] rounded-b-2xl"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 3.5, ease: "linear" }}
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, #E8D48B)",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
