"use client";

import { Bell, Search, Menu, Settings } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

const routeNames: Record<string, string> = {
  "/admin": "مركز القيادة",
  "/admin/orders": "الطلبات والمبيعات",
  "/admin/inventory": "المخزون والمنتجات",
  "/admin/verifications": "المراجعات المالية",
  "/admin/crm": "إدارة العملاء",
  "/admin/settings": "إعدادات النظام",
};

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { user } = useAuth();
  const pathname = usePathname();
  const currentPage = routeNames[pathname || ""] || "لوحة التحكم";

  return (
    <header className="sticky top-0 z-30 h-20 px-6 lg:px-10 flex items-center justify-between backdrop-blur-xl bg-onyx/60 border-b border-gold/10">
      
      {/* Right Side (Title & Mobile Menu) */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -mr-2 text-pearl/70 hover:text-gold transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="font-amiri text-xl lg:text-2xl font-bold text-pearl drop-shadow-[0_2px_10px_rgba(212,175,55,0.2)]">
            {currentPage}
          </h2>
          <p className="font-cairo text-xs text-pearl/40 hidden sm:block">إدارة منصة وحد الله الفاخرة</p>
        </div>
      </div>

      {/* Left Side (Search, Notifications, Profile) */}
      <div className="flex items-center gap-4 lg:gap-6">
        
        {/* Search Bar (Desktop Only) */}
        <div className="hidden md:flex items-center relative">
          <Search className="w-4 h-4 absolute right-4 text-gold/40" />
          <input
            type="text"
            placeholder="ابحث عن طلب، عميل..."
            className="w-56 bg-onyx-light border border-gold/10 rounded-full py-2 pr-10 pl-4 text-sm text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/40 transition-all font-cairo"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-full bg-onyx-light border border-gold/10 text-pearl/70 hover:text-gold hover:border-gold/30 transition-all group">
          <Bell className="w-5 h-5 group-hover:animate-swing" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-crimson rounded-full border-2 border-onyx pulse-gold" />
        </button>

        <div className="w-px h-8 bg-gold/10 hidden sm:block" />

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="hidden sm:block text-left">
            <p className="font-cairo text-sm font-bold text-pearl group-hover:text-gold transition-colors">
              {user?.name || "المدير العام"}
            </p>
            <p className="font-cairo text-xs text-pearl/40">{user?.role === 'admin' ? 'Admin' : 'Manager'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center shadow-lg group-hover:shadow-gold/20 transition-all">
            <Settings className="w-5 h-5 text-gold" />
          </div>
        </div>

      </div>
    </header>
  );
}
