"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, LogIn, UserPlus, Eye, EyeOff, User } from "lucide-react";
import { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-onyx-medium border border-gold/20 rounded-3xl overflow-hidden shadow-2xl shadow-gold/5"
          >
            {/* Design Element */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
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

              {/* Social Login */}
              <button 
                className="w-full py-3 px-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-3 text-pearl/80 font-cairo text-sm hover:bg-white/10 hover:border-gold/30 transition-all mb-6 group"
              >
                <svg className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {mode === "login" ? "سجل دخولك عبر جوجل" : "اشترك عبر جوجل"}
              </button>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gold/10"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-onyx-medium px-2 text-pearl/20 font-cairo">أو عبر البريد</span>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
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
                          placeholder="الاسم الثلاثي"
                          className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-4 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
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
                      placeholder="example@mail.com"
                      className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-4 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gold/60 text-xs font-cairo mb-2 mr-1">كلمة المرور</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full bg-onyx border border-gold/10 rounded-2xl py-3 pr-12 pl-12 text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 transition-all font-cairo"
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
                    <button className="text-gold/40 text-[10px] font-cairo hover:text-gold transition-colors">
                      نسيت كلمة المرور؟
                    </button>
                  </div>
                )}

                <button className="w-full py-4 rounded-2xl bg-gold text-onyx font-cairo font-bold hover:bg-gold-light transition-all shadow-lg shadow-gold/10 mt-6 flex items-center justify-center gap-2">
                  {mode === "login" ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  {mode === "login" ? "سجل الدخول" : "إنشاء حساب"}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-gold/10 text-center">
                <p className="text-pearl/40 text-sm font-cairo">
                  {mode === "login" ? "ليس لديك حساب؟" : "هل لديك حساب بالفعل؟"}
                  <button
                    onClick={() => {
                      setMode(mode === "login" ? "register" : "login");
                      setShowPassword(false);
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
