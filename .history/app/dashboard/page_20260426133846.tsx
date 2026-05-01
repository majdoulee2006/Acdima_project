import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShoppingCart, Package, Users, AlertTriangle } from "lucide-react";

const stats = [
  {
    title: "إجمالي الطلبات اليوم",
    value: "47",
    icon: ShoppingCart,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "الأصناف منخفضة المخزون",
    value: "12",
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    title: "المندوبين النشطين",
    value: "8",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "إجمالي المخزون",
    value: "3,245",
    icon: Package,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
];

const recentOrders = [
  {
    id: "123",
    rep: "أحمد محمد",
    pharmacy: "صيدلية الشفاء",
    status: "بانتظار الموافقة",
    amount: "125,000",
  },
  {
    id: "124",
    rep: "سامر علي",
    pharmacy: "صيدلية النور",
    status: "تمت الموافقة",
    amount: "85,000",
  },
  {
    id: "125",
    rep: "خالد وليد",
    pharmacy: "صيدلية الأمل",
    status: "قيد التجهيز",
    amount: "210,000",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-right">لوحة التحكم</h1>

      {/* بطاقات إحصائية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-gray-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm text-gray-500">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-right">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* جدول أحدث الطلبات */}
      <Card className="border-gray-100">
        <CardHeader>
          <CardTitle className="text-right">أحدث الطلبات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">رقم الطلب</TableHead>
                <TableHead className="text-right">المندوب</TableHead>
                <TableHead className="text-right">الصيدلية</TableHead>
                <TableHead className="text-right">المبلغ</TableHead>
                <TableHead className="text-right">الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="text-right font-medium">
                    #{order.id}
                  </TableCell>
                  <TableCell className="text-right">{order.rep}</TableCell>
                  <TableCell className="text-right">{order.pharmacy}</TableCell>
                  <TableCell className="text-right">
                    {order.amount} ل.س
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        order.status === "تمت الموافقة"
                          ? "bg-green-50 text-green-600"
                          : order.status === "قيد التجهيز"
                            ? "bg-blue-50 text-blue-600"
                            : "bg-yellow-50 text-yellow-600"
                      }`}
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
