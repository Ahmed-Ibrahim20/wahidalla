"use client";

import { Check, X } from "lucide-react";

export default function ReceiptViewer() {
  return (
    <div className="bg-onyx-light border border-gold/10 rounded-3xl overflow-hidden flex flex-col h-[500px]">
      <div className="p-4 border-b border-gold/10 flex justify-between items-center bg-onyx">
        <h3 className="font-amiri font-bold text-pearl">مراجعة التحويل البنكي</h3>
        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-cairo">
          طلب #1045
        </span>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-6 bg-black/20 relative group">
        <div className="w-full max-w-sm aspect-[3/4] bg-onyx-medium border-2 border-dashed border-gold/20 rounded-2xl flex flex-col items-center justify-center text-pearl/40 font-cairo">
          صورة الإيصال (Mock)
        </div>
        
        {/* Action Overlay */}
        <div className="absolute bottom-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="flex items-center gap-2 px-6 py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500 hover:text-white transition-all font-cairo font-bold">
            <X className="w-4 h-4" />
            رفض
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-green-500/20 text-green-400 border border-green-500/30 rounded-xl hover:bg-green-500 hover:text-white transition-all font-cairo font-bold">
            <Check className="w-4 h-4" />
            تأكيد الدفع
          </button>
        </div>
      </div>
    </div>
  );
}
