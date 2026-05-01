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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Plus,
    Edit,
    Trash2,
    Warehouse,
    MapPin,
    Phone,
} from "lucide-react";

// بيانات وهمية للمستودعات
const initialWarehouses = [
    {
        id: "1",
        name: "المستودع الرئيسي - دمشق",
        governorate: "دمشق",
        address: "المزة - شارع 11",
        phone: "0119876543",
        status: "نشط",
    },
    {
        id: "2",
        name: "فرع حلب",
        governorate: "حلب",
        address: "الفرقان - جانب الجامع",
        phone: "0218765432",
        status: "نشط",
    },
    {
        id: "3",
        name: "فرع حمص",
        governorate: "حمص",
        address: "الوعر - ساحة الشهداء",
        phone: "0317654321",
        status: "متوقف",
    },
    {
        id: "4",
        name: "فرع اللاذقية",
        governorate: "اللاذقية",
        address: "الزراعة - خلف المشفى",
        phone: "0416543210",
        status: "نشط",
    },
];

const governorates = [
    "دمشق", "حلب", "حمص", "اللاذقية", "طرطوس",
    "حماة", "دير الزور", "الرقة", "الحسكة", "السويداء",
    "درعا", "القنيطرة", "إدلب", "ريف دمشق",
];

type Warehouse = typeof initialWarehouses[number];

export default function WarehousesPage() {
    const [warehouses, setWarehouses] = useState(initialWarehouses);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        governorate: "",
        address: "",
        phone: "",
        status: "نشط",
    });

    const openNew = () => {
        setEditingWarehouse(null);
        setFormData({ name: "", governorate: "", address: "", phone: "", status: "نشط" });
        setOpenDialog(true);
    };

    const openEdit = (wh: Warehouse) => {
        setEditingWarehouse(wh);
        setFormData({
            name: wh.name,
            governorate: wh.governorate,
            address: wh.address,
            phone: wh.phone,
            status: wh.status,
        });
        setOpenDialog(true);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingWarehouse) {
            setWarehouses(
                warehouses.map((w) =>
                    w.id === editingWarehouse.id ? { ...w, ...formData } : w
                )
            );
        } else {
            const newId = (warehouses.length + 1).toString();
            setWarehouses([...warehouses, { id: newId, ...formData }]);
        }
        setOpenDialog(false);
    };

    const handleDelete = (id: string) => {
        if (confirm("هل أنت متأكد من حذف هذا المستودع؟")) {
            setWarehouses(warehouses.filter((w) => w.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            {/* رأس الصفحة */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">المستودعات والفروع</h1>
                    <p className="text-gray-500 mt-1">إدارة مستودعات وفروع الشركة</p>
                </div>
                <Button onClick={openNew} className="gap-2">
                    <Plus className="h-4 w-4" />
                    إضافة مستودع
                </Button>
            </div>

            {/* حوار إضافة / تعديل */}
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-right">
                            {editingWarehouse ? "تعديل مستودع" : "إضافة مستودع جديد"}
                        </DialogTitle>
                        <DialogDescription className="text-right">
                            {editingWarehouse
                                ? "عدّل بيانات المستودع"
                                : "أدخل بيانات المستودع الجديد"}
                        </DialogDescription>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleSave}>
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-right block">
                                اسم المستودع
                            </Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-right block">المحافظة</Label>
                                <Select
                                    value={formData.governorate}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, governorate: value || "" })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="اختر" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {governorates.map((g) => (
                                            <SelectItem key={g} value={g}>
                                                {g}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="text-right block">
                                    الهاتف
                                </Label>
                                <Input
                                    id="phone"
                                    dir="ltr"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address" className="text-right block">
                                العنوان التفصيلي
                            </Label>
                            <Input
                                id="address"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-right block">الحالة</Label>
                            <Select
                                value={formData.status}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, status: value || "نشط" })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="اختر الحالة" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="نشط">نشط</SelectItem>
                                    <SelectItem value="متوقف">متوقف</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex gap-3 justify-end pt-2">
                            <Button variant="outline" type="button" onClick={() => setOpenDialog(false)}>
                                إلغاء
                            </Button>
                            <Button type="submit">{editingWarehouse ? "حفظ التغييرات" : "إنشاء المستودع"}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* جدول المستودعات */}
            <Card className="border-gray-200">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50/50">
                                <TableHead className="text-right font-bold text-gray-700">الاسم</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المحافظة</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">العنوان</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الهاتف</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الحالة</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">إجراءات</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {warehouses.map((wh) => (
                                <TableRow key={wh.id} className="hover:bg-gray-50/50">
                                    <TableCell className="text-right font-semibold">{wh.name}</TableCell>
                                    <TableCell className="text-right">{wh.governorate}</TableCell>
                                    <TableCell className="text-right">{wh.address}</TableCell>
                                    <TableCell className="text-right" dir="ltr">{wh.phone}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge
                                            className={
                                                wh.status === "نشط"
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-gray-50 text-gray-500"
                                            }
                                        >
                                            {wh.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center gap-2 justify-end">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(wh)}>
                                                <Edit className="h-4 w-4 text-blue-500" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(wh.id)}>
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