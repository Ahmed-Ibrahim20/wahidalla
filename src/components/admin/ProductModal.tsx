"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";
import { ProductService, Category, ProductFormData } from "@/services/product.service";
import { toast } from "sonner";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProductModal({ isOpen, onClose, onSuccess }: ProductModalProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<ProductFormData>({
    name_ar: "",
    name_en: "",
    slug: "",
    sku: "",
    category_id: 0,
    base_price: 0,
    cost_price: 0,
    stock_qty: 0,
    is_active: true,
    is_limited_edition: false,
  });

  useEffect(() => {
    if (isOpen) {
      ProductService.getCategories()
        .then((res) => {
          setCategories(res.data);
          if (res.data.length > 0 && formData.category_id === 0) {
            setFormData(prev => ({ ...prev, category_id: res.data[0].id }));
          }
        })
        .catch(() => toast.error("فشل جلب التصنيفات"));
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await ProductService.createProduct(formData);
      toast.success("تم إضافة المنتج بنجاح!");
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء حفظ المنتج");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-onyx-medium border border-gold/20 rounded-3xl z-[90] shadow-2xl shadow-black/50 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gold/10">
              <h2 className="font-amiri text-2xl font-bold text-pearl">إضافة سبحة جديدة</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/5 text-pearl/50 hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 text-right" dir="rtl">
              
              {/* Row 1: Names */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">اسم المنتج (عربي)</label>
                  <input required name="name_ar" value={formData.name_ar} onChange={handleChange} className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none" placeholder="سبحة يسر مطعم..." />
                </div>
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">اسم المنتج (إنجليزي)</label>
                  <input required name="name_en" value={formData.name_en} onChange={handleChange} dir="ltr" className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none text-left" placeholder="Yusr Tasbih..." />
                </div>
              </div>

              {/* Row 2: Identifiers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">الرابط التعريفي (Slug)</label>
                  <input required name="slug" value={formData.slug} onChange={handleChange} dir="ltr" className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none text-left" placeholder="yusr-tasbih-gold" />
                </div>
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">كود المنتج (SKU)</label>
                  <input required name="sku" value={formData.sku} onChange={handleChange} dir="ltr" className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none text-left" placeholder="WB-YSR-001" />
                </div>
              </div>

              {/* Row 3: Category & Stock */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">التصنيف</label>
                  <select required name="category_id" value={formData.category_id} onChange={handleChange} className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none">
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name_ar}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">الكمية في المخزن</label>
                  <input required type="number" name="stock_qty" min="0" value={formData.stock_qty} onChange={handleChange} className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none" />
                </div>
              </div>

              {/* Row 4: Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">سعر البيع الأساسي (EGP)</label>
                  <input required type="number" name="base_price" min="0" value={formData.base_price} onChange={handleChange} className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="font-cairo text-sm text-pearl/70">تكلفة الصنع/الشراء (EGP)</label>
                  <input required type="number" name="cost_price" min="0" value={formData.cost_price} onChange={handleChange} className="w-full bg-onyx-light border border-gold/20 rounded-xl px-4 py-2.5 text-pearl focus:border-gold outline-none" />
                </div>
              </div>

              {/* Row 5: Switches */}
              <div className="flex items-center gap-8 py-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="is_active" checked={formData.is_active} onChange={handleChange} className="w-5 h-5 accent-gold bg-onyx-light border-gold/20 rounded" />
                  <span className="font-cairo text-pearl">تفعيل وعرض في المتجر</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="is_limited_edition" checked={formData.is_limited_edition} onChange={handleChange} className="w-5 h-5 accent-gold bg-onyx-light border-gold/20 rounded" />
                  <span className="font-cairo text-pearl">إصدار محدود (Limited Edition)</span>
                </label>
              </div>

            </form>

            {/* Footer Actions */}
            <div className="p-6 border-t border-gold/10 flex justify-end gap-4 bg-onyx">
              <button 
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl border border-gold/20 text-pearl/70 font-cairo hover:bg-white/5 transition-colors"
              >
                إلغاء
              </button>
              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-gold text-onyx font-bold font-cairo hover:bg-gold-light transition-colors shadow-lg shadow-gold/20 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? "جاري الحفظ..." : "حفظ المنتج"}
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
