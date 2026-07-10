"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { SITE_NAME } from "@/lib/constants";
import { Eye, EyeOff, LogIn, Shield, GraduationCap, BookOpen, Users } from "lucide-react";

const portalTypes = [
  {
    role: "admin",
    label: "Admin Portal",
    description: "Manage school operations",
    icon: Shield,
    color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100",
    path: "/admin/dashboard",
  },
  {
    role: "teacher",
    label: "Teacher Portal",
    description: "Classes, assignments & grading",
    icon: BookOpen,
    color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100",
    path: "/teacher/dashboard",
  },
  {
    role: "student",
    label: "Student Portal",
    description: "Academics, attendance & results",
    icon: GraduationCap,
    color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100",
    path: "/student/dashboard",
  },
  {
    role: "parent",
    label: "Parent Portal",
    description: "Monitor your child's progress",
    icon: Users,
    color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100",
    path: "/parent/dashboard",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Auth logic will connect to Supabase
    setTimeout(() => setIsLoading(false), 2000);
  };

  const handlePortalClick = (path: string) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-blue-600 font-bold">D</span>
            </div>
            <span className="text-white font-bold text-2xl">{SITE_NAME}</span>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 text-center">Sign In</h2>
            <p className="text-sm text-gray-500 text-center mt-1">
              Access your portal dashboard
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                required
              />
              <div className="relative">
                <Input
                  id="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <Link href="/auth/forgot-password" className="text-blue-600 hover:text-blue-700">
                  Forgot password?
                </Link>
              </div>
              <Button type="submit" isLoading={isLoading} className="w-full">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center mb-3">Or explore a portal demo</p>
              <div className="grid grid-cols-2 gap-2">
                {portalTypes.map((portal) => {
                  const Icon = portal.icon;
                  return (
                    <button
                      key={portal.role}
                      onClick={() => handlePortalClick(portal.path)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${portal.color}`}
                    >
                      <Icon className="h-4 w-4 mb-1" />
                      <div className="text-xs font-semibold">{portal.label}</div>
                      <div className="text-[10px] opacity-70">{portal.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
