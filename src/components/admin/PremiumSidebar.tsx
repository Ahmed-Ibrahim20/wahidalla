"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavigation } from "./NavigationConfig";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function PremiumSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <aside className="w-72 h-screen bg-onyx-medium/80 backdrop-blur-3xl border-l border-gold/10 flex flex-col justify-between overflow-y-auto custom-scrollbar sticky top-0">
      
      {/* Brand Header */}
      <div className="h-24 px-8 border-b border-gold/5 flex items-center shrink-0">
        <Link href="/admin" className="flex items-center gap-4 group w-full">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/80 to-[#B8860B] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500 overflow-hidden">
            <div className="absolute inset-[1px] rounded-2xl bg-onyx flex items-center justify-center">
              <span className="font-amiri text-gold font-bold text-2xl group-hover:scale-110 transition-transform duration-500">و</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-amiri text-2xl font-bold text-pearl tracking-widest leading-none mb-1">وحد الله</span>
            <span className="font-inter text-[10px] text-gold/60 uppercase tracking-[0.2em] font-medium">Command Center</span>
          </div>
        </Link>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 py-8 px-6 space-y-8">
        {adminNavigation.map((section, idx) => (
          <div key={idx} className="flex flex-col">
            <h4 className="font-cairo text-[11px] font-bold text-pearl/30 uppercase tracking-widest mb-3 px-2">
              {section.section}
            </h4>
            <div className="space-y-1.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (pathname?.startsWith(`${item.href}/`) && item.href !== "/admin");
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden"
                  >
                    {/* Cinematic Active Highlight */}
                    {isActive && (
                      <>
                        <motion.div 
                          layoutId="activeGlow"
                          className="absolute inset-0 bg-gradient-to-r from-gold/15 to-transparent rounded-xl"
                        />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-gold rounded-l-full shadow-[0_0_12px_rgba(212,175,55,1)]" />
                      </>
                    )}

                    {/* Hover State Background */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

                    {/* Content (Perfectly aligned with Flexbox) */}
                    <div className="relative z-10 flex items-center gap-4 w-full">
                      <Icon className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                        isActive 
                          ? "text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" 
                          : "text-pearl/50 group-hover:text-pearl/90 group-hover:scale-110"
                      }`} strokeWidth={isActive ? 2.5 : 2} />
                      
                      <span className={`font-cairo text-[15px] font-semibold transition-all duration-300 ${
                        isActive 
                          ? "text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]" 
                          : "text-pearl/60 group-hover:text-pearl/90"
                      }`}>
                        {item.name}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User Profile & Actions */}
      <div className="p-6 border-t border-gold/5 shrink-0">
        <div className="flex items-center gap-4 mb-6 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-onyx-light to-onyx border border-gold/20 flex items-center justify-center shadow-inner">
            <span className="font-cairo font-bold text-gold">{user?.name?.charAt(0) || "م"}</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-cairo text-sm font-bold text-pearl truncate">{user?.name || "المدير العام"}</p>
            <p className="font-inter text-xs text-gold/50 truncate uppercase tracking-wider">{user?.role || "ADMIN"}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="relative w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-onyx-light border border-red-500/10 text-red-400 font-cairo text-sm font-bold hover:bg-red-500 hover:border-red-500 hover:text-white transition-all duration-300 group overflow-hidden shadow-lg"
        >
          <div className="absolute inset-0 bg-red-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <LogOut className="w-4 h-4 shrink-0 relative z-10 group-hover:-translate-x-1 transition-transform" strokeWidth={2.5} />
          <span className="relative z-10">تسجيل الخروج</span>
        </button>
      </div>

    </aside>
  );
}
