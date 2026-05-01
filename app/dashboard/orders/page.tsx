"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Search,
  ShoppingCart,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Eye,
  Filter,
  Ban,
  Play,
} from "lucide-react";

// بيانات تجريبية للطلبات
const initialOrders = [
  {
    id: "1001",
    repName: "أحمد محمد",
    pharmacyName: "صيدلية الشفاء",
    pharmacyLocation: "دمشق - المزة",
    products: [
      { name: "سيتامول 500", qty: 50, price: "4,500" },
      { name: "بروفين 400", qty: 30, price: "6,200" },
    ],
    totalAmount: "411,000",
    discount: "5%",
    netAmount: "390,450",
    status: "بانتظار المبيعات",
    date: "2026-04-26",
    time: "10:30",
  },
  {
    id: "1002",
    repName: "سامر علي",
    pharmacyName: "صيدلية النور",
    pharmacyLocation: "حلب - الفرقان",
    products: [
      { name: "أموكسيسيلين 250", qty: 100, price: "3,800" },
      { name: "لوراتادين 10", qty: 40, price: "5,500" },
    ],
    totalAmount: "600,000",
    discount: "10%",
    netAmount: "540,000",
    status: "بانتظار المالية",
    date: "2026-04-26",
    time: "11:15",
  },
  {
    id: "1003",
    repName: "خالد وليد",
    pharmacyName: "صيدلية الأمل",
    pharmacyLocation: "حمص - الوعر",
    products: [{ name: "أوميبرازول 20", qty: 60, price: "7,200" }],
    totalAmount: "432,000",
    discount: "0%",
    netAmount: "432,000",
    status: "قيد التجهيز",
    date: "2026-04-25",
    time: "09:45",
  },
  {
    id: "1004",
    repName: "محمود ناصر",
    pharmacyName: "صيدلية السلام",
    pharmacyLocation: "اللاذقية - الزراعة",
    products: [
      { name: "ميترونيدازول 500", qty: 80, price: "2,900" },
      { name: "سيتامول 500", qty: 100, price: "4,500" },
    ],
    totalAmount: "682,000",
    discount: "7%",
    netAmount: "634,260",
    status: "مرفوض مبيعات",
    date: "2026-04-26",
    time: "08:00",
    rejectReason: "تجاوز الحد الائتماني للصيدلية",
  },
  {
    id: "1005",
    repName: "عمر سعيد",
    pharmacyName: "صيدلية التقوى",
    pharmacyLocation: "طرطوس - بانياس",
    products: [{ name: "بروفين 400", qty: 45, price: "6,200" }],
    totalAmount: "279,000",
    discount: "5%",
    netAmount: "265,050",
    status: "تم الشحن",
    date: "2026-04-24",
    time: "14:20",
  },
  {
    id: "1006",
    repName: "أحمد محمد",
    pharmacyName: "صيدلية الرحمة",
    pharmacyLocation: "دمشق - كفرسوسة",
    products: [
      { name: "لوراتادين 10", qty: 70, price: "5,500" },
      { name: "أوميبرازول 20", qty: 40, price: "7,200" },
    ],
    totalAmount: "673,000",
    discount: "8%",
    netAmount: "619,160",
    status: "مرفوض مالية",
    date: "2026-04-25",
    time: "16:30",
    rejectReason: "الرصيد المستحق للصيدلية تجاوز الحد المسموح",
  },
  {
    id: "1007",
    repName: "خالد وليد",
    pharmacyName: "صيدلية الشفاء",
    pharmacyLocation: "حمص - دير بعلبة",
    products: [{ name: "سيتامول 500", qty: 200, price: "4,500" }],
    totalAmount: "900,000",
    discount: "12%",
    netAmount: "792,000",
    status: "بانتظار المبيعات",
    date: "2026-04-26",
    time: "12:00",
  },
];

