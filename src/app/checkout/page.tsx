"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag, Shield, CreditCard, Banknote, ChevronLeft,
  CheckCircle2, Gem, Crown, Lock, Phone, MapPin, User,
  Building2, Package, Truck, Star, ArrowRight, Sparkles, X,
} from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

import { allProducts } from "@/data/products";
import RecommendedCard from "@/components/wahed/RecommendedCard";

// ─── Types ──────────────────────────────────────────────────────────────────────
type PaymentMethod = "cod" | "card";

interface FormData {
  name: string;
  phone: string;
  address: string;
  city: string;
  landmark: string;
  notes: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  cardName: string;
}

interface FieldError {
  [key: string]: string;
}

// ─── Field component ────────────────────────────────────────────────────────────
function Field({
  id, label, icon: Icon, placeholder, value, onChange, error, type = "text", maxLength, pattern, inputMode,
}: {
  id: string; label: string; icon: React.ElementType; placeholder: string;
  value: string; onChange: (val: string) => void; error?: string;
  type?: string; maxLength?: number; pattern?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-cairo text-xs font-semibold tracking-wide" style={{ color: error ? "#DC143C" : "rgba(160,152,136,0.8)" }}>
        {label}
      </label>
      <div className="relative">
        <div
          className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-300"
          style={{ color: focused ? "#D4AF37" : error ? "rgba(220,20,60,0.5)" : "rgba(160,152,136,0.4)" }}
        >
          <Icon className="w-4 h-4" />
        </div>
        <input
          id={id}
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          maxLength={maxLength}
          pattern={pattern}
          inputMode={inputMode}
          className="w-full pr-12 pl-4 py-4 rounded-xl font-cairo text-sm outline-none transition-all duration-300"
          style={{
            background: focused ? "rgba(212,175,55,0.06)" : "rgba(255,255,255,0.03)",
            border: `1px solid ${error ? "rgba(220,20,60,0.5)" : focused ? "rgba(212,175,55,0.5)" : "rgba(212,175,55,0.15)"}`,
            color: "#F5F0E8",
            boxShadow: focused ? "0 0 0 3px rgba(212,175,55,0.08), 0 4px 20px rgba(212,175,55,0.05)" : "none",
          }}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {focused && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="absolute bottom-0 left-4 right-4 h-[1px] origin-right rounded"
            style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
          />
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs font-cairo flex items-center gap-1.5"
            style={{ color: "#DC143C" }}
          >
            <X className="w-3 h-3" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Success Modal ──────────────────────────────────────────────────────────────
function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[400] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative max-w-md w-full text-center px-8 py-12 rounded-3xl overflow-hidden"
        style={{
          background: "rgba(12,12,12,0.97)",
          border: "1px solid rgba(212,175,55,0.3)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(212,175,55,0.1)",
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />

        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 18 }}
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(184,134,11,0.08))",
            border: "2px solid rgba(212,175,55,0.4)",
          }}
        >
          <CheckCircle2 className="w-10 h-10" style={{ color: "#D4AF37" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-3"
        >
          <h2 className="font-amiri text-3xl font-bold" style={{ color: "#F5F0E8" }}>
            تم تأكيد طلبك
          </h2>
          <p className="font-cairo text-sm leading-relaxed" style={{ color: "rgba(160,152,136,0.8)" }}>
            شكراً لثقتك بـ <span style={{ color: "#D4AF37" }}>وحد الله</span>. سيتواصل معك فريقنا خلال ساعات لتأكيد موعد التسليم.
          </p>

          <div
            className="flex items-center justify-center gap-2 py-3 px-5 rounded-full mx-auto w-fit mt-4"
            style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}
          >
            <Crown className="w-4 h-4" style={{ color: "#D4AF37" }} />
            <span className="font-cairo text-xs" style={{ color: "#D4AF37" }}>
              مقتنياتك الفاخرة في طريقها إليك
            </span>
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={onClose}
          className="mt-8 w-full py-4 rounded-2xl font-cairo font-bold text-base"
          style={{
            background: "linear-gradient(135deg, #D4AF37, #B8860B)",
            color: "#0A0A0A",
            boxShadow: "0 8px 30px rgba(212,175,55,0.3)",
          }}
        >
          العودة للرئيسية
        </motion.button>
        <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)" }} />
      </motion.div>
    </motion.div>
  );
}

// ─── Main Checkout Page ──────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "", phone: "", address: "", city: "", landmark: "", notes: "",
    cardNumber: "", cardExpiry: "", cardCvv: "", cardName: "",
  });
  const [errors, setErrors] = useState<FieldError>({});

  const SHIPPING_COST = 0;
  const finalTotal = totalPrice + SHIPPING_COST;

  // Recommended products (first 4 items)
  const recommendedProducts = allProducts.slice(0, 4);

  const updateField = (key: keyof FormData) => (val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validate = (): boolean => {
    const newErrors: FieldError = {};
    if (!form.name.trim() || form.name.length < 3) newErrors.name = "الاسم يجب أن يكون 3 أحرف على الأقل";
    if (!form.phone.match(/^(01)[0-9]{9}$/)) newErrors.phone = "رقم الهاتف غير صحيح (01xxxxxxxxx)";
    if (!form.address.trim() || form.address.length < 10) newErrors.address = "العنوان يجب أن يكون تفصيلياً";
    if (!form.city.trim()) newErrors.city = "المدينة مطلوبة";
    if (paymentMethod === "card") {
      if (!form.cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) newErrors.cardNumber = "رقم البطاقة غير صحيح";
      if (!form.cardExpiry.match(/^\d{2}\/\d{2}$/)) newErrors.cardExpiry = "صيغة غير صحيحة (MM/YY)";
      if (!form.cardCvv.match(/^\d{3,4}$/)) newErrors.cardCvv = "CVV غير صحيح";
      if (!form.cardName.trim()) newErrors.cardName = "اسم حامل البطاقة مطلوب";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 2200));
    setLoading(false);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    clearCart();
    setShowSuccess(false);
    router.push("/");
  };

  const formatCardNumber = (val: string) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 3) return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    return cleaned;
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20" style={{ background: "#0A0A0A" }}>
        <ShoppingBag className="w-16 h-16 mb-6" style={{ color: "rgba(212,175,55,0.2)" }} />
        <p className="font-amiri text-2xl mb-3" style={{ color: "#F5F0E8" }}>سلتك فارغة</p>
        <p className="font-cairo text-sm mb-8" style={{ color: "rgba(160,152,136,0.6)" }}>
          أضف مقتنياتك الفاخرة أولاً
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/#products")}
          className="flex items-center gap-2 px-6 py-3 rounded-full font-cairo font-bold"
          style={{ background: "linear-gradient(135deg, #D4AF37, #B8860B)", color: "#0A0A0A", boxShadow: "0 8px 30px rgba(212,175,55,0.3)" }}
        >
          <ArrowRight className="w-4 h-4" />
          تصفح المجموعة
        </motion.button>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {showSuccess && <SuccessModal onClose={handleSuccessClose} />}
      </AnimatePresence>

      <div className="min-h-screen pt-20" style={{ background: "#0A0A0A" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
          >
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 font-cairo text-sm transition-colors duration-200 hover:text-[#D4AF37] mb-4"
              style={{ color: "rgba(160,152,136,0.6)" }}
            >
              <ChevronLeft className="w-4 h-4" />
              العودة
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(184,134,11,0.08))", border: "1px solid rgba(212,175,55,0.35)" }}>
                <Gem className="w-5 h-5" style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <h1 className="font-amiri text-3xl sm:text-4xl font-bold" style={{ color: "#F5F0E8" }}>
                  إتمام الطلب
                </h1>
                <p className="font-cairo text-xs" style={{ color: "rgba(160,152,136,0.6)" }}>
                  {totalItems} {totalItems === 1 ? "قطعة" : "قطع"} · خطوة واحدة لتصلك مقتنياتك
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-8 xl:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-6"
            >
              <div
                className="rounded-2xl p-6 sm:p-8 space-y-6"
                style={{
                  background: "rgba(14,14,14,0.95)",
                  border: "1px solid rgba(212,175,55,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div className="flex items-center gap-3 pb-2" style={{ borderBottom: "1px solid rgba(212,175,55,0.08)" }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.25)" }}>
                    <User className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                  </div>
                  <div>
                    <h2 className="font-cairo font-bold text-base" style={{ color: "#F5F0E8" }}>بيانات التوصيل</h2>
                    <p className="font-cairo text-xs" style={{ color: "rgba(160,152,136,0.5)" }}>سيتم التواصل معك على هذه البيانات</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field id="name" label="الاسم الكامل *" icon={User} placeholder="أحمد محمد العلي"
                    value={form.name} onChange={updateField("name")} error={errors.name} />
                  <Field id="phone" label="رقم الهاتف *" icon={Phone} placeholder="01xxxxxxxxx"
                    value={form.phone} onChange={updateField("phone")} error={errors.phone}
                    type="tel" maxLength={11} inputMode="numeric" />
                </div>

                <Field id="address" label="العنوان بالتفصيل *" icon={MapPin}
                  placeholder="رقم الشارع، رقم المبنى، رقم الشقة..."
                  value={form.address} onChange={updateField("address")} error={errors.address} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field id="city" label="المدينة / المحافظة *" icon={Building2} placeholder="القاهرة"
                    value={form.city} onChange={updateField("city")} error={errors.city} />
                  <Field id="landmark" label="علامة مميزة (اختياري)" icon={MapPin}
                    placeholder="بجوار... قريب من..."
                    value={form.landmark} onChange={updateField("landmark")} />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-cairo text-xs font-semibold tracking-wide" style={{ color: "rgba(160,152,136,0.8)" }}>
                    ملاحظات للتوصيل (اختياري)
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="أي تعليمات خاصة للتوصيل..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl font-cairo text-sm outline-none transition-all duration-300 resize-none text-white"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(212,175,55,0.15)",
                    }}
                  />
                </div>
              </div>

              <div
                className="rounded-2xl p-6 sm:p-8 space-y-5"
                style={{
                  background: "rgba(14,14,14,0.95)",
                  border: "1px solid rgba(212,175,55,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div className="flex items-center gap-3 pb-2" style={{ borderBottom: "1px solid rgba(212,175,55,0.08)" }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.25)" }}>
                    <CreditCard className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                  </div>
                  <div>
                    <h2 className="font-cairo font-bold text-base" style={{ color: "#F5F0E8" }}>طريقة الدفع</h2>
                    <p className="font-cairo text-xs" style={{ color: "rgba(160,152,136,0.5)" }}>اختر الطريقة الأنسب لك</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "cod" as PaymentMethod, icon: Banknote, title: "الدفع عند الاستلام", desc: "ادفع نقداً عند استلام الطلب", badge: "الأكثر اختياراً" },
                    { id: "card" as PaymentMethod, icon: CreditCard, title: "البطاقة الائتمانية", desc: "Visa / Mastercard / Meeza", badge: null },
                  ].map((method) => (
                    <motion.button
                      key={method.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPaymentMethod(method.id)}
                      className="relative flex items-start gap-4 p-5 rounded-xl text-right transition-all duration-300 w-full"
                      style={{
                        background: paymentMethod === method.id ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.02)",
                        border: `1px solid ${paymentMethod === method.id ? "rgba(212,175,55,0.45)" : "rgba(212,175,55,0.1)"}`,
                      }}
                    >
                      <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center border-2 ${paymentMethod === method.id ? "bg-[#D4AF37] border-[#D4AF37]" : "border-gold/25"}`}>
                        {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-[#0A0A0A]" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <method.icon className="w-4 h-4 text-gold" />
                          <span className="font-cairo font-bold text-sm text-white">{method.title}</span>
                        </div>
                        <p className="font-cairo text-xs text-pearl-muted/60">{method.desc}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence>
                  {paymentMethod === "card" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="pt-5 mt-2 space-y-5" style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}>
                        <Field id="cardNumber" label="رقم البطاقة *" icon={CreditCard} placeholder="xxxx xxxx xxxx xxxx" value={form.cardNumber} onChange={v => updateField("cardNumber")(formatCardNumber(v))} error={errors.cardNumber} maxLength={19} inputMode="numeric" />
                        <div className="grid grid-cols-2 gap-4">
                          <Field id="cardExpiry" label="تاريخ الانتهاء *" icon={CreditCard} placeholder="MM/YY" value={form.cardExpiry} onChange={v => updateField("cardExpiry")(formatExpiry(v))} error={errors.cardExpiry} maxLength={5} inputMode="numeric" />
                          <Field id="cardCvv" label="CVV *" icon={Lock} placeholder="***" value={form.cardCvv} onChange={v => updateField("cardCvv")(v.replace(/\D/g, "").slice(0, 4))} error={errors.cardCvv} maxLength={4} inputMode="numeric" type="password" />
                        </div>
                        <Field id="cardName" label="اسم حامل البطاقة *" icon={User} placeholder="الاسم كما يظهر على البطاقة" value={form.cardName} onChange={updateField("cardName")} error={errors.cardName} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="xl:sticky xl:top-24 space-y-4"
            >
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(14,14,14,0.97)",
                  border: "1px solid rgba(212,175,55,0.18)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #D4AF37 40%, #E8D48B 60%, transparent)" }} />
                <div className="px-6 py-5" style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
                  <h3 className="font-cairo font-bold text-sm text-white">ملخص الطلب</h3>
                </div>
                <div className="px-6 py-4 space-y-4 max-h-72 overflow-y-auto no-scrollbar">
                  {items.map((item, i) => (
                    <div key={item.id} className="flex items-center gap-4">

                      <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-gold/20">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-amiri text-sm font-bold text-white truncate">{item.name}</p>
                        <p className="font-cairo text-[10px] text-pearl-muted/50">{item.quantity} × {item.price}</p>
                      </div>
                      <span className="font-cairo font-bold text-sm text-gold">{(item.priceNumeric * item.quantity).toLocaleString("ar-EG")} ج.م</span>
                    </div>
                  ))}
                </div>
                <div className="px-6 py-5 space-y-3" style={{ borderTop: "1px solid rgba(212,175,55,0.08)" }}>
                  <div className="flex items-center justify-between text-sm text-pearl-muted/60">
                    <span>المجموع الفرعي</span>
                    <span className="text-white">{totalPrice.toLocaleString("ar-EG")} ج.م</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-green-500 font-bold">
                    <span>الشحن</span>
                    <span className="flex items-center gap-1"><Truck className="w-3 h-3" /> مجاني</span>
                  </div>
                  <div className="h-px bg-gold/10" />
                  <div className="flex items-center justify-between font-bold text-white text-lg">
                    <span>الإجمالي</span>
                    <span className="text-gold text-xl">{finalTotal.toLocaleString("ar-EG")} ج.م</span>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full py-4 rounded-xl font-cairo font-bold text-base bg-gold text-onyx flex items-center justify-center gap-2"
                  >
                    {loading ? <div className="w-5 h-5 border-2 border-onyx/30 border-t-onyx rounded-full animate-spin" /> : <><Lock className="w-4 h-4" /> تأكيد الطلب</>}
                  </motion.button>
                </div>
              </div>

              <div className="rounded-2xl p-5 space-y-3 bg-white/5 border border-gold/10">
                <span className="text-gold text-xs font-bold block mb-2">✦ مميزات الطلب ✦</span>
                <p className="text-pearl-muted/60 text-xs flex items-center gap-2"><Truck className="w-3 h-3 text-gold" /> توصيل مجاني لجميع المحافظات</p>
                <p className="text-pearl-muted/60 text-xs flex items-center gap-2"><Shield className="w-3 h-3 text-gold" /> ضمان الأصالة الموثق</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ─── Recommended Products Section (Added as requested) ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-gold/10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 space-y-3"
          >
            <span className="text-gold text-xs font-cairo tracking-widest">✦ مقتنيات مقترحة ✦</span>
            <h2 className="font-amiri text-3xl font-bold text-white">قد ترغب في اقتنائها أيضاً</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <RecommendedCard product={p} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
