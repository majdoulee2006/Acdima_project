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
    Search,
    Edit,
    Trash2,
    UserPlus,
    Settings,
    Users,
} from "lucide-react";

// تعريف الأدوار
const ROLES = [
    { value: "sales_rep", label: "مندوب مبيعات" },
    { value: "sales_manager", label: "مدير مبيعات" },
    { value: "finance", label: "مدير مالية / محاسب" },
    { value: "warehouse", label: "أمين مستودع" },
    { value: "admin", label: "مدير عام" },
];

// بيانات وهمية
const initialUsers = [
    {
        id: "1",
        name: "أحمد محمد",
        email: "ahmed@akbeetra.com",
        role: "sales_rep",
        governorate: "دمشق",
        manager: "خالد وليد",
        status: "نشط",
    },
    {
        id: "2",
        name: "سامر علي",
        email: "samer@akbeetra.com",
        role: "sales_manager",
        governorate: "حلب",
        manager: "-",
        status: "نشط",
    },
    {
        id: "3",
        name: "خالد وليد",
        email: "khaled@akbeetra.com",
        role: "sales_manager",
        governorate: "دمشق",
        manager: "-",
        status: "نشط",
    },
    {
        id: "4",
        name: "محمود ناصر",
        email: "mahmoud@akbeetra.com",
        role: "finance",
        governorate: "كل المحافظات",
        manager: "-",
        status: "نشط",
    },
    {
        id: "5",
        name: "عمر سعيد",
        email: "omar@akbeetra.com",
        role: "warehouse",
        governorate: "دمشق",
        manager: "-",
        status: "متوقف",
    },
    {
        id: "6",
        name: "علي إدريس",
        email: "ali@akbeetra.com",
        role: "admin",
        governorate: "كل المحافظات",
        manager: "-",
        status: "نشط",
    },
];

const governorates = [
    "دمشق", "حلب", "حمص", "اللاذقية", "طرطوس",
    "حماة", "دير الزور", "الرقة", "الحسكة", "السويداء",
    "درعا", "القنيطرة", "إدلب", "ريف دمشق", "كل المحافظات",
];

export default function SettingsPage() {
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");
    const [filterRole, setFilterRole] = useState("all");
    const [editingUser, setEditingUser] = useState<initialUsers | null>(null);
    const [openDialog, setOpenDialog] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "",
        governorate: "",
        manager: "",
        password: "",
    });

    const filtered = users.filter((u) => {
        const matchSearch = u.name.includes(search) || u.email.includes(search);
        const matchRole = filterRole === "all" || u.role === filterRole;
        return matchSearch && matchRole;
    });

    const openNew = () => {
        setEditingUser(null);
        setFormData({ name: "", email: "", role: "", governorate: "", manager: "", password: "" });
        setOpenDialog(true);
    };

    const openEdit = (user: initialUsers) => {
        setEditingUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            role: user.role,
            governorate: user.governorate,
            manager: user.manager === "-" ? "" : user.manager,
            password: "",
        });
        setOpenDialog(true);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser) {
            setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...formData, manager: formData.manager || "-" } : u)));
        } else {
            const newUser = {
                id: (users.length + 1).toString(),
                ...formData,
                manager: formData.manager || "-",
                status: "نشط",
            };
            setUsers([...users, newUser]);
        }
        setOpenDialog(false);
    };

    const handleDelete = (id: string) => {
        if (confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
            setUsers(users.filter((u) => u.id !== id));
        }
    };

    const getRoleLabel = (role: string) => ROLES.find((r) => r.value === role)?.label || role;

    return (
        <div className="space-y-6">
            {/* رأس الصفحة */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">الإعدادات</h1>
                    <p className="text-gray-500 mt-1">إدارة المستخدمين وصلاحيات النظام</p>
                </div>
                <Button onClick={openNew} className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    إضافة مستخدم
                </Button>
            </div>

            {/* حوار إضافة / تعديل */}
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-right">{editingUser ? "تعديل مستخدم" : "إضافة مستخدم جديد"}</DialogTitle>
                        <DialogDescription className="text-right">
                            {editingUser ? "عدّل بيانات المستخدم" : "أدخل بيانات المستخدم الجديد"}
                        </DialogDescription>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleSave}>
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-right block">الاسم الكامل</Label>
                            <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-right block">البريد الإلكتروني</Label>
                            <Input id="email" type="email" dir="ltr" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-right block">الدور الوظيفي</Label>
                            <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value || "" })}>
                                <SelectTrigger><SelectValue placeholder="اختر الدور" /></SelectTrigger>
                                <SelectContent>
                                    {ROLES.map((r) => (<SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-right block">المحافظة</Label>
                            <Select value={formData.governorate} onValueChange={(value) => setFormData({ ...formData, governorate: value || "" })}>
                                <SelectTrigger><SelectValue placeholder="اختر المحافظة" /></SelectTrigger>
                                <SelectContent>
                                    {governorates.map((g) => (<SelectItem key={g} value={g}>{g}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>
                        {(formData.role === "sales_rep") && (
                            <div className="space-y-2">
                                <Label className="text-right block">مدير المبيعات المباشر</Label>
                                <Select value={formData.manager} onValueChange={(value) => setFormData({ ...formData, manager: value || "" })}>
                                    <SelectTrigger><SelectValue placeholder="اختر المدير" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="خالد وليد">خالد وليد</SelectItem>
                                        <SelectItem value="سامر علي">سامر علي</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                        {!editingUser && (
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-right block">كلمة المرور</Label>
                                <Input id="password" type="password" placeholder="اتركه فارغاً لتوليد تلقائي" dir="ltr" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                            </div>
                        )}
                        <div className="flex gap-3 justify-end pt-2">
                            <Button variant="outline" type="button" onClick={() => setOpenDialog(false)}>إلغاء</Button>
                            <Button type="submit">{editingUser ? "حفظ التغييرات" : "إنشاء المستخدم"}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* بحث وفلترة */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="بحث بالاسم أو البريد..." className="pr-10" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select value={filterRole} onValueChange={(value) => setFilterRole(value || "all")}>
                    <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="الدور" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">كل الأدوار</SelectItem>
                        {ROLES.map((r) => (<SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>))}
                    </SelectContent>
                </Select>
            </div>

            {/* جدول المستخدمين */}
            <Card className="border-gray-200">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50/50">
                                <TableHead className="text-right font-bold text-gray-700">الاسم</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">البريد</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الدور</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المحافظة</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">المشرف</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">الحالة</TableHead>
                                <TableHead className="text-right font-bold text-gray-700">إجراءات</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((u) => (
                                <TableRow key={u.id} className="hover:bg-gray-50/50">
                                    <TableCell className="text-right font-semibold">{u.name}</TableCell>
                                    <TableCell className="text-right" dir="ltr">{u.email}</TableCell>
                                    <TableCell className="text-right"><Badge variant="outline">{getRoleLabel(u.role)}</Badge></TableCell>
                                    <TableCell className="text-right">{u.governorate}</TableCell>
                                    <TableCell className="text-right">{u.manager}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge className={u.status === "نشط" ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"}>{u.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center gap-2 justify-end">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(u)}>
                                                <Edit className="h-4 w-4 text-blue-500" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(u.id)}>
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