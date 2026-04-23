"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle, XCircle, Clock, Eye, RefreshCw,
  AlertTriangle, FileImage, ArrowUpRight
} from "lucide-react";
import { VerificationService } from "@/services/verification.service";
import { Order } from "@/services/order.service";
import { toast } from "sonner";

function fmt(n: string | number) {
  return new Intl.NumberFormat("ar-EG").format(Math.round(Number(n)));
}

export default function VerificationsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);
  const [actioning, setActioning] = useState<string | null>(null);

  const fetchPending = async () => {
    try {
      setLoading(true);
      const res = await VerificationService.getPendingReceipts();
      setOrders(res.data);
    } catch {
      toast.error("فشل تحميل الطلبات المعلقة");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleVerify = async (order: Order) => {
    setActioning(order.uuid);
    try {
      await VerificationService.verifyReceipt(order.uuid);
      toast.success(`✅ تم تأكيد الطلب #${order.order_number} وإحالته للتجهيز`);
      setSelected(null);
      fetchPending();
    } catch {
      toast.error("فشل التأكيد، حاول مرة أخرى");
    } finally {
      setActioning(null);
    }
  };

  const handleReject = async (order: Order) => {
    if (!confirm(`هل أنت متأكد من رفض الطلب #${order.order_number}؟`)) return;
    setActioning(order.uuid);
    try {
      await VerificationService.rejectOrder(order.uuid);
      toast.success(`تم رفض الطلب #${order.order_number}`);
      setSelected(null);
      fetchPending();
    } catch {
      toast.error("فشل الرفض، حاول مرة أخرى");
    } finally {
      setActioning(null);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-amiri text-2xl md:text-3xl font-bold text-pearl">المراجعات المالية</h1>
          <p className="font-cairo text-sm text-pearl/40 mt-1">تأكيد إيصالات التحويل البنكي</p>
        </div>
        <button
          onClick={fetchPending}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0f0f0f] border border-white/[0.06] rounded-xl text-pearl/60 text-sm font-cairo hover:text-gold hover:border-gold/30 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          تحديث
        </button>
      </div>

      {/* ── Alert Banner ─────────────────────────────────────────── */}
      {!loading && orders.length > 0 && (
        <div className="flex items-center gap-3 bg-amber-500/8 border border-amber-500/20 rounded-2xl px-5 py-4">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="font-cairo text-sm text-amber-300">
            يوجد <strong>{orders.length}</strong> طلب بانتظار التحقق من الإيصال البنكي
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* ── Orders List ──────────────────────────────────────────── */}
        <div className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-white/[0.06] flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400" />
            <h3 className="font-amiri text-lg font-bold text-pearl">طلبات بانتظار التأكيد</h3>
            {!loading && (
              <span className="mr-auto font-cairo text-xs px-2.5 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 font-bold">
                {orders.length} طلب
              </span>
            )}
          </div>

          <div className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto custom-scrollbar">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="px-6 py-4">
                  <div className="space-y-2">
                    <div className="h-4 w-40 bg-white/5 animate-pulse rounded" />
                    <div className="h-3 w-28 bg-white/5 animate-pulse rounded" />
                  </div>
                </div>
              ))
            ) : orders.length === 0 ? (
              <div className="py-16 text-center">
                <CheckCircle className="w-10 h-10 text-emerald-400/40 mx-auto mb-3" />
                <p className="font-cairo text-sm text-pearl/30">لا توجد طلبات معلقة 🎉</p>
                <p className="font-cairo text-xs text-pearl/20 mt-1">كل الطلبات تمت مراجعتها</p>
              </div>
            ) : (
              orders.map((order) => (
                <motion.button
                  key={order.uuid}
                  onClick={() => setSelected(order)}
                  className={`w-full text-right px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group ${
                    selected?.uuid === order.uuid ? "bg-gold/5 border-r-2 border-gold" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-cairo font-bold text-pearl text-sm">
                        #{order.order_number || order.uuid.split("-")[0].toUpperCase()}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    </div>
                    <p className="font-cairo text-xs text-pearl/50">{order.customer_name}</p>
                    <p className="font-cairo text-xs text-pearl/30 mt-0.5" dir="ltr">{order.customer_phone}</p>
                  </div>
                  <div className="text-left flex flex-col items-end gap-2">
                    <span className="font-cairo font-bold text-gold text-sm">{fmt(order.total_amount)} ج.م</span>
                    <ArrowUpRight className="w-4 h-4 text-pearl/20 group-hover:text-gold transition-colors" />
                  </div>
                </motion.button>
              ))
            )}
          </div>
        </div>

        {/* ── Receipt Viewer Panel ─────────────────────────────────── */}
        <div className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-white/[0.06] flex items-center gap-3">
            <FileImage className="w-5 h-5 text-gold" />
            <h3 className="font-amiri text-lg font-bold text-pearl">تفاصيل الطلب والإيصال</h3>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {!selected ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <Eye className="w-10 h-10 text-pearl/15 mb-4" />
                  <p className="font-cairo text-sm text-pearl/30">اختر طلباً من القائمة لعرض تفاصيله</p>
                </motion.div>
              ) : (
                <motion.div
                  key={selected.uuid}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-5"
                >
                  {/* Order Details */}
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 space-y-3">
                    {[
                      { label: "رقم الطلب", value: `#${selected.order_number || selected.uuid.split("-")[0]}` },
                      { label: "اسم العميل", value: selected.customer_name },
                      { label: "رقم الهاتف", value: selected.customer_phone, ltr: true },
                      { label: "المبلغ الكلي", value: `${fmt(selected.total_amount)} ج.م`, gold: true },
                      { label: "طريقة الدفع", value: "تحويل بنكي" },
                    ].map(({ label, value, ltr, gold }) => (
                      <div key={label} className="flex justify-between items-center">
                        <span className="font-cairo text-xs text-pearl/40">{label}</span>
                        <span className={`font-cairo text-sm font-bold ${gold ? "text-gold" : "text-pearl"}`} dir={ltr ? "ltr" : undefined}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Receipt Image Placeholder */}
                  <div className="bg-white/[0.02] border border-dashed border-gold/20 rounded-xl h-48 flex flex-col items-center justify-center gap-2">
                    <FileImage className="w-8 h-8 text-gold/30" />
                    <p className="font-cairo text-sm text-pearl/30">صورة الإيصال البنكي</p>
                    <p className="font-cairo text-xs text-pearl/20">سيتم عرضها هنا حين يرفعها العميل</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleVerify(selected)}
                      disabled={!!actioning}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-cairo font-bold text-sm hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all disabled:opacity-50"
                    >
                      <CheckCircle className="w-4 h-4" />
                      {actioning === selected.uuid ? "جاري..." : "تأكيد ومتابعة"}
                    </button>
                    <button
                      onClick={() => handleReject(selected)}
                      disabled={!!actioning}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-cairo font-bold text-sm hover:bg-red-500 hover:text-white hover:border-red-500 transition-all disabled:opacity-50"
                    >
                      <XCircle className="w-4 h-4" />
                      رفض الطلب
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
