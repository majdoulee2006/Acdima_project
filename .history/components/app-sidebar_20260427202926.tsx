"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  BarChart3,
  Users,
  Store,
  Settings,
  LogOut,
  Warehouse,
  ChevronLeft,
  Menu,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const menuItems = [
  { title: "لوحة التحكم", icon: LayoutDashboard, href: "/dashboard" },
  { title: "الطلبات", icon: ShoppingCart, href: "/dashboard/orders" },
  { title: "المخزون", icon: Package, href: "/dashboard/inventory" },
  { title: "التقارير", icon: BarChart3, href: "/dashboard/reports" },
  { title: "المندوبين", icon: Users, href: "/dashboard/sales-reps" },
  { title: "الصيدليات", icon: Store, href: "/dashboard/pharmacies" },

];

function SidebarContent_({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* الشعار */}
      <div className="border-b px-6 py-5">
        <Link href="/" className="flex items-center gap-3" onClick={onClose}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Warehouse className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-gray-900">أكبيطرة</span>
            <p className="text-xs text-gray-400">نظام الإدارة</p>
          </div>
        </Link>
      </div>

      {/* القائمة الرئيسية */}
      <div className="flex-1 px-3 py-4">
        <p className="text-right text-gray-400 text-xs mb-2 px-2">
          القائمة الرئيسية
        </p>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span>{item.title}</span>
                {isActive && <ChevronLeft className="h-4 w-4 mr-auto" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* تذييل */}
      <div className="border-t p-3 mt-auto">
        <Link
          href="/dashboard/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1"
        >
          <Settings className="h-5 w-5 shrink-0" />
          <span>الإعدادات</span>
        </Link>
        <Link
          href="/login"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <span>تسجيل الخروج</span>
        </Link>
      </div>
    </>
  );
}

export function AppSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* شريط جانبي للشاشات الكبيرة */}
      <aside className="hidden md:block h-screen">
        <Sidebar side="right" className="border-l bg-white">
          <SidebarHeader>
            <SidebarContent_ />
          </SidebarHeader>
        </Sidebar>
      </aside>

      {/* زر القائمة للجوال */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 right-4 z-50 md:hidden shadow-lg rounded-xl"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* قائمة منزلقة للجوال */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72 p-0 bg-white">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-bold text-gray-900">القائمة</span>
            </div>
            <SidebarContent_ onClose={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
