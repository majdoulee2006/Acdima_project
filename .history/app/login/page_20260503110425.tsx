"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { Eye, EyeOff, LogIn, Pill, Warehouse } from "lucide-react";

const formSchema = z.object({
  email: z.string().email("يرجى إدخال بريد إلكتروني صالح"),
  password: z.string().min(6, "كلمة المرور لا تقل عن 6 أحرف"),
});

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
    // هنا سيتم ربط Axios لاحقاً
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-emerald-50 via-white to-sky-50 p-4">
      {/* زخرفة خلفية دائرية */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-2000" />

      <Card className="relative w-full max-w-md shadow-2xl border-gray-100 bg-white/80 backdrop-blur-sm">
        {/* شعار */}
        <CardHeader className="text-center space-y-4 pb-2">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Warehouse className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary tracking-tight">
            أكبيطرة
          </CardTitle>
          <CardDescription className="text-base text-gray-500">
            نظام إدارة المستودعات والمبيعات
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* حقل البريد الإلكتروني */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-right block font-medium">
                البريد الإلكتروني
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@akbeetra.com"
                dir="ltr"
                className={`text-left h-11 ${errors.email ? "border-red-400" : ""}`}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs text-right mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* حقل كلمة المرور */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-right block font-medium"
              >
                كلمة المرور
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  dir="ltr"
                  className={`text-left h-11 pl-10 ${errors.password ? "border-red-400" : ""}`}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs text-right mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* زر تسجيل الدخول */}
            <Button
              type="submit"
              className="w-full h-11 text-lg font-semibold gap-2 mt-6"
            >
              {/* <LogIn className="h-5 w-5" /> */}
              تسجيل الدخول
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col items-center gap-4 pb-6">
          <button className="text-sm text-primary hover:underline font-medium transition-all hover:text-primary/80">
            نسيت كلمة المرور؟
          </button>
          <p className="text-xs text-gray-400">
            © 2026 أكبيطرة. جميع الحقوق محفوظة
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
