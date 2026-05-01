import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ShoppingCart,
  Package,
  Users,
  AlertTriangle,
  TrendingUp,
  ArrowUpLeft,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    title: "إجمالي الطلبات اليوم",
    value: "47",
    change: "+12%",
    up: true,
    icon: ShoppingCart,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    title: "أصناف منخفضة المخزون",
    value: "12",
    change: "انتباه",
    up: false,
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  {
    title: "المندوبين النشطين",
    value: "8",
    change: "+2",
    up: true,
    icon: Users,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    title: "إجمالي المخزون",
    value: "3,245",
    change: "-45",
    up: false,
    icon: Package,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

const recentOrders = [
  {
    id: "123",
    rep: "أحمد محمد",
    pharmacy: "صيدلية الشفاء",
    status: "بانتظار الموافقة",
    amount: "125,000",
    time: "منذ 10 دقائق",
  },
  {
    id: "124",
    rep: "سامر علي",
    pharmacy: "صيدلية النور",
    status: "تمت الموافقة",
    amount: "85,000",
    time: "منذ 30 دقيقة",
  },
  {
    id: "125",
    rep: "خالد وليد",
    pharmacy: "صيدلية الأمل",
    status: "قيد التجهيز",
    amount: "210,000",
    time: "منذ ساعة",
  },
];

const statusStyles: Record<string, string> = {
  "بانتظار الموافقة": "bg-amber-50 text-amber-700 border border-amber-200",
  "تمت الموافقة": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "قيد التجهيز": "bg-sky-50 text-sky-700 border border-sky-200",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-500 mt-1">مرحباً بك، إليك ملخص اليوم</p>
        </div>
        <div className="text-sm text-gray-400">
          {new Date().toLocaleDateString("ar-SA", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* بطاقات إحصائية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className={`border ${stat.border} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">
                {stat.title}
              </CardTitle>
              <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.up ? (
                      <ArrowUpLeft className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-500" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        stat.up ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* جدول أحدث الطلبات */}
      <Card className="border-gray-200 shadow-sm">
        <CardHeader className="border-b bg-gray-50/50 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-gray-900">
              أحدث الطلبات
            </CardTitle>
            <button className="text-sm text-primary hover:underline font-medium">
              عرض الكل ←
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/30 border-b border-gray-100">
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  رقم الطلب
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  المندوب
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  الصيدلية
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  المبلغ
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  الوقت
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700 py-4">
                  الحالة
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow
                  key={order.id}
                  className="hover:bg-gray-50/50 border-b border-gray-50 transition-colors"
                >
                  <TableCell className="text-right font-semibold text-primary py-4">
                    #{order.id}
                  </TableCell>
                  <TableCell className="text-right py-4">{order.rep}</TableCell>
                  <TableCell className="text-right py-4">
                    {order.pharmacy}
                  </TableCell>
                  <TableCell className="text-right font-medium py-4">
                    {order.amount} ل.س
                  </TableCell>
                  <TableCell className="text-right text-gray-400 text-sm py-4">
                    {order.time}
                  </TableCell>
                  <TableCell className="text-right py-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
