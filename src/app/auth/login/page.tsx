"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { SITE_NAME } from "@/lib/constants";
import { Eye, EyeOff, LogIn, Shield, GraduationCap, BookOpen, Users, Wallet, ClipboardCheck, DoorOpen, Library, Bus, UserCog } from "lucide-react";
import { loadStore, setSession, roleHome, roleLabel } from "@/lib/demo/store";
import type { Role } from "@/lib/demo/types";

const portalTypes: { role: Role; label: string; description: string; icon: any; color: string; userId: string }[] = [
  { role: "super_admin", label: "Owner Portal", description: "School-wide oversight", icon: Shield, color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100", userId: "u_owner" },
  { role: "admin", label: "Admin / Principal", description: "Operations & approvals", icon: UserCog, color: "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100", userId: "u_admin" },
  { role: "accountant", label: "Bursary Portal", description: "Fees, payments & payroll", icon: Wallet, color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100", userId: "u_bursar" },
  { role: "examiner", label: "Examiner Portal", description: "Exam papers & results", icon: ClipboardCheck, color: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100", userId: "u_exam" },
  { role: "teacher", label: "Teacher Portal", description: "Classes, attendance & exams", icon: BookOpen, color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100", userId: "u_teacher1" },
  { role: "gate", label: "Gate Personnel", description: "Arrival & pickup checks", icon: DoorOpen, color: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100", userId: "u_gate" },
  { role: "parent", label: "Parent Portal", description: "Children, fees & results", icon: Users, color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100", userId: "u_parent" },
  { role: "student", label: "Student Portal", description: "Academics & attendance", icon: GraduationCap, color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100", userId: "u_student1" },
  { role: "librarian", label: "Librarian", description: "Books & borrowing", icon: Library, color: "bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-100", userId: "u_librarian" },
  { role: "transport", label: "Transport Officer", description: "Routes & boarding", icon: Bus, color: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100", userId: "u_transport" },
];

export default function LoginPage() {
  const [store] = useState(() => loadStore());
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    // Demo auth (local). Production Supabase auth remains in codebase for real use.
    const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
      setError("Invalid demo credentials. Use a demo portal button below or see demo accounts list.");
      setIsLoading(false);
      return;
    }
    setSession(user);
    window.location.assign(roleHome(user.role));
  };

  const handlePortalClick = (userId: string) => {
    const user = store.users.find(u => u.id === userId);
    if (!user) return;
    setSession(user);
    window.location.assign(roleHome(user.role));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-6 items-start">
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2">
              <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-blue-600 font-bold">D</span>
              </div>
              <span className="text-white font-bold text-2xl">{SITE_NAME}</span>
            </Link>
            <p className="text-blue-100 text-sm mt-2">School Management System — demo access</p>
          </div>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 text-center">Sign In</h2>
              <p className="text-sm text-gray-500 text-center mt-1">
                Use a demo account or sign in with credentials
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input id="email" label="Email Address" type="email" placeholder="owner@school.com" value={email} onChange={e => setEmail(e.target.value)} required />
                <div className="relative">
                  <Input id="password" label="Password" type={showPassword ? "text" : "password"} placeholder="demo123" value={password} onChange={e => setPassword(e.target.value)} required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <span className="text-gray-400">Demo password: <span className="font-mono text-gray-600">demo123</span></span>
                </div>
                <Button type="submit" isLoading={isLoading} className="w-full">
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center mb-3">Quick demo access (one click)</p>
                <div className="grid grid-cols-2 gap-2">
                  {portalTypes.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <button key={portal.userId} onClick={() => handlePortalClick(portal.userId)}
                        className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${portal.color}`}>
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

        <Card className="bg-white/95 backdrop-blur hidden lg:block">
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Demo accounts (all use password: demo123)</h3>
            <p className="text-xs text-gray-500 mt-1">These accounts let you demonstrate the full proposal workflows end-to-end.</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm max-h-[560px] overflow-auto pr-1">
              {store.users.filter(u => ['super_admin','admin','accountant','examiner','teacher','gate','parent','student','librarian','transport','principal','ict'].includes(u.role)).map(u => (
                <div key={u.id} className="flex items-center justify-between gap-3 border border-gray-100 rounded-lg p-2 hover:bg-gray-50">
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">{roleLabel(u.role)}</div>
                    <div className="text-xs text-gray-500 truncate">{u.name} — {u.email}</div>
                  </div>
                  <button onClick={() => handlePortalClick(u.id)} className="text-xs px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 shrink-0">Open</button>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-500 mt-4">Demo mode uses localStorage for interactive flows (attendance codes, payment approvals, exam submission/printing, result publishing). Existing Supabase wiring remains in the project for real backend use.</p>
          </CardContent>
        </Card>
      </div>
      <FeedbackModal open={!!error} onClose={() => setError("")} message={error} type="error" title="Sign in failed" />
    </div>
  );
}
