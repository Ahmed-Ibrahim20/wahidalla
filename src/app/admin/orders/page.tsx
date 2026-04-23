import OrdersGrid from "@/components/admin/OrdersGrid";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <p className="font-cairo text-sm text-pearl/50 mb-6">متابعة المبيعات، معالجة الطلبات الواردة، وتحديث حالة الشحن.</p>
      </div>
      
      <OrdersGrid />
    </div>
  );
}
