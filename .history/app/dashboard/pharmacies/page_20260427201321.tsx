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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
    Plus,
    Search,
    Store,
    Phone,
    MapPin,
    User,
    CreditCard,
    Eye,
    Edit,
    Trash2,
} from "lucide-react";

// بيانات وهمية
const initialPharmacies = [
    {
        id: "1",
        name: "صيدلية الشفاء",
        owner: "د. محمد علي",
        phone: "0111234567",
        governorate: "دمشق",
        area: "المزة - شارع 11",
        creditLimit: 500000,
        currentDebt: 120000,
        assignedRep: "أحمد محمد",
    },
    {
        id: "2",
        name: "صيدلية النور",
        owner: "د. سامر الخطيب",
        phone: "0212345678",
        governorate: "حلب",
        area: "الفرقان - جانب الجامع",
        creditLimit: 400000,
        currentDebt: 380000,
        assignedRep: "سامر علي",
    },
    {
        id: "3",
        name: "صيدلية الأمل",
        owner: "د. خالد قدور",
        phone: "0313456789",
        governorate: "حمص",
        area: "الوعر - ساحة الشهداء",
        creditLimit: 600000,
        currentDebt: 0,
        assignedRep: "خالد وليد",
    },
    {
        id: "4",
        name: "صيدلية السلام",
        owner: "د. ناصر إبراهيم",
        phone: "0414567890",
        governorate: "اللاذقية",
        area: "الزراعة - خلف المشفى",
        creditLimit: 350000,
        currentDebt: 200000,
        assignedRep: "محمود ناصر",
    },
    {
        id: "5",
        name: "صيدلية التقوى",
        owner: "د. عمر سعيد",
        phone: "0515678901",
        governorate: "طرطوس",
        area: "بانياس - الكرنيش",
        creditLimit: 300000,
        currentDebt: 50000,
        assignedRep: "عمر سعيد",
    },
];

const governorates = [
    "دمشق", "حلب", "حمص", "اللاذقية", "طرطوس",
    "حماة", "دير الزور", "الرقة", "الحسكة", "السويداء",
    "درعا", "القنيطرة", "إدلب", "ريف دمشق",
];

