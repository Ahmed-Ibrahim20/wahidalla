"use client";

import { Eye, Edit, Filter, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { OrderService, Order } from "@/services/order.service";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  awaiting_receipt: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  processing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  shipping: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-400 border-green-500/20",
  completed: "bg-green-500/10 text-green-400 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
  refunded: "bg-red-500/10 text-red-400 border-red-500/20",
};

const statusTranslations: Record<string, string> = {
  pending: "قيد الانتظار",
  awaiting_receipt: "بانتظار الإيصال",
  processing: "جاري التجهيز",
  shipping: "تم الشحن",
  delivered: "تم التوصيل",
  completed: "مكتمل",
  cancelled: "ملغي",
  refunded: "مسترجع",
};

export default function OrdersGrid() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchOrders = async (currentPage: number) => {
    try {
      setLoading(true);
      const res = await OrderService.getAdminOrders(currentPage);
      setOrders(res.data);
      if (res.meta) {
        setTotalPages(res.meta.last_page);
        setTotalItems(res.meta.total);
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء جلب الطلبات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(page);
  }, [page]);

  return (
    <div className="bg-onyx-medium/80 backdrop-blur-md border border-gold/10 rounded-3xl overflow-hidden shadow-xl shadow-black/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Toolbar */}
      <div className="p-6 border-b border-gold/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="font-amiri text-xl font-bold text-pearl">سجل الطلبات ({totalItems})</h3>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-onyx border border-gold/20 text-pearl/70 rounded-xl text-sm font-cairo hover:bg-gold/10 hover:text-gold transition-colors">
            <Filter className="w-4 h-4" />
            فلترة
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gold/10 text-gold border border-gold/20 font-bold rounded-xl text-sm font-cairo hover:bg-gold hover:text-onyx transition-all shadow-lg shadow-gold/5">
            <Download className="w-4 h-4" />
            تصدير PDF
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-right font-cairo min-w-[800px]">
          <thead>
            <tr className="bg-onyx-light/50 border-b border-gold/10">
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">رقم الطلب</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">العميل</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">التاريخ</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">الإجمالي</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">طريقة الدفع</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">الحالة</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal w-24">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/5">
            {loading ? (
              // Loading Skeleton
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="py-4 px-6">
                    <div className="h-10 w-full bg-white/5 animate-pulse rounded-xl" />
                  </td>
                </tr>
              ))
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-pearl/40 font-cairo">
                  لا توجد طلبات بعد
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.uuid} className="hover:bg-white/5 transition-colors group">
                  <td className="py-4 px-6">
                    <span className="font-bold text-pearl group-hover:text-gold transition-colors">#{order.order_number || order.uuid.split('-')[0]}</span>
                  </td>
                  <td className="py-4 px-6 text-pearl/80 font-bold flex flex-col">
                    <span>{order.customer_name}</span>
                    <span className="text-xs text-pearl/40 font-normal">{order.customer_phone}</span>
                  </td>
                  <td className="py-4 px-6 text-pearl/50 text-sm">
                    {new Date(order.created_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="py-4 px-6 text-gold font-bold">EGP {order.total_amount}</td>
                  <td className="py-4 px-6 text-pearl/60 text-sm">{order.payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'دفع عند الاستلام'}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[order.status] || statusColors.pending}`}>
                      {statusTranslations[order.status] || order.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-onyx border border-gold/20 rounded-lg text-pearl/60 hover:text-gold hover:border-gold/50 transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      {!loading && totalPages > 1 && (
        <div className="p-4 border-t border-gold/10 flex justify-between items-center text-sm font-cairo text-pearl/50">
          <span>الصفحة {page} من {totalPages}</span>
          <div className="flex gap-2">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 bg-onyx border border-gold/10 rounded-lg hover:border-gold/30 transition-colors disabled:opacity-50"
            >
              السابق
            </button>
            <button 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 bg-onyx border border-gold/10 rounded-lg hover:border-gold/30 transition-colors disabled:opacity-50"
            >
              التالي
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
