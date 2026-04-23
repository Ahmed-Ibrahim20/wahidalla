"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Gem, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";


export default function CartDrawer() {
  const { items, totalItems, totalPrice, cartOpen, closeCart, removeItem, updateQuantity } =
    useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (cartOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  // Lock body scroll when open
  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);

  // Format price with Arabic numerals display
  const formatPrice = (num: number) =>
    num.toLocaleString("ar-EG") + " ج.م";

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[150] cursor-pointer"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            key="cart-drawer"
            ref={drawerRef}
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-0 left-0 bottom-0 z-[160] w-full max-w-[420px] flex flex-col"
            style={{
              background: "rgba(12, 12, 12, 0.97)",
              backdropFilter: "blur(60px)",
              WebkitBackdropFilter: "blur(60px)",
              borderRight: "1px solid rgba(212,175,55,0.2)",
              boxShadow: "4px 0 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,175,55,0.05) inset",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="سلة المقتنيات"
          >
            {/* Gold top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)" }}
            />

            {/* ─── Header ─── */}
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: "1px solid rgba(212,175,55,0.12)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(184,134,11,0.1))",
                    border: "1px solid rgba(212,175,55,0.4)",
                  }}
                >
                  <Gem className="w-4 h-4" style={{ color: "#D4AF37" }} />
                </div>
                <div>
                  <h2 className="font-amiri text-lg font-bold" style={{ color: "#F5F0E8" }}>
                    مقتنياتك
                  </h2>
                  <p className="text-xs font-cairo" style={{ color: "rgba(160,152,136,0.8)" }}>
                    {totalItems === 0
                      ? "لا توجد قطع مختارة"
                      : `${totalItems} ${totalItems === 1 ? "قطعة" : "قطع"} مختارة`}
                  </p>
                </div>
              </div>

              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/10"
                style={{ border: "1px solid rgba(212,175,55,0.2)" }}
                aria-label="إغلاق السلة"
              >
                <X className="w-4 h-4" style={{ color: "#A09888" }} />
              </button>
            </div>

            {/* ─── Content ─── */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 no-scrollbar">
              {items.length === 0 ? (
                /* Empty State */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center h-full py-20 text-center"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{
                      background: "rgba(212,175,55,0.05)",
                      border: "1px solid rgba(212,175,55,0.15)",
                    }}
                  >
                    <ShoppingBag className="w-9 h-9" style={{ color: "rgba(212,175,55,0.4)" }} />
                  </div>
                  <p className="font-amiri text-xl mb-2" style={{ color: "#F5F0E8" }}>
                    سلتك فارغة
                  </p>
                  <p className="font-cairo text-sm" style={{ color: "rgba(160,152,136,0.7)" }}>
                    ابدأ باختيار مقتنياتك الفاخرة
                  </p>
                </motion.div>
              ) : (
                items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    layout
                    className="relative flex gap-4 p-4 rounded-xl group"
                    style={{
                      background: "rgba(26,26,26,0.8)",
                      border: "1px solid rgba(212,175,55,0.1)",
                    }}
                  >
                    {/* Hover border glow */}
                    <div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ border: "1px solid rgba(212,175,55,0.25)", boxShadow: "0 0 20px rgba(212,175,55,0.05)" }}
                    />

                    {/* Product Image */}
                    <div
                      className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative"
                      style={{ border: "1px solid rgba(212,175,55,0.15)" }}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>


                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-cairo mb-0.5" style={{ color: "rgba(212,175,55,0.6)" }}>
                        {item.material}
                      </p>
                      <h3 className="font-amiri text-sm font-bold leading-tight mb-2 truncate" style={{ color: "#F5F0E8" }}>
                        {item.name}
                      </h3>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div
                          className="flex items-center gap-0 rounded-full overflow-hidden"
                          style={{ border: "1px solid rgba(212,175,55,0.25)" }}
                        >
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center transition-all duration-200 hover:bg-white/10"
                            aria-label="تقليل الكمية"
                          >
                            <Minus className="w-3 h-3" style={{ color: "#D4AF37" }} />
                          </button>
                          <span
                            className="w-8 text-center text-sm font-cairo font-semibold"
                            style={{ color: "#F5F0E8" }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center transition-all duration-200 hover:bg-white/10"
                            aria-label="زيادة الكمية"
                          >
                            <Plus className="w-3 h-3" style={{ color: "#D4AF37" }} />
                          </button>
                        </div>

                        {/* Price for this item */}
                        <span className="font-cairo font-bold text-sm" style={{ color: "#D4AF37" }}>
                          {formatPrice(item.priceNumeric * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center self-start mt-1 transition-all duration-200 hover:bg-red-900/30"
                      style={{ border: "1px solid rgba(139,0,0,0.25)" }}
                      aria-label="حذف المنتج"
                    >
                      <Trash2 className="w-3.5 h-3.5" style={{ color: "rgba(220,20,60,0.7)" }} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* ─── Footer ─── */}
            <div
              className="px-6 py-5 space-y-4"
              style={{ borderTop: "1px solid rgba(212,175,55,0.12)" }}
            >
              {/* Subtotal */}
              {items.length > 0 && (
                <div className="flex items-center justify-between">
                  <span className="font-cairo text-sm" style={{ color: "rgba(160,152,136,0.8)" }}>
                    الإجمالي
                  </span>
                  <div className="text-left">
                    <span
                      className="font-cairo font-bold text-xl"
                      style={{ color: "#D4AF37" }}
                    >
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (items.length > 0) {
                    closeCart();
                    router.push("/checkout");
                  }
                }}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-cairo font-bold text-base transition-all duration-300"
                style={{
                  background:
                    items.length > 0
                      ? "linear-gradient(135deg, #D4AF37, #B8860B)"
                      : "rgba(212,175,55,0.15)",
                  color: items.length > 0 ? "#0A0A0A" : "rgba(212,175,55,0.4)",
                  boxShadow:
                    items.length > 0
                      ? "0 8px 30px rgba(212,175,55,0.25), 0 0 0 1px rgba(212,175,55,0.3)"
                      : "none",
                  cursor: items.length > 0 ? "pointer" : "not-allowed",
                }}
                disabled={items.length === 0}
              >
                <ShoppingBag className="w-5 h-5" />
                إتمام الطلب والدفع
                {items.length > 0 && <ArrowLeft className="w-4 h-4" />}
              </motion.button>

              {/* Continue Shopping */}
              {items.length > 0 && (
                <button
                  onClick={closeCart}
                  className="w-full text-center font-cairo text-sm transition-colors duration-200"
                  style={{ color: "rgba(160,152,136,0.6)" }}
                >
                  متابعة التسوق
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
