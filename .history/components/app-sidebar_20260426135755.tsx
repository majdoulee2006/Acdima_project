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
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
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
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const menuItems = [
  { title: "لوحة التحكم", icon: LayoutDashboard, href: "/" },
  { title: "الطلبات", icon: ShoppingCart, href: "/orders" },
  { title: "المخزون", icon: Package, href: "/inventory" },
  { title: "التقارير", icon: BarChart3, href: "/reports" },
  { title: "المندوبين", icon: Users, href: "/sales-reps" },
  { title: "الصيدليات", icon: Store, href: "/pharmacies" },
];

function SidebarContent_({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* الشعار */}
      <SidebarHeader className="border-b px-6 py-5">
        <Link href="/" className="flex items-center gap-3" onClick={onClose}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Warehouse className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-gray-900">أكبيطرة</span>
            <p className="text-xs text-gray-400">نظام الإدارة</p>
          </div>
        </Link>
      </SidebarHeader>

      {/* القائمة الرئيسية */}
      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-right text-gray-400 text-xs mb-2 px-2">
            القائمة الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.href}>
                    <Link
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
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* تذييل */}
      <SidebarFooter className="border-t p-3 mt-auto">
        <Link
          href="/settings"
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
      </SidebarFooter>
    </>
  );
}

export function AppSidebar() {
  return (
    <>
      {/* شريط جانبي للشاشات الكبيرة (md فما فوق) */}
      <aside className="hidden md:block">
        <Sidebar side="right" className="border-l bg-white">
          <SidebarContent_ />
        </Sidebar>
      </aside>

      {/* قائمة منزلقة (Sheet) للجوال */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="fixed top-4 right-4 z-50 md:hidden shadow-lg rounded-xl"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 p-0 bg-white">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-bold text-gray-900">القائمة</span>
            </div>
            <SidebarContent_ onClose={() => {}} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
