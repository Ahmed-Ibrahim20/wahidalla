import { LayoutDashboard, ShoppingBag, Package, CheckCircle, Users, Settings, Briefcase, CreditCard } from "lucide-react";

export const adminNavigation = [
  {
    section: "إدارة النظام",
    items: [
      { name: "مركز القيادة", href: "/admin", icon: LayoutDashboard },
      { name: "المراجعات المالية", href: "/admin/verifications", icon: CheckCircle },
    ]
  },
  {
    section: "المبيعات والعمليات",
    items: [
      { name: "الطلبات", href: "/admin/orders", icon: ShoppingBag },
      { name: "المخزون والمنتجات", href: "/admin/inventory", icon: Package },
      { name: "إدارة العملاء", href: "/admin/crm", icon: Users },
    ]
  },
  {
    section: "التكوين",
    items: [
      { name: "الإعدادات", href: "/admin/settings", icon: Settings },
    ]
  }
];
