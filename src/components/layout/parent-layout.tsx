"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { LayoutDashboard, DollarSign, FileCheck, LogOut, Menu, X, Users, CalendarCheck, BellRing } from "lucide-react";
import { NotificationPanel } from "@/components/ui/notification-panel";
import { DemoSessionBar } from "@/components/demo/demo-session-bar";
import { useDemo } from "@/lib/demo/use-demo-store";

const navItems = [
  { href: "/parent/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/parent/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/parent/payments", label: "Fees & Payments", icon: DollarSign },
  { href: "/parent/results", label: "Results", icon: FileCheck },
  { href: "/parent/notifications", label: "Notices", icon: BellRing },
];

export function ParentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setSessionUser } = useDemo();
  const [isOpen, setIsOpen] = useState(false);
  const logout = () => { setSessionUser(null); router.push("/auth/login"); };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center space-x-3">
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link href="/parent/dashboard" className="flex items-center space-x-2">
              <div className="h-7 w-7 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-semibold text-gray-900">Parent Portal</span>
            </Link>
          </div>
          <div className="flex items-center space-x-3">
            <NotificationPanel color="purple" />
            <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="h-4 w-4 text-purple-700" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className={cn("w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-3.5rem)] shrink-0", "hidden lg:block")}>
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}
                  className={cn("flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive ? "bg-purple-50 text-purple-700" : "text-gray-600 hover:bg-gray-50")}>
                  <Icon className="h-5 w-5 mr-3" />{item.label}
                </Link>
              );
            })}
            <button onClick={logout} className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 mt-4">
              <LogOut className="h-5 w-5 mr-3" />Logout
            </button>
          </nav>
        </aside>

        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
            <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50">
              <div className="p-4 border-b flex items-center justify-between">
                <span className="font-semibold">Navigation</span>
                <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg hover:bg-gray-100"><X className="h-5 w-5" /></button>
              </div>
              <nav className="p-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}
                      className={cn("flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        isActive ? "bg-purple-50 text-purple-700" : "text-gray-600 hover:bg-gray-50")}>
                      <Icon className="h-5 w-5 mr-3" />{item.label}
                    </Link>
                  );
                })}
                <button onClick={logout} className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 mt-4">
                  <LogOut className="h-5 w-5 mr-3" />Logout
                </button>
              </nav>
            </aside>
          </div>
        )}

        <main className="flex-1 p-6">
          <DemoSessionBar tone="purple" />
          {children}
        </main>
      </div>
    </div>
  );
}
