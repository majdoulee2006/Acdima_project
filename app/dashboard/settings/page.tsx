import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Users, Warehouse, ArrowLeft, Bell } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">الإعدادات</h1>
                <p className="text-gray-500">اختر القسم الذي تريد إدارته</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link href="/dashboard/settings/users">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-gray-200">
                        <CardContent className="p-8 text-center">
                            <Users className="h-12 w-12 mx-auto text-blue-500 mb-4" />
                            <h2 className="text-xl font-bold text-gray-900 mb-2">إدارة المستخدمين</h2>
                            <p className="text-gray-500">إضافة وتعديل حسابات الموظفين والمندوبين</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/dashboard/settings/warehouses">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-gray-200">
                        <CardContent className="p-8 text-center">
                            <Warehouse className="h-12 w-12 mx-auto text-green-500 mb-4" />
                            <h2 className="text-xl font-bold text-gray-900 mb-2">المستودعات والفروع</h2>
                            <p className="text-gray-500">إدارة مواقع التخزين وفروع الشركة</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/dashboard/settings/notifications">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-gray-200">
                        <CardContent className="p-8 text-center">
                            <Bell className="h-12 w-12 mx-auto text-orange-500 mb-4" />
                            <h2 className="text-xl font-bold text-gray-900 mb-2">التنبيهات والإشعارات</h2>
                            <p className="text-gray-500">ضبط تنبيهات المخزون والصلاحية وطرق التواصل</p>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    );
}