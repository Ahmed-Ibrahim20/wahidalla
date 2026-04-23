"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, TrendingUp, Package, ShoppingBag,
  ArrowUpRight, BarChart3, Trophy, ArrowUp, ArrowDown,
} from "lucide-react";
import { AnalyticsService, AnalyticsSummary, AnalyticsFunnel } from "@/services/analytics.service";
import { OrderService, Order } from "@/services/order.service";
import { toast } from "sonner";

// ─── Helpers ────────────────────────────────────────────────────────────────
function fmt(n: number) {
  return new Intl.NumberFormat("ar-EG").format(Math.round(n));
}

// ─── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({
  title, value, sub, icon: Icon, up, delay = 0, loading,
}: {
  title: string; value: string; sub: string; icon: any;
  up?: boolean; delay?: number; loading: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, type: "spring", stiffness: 120 }}
      className="relative group bg-[#0f0f0f] border border-white/[0.06] rounded-2xl p-6 overflow-hidden hover:border-gold/20 transition-colors"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex justify-between items-start mb-4">
        <div className="w-11 h-11 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center">
          <Icon className="w-5 h-5 text-gold" strokeWidth={2} />
        </div>
        {up !== undefined && !loading && (
          <span className={`flex items-center gap-1 text-xs font-cairo font-bold px-2 py-1 rounded-full ${
            up ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10"
          }`}>
            {up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          <div className="h-7 w-28 bg-white/5 animate-pulse rounded-lg" />
          <div className="h-4 w-20 bg-white/5 animate-pulse rounded-lg" />
        </div>
      ) : (
        <>
          <p className="font-amiri text-2xl font-bold text-pearl mb-1">{value}</p>
          <p className="font-cairo text-xs text-pearl/40">{title}</p>
          <p className={`font-cairo text-xs font-semibold mt-2 ${up === false ? "text-red-400" : "text-emerald-400"}`}>{sub}</p>
        </>
      )}
    </motion.div>
  );
}

// ─── Funnel Bar ─────────────────────────────────────────────────────────────
function FunnelBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="font-cairo text-xs text-pearl/60">{label}</span>
        <span className="font-cairo text-xs font-bold text-pearl">{fmt(value)}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [funnel, setFunnel] = useState<AnalyticsFunnel | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        setLoading(true);
        const [sumRes, funnelRes, ordersRes] = await Promise.allSettled([
          AnalyticsService.getMonthlySummary(),
          AnalyticsService.getMonthlyFunnel(),
          OrderService.getAdminOrders(1),
        ]);

        if (sumRes.status === "fulfilled") setSummary(sumRes.value.data);
        if (funnelRes.status === "fulfilled") setFunnel(funnelRes.value.data);
        if (ordersRes.status === "fulfilled") setRecentOrders(ordersRes.value.data.slice(0, 5));
      } catch {
        toast.error("فشل تحميل بيانات لوحة التحكم");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const funnelMax = funnel?.views || 1;

  const statusBadge: Record<string, string> = {
    pending: "text-amber-400 bg-amber-400/10",
    awaiting_receipt: "text-amber-400 bg-amber-400/10",
    processing: "text-blue-400 bg-blue-400/10",
    shipping: "text-purple-400 bg-purple-400/10",
    delivered: "text-emerald-400 bg-emerald-400/10",
    completed: "text-emerald-400 bg-emerald-400/10",
    cancelled: "text-red-400 bg-red-400/10",
  };
  const statusAr: Record<string, string> = {
    pending: "قيد الانتظار", awaiting_receipt: "بانتظار الإيصال",
    processing: "جاري التجهيز", shipping: "تم الشحن",
    delivered: "تم التوصيل", completed: "مكتمل", cancelled: "ملغي",
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700" dir="rtl">

      {/* ── Page Title ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-amiri text-2xl md:text-3xl font-bold text-pearl">مركز القيادة</h1>
          <p className="font-cairo text-sm text-pearl/40 mt-1">
            {new Date().toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-cairo text-pearl/40 bg-white/5 border border-white/[0.06] px-3 py-2 rounded-xl">
          <BarChart3 className="w-4 h-4 text-gold" />
          إحصائيات الشهر الحالي
        </div>
      </div>

      {/* ── KPI Cards ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="إجمالي الإيرادات"
          value={summary ? `${fmt(summary.revenue)} ج.م` : "—"}
          sub={summary ? `صافي الربح: ${fmt(summary.net_profit)} ج.م` : "جاري التحميل..."}
          icon={DollarSign} up={summary ? summary.net_profit > 0 : undefined}
          delay={0.05} loading={loading}
        />
        <StatCard
          title="هامش الربح الإجمالي"
          value={summary ? `${summary["gross_margin_%"]}%` : "—"}
          sub={summary ? `ربح إجمالي: ${fmt(summary.gross_profit)} ج.م` : "جاري التحميل..."}
          icon={TrendingUp} up={summary ? summary["gross_margin_%"] >= 30 : undefined}
          delay={0.1} loading={loading}
        />
        <StatCard
          title="عدد الطلبات"
          value={summary ? `${summary.order_count}` : "—"}
          sub={summary ? `متوسط قيمة الطلب: ${fmt(summary.avg_order_value)} ج.م` : "جاري التحميل..."}
          icon={ShoppingBag} up={summary ? summary.order_count > 0 : undefined}
          delay={0.15} loading={loading}
        />
        <StatCard
          title="معدل التحويل"
          value={funnel && funnel.views > 0 ? `${((funnel.orders_placed / funnel.views) * 100).toFixed(1)}%` : "—"}
          sub={funnel ? `${fmt(funnel.views)} زيارة → ${fmt(funnel.orders_placed)} طلب` : "جاري التحميل..."}
          icon={Package} up={funnel ? funnel.orders_placed > 0 : undefined}
          delay={0.2} loading={loading}
        />
      </div>

      {/* ── Main Grid ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ── Recent Orders ── */}
        <div className="xl:col-span-2 bg-[#0f0f0f] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
            <h3 className="font-amiri text-lg font-bold text-pearl">أحدث الطلبات</h3>
            <a href="/admin/orders" className="flex items-center gap-1 text-xs font-cairo font-bold text-gold hover:text-gold-light transition-colors">
              عرض الكل <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="px-6 py-4 flex justify-between">
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-white/5 animate-pulse rounded" />
                    <div className="h-3 w-24 bg-white/5 animate-pulse rounded" />
                  </div>
                  <div className="h-6 w-20 bg-white/5 animate-pulse rounded-full" />
                </div>
              ))
            ) : recentOrders.length === 0 ? (
              <p className="text-center text-pearl/30 font-cairo text-sm py-10">لا توجد طلبات بعد</p>
            ) : (
              recentOrders.map((order) => (
                <div key={order.uuid} className="px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                  <div>
                    <p className="font-cairo text-sm font-bold text-pearl">
                      #{order.order_number || order.uuid.split("-")[0].toUpperCase()}
                    </p>
                    <p className="font-cairo text-xs text-pearl/40 mt-0.5">{order.customer_name}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-cairo text-sm font-bold text-gold">
                      {fmt(Number(order.total_amount))} ج.م
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-cairo font-bold ${statusBadge[order.status] || "text-pearl/40 bg-white/5"}`}>
                      {statusAr[order.status] || order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── Sales Funnel ── */}
        <div className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-amiri text-lg font-bold text-pearl">قمع المبيعات</h3>
            <p className="font-cairo text-xs text-pearl/40 mt-1">رحلة العميل هذا الشهر</p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="h-3 w-24 bg-white/5 animate-pulse rounded" />
                  <div className="h-1.5 bg-white/5 animate-pulse rounded-full" />
                </div>
              ))}
            </div>
          ) : funnel ? (
            <div className="space-y-5">
              <FunnelBar label="زيارات المنتجات" value={funnel.views} max={funnelMax} color="bg-gold/60" />
              <FunnelBar label="إضافة للسلة" value={funnel.add_to_cart} max={funnelMax} color="bg-amber-500/70" />
              <FunnelBar label="بدء الدفع" value={funnel.checkout_initiated} max={funnelMax} color="bg-orange-500/70" />
              <FunnelBar label="طلبات مكتملة" value={funnel.orders_placed} max={funnelMax} color="bg-emerald-500/80" />
            </div>
          ) : (
            <p className="text-center text-pearl/30 font-cairo text-sm">لا توجد بيانات</p>
          )}

          {/* ── Top Products ── */}
          {!loading && summary?.top_products && summary.top_products.length > 0 && (
            <div className="border-t border-white/[0.06] pt-5">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-4 h-4 text-gold" />
                <h4 className="font-cairo text-sm font-bold text-pearl">أكثر المنتجات مبيعاً</h4>
              </div>
              <div className="space-y-3">
                {summary.top_products.slice(0, 3).map((p, i) => (
                  <div key={p.uuid} className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      i === 0 ? "bg-gold text-onyx" : i === 1 ? "bg-pearl/10 text-pearl/60" : "bg-white/5 text-pearl/40"
                    }`}>
                      {i + 1}
                    </span>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-cairo text-xs font-bold text-pearl truncate">{p.name_ar}</p>
                      <p className="font-cairo text-[10px] text-pearl/40">{p.units_sold} وحدة</p>
                    </div>
                    <span className="font-cairo text-xs font-bold text-gold shrink-0">{fmt(p.revenue)} ج.م</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