const statusStyles: Record<string, string> = {
  "بانتظار المبيعات": "bg-amber-50 text-amber-700 border-amber-200",
  "بانتظار المالية": "bg-blue-50 text-blue-700 border-blue-200",
  "قيد التجهيز": "bg-purple-50 text-purple-700 border-purple-200",
  "تم الشحن": "bg-green-50 text-green-700 border-green-200",
  "مرفوض مبيعات": "bg-red-50 text-red-700 border-red-200",
  "مرفوض مالية": "bg-red-50 text-red-700 border-red-200",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<
    (typeof initialOrders)[0] | null
  >(null);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [actionOrderId, setActionOrderId] = useState<string | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null,
  );

  const filtered = orders.filter((order) => {
    const matchSearch =
      order.id.includes(search) ||
      order.repName.includes(search) ||
      order.pharmacyName.includes(search);
    const matchStatus = filterStatus === "all" || order.status === filterStatus;
    return matchSearch && matchStatus;
  });

  // إحصائيات
  const totalOrders = orders.length;
  const pendingSales = orders.filter(
    (o) => o.status === "بانتظار المبيعات",
  ).length;
  const pendingFinance = orders.filter(
    (o) => o.status === "بانتظار المالية",
  ).length;
  const inProgress = orders.filter((o) => o.status === "قيد التجهيز").length;
  const shipped = orders.filter((o) => o.status === "تم الشحن").length;

  const handleApprove = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          if (o.status === "بانتظار المبيعات")
            return { ...o, status: "بانتظار المالية" };
          if (o.status === "بانتظار المالية")
            return { ...o, status: "قيد التجهيز" };
          if (o.status === "قيد التجهيز") return { ...o, status: "تم الشحن" };
        }
        return o;
      }),
    );
  };

  const handleReject = (orderId: string) => {
    if (!rejectReason.trim()) return;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          if (o.status === "بانتظار المبيعات")
            return { ...o, status: "مرفوض مبيعات", rejectReason };
          if (o.status === "بانتظار المالية")
            return { ...o, status: "مرفوض مالية", rejectReason };
        }
        return o;
      }),
    );
    setRejectOpen(false);
    setRejectReason("");
    setActionOrderId(null);
    setActionType(null);
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">الطلبات</h1>
          <p className="text-gray-500 mt-1">متابعة الطلبات وسير العمل</p>
        </div>
      </div>

      {/* بطاقات إحصائية */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <Card className="border-gray-200">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-gray-500">إجمالي الطلبات</p>
            <p className="text-3xl font-bold text-gray-900">{totalOrders}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200 bg-amber-50/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-amber-600">بانتظار المبيعات</p>
            <p className="text-3xl font-bold text-amber-700">{pendingSales}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-200 bg-blue-50/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-blue-600">بانتظار المالية</p>
            <p className="text-3xl font-bold text-blue-700">{pendingFinance}</p>
          </CardContent>
        </Card>
        <Card className="border-purple-200 bg-purple-50/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-purple-600">قيد التجهيز</p>
            <p className="text-3xl font-bold text-purple-700">{inProgress}</p>
          </CardContent>
        </Card>
        <Card className="border-green-200 bg-green-50/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-green-600">تم الشحن</p>
            <p className="text-3xl font-bold text-green-700">{shipped}</p>
          </CardContent>
        </Card>
      </div>

      {/* أدوات البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="بحث برقم الطلب أو المندوب أو الصيدلية..."
            className="pr-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select
          value={filterStatus}
          onValueChange={(value) => setFilterStatus(value || "all")}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="الحالة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            <SelectItem value="بانتظار المبيعات">بانتظار المبيعات</SelectItem>
            <SelectItem value="بانتظار المالية">بانتظار المالية</SelectItem>
            <SelectItem value="قيد التجهيز">قيد التجهيز</SelectItem>
            <SelectItem value="تم الشحن">تم الشحن</SelectItem>
            <SelectItem value="مرفوض مبيعات">مرفوض مبيعات</SelectItem>
            <SelectItem value="مرفوض مالية">مرفوض مالية</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* جدول الطلبات */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead className="text-right font-bold text-gray-700">
                  رقم الطلب
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المندوب
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الصيدلية
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المبلغ
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  التاريخ
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الحالة
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  إجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((order) => (
                <TableRow key={order.id} className="hover:bg-gray-50/50">
                  <TableCell className="text-right font-semibold text-primary">
                    #{order.id}
                  </TableCell>
                  <TableCell className="text-right">{order.repName}</TableCell>
                  <TableCell className="text-right">
                    <div>
                      <p>{order.pharmacyName}</p>
                      <p className="text-xs text-gray-400">
                        {order.pharmacyLocation}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {order.netAmount} ل.س
                  </TableCell>
                  <TableCell className="text-right text-gray-500 text-sm">
                    {order.date}
                    <br />
                    <span className="text-xs">{order.time}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge className={statusStyles[order.status]}>
                      {order.status}
                    </Badge>
                    {order.rejectReason && (
                      <p className="text-xs text-red-500 mt-1 max-w-32">
                        {order.rejectReason}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      {/* زر العرض */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="h-4 w-4 text-gray-500" />
                      </Button>

                      {/* أزرار الموافقة حسب الحالة */}
                      {order.status === "بانتظار المبيعات" && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleApprove(order.id)}
                            title="موافقة المبيعات"
                          >
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setActionOrderId(order.id);
                              setActionType("reject");
                              setRejectOpen(true);
                            }}
                            title="رفض المبيعات"
                          >
                            <Ban className="h-4 w-4 text-red-500" />
                          </Button>
                        </>
                      )}

                      {order.status === "بانتظار المالية" && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleApprove(order.id)}
                            title="موافقة المالية"
                          >
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setActionOrderId(order.id);
                              setActionType("reject");
                              setRejectOpen(true);
                            }}
                            title="رفض المالية"
                          >
                            <Ban className="h-4 w-4 text-red-500" />
                          </Button>
                        </>
                      )}

                      {order.status === "قيد التجهيز" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleApprove(order.id)}
                          title="تأكيد الشحن"
                        >
                          <Truck className="h-4 w-4 text-blue-500" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* نافذة تفاصيل الطلب */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                طلب #{selectedOrder.id}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedOrder(null)}
              >
                ✕
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">المندوب</p>
                <p className="font-medium">{selectedOrder.repName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">الصيدلية</p>
                <p className="font-medium">{selectedOrder.pharmacyName}</p>
                <p className="text-xs text-gray-400">
                  {selectedOrder.pharmacyLocation}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">التاريخ</p>
                <p className="font-medium">
                  {selectedOrder.date} - {selectedOrder.time}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">الحالة</p>
                <Badge className={statusStyles[selectedOrder.status]}>
                  {selectedOrder.status}
                </Badge>
              </div>
            </div>

            {/* جدول الأصناف */}
            <div className="border rounded-lg mb-4">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="text-right">الصنف</TableHead>
                    <TableHead className="text-right">الكمية</TableHead>
                    <TableHead className="text-right">السعر</TableHead>
                    <TableHead className="text-right">الإجمالي</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedOrder.products.map((p, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-right">{p.name}</TableCell>
                      <TableCell className="text-right">{p.qty}</TableCell>
                      <TableCell className="text-right">
                        {p.price} ل.س
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {(
                          parseInt(p.price.replace(/,/g, "")) * p.qty
                        ).toLocaleString()}{" "}
                        ل.س
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="space-y-2 border-t pt-3">
              <div className="flex justify-between">
                <span className="text-gray-500">الإجمالي:</span>
                <span>{selectedOrder.totalAmount} ل.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">الخصم:</span>
                <span>{selectedOrder.discount}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>الصافي:</span>
                <span className="text-primary">
                  {selectedOrder.netAmount} ل.س
                </span>
              </div>
            </div>

            {selectedOrder.rejectReason && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 font-medium">سبب الرفض:</p>
                <p className="text-red-500">{selectedOrder.rejectReason}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* نافذة سبب الرفض */}
      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-right">سبب الرفض</DialogTitle>
            <DialogDescription className="text-right">
              يرجى كتابة سبب رفض الطلب
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="اكتب سبب الرفض..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={3}
            />
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setRejectOpen(false);
                  setRejectReason("");
                }}
              >
                إلغاء
              </Button>
              <Button
                variant="destructive"
                onClick={() => actionOrderId && handleReject(actionOrderId)}
                disabled={!rejectReason.trim()}
              >
                تأكيد الرفض
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}