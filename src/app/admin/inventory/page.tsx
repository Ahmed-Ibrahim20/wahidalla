import InventoryGrid from "@/components/admin/InventoryGrid";

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      {/* We don't need a page title here because AdminHeader handles it, but adding a subtle description adds to the premium feel */}
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <p className="font-cairo text-sm text-pearl/50 mb-6">إدارة مخزون السبح الفاخرة، تحديث الأسعار، وحالة التوفر.</p>
      </div>
      
      <InventoryGrid />
    </div>
  );
}
