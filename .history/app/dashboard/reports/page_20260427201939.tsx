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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    BarChart3,
    TrendingUp,
    DollarSign,
    MapPin,
    Package,
    AlertTriangle,
    Download,
    Search,
} from "lucide-react";

// بيانات تقارير وهمية
const salesByGovernorate = [
    { governorate: "دمشق", total: 1250000, orders: 45 },
    { governorate: "حلب", total: 980000, orders: 38 },
    { governorate: "حمص", total: 760000, orders: 30 },
    { governorate: "اللاذقية", total: 540000, orders: 22 },
    { governorate: "طرطوس", total: 320000, orders: 15 },
];

const salesByRep = [
    { rep: "أحمد محمد", governorate: "دمشق", total: 520000, target: 500000, percentage: 104 },
    { rep: "سامر علي", governorate: "حلب", total: 480000, target: 450000, percentage: 107 },
    { rep: "خالد وليد", governorate: "حمص", total: 410000, target: 400000, percentage: 103 },
    { rep: "محمود ناصر", governorate: "اللاذقية", total: 210000, target: 350000, percentage: 60 },
    { rep: "عمر سعيد", governorate: "طرطوس", total: 180000, target: 300000, percentage: 60 },
];

const topProducts = [
    { name: "سيتامول 500", qty: 350, total: 1575000 },
    { name: "بروفين 400", qty: 280, total: 1736000 },
    { name: "أموكسيسيلين 250", qty: 220, total: 836000 },
    { name: "لوراتادين 10", qty: 190, total: 1045000 },
    { name: "أوميبرازول 20", qty: 150, total: 1080000 },
];

const lowStockProducts = [
    { name: "أموكسيسيلين 250", qty: 200, minStock: 300, expiry: "2026-05-01" },
    { name: "بروفين 400", qty: 800, minStock: 500, expiry: "2026-11-30" },
    { name: "أوميبرازول 20", qty: 450, minStock: 600, expiry: "2026-08-22" },
];

export default function ReportsPage() {
    const [searchRep, setSearchRep] = useState("");
    const [filterGov, setFilterGov] = useState("all");

    const filteredReps = salesByRep.filter((r) => {
        const matchSearch = r.rep.includes(searchRep);
        const matchGov = filterGov === "all" || r.governorate === filterGov;
        return matchSearch && matchGov;
    });

    const totalSales = salesByGovernorate.reduce((sum, g) => sum + g.total, 0);
    const totalOrders = salesByGovernorate.reduce((sum, g) => sum + g.orders, 0);

    return (
        <div className="space-y-6">
            {/* رأس الصفحة */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">التقارير</h1>
                    <p className="text-gray-500 mt-1">تحليل الأداء والمبيعات والمخزون</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    تصدير التقرير
                </Button>
            </div>

            {/* بطاقات إحصائية عامة */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">إجمالي المبيعات</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{totalSales.toLocaleString()} ل.س</p>
                        <p className="text-xs text-gray-400">الشهر الحالي</p>
                    </CardContent>
                </Card>
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">عدد الطلبات</CardTitle>
                        <BarChart3 className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{totalOrders}</p>
                        <p className="text-xs text-gray-400">طلب مكتمل</p>
                    </CardContent>
                </Card>
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">متوسط نسبة الإنجاز</CardTitle>
                        <TrendingUp className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">
                            {Math.round(
                                salesByRep.reduce((sum, r) => sum + r.percentage, 0) / salesByRep.length
                            )}%
                        </p>
                        <p className="text-xs text-gray-400">للمندوبين</p>
                    </CardContent>
                </Card>
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">أصناف منخفضة</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-red-600">{lowStockProducts.length}</p>
                        <p className="text-xs text-gray-400">تحت الحد الأدنى</p>
                    </CardContent>
                </Card>
            </div>

            {/* صفين: مبيعات حسب المحافظة + مبيعات حسب المندوب */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* مبيعات حسب المحافظة */}
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle className="text-right">المبيعات حسب المحافظة</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50/50">
                                    <TableHead className="text-right font-bold text-gray-700">المحافظة</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">عدد الطلبات</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الإجمالي</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {salesByGovernorate.map((g) => (
                                    <TableRow key={g.governorate} className="hover:bg-gray-50/50">
                                        <TableCell className="text-right font-semibold">{g.governorate}</TableCell>
                                        <TableCell className="text-right">{g.orders}</TableCell>
                                        <TableCell className="text-right font-medium">{g.total.toLocaleString()} ل.س</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* مبيعات حسب المندوب (مع فلترة) */}
                <Card className="border-gray-200">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-right">أداء المندوبين</CardTitle>
                            <Select value={filterGov} onValueChange={(value) => setFilterGov(value || "all")}>
                                <SelectTrigger className="w-36">
                                    <SelectValue placeholder="المحافظة" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">كل المحافظات</SelectItem>
                                    <SelectItem value="دمشق">دمشق</SelectItem>
                                    <SelectItem value="حلب">حلب</SelectItem>
                                    <SelectItem value="حمص">حمص</SelectItem>
                                    <SelectItem value="اللاذقية">اللاذقية</SelectItem>
                                    <SelectItem value="طرطوس">طرطوس</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50/50">
                                    <TableHead className="text-right font-bold text-gray-700">المندوب</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">المحافظة</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الإنجاز</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">النسبة</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredReps.map((r) => (
                                    <TableRow key={r.rep} className="hover:bg-gray-50/50">
                                        <TableCell className="text-right font-semibold">{r.rep}</TableCell>
                                        <TableCell className="text-right">{r.governorate}</TableCell>
                                        <TableCell className="text-right">{r.total.toLocaleString()} ل.س</TableCell>
                                        <TableCell className="text-right">
                                            <span
                                                className={
                                                    r.percentage >= 100 ? "text-green-600 font-bold" : "text-red-500 font-bold"
                                                }
                                            >
                                                {r.percentage}%
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* تقرير الأصناف الأكثر مبيعاً + تقرير المخزون المنخفض */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* الأصناف الأكثر مبيعاً */}
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle className="text-right">الأصناف الأكثر مبيعاً</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50/50">
                                    <TableHead className="text-right font-bold text-gray-700">الصنف</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الكمية المباعة</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الإجمالي</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {topProducts.map((p) => (
                                    <TableRow key={p.name} className="hover:bg-gray-50/50">
                                        <TableCell className="text-right font-semibold">{p.name}</TableCell>
                                        <TableCell className="text-right">{p.qty}</TableCell>
                                        <TableCell className="text-right font-medium">{p.total.toLocaleString()} ل.س</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* المخزون المنخفض والقريب الانتهاء */}
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle className="text-right">المخزون المنخفض والقريب الانتهاء</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50/50">
                                    <TableHead className="text-right font-bold text-gray-700">الصنف</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الكمية الحالية</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الحد الأدنى</TableHead>
                                    <TableHead className="text-right font-bold text-gray-700">الصلاحية</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {lowStockProducts.map((p) => (
                                    <TableRow key={p.name} className="hover:bg-gray-50/50">
                                        <TableCell className="text-right font-semibold">{p.name}</TableCell>
                                        <TableCell className="text-right text-red-600 font-bold">{p.qty}</TableCell>
                                        <TableCell className="text-right">{p.minStock}</TableCell>
                                        <TableCell className="text-right text-amber-600">{p.expiry}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}