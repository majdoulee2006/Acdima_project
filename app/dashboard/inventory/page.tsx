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
  Search,
  Package,
  AlertTriangle,
  Clock,
  CheckCircle,
  ArrowUpDown,
  Eye,
} from "lucide-react";

// بيانات تجريبية للأصناف مع التشغيلات
const initialProducts = [
  {
    id: "1",
    name: "سيتامول 500",
    scientificName: "باراسيتامول",
    barcode: "6211234567890",
    batches: [
      { batchNo: "AB202612", expiry: "2026-12-15", qty: 2500, status: "صالح" },
      { batchNo: "AB202703", expiry: "2027-03-20", qty: 5000, status: "صالح" },
    ],
    totalQty: 7500,
    unit: "علبة",
    warehouse: "دمشق - الرئيسي",
    minStock: 1000,
  },
  {
    id: "2",
    name: "بروفين 400",
    scientificName: "إيبوبروفين",
    barcode: "6211234567891",
    batches: [
      {
        batchNo: "BF202611",
        expiry: "2026-11-30",
        qty: 800,
        status: "قريب الانتهاء",
      },
      { batchNo: "BF202705", expiry: "2027-05-10", qty: 3200, status: "صالح" },
    ],
    totalQty: 4000,
    unit: "علبة",
    warehouse: "دمشق - الرئيسي",
    minStock: 500,
  },
  {
    id: "3",
    name: "أموكسيسيلين 250",
    scientificName: "أموكسيسيلين",
    barcode: "6211234567892",
    batches: [
      {
        batchNo: "AX202605",
        expiry: "2026-05-01",
        qty: 200,
        status: "منتهي الصلاحية",
      },
      { batchNo: "AX202702", expiry: "2027-02-28", qty: 1800, status: "صالح" },
    ],
    totalQty: 2000,
    unit: "علبة",
    warehouse: "حلب - فرع",
    minStock: 300,
  },
  {
    id: "4",
    name: "لوراتادين 10",
    scientificName: "لوراتادين",
    barcode: "6211234567893",
    batches: [
      { batchNo: "LR202701", expiry: "2027-01-15", qty: 4200, status: "صالح" },
    ],
    totalQty: 4200,
    unit: "علبة",
    warehouse: "دمشق - الرئيسي",
    minStock: 800,
  },
  {
    id: "5",
    name: "أوميبرازول 20",
    scientificName: "أوميبرازول",
    barcode: "6211234567894",
    batches: [
      {
        batchNo: "OM202608",
        expiry: "2026-08-22",
        qty: 450,
        status: "قريب الانتهاء",
      },
      { batchNo: "OM202704", expiry: "2027-04-05", qty: 3000, status: "صالح" },
    ],
    totalQty: 3450,
    unit: "علبة",
    warehouse: "حمص - فرع",
    minStock: 600,
  },
  {
    id: "6",
    name: "ميترونيدازول 500",
    scientificName: "ميترونيدازول",
    barcode: "6211234567895",
    batches: [
      { batchNo: "MT202701", expiry: "2027-01-10", qty: 1500, status: "صالح" },
      { batchNo: "MT202706", expiry: "2027-06-18", qty: 2500, status: "صالح" },
    ],
    totalQty: 4000,
    unit: "علبة",
    warehouse: "اللاذقية - فرع",
    minStock: 400,
  },
];

export default function InventoryPage() {
  const [products] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [filterWarehouse, setFilterWarehouse] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<
    (typeof initialProducts)[0] | null
  >(null);

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.includes(search) ||
      p.scientificName.includes(search) ||
      p.barcode.includes(search);
    const matchWarehouse =
      filterWarehouse === "all" || p.warehouse.includes(filterWarehouse);
    const hasExpiring = p.batches.some((b) => b.status === "قريب الانتهاء");
    const hasExpired = p.batches.some((b) => b.status === "منتهي الصلاحية");
    const matchStatus =
      filterStatus === "all" ||
      (filterStatus === "expiring" && hasExpiring) ||
      (filterStatus === "expired" && hasExpired) ||
      (filterStatus === "low" && p.totalQty <= p.minStock);
    return matchSearch && matchWarehouse && matchStatus;
  });

  const totalProducts = products.length;
  const totalQty = products.reduce((sum, p) => sum + p.totalQty, 0);
  const expiringCount = products.filter((p) =>
    p.batches.some((b) => b.status === "قريب الانتهاء"),
  ).length;
  const expiredCount = products.filter((p) =>
    p.batches.some((b) => b.status === "منتهي الصلاحية"),
  ).length;
  const lowStockCount = products.filter((p) => p.totalQty <= p.minStock).length;

  const warehouses = [
    "دمشق - الرئيسي",
    "حلب - فرع",
    "حمص - فرع",
    "اللاذقية - فرع",
  ];

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">المخزون</h1>
          <p className="text-gray-500 mt-1">إدارة المخزون ومتابعة الصلاحيات</p>
        </div>
        <Button className="gap-2">
          <Package className="h-4 w-4" />
          جرد جديد
        </Button>
      </div>

      {/* بطاقات إحصائية */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              إجمالي الأصناف
            </CardTitle>
            <Package className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalProducts}</p>
            <p className="text-xs text-gray-400">صنف دوائي</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              إجمالي الوحدات
            </CardTitle>
            <Package className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalQty.toLocaleString()}</p>
            <p className="text-xs text-gray-400">علبة/وحدة</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              قريبة الانتهاء
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-amber-600">{expiringCount}</p>
            <p className="text-xs text-gray-400">تحتاج تصريف سريع</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              منتهية الصلاحية
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{expiredCount}</p>
            <p className="text-xs text-gray-400">يجب الإتلاف فوراً</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              منخفضة المخزون
            </CardTitle>
            <ArrowUpDown className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600">
              {lowStockCount}
            </p>
            <p className="text-xs text-gray-400">أقل من الحد الأدنى</p>
          </CardContent>
        </Card>
      </div>

      {/* أدوات البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="بحث بالاسم أو الاسم العلمي أو الباركود..."
            className="pr-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select
          value={filterWarehouse}
          onValueChange={(value) => setFilterWarehouse(value || "all")}
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="المستودع" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل المستودعات</SelectItem>
            {warehouses.map((w) => (
              <SelectItem key={w} value={w}>
                {w}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filterStatus}
          onValueChange={(value) => setFilterStatus(value || "all")}
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="الحالة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            <SelectItem value="expiring">قريبة الانتهاء</SelectItem>
            <SelectItem value="expired">منتهية الصلاحية</SelectItem>
            <SelectItem value="low">منخفضة المخزون</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* جدول الأصناف */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead className="text-right font-bold text-gray-700">
                  الاسم التجاري
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الاسم العلمي
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  التشغيلات
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الكمية
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المستودع
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الحالة
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  تفاصيل
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((product) => {
                const hasExpiring = product.batches.some(
                  (b) => b.status === "قريب الانتهاء",
                );
                const hasExpired = product.batches.some(
                  (b) => b.status === "منتهي الصلاحية",
                );
                const isLow = product.totalQty <= product.minStock;

                let statusBadge = null;
                if (hasExpired) {
                  statusBadge = (
                    <Badge className="bg-red-50 text-red-700 border-red-200">
                      منتهي
                    </Badge>
                  );
                } else if (hasExpiring) {
                  statusBadge = (
                    <Badge className="bg-amber-50 text-amber-700 border-amber-200">
                      قريب الانتهاء
                    </Badge>
                  );
                } else if (isLow) {
                  statusBadge = (
                    <Badge className="bg-purple-50 text-purple-700 border-purple-200">
                      منخفض
                    </Badge>
                  );
                } else {
                  statusBadge = (
                    <Badge className="bg-green-50 text-green-700 border-green-200">
                      سليم
                    </Badge>
                  );
                }

                return (
                  <TableRow key={product.id} className="hover:bg-gray-50/50">
                    <TableCell className="text-right font-semibold">
                      {product.name}
                    </TableCell>
                    <TableCell className="text-right text-gray-500">
                      {product.scientificName}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex flex-col gap-1 items-end">
                        {product.batches.map((batch) => (
                          <div
                            key={batch.batchNo}
                            className={`text-xs flex items-center gap-1 ${
                              batch.status === "منتهي الصلاحية"
                                ? "text-red-500"
                                : batch.status === "قريب الانتهاء"
                                  ? "text-amber-500"
                                  : "text-gray-500"
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                            {batch.batchNo} - {batch.expiry}
                            <span className="text-gray-400">
                              ({batch.qty.toLocaleString()})
                            </span>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <span
                        className={`font-bold ${
                          isLow ? "text-red-600" : "text-gray-900"
                        }`}
                      >
                        {product.totalQty.toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-xs">
                        {" "}
                        {product.unit}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-gray-500">
                      {product.warehouse}
                    </TableCell>
                    <TableCell className="text-right">{statusBadge}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <Eye className="h-4 w-4 text-gray-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* نافذة تفاصيل الصنف (Modal) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-lg w-full mx-4"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedProduct.name}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedProduct(null)}
              >
                ✕
              </Button>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">الاسم العلمي:</span>
                <span className="font-medium">
                  {selectedProduct.scientificName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">الباركود:</span>
                <span className="font-medium" dir="ltr">
                  {selectedProduct.barcode}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">المستودع:</span>
                <span className="font-medium">{selectedProduct.warehouse}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">الحد الأدنى:</span>
                <span className="font-medium">
                  {selectedProduct.minStock} {selectedProduct.unit}
                </span>
              </div>
              <div className="border-t pt-3 mt-3">
                <h4 className="font-bold text-gray-700 mb-2">
                  التشغيلات (FEFO)
                </h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم التشغيلة</TableHead>
                      <TableHead className="text-right">الصلاحية</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedProduct.batches
                      .sort(
                        (a, b) =>
                          new Date(a.expiry).getTime() -
                          new Date(b.expiry).getTime(),
                      )
                      .map((batch) => (
                        <TableRow key={batch.batchNo}>
                          <TableCell className="text-right font-medium">
                            {batch.batchNo}
                          </TableCell>
                          <TableCell className="text-right">
                            {batch.expiry}
                          </TableCell>
                          <TableCell className="text-right">
                            {batch.qty.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge
                              className={
                                batch.status === "منتهي الصلاحية"
                                  ? "bg-red-50 text-red-700"
                                  : batch.status === "قريب الانتهاء"
                                    ? "bg-amber-50 text-amber-700"
                                    : "bg-green-50 text-green-700"
                              }
                            >
                              {batch.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
