"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, ShoppingCart, MessageCircle, Clock, Search } from "lucide-react";
import { CRMService, AbandonedCart } from "@/services/crm.service";
import { toast } from "sonner";

function timeSince(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(h / 24);
  if (d > 0) return `منذ ${d} يوم`;
  if (h > 0) return `منذ ${h} ساعة`;
  return "منذ قليل";
}

export default function CRMGrid() {
  const [carts, setCarts] = useState<AbandonedCart[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    CRMService.getAbandonedCarts()
      .then((res) => setCarts(res.data))
      .catch(() => toast.error("فشل تحميل بيانات العملاء"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = carts.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.customer_name?.toLowerCase().includes(q) ||
      c.product_name?.toLowerCase().includes(q) ||
      c.customer_email?.toLowerCase().includes(q)
    );
  });

  const handleWhatsApp = (cart: AbandonedCart) => {
    const name = cart.customer_name || "عزيزي العميل";
    const product = cart.product_name;
    const msg = `السلام عليكم ${name}، لاحظنا اهتمامك بـ "${product}" في متجر وحد الله. هل تحتاج مساعدة لإتمام طلبك؟ 🌟`;
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-amiri text-2xl md:text-3xl font-bold text-pearl">إدارة العملاء</h1>
          <p className="font-cairo text-sm text-pearl/40 mt-1">السلال المهجورة والعملاء المحتملين</p>
        </div>
        <div className="flex items-center gap-2 bg-[#0f0f0f] border border-white/[0.06] rounded-xl px-4 py-2.5 w-full sm:w-72">
          <Search className="w-4 h-4 text-pearl/30 shrink-0" />
          <input
            type="text"
            placeholder="ابحث بالاسم أو المنتج..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-pearl placeholder:text-pearl/30 font-cairo w-full outline-none"
          />
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "إجمالي السلال", value: carts.length, icon: ShoppingCart },
          { label: "عملاء مسجلين", value: carts.filter(c => c.user_id).length, icon: Users },
          { label: "زوار مجهولون", value: carts.filter(c => !c.user_id).length, icon: Clock },
        ].map(({ label, value, icon: Icon }, i) => (
          <div key={i} className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-gold" strokeWidth={2} />
            </div>
            <div>
              {loading ? (
                <div className="h-5 w-12 bg-white/5 animate-pulse rounded" />
              ) : (
                <p className="font-amiri text-xl font-bold text-pearl">{value}</p>
              )}
              <p className="font-cairo text-[10px] text-pearl/40">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-white/[0.06] flex items-center justify-between">
          <h3 className="font-amiri text-lg font-bold text-pearl">السلال المهجورة</h3>
          <span className="font-cairo text-xs text-pearl/40">
            {loading ? "..." : `${filtered.length} عميل`}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right font-cairo min-w-[700px]">
            <thead>
              <tr className="border-b border-white/[0.04]">
                <th className="py-3 px-6 text-pearl/30 text-xs font-medium">العميل</th>
                <th className="py-3 px-6 text-pearl/30 text-xs font-medium">المنتج المهجور</th>
                <th className="py-3 px-6 text-pearl/30 text-xs font-medium">المصدر</th>
                <th className="py-3 px-6 text-pearl/30 text-xs font-medium">آخر نشاط</th>
                <th className="py-3 px-6 text-pearl/30 text-xs font-medium w-32">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={5} className="px-6 py-4">
                      <div className="h-10 w-full bg-white/5 animate-pulse rounded-xl" />
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-14 text-center text-pearl/30 text-sm">
                    لا توجد سلال مهجورة 🎉
                  </td>
                </tr>
              ) : (
                filtered.map((cart, i) => (
                  <motion.tr
                    key={`${cart.session_id}-${cart.product_uuid}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                          <span className="font-cairo font-bold text-gold text-xs">
                            {cart.customer_name?.charAt(0) || "؟"}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-pearl text-sm">{cart.customer_name || "زائر مجهول"}</p>
                          {cart.customer_email && (
                            <p className="text-[10px] text-pearl/40" dir="ltr">{cart.customer_email}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-pearl/80">{cart.product_name}</p>
                    </td>
                    <td className="py-4 px-6">
                      {cart.utm_source ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {cart.utm_source}
                        </span>
                      ) : (
                        <span className="text-pearl/30 text-xs">مباشر</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-pearl/40 text-xs">
                      {timeSince(cart.last_activity)}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleWhatsApp(cart)}
                        className="flex items-center gap-1.5 px-3 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-xs font-bold hover:bg-green-500 hover:text-white hover:border-green-500 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        واتساب
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