export default function PharmaciesPage() {
    const [pharmacies, setPharmacies] = useState(initialPharmacies);
    const [search, setSearch] = useState("");
    const [filterGov, setFilterGov] = useState("all");
    const [openAdd, setOpenAdd] = useState(false);
    const [selectedPharmacy, setSelectedPharmacy] = useState<typeof initialPharmacies[0] | null>(null);

    // نموذج إضافة صيدلية
    const [newPharmacy, setNewPharmacy] = useState({
        name: "",
        owner: "",
        phone: "",
        governorate: "",
        area: "",
        creditLimit: "",
    });

    const filtered = pharmacies.filter((p) => {
        const matchSearch =
            p.name.includes(search) ||
            p.owner.includes(search) ||
            p.phone.includes(search);
        const matchGov = filterGov === "all" || p.governorate === filterGov;
        return matchSearch && matchGov;
    });

    const totalPharmacies = pharmacies.length;
    const totalDebt = pharmacies.reduce((sum, p) => sum + p.currentDebt, 0);

    const handleAddPharmacy = (e: React.FormEvent) => {
        e.preventDefault();
        const newId = (pharmacies.length + 1).toString();
        setPharmacies([
            ...pharmacies,
            {
                id: newId,
                ...newPharmacy,
                creditLimit: parseInt(newPharmacy.creditLimit) || 0,
                currentDebt: 0,
                assignedRep: "غير مسند",
            },
        ]);
        setOpenAdd(false);
        setNewPharmacy({ name: "", owner: "", phone: "", governorate: "", area: "", creditLimit: "" });
    };

    return (
        <div className="space-y-6">
            {/* رأس الصفحة */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">الصيدليات</h1>
                    <p className="text-gray-500 mt-1">إدارة الصيدليات والعملاء</p>
                </div>
                <Button onClick={() => setOpenAdd(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    إضافة صيدلية
                </Button>
            </div>

            {/* حوار إضافة صيدلية */}
            <Dialog open={openAdd} onOpenChange={setOpenAdd}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-right">إضافة صيدلية جديدة</DialogTitle>
                        <DialogDescription className="text-right">
                            أدخل بيانات الصيدلية
                        </DialogDescription>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleAddPharmacy}>
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-right block">اسم الصيدلية</Label>
                            <Input
                                id="name"
                                placeholder="اسم الصيدلية"
                                value={newPharmacy.name}
                                onChange={(e) => setNewPharmacy({ ...newPharmacy, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="owner" className="text-right block">اسم المالك</Label>
                            <Input
                                id="owner"
                                placeholder="د. ..."
                                value={newPharmacy.owner}
                                onChange={(e) => setNewPharmacy({ ...newPharmacy, owner: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="text-right block">رقم الهاتف</Label>
                                <Input
                                    id="phone"
                                    placeholder="099xxxxxxx"
                                    dir="ltr"
                                    value={newPharmacy.phone}
                                    onChange={(e) => setNewPharmacy({ ...newPharmacy, phone: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">المحافظة</Label>
                                <Select
                                    value={newPharmacy.governorate}
                                    onValueChange={(value) => setNewPharmacy({ ...newPharmacy, governorate: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="اختر" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {governorates.map((g) => (
                                            <SelectItem key={g} value={g}>{g}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="area" className="text-right block">المنطقة</Label>
                            <Input
                                id="area"
                                placeholder="المنطقة/الشارع"
                                value={newPharmacy.area}
                                onChange={(e) => setNewPharmacy({ ...newPharmacy, area: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="credit" className="text-right block">الحد الائتماني (ل.س)</Label>
                            <Input
                                id="credit"
                                placeholder="500000"
                                dir="ltr"
                                type="number"
                                value={newPharmacy.creditLimit}
                                onChange={(e) => setNewPharmacy({ ...newPharmacy, creditLimit: e.target.value })}
                            />
                        </div>
                        <Button type="submit" className="w-full">حفظ</Button>
                    </form>
                </DialogContent>
            </Dialog>

            {/* نافذة تفاصيل الصيدلية */}
            {selectedPharmacy && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                    onClick={() => setSelectedPharmacy(null)}
                >
                    <div
                        className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full mx-4"
                        dir="rtl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold">{selectedPharmacy.name}</h3>
                            <Button variant="ghost" size="icon" onClick={() => setSelectedPharmacy(null)}>
                                ✕
                            </Button>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-500">المالك:</span>
                                <span className="font-medium">{selectedPharmacy.owner}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">الهاتف:</span>
                                <span dir="ltr">{selectedPharmacy.phone}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">المحافظة:</span>
                                <span>{selectedPharmacy.governorate}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">المنطقة:</span>
                                <span>{selectedPharmacy.area}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">المندوب المسند:</span>
                                <span>{selectedPharmacy.assignedRep}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">الحد الائتماني:</span>
                                <span>{selectedPharmacy.creditLimit.toLocaleString()} ل.س</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">الرصيد المستحق:</span>
                                <span className={selectedPharmacy.currentDebt > 0 ? "text-red-600 font-bold" : "text-green-600"}>
                                    {selectedPharmacy.currentDebt.toLocaleString()} ل.س
                                </span>
                            </div>
                            <div className="mt-4 pt-3 border-t">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>نسبة استهلاك الحد:</span>
                                    <span>
                                        {Math.round((selectedPharmacy.currentDebt / selectedPharmacy.creditLimit) * 100)}%
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                    <div
                                        className="bg-primary h-2 rounded-full"
                                        style={{
                                            width: `${Math.min(
                                                (selectedPharmacy.currentDebt / selectedPharmacy.creditLimit) * 100,
                                                100
                                            )}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* بطاقات إحصائية */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">عدد الصيدليات</CardTitle>
                        <Store className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{totalPharmacies}</p>
                    </CardContent>
                </Card>
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">إجمالي الديون</CardTitle>
                        <CreditCard className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-red-600">{totalDebt.toLocaleString()} ل.س</p>
                    </CardContent>
                </Card>
                <Card className="border-gray-200">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm text-gray-500">صيدليات فوق الحد</CardTitle>
                        <CreditCard className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-orange-600">
                            {pharmacies.filter((p) => p.currentDebt >= p.creditLimit).length}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* أدوات البحث والفلترة */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="بحث باسم الصيدلية أو المالك..."
                        className="pr-10"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Select value={filterGov} onValueChange={(value) => setFilterGov(value || "all")}>
                    <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="المحافظة" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل المحافظات</SelectItem>
                        {governorates.map((g) => (
                            <SelectItem key={g} value={g}>{g}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* جدول الصيدليات */}
            <Card className="border-gray-200">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50/50">
                                <TableHead className="text-right font-bold text-gray-700">الاسم</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المالك</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الهاتف</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المحافظة</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الحد الائتماني</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المستحق</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المندوب</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">إجراءات</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((p) => (
                                <TableRow key={p.id} className="hover:bg-gray-50/50">
                                    <TableCell className="text-right font-semibold">{p.name}</TableCell>
                                    <TableCell className="text-right">{p.owner}</TableCell>
                                    <TableCell className="text-right" dir="ltr">{p.phone}</TableCell>
                                    <TableCell className="text-right">{p.governorate}</TableCell>
                                    <TableCell className="text-right">{p.creditLimit.toLocaleString()} ل.س</TableCell>
                                    <TableCell className="text-right">
                                        <span className={p.currentDebt > 0 ? "text-red-600 font-medium" : "text-green-600"}>
                                            {p.currentDebt.toLocaleString()} ل.س
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">{p.assignedRep}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center gap-2 justify-end">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8"
                                                onClick={() => setSelectedPharmacy(p)}
                                            >
                                                <Eye className="h-4 w-4 text-gray-500" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Edit className="h-4 w-4 text-blue-500" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Trash2 className="h-4 w-4 text-red-400" />
                                            </Button>
                                        </div>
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