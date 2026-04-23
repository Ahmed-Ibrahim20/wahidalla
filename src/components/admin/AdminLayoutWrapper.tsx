"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, LogOut } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";

// ─── Import useAuth with explicit extension path to avoid TS module resolution issues ──
import { useAuth } from "../../hooks/useAuth";
import { adminNavigation } from "@/components/admin/NavigationConfig";

// ─── Sidebar Content ────────────────────────────────────────────────────────
function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Brand ─────────────────────────────────────────────────────── */}
      <div className="h-[68px] shrink-0 px-5 border-b border-white/[0.06] flex items-center">
        <Link href="/admin" onClick={onLinkClick} className="flex items-center gap-3 group w-full">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-gold/80 to-[#B8860B] flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_16px_rgba(212,175,55,0.2)] group-hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-shadow duration-500">
            <div className="absolute inset-[1px] rounded-[10px] bg-onyx flex items-center justify-center">
              <span className="font-amiri text-gold font-bold text-lg group-hover:scale-110 transition-transform duration-500">و</span>
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-amiri text-[18px] font-bold text-pearl tracking-widest">وحد الله</span>
            <span className="font-cairo text-[9px] text-gold/40 uppercase tracking-[0.25em]">Command Center</span>
          </div>
        </Link>
      </div>

      {/* ── Nav Links ─────────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-5 custom-scrollbar">
        {adminNavigation.map((section, idx) => (
          <div key={idx}>
            <p className="font-cairo text-[9px] font-bold text-white/20 uppercase tracking-[0.25em] mb-2 px-3">
              {section.section}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin" && pathname?.startsWith(`${item.href}/`));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onLinkClick}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-gold/[0.08] text-gold"
                        : "text-white/40 hover:text-white/80 hover:bg-white/[0.04]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-gold rounded-l-full shadow-[0_0_8px_rgba(212,175,55,0.9)]" />
                    )}
                    <Icon
                      className="w-4 h-4 shrink-0 transition-colors"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    <span className="font-cairo text-[13px] font-medium tracking-wide">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ── User Footer ───────────────────────────────────────────────── */}
      <div className="shrink-0 px-3 py-4 border-t border-white/[0.06] space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
            <span className="font-cairo font-bold text-gold text-[13px]">
              {user?.name?.charAt(0) ?? "م"}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-cairo text-[13px] font-bold text-pearl truncate">
              {user?.name ?? "المدير العام"}
            </p>
            <p className="font-cairo text-[9px] text-gold/40 uppercase tracking-wider">
              {user?.role ?? "ADMIN"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/[0.07] border border-red-500/[0.15] text-red-400 font-cairo text-xs font-bold hover:bg-red-500 hover:border-red-500 hover:text-white transition-all duration-200"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
          تسجيل الخروج
        </button>
      </div>

    </div>
  );
}

// ─── Admin Layout Wrapper ───────────────────────────────────────────────────
export default function AdminLayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    // The outer wrapper is the full-height flex container
    <div className="flex h-screen overflow-hidden bg-onyx" dir="rtl">

      {/* ══ DESKTOP SIDEBAR ══════════════════════════════════════════════
          - fixed on the right (RTL), full height, never scrolls with content
          - hidden below md breakpoint                                      */}
      <aside className="hidden md:flex w-60 flex-col h-screen bg-[#0d0d0d] border-l border-white/[0.06] shrink-0 z-30">
        <SidebarContent />
      </aside>

      {/* ══ MOBILE DRAWER ════════════════════════════════════════════════
          - only mounted when open, slides from right (RTL layout)         */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 h-full w-60 bg-[#0d0d0d] border-l border-white/[0.06] z-50 flex flex-col md:hidden shadow-[-20px_0_48px_rgba(0,0,0,0.5)]"
            >
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 left-4 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-gold hover:border-gold/30 transition-all"
              >
                <X className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
              <SidebarContent onLinkClick={() => setIsMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ══ MAIN CONTENT AREA ════════════════════════════════════════════
          - takes remaining space, scrollable independently of sidebar     */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Sticky top header */}
        <AdminHeader onMenuClick={() => setIsMobileOpen(true)} />

        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-5 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

    </div>
  );
}
