"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, LogIn, UserPlus, Eye, EyeOff, User, Phone } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  
  const { login, register, isLoading: loading, error, clearError, user } = useAuth();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      if (mode === "login") {
        await login({ email, password });
      } else {
        await register({ name, email, phone, password });
      }

      // Clear form and close modal
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      onClose();
      
      // Optionally redirect based on role (using window.location to force reload if needed, or router)
      const currentUser = useAuth.getState().user;
      if (currentUser && (currentUser.role === 'admin' || currentUser.role === 'manager')) {
        window.location.href = '/admin';
      } else {
        window.location.reload();
      }

    } catch (err: any) {
      // Error is handled by Zustand store, no extra action needed here
      console.error("Auth failed:", err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-onyx-medium border border-gold/20 rounded-3xl overflow-hidden shadow-2xl shadow-gold/5"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="font-amiri text-2xl font-bold text-pearl mb-1">
                    {mode === "login" ? "مرحباً بعودتك" : "انضم لمقتنينا"}
                  </h2>
                  <p className="text-pearl/40 text-sm font-cairo">
                    {mode === "login" ? "سجل دخول لمتابعة مقتنياتك الفريدة" : "ابدأ رحلتك في عالم السبح النادرة"}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 text-pearl/50 hover:text-gold hover:bg-white/10 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-cairo font-bold">
                  {error}
                </div>
              )}

              <form className="space-y-4" onSubmit={handleAuth}>
                {mode === "register" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-gold/60 text-xs font-cairo mb-2 mr-1">الاسم الكامل</label>
                      <div className="relative">
                        <User className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="الاسم الثلاثي"
                          className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-4 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gold/60 text-xs font-cairo mb-2 mr-1">رقم الهاتف</label>
                      <div className="relative">
                        <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="01xxxxxxxxx"
                          className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-4 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
                          dir="ltr"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label className="block text-gold/60 text-xs font-cairo mb-2 mr-1">البريد الإلكتروني</label>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@mail.com"
                      className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-4 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gold/60 text-xs font-cairo mb-2 mr-1">كلمة المرور</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-12 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-pearl/20 hover:text-gold transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button type="button" className="text-gold/40 text-[10px] font-cairo hover:text-gold transition-colors">
                      نسيت كلمة المرور؟
                    </button>
                  </div>
                )}

                <button 
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-gold text-onyx font-cairo font-bold hover:bg-gold-light transition-all shadow-lg shadow-gold/10 mt-6 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-onyx/30 border-t-onyx rounded-full animate-spin" />
                  ) : (
                    <>
                      {mode === "login" ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                      {mode === "login" ? "سجل الدخول" : "إنشاء حساب"}
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-gold/10 text-center">
                <p className="text-pearl/40 text-sm font-cairo">
                  {mode === "login" ? "ليس لديك حساب؟" : "هل لديك حساب بالفعل؟"}
                  <button
                    type="button"
                    onClick={() => {
                      setMode(mode === "login" ? "register" : "login");
                      setShowPassword(false);
                      clearError();
                    }}
                    className="text-gold font-bold mr-2 hover:underline"
                  >
                    {mode === "login" ? "أنشئ حساباً الآن" : "سجل دخولك"}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
