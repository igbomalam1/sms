"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, BookMarked,
  DollarSign, FileCheck, Laptop, Image, Newspaper, Calendar,
  Bell, LogOut, ChevronLeft, Settings, ClipboardList, PlayCircle, UserPlus, BarChart3,
  Wallet, UserCheck, DoorOpen, Library, Bus, ShieldCheck, FileText, BadgeDollarSign
} from "lucide-react";
import { useDemo } from "@/lib/demo/use-demo-store";
import { can, roleLabel } from "@/lib/demo/store";

type NavItem = { href: string; label: string; icon: any; action?: string; roles?: string[] };

const navItems: NavItem[] = [
  { href: "/admin/dashboard", label: "Command Centre", icon: LayoutDashboard, action: "view_admin_dashboard" },
  { href: "/admin/bursary", label: "Bursary / Finance", icon: Wallet, action: "view_finance" },
  { href: "/admin/fees", label: "Fees & Billing", icon: BadgeDollarSign, action: "manage_fees" },
  { href: "/admin/payroll", label: "Payroll", icon: DollarSign, action: "manage_payroll" },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/admissions", label: "Admissions", icon: UserPlus },
  { href: "/admin/staff", label: "Staff", icon: Users },
  { href: "/admin/teachers", label: "Staff", icon: GraduationCap },
  { href: "/admin/classes", label: "Classes", icon: BookOpen },
  { href: "/admin/subjects", label: "Subjects", icon: BookMarked },
  { href: "/admin/attendance", label: "Staff Attendance", icon: UserCheck, action: "view_staff_attendance" },
  { href: "/admin/student-attendance", label: "Student Attendance", icon: DoorOpen },
  { href: "/admin/exams", label: "Examiner Workspace", icon: ClipboardList, action: "print_exams" },
  { href: "/admin/results", label: "Results", icon: FileCheck, action: "manage_results" },
  { href: "/admin/cbt", label: "CBT", icon: Laptop },
  { href: "/admin/announcements", label: "Announcements", icon: Bell },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/elearning", label: "E-Learning", icon: PlayCircle },
  { href: "/admin/library", label: "Library", icon: Library, action: "manage_library" },
  { href: "/admin/transport", label: "Transport", icon: Bus, action: "manage_transport" },
  { href: "/admin/gallery", label: "Gallery", icon: Image },
  { href: "/admin/news", label: "News", icon: Newspaper },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/settings", label: "Settings", icon: Settings, action: "manage_settings" },
];

export function AdminSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, setSessionUser } = useDemo();
  const role = session?.role;

  const visible = navItems.filter(item => {
    if (!item.action) return true;
    // allow admins/broad roles to see most; specific actions use can()
    if (item.action === 'view_admin_dashboard') return can(role, 'view_admin_dashboard') || can(role, 'view_finance') || can(role, 'print_exams') || can(role, 'manage_library') || can(role, 'manage_transport') || can(role,'gate_ops');
    return can(role, item.action) || can(role, 'view_admin_dashboard');
  });

  return (
    <aside
      className={cn(
        "bg-gray-900 text-white h-screen sticky top-0 transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        {!collapsed && (
          <Link href="/admin/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">D</span>
            </div>
            <div>
              <span className="font-bold block leading-tight">DevI SMS</span>
              <span className="text-[10px] text-gray-400 block leading-tight">{role ? roleLabel(role) : 'Admin'}</span>
            </div>
          </Link>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-gray-800 transition-colors"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto space-y-1 px-2">
        {visible.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-800",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="ml-3">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-gray-800">
        <button onClick={() => { setSessionUser(null); router.push("/auth/login"); }} className={cn(
          "flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors",
          collapsed && "justify-center"
        )}>
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </aside>
  );
}


