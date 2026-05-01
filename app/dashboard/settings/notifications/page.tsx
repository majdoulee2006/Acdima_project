"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Save, Bell, Mail } from "lucide-react";

export default function NotificationsPage() {
    const [settings, setSettings] = useState({
        lowStockEnabled: true,
        lowStockThreshold: 100,
        lowStockNotifyInApp: true,
        lowStockNotifyEmail: false,

        expiryEnabled: true,
        expiryMonths: 3, // تنبيه قبل 3 أشهر
        expiryNotifyInApp: true,
        expiryNotifyEmail: true,

        emailHost: "smtp.akbeetra.com",
        emailPort: "587",
        emailUser: "noreply@akbeetra.com",
        emailPass: "",
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // هنا سيتم استدعاء API لاحقًا
        toast.success("تم حفظ إعدادات التنبيهات بنجاح");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">إعدادات التنبيهات والإشعارات</h1>
                <p className="text-gray-500 mt-1">التحكم بالتنبيهات التلقائية للمخزون والصلاحية وطرق الإشعار</p>
            </div>

            <form onSubmit={handleSave}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* بطاقة تنبيهات المخزون المنخفض */}
                    <Card className="border-gray-200">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg font-bold">تنبيهات المخزون المنخفض</CardTitle>
                                <Badge variant={settings.lowStockEnabled ? "default" : "outline"}>
                                    {settings.lowStockEnabled ? "مفعل" : "معطل"}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="flex items-center justify-between">
                                <Label className="text-sm">تفعيل تنبيه المخزون المنخفض</Label>
                                <Switch
                                    checked={settings.lowStockEnabled}
                                    onCheckedChange={(v) => setSettings({ ...settings, lowStockEnabled: v })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>الحد الأدنى العام للتنبيه (وحدة)</Label>
                                <Input
                                    type="number"
                                    value={settings.lowStockThreshold}
                                    onChange={(e) => setSettings({ ...settings, lowStockThreshold: +e.target.value })}
                                    disabled={!settings.lowStockEnabled}
                                    className="w-32"
                                />
                                <p className="text-xs text-gray-400">سيظهر تنبيه عندما يقل المخزون عن هذا الرقم</p>
                            </div>

                            <div className="flex items-center justify-between">
                                <Label className="text-sm">إشعار داخل النظام</Label>
                                <Switch
                                    checked={settings.lowStockNotifyInApp}
                                    onCheckedChange={(v) => setSettings({ ...settings, lowStockNotifyInApp: v })}
                                    disabled={!settings.lowStockEnabled}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <Label className="text-sm">إشعار عبر البريد الإلكتروني</Label>
                                <Switch
                                    checked={settings.lowStockNotifyEmail}
                                    onCheckedChange={(v) => setSettings({ ...settings, lowStockNotifyEmail: v })}
                                    disabled={!settings.lowStockEnabled}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* بطاقة تنبيهات انتهاء الصلاحية */}
                    <Card className="border-gray-200">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg font-bold">تنبيهات انتهاء الصلاحية</CardTitle>
                                <Badge variant={settings.expiryEnabled ? "default" : "outline"}>
                                    {settings.expiryEnabled ? "مفعل" : "معطل"}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="flex items-center justify-between">
                                <Label className="text-sm">تفعيل تنبيه انتهاء الصلاحية</Label>
                                <Switch
                                    checked={settings.expiryEnabled}
                                    onCheckedChange={(v) => setSettings({ ...settings, expiryEnabled: v })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>التنبيه قبل (عدد الأشهر)</Label>
                                <Select
                                    value={String(settings.expiryMonths)}
                                    onValueChange={(v) => setSettings({ ...settings, expiryMonths: +v })}
                                    disabled={!settings.expiryEnabled}
                                >
                                    <SelectTrigger className="w-40">
                                        <SelectValue placeholder="اختر" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">شهر واحد</SelectItem>
                                        <SelectItem value="2">شهران</SelectItem>
                                        <SelectItem value="3">3 أشهر</SelectItem>
                                        <SelectItem value="6">6 أشهر</SelectItem>
                                        <SelectItem value="12">12 شهر</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-gray-400">ستظهر التشغيلات القريبة من الانتهاء كتنبيه</p>
                            </div>

                            <div className="flex items-center justify-between">
                                <Label className="text-sm">إشعار داخل النظام</Label>
                                <Switch
                                    checked={settings.expiryNotifyInApp}
                                    onCheckedChange={(v) => setSettings({ ...settings, expiryNotifyInApp: v })}
                                    disabled={!settings.expiryEnabled}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <Label className="text-sm">إشعار عبر البريد الإلكتروني</Label>
                                <Switch
                                    checked={settings.expiryNotifyEmail}
                                    onCheckedChange={(v) => setSettings({ ...settings, expiryNotifyEmail: v })}
                                    disabled={!settings.expiryEnabled}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* بطاقة إعدادات البريد الإلكتروني (اختياري) */}
                <div className="mt-6">
                    <Card className="border-gray-200">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <Mail className="h-5 w-5" />
                                إعدادات خادم البريد الإلكتروني
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>خادم SMTP</Label>
                                    <Input
                                        value={settings.emailHost}
                                        onChange={(e) => setSettings({ ...settings, emailHost: e.target.value })}
                                        placeholder="smtp.akbeetra.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>المنفذ</Label>
                                    <Input
                                        value={settings.emailPort}
                                        onChange={(e) => setSettings({ ...settings, emailPort: e.target.value })}
                                        placeholder="587"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>اسم المستخدم</Label>
                                    <Input
                                        value={settings.emailUser}
                                        onChange={(e) => setSettings({ ...settings, emailUser: e.target.value })}
                                        placeholder="noreply@akbeetra.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>كلمة المرور</Label>
                                    <Input
                                        type="password"
                                        value={settings.emailPass}
                                        onChange={(e) => setSettings({ ...settings, emailPass: e.target.value })}
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                هذه الإعدادات ضرورية لإرسال تنبيهات البريد الإلكتروني للموظفين والصيدليات.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* زر الحفظ */}
                <div className="mt-8 flex justify-end">
                    <Button type="submit" className="gap-2">
                        <Save className="h-4 w-4" />
                        حفظ جميع الإعدادات
                    </Button>
                </div>
            </form>
        </div>
    );
}