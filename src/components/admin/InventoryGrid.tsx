"use client";

import { Edit, Trash2, Plus, Image as ImageIcon, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductService, Product } from "@/services/product.service";
import { toast } from "sonner"; // Using sonner for toasts as seen in package.json
import ProductModal from "./ProductModal";

export default function InventoryGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchProducts = async (currentPage: number) => {
    try {
      setLoading(true);
      const res = await ProductService.getAdminProducts(currentPage);
      // Depending on Laravel Resource format, data might be nested inside "data" twice or just once
      // Resource::collection returns { data: [...] }
      setProducts(res.data);
      if (res.meta) {
        setTotalPages(res.meta.last_page);
        setTotalItems(res.meta.total);
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء جلب المنتجات");
    } finally {
      setLoading(false);
    }
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const handleDelete = async (uuid: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    try {
      await ProductService.deleteProduct(uuid);
      toast.success("تم الحذف بنجاح");
      fetchProducts(page);
    } catch (error: any) {
      toast.error("فشل الحذف");
    }
  };

  return (
    <>
      <div className="bg-onyx-medium/80 backdrop-blur-md border border-gold/10 rounded-3xl overflow-hidden shadow-xl shadow-black/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Toolbar */}
        <div className="p-6 border-b border-gold/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-amiri text-xl font-bold text-pearl">قائمة المنتجات ({totalItems})</h3>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gold text-onyx font-bold rounded-xl text-sm font-cairo hover:bg-gold-light transition-colors shadow-lg shadow-gold/10"
            >
              <Plus className="w-4 h-4" />
              إضافة منتج جديد
            </button>
          </div>
        </div>

      {/* Table */}
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-right font-cairo min-w-[800px]">
          <thead>
            <tr className="bg-onyx-light/50 border-b border-gold/10">
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">المنتج</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">التصنيف</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">السعر الأساسي</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">المخزون</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal">الحالة</th>
              <th className="py-4 px-6 text-gold/60 text-sm font-normal w-24"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/5">
            {loading ? (
              // Loading Skeleton
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="py-4 px-6">
                    <div className="h-12 w-full bg-white/5 animate-pulse rounded-xl" />
                  </td>
                </tr>
              ))
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-pearl/40 font-cairo">
                  لا توجد منتجات مضافة بعد
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.uuid} className="hover:bg-white/5 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-onyx-light border border-gold/20 flex items-center justify-center overflow-hidden relative">
                        {product.primary_media && product.primary_media.length > 0 ? (
                          <img src={product.primary_media[0].url} alt={product.name_ar} className="object-cover w-full h-full" />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-gold/30" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-pearl group-hover:text-gold transition-colors">{product.name_ar}</p>
                        <p className="text-xs text-pearl/40 uppercase tracking-widest">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-pearl/80">{product.category?.name_ar || 'بدون تصنيف'}</td>
                  <td className="py-4 px-6 text-gold font-bold">EGP {product.base_price}</td>
                  <td className="py-4 px-6 text-pearl/80">{product.stock_qty} قطع</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      product.stock_qty > 1 && product.is_active ? "bg-green-500/10 text-green-400 border-green-500/20" :
                      product.stock_qty === 1 && product.is_active ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}>
                      {!product.is_active ? 'غير نشط' : product.stock_qty > 0 ? 'متوفر' : 'نفذت الكمية'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-onyx border border-gold/20 rounded-lg text-pearl/60 hover:text-gold hover:border-gold/50 transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.uuid)}
                        className="p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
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

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => fetchProducts(page)}
      />
    </>
  );
}
