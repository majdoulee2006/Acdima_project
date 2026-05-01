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
  DialogTrigger,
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
  Users,
  Phone,
  MapPin,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import Link from "next/link";

// بيانات تجريبية
const initialReps = [
  {
    id: "1",
    name: "أحمد محمد",
    phone: "0991234567",
    governorate: "دمشق",
    area: "المزة - كفرسوسة",
    target: "5,000,000",
    achieved: "4,200,000",
    pharmacies: 45,
    status: "نشط",
  },
  {
    id: "2",
    name: "سامر علي",
    phone: "0992345678",
    governorate: "حلب",
    area: "سليمان الحلبي - الفرقان",
    target: "4,500,000",ِ
    achieved: "3,800,000",
    pharmacies: 38,
    status: "نشط",
  },
  {
    id: "3",
    name: "خالد وليد",
    phone: "0993456789",
    governorate: "حمص",
    area: "الوعر - دير بعلبة",
    target: "4,000,000",
    achieved: "4,100,000",
    pharmacies: 42,
    status: "نشط",
  },
  {
    id: "4",
    name: "محمود ناصر",
    phone: "0994567890",
    governorate: "اللاذقية",
    area: "الزراعة - الشاطئ الأزرق",
    target: "3,500,000",
    achieved: "2,100,000",
    pharmacies: 30,
    status: "متوقف",
  },
  {
    id: "5",
    name: "عمر سعيد",
    phone: "0995678901",
    governorate: "طرطوس",
    area: "الكرنيش - بانياس",
    target: "3,000,000",
    achieved: "2,800,000",
    pharmacies: 25,
    status: "نشط",
  },
];

const governorates = [
  "دمشق",
  "حلب",
  "حمص",
  "اللاذقية",
  "طرطوس",
  "حماة",
  "دير الزور",
  "الرقة",
  "الحسكة",
  "السويداء",
  "درعا",
  "القنيطرة",
  "إدلب",
  "ريف دمشق",
];

export default function SalesRepsPage() {
  const [reps] = useState(initialReps);
  const [search, setSearch] = useState("");
  const [filterGov, setFilterGov] = useState("all");
  const [openAdd, setOpenAdd] = useState(false);

  const filtered = reps.filter((rep) => {
    const matchSearch = rep.name.includes(search) || rep.phone.includes(search);
    const matchGov = filterGov === "all" || rep.governorate === filterGov;
    return matchSearch && matchGov;
  });

  const totalReps = reps.length;
  const activeReps = reps.filter((r) => r.status === "نشط").length;
  const totalAchieved = reps.reduce((sum, r) => {
    return sum + parseFloat(r.achieved.replace(/,/g, ""));
  }, 0);

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">المندوبين</h1>
          <p className="text-gray-500 mt-1">إدارة المندوبين ومتابعة أدائهم</p>
        </div>
        <Dialog open={openAdd} onOpenChange={setOpenAdd}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              إضافة مندوب
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-right">إضافة مندوب جديد</DialogTitle>
              <DialogDescription className="text-right">
                أدخل بيانات المندوب الجديد
              </DialogDescription>
            </DialogHeader>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setOpenAdd(false);
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="text-right block">
                  الاسم الكامل
                </Label>
                <Input id="name" placeholder="أدخل اسم المندوب" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-right block">
                  رقم الهاتف
                </Label>
                <Input id="phone" placeholder="099xxxxxxx" dir="ltr" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-right block">المحافظة</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المحافظة" />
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
                  <Label htmlFor="area" className="text-right block">
                    المنطقة
                  </Label>
                  <Input id="area" placeholder="المنطقة" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="target" className="text-right block">
                  الهدف الشهري (ل.س)
                </Label>
                <Input id="target" placeholder="5,000,000" dir="ltr" />
              </div>
              <Button type="submit" className="w-full">
                حفظ
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* بطاقات إحصائية */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              إجمالي المندوبين
            </CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalReps}</p>
            <p className="text-xs text-gray-400">مندوب في كل المحافظات</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">النشطين</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{activeReps}</p>
            <p className="text-xs text-gray-400">مندوب نشط حالياً</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">
              إجمالي المبيعات
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {totalAchieved.toLocaleString()} ل.س
            </p>
            <p className="text-xs text-gray-400">حتى تاريخ اليوم</p>
          </CardContent>
        </Card>
      </div>

      {/* أدوات البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="بحث بالاسم أو الهاتف..."
            className="pr-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={filterGov} onValueChange={setFilterGov}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="المحافظة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل المحافظات</SelectItem>
            {governorates.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* جدول المندوبين */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead className="text-right font-bold text-gray-700">
                  الاسم
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الهاتف
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المحافظة
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المنطقة
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  الهدف
                </TableHead>
                <TableHead className="text-right font-bold text-gray-700">
                  المحقق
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
              {filtered.map((rep) => {
                const achievedNum = parseFloat(rep.achieved.replace(/,/g, ""));
                const targetNum = parseFloat(rep.target.replace(/,/g, ""));
                const progress = Math.round((achievedNum / targetNum) * 100);

                return (
                  <TableRow key={rep.id} className="hover:bg-gray-50/50">
                    <TableCell className="text-right font-semibold">
                      {rep.name}
                    </TableCell>
                    <TableCell className="text-right" dir="ltr">
                      {rep.phone}
                    </TableCell>
                    <TableCell className="text-right">
                      {rep.governorate}
                    </TableCell>
                    <TableCell className="text-right">{rep.area}</TableCell>
                    <TableCell className="text-right">
                      {rep.target} ل.س
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <span>{rep.achieved} ل.س</span>
                        <Badge
                          variant={
                            progress >= 100
                              ? "default"
                              : progress >= 70
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {progress}%
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={rep.status === "نشط" ? "default" : "outline"}
                        className={
                          rep.status === "نشط"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-gray-50 text-gray-500 border-gray-200"
                        }
                      >
                        {rep.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Link href={`/sales-reps/${rep.id}`}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <Eye className="h-4 w-4 text-gray-500" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash2 className="h-4 w-4 text-red-400" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
