"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { Users, DollarSign, FileCheck, Bell, CalendarDays } from "lucide-react";

export default function ParentDashboard() {
  const { store, session } = useDemo();
  const children = store.students.filter((s) => (session?.linkedStudentIds || []).includes(s.id));
  const childIds = new Set(children.map((c) => c.id));
  const myPayments = store.payments.filter((p) => childIds.has(p.studentId));
  const outstanding = myPayments.reduce((s, p) => s + p.balance, 0);
  const publishedResults = store.results.filter((r) => childIds.has(r.studentId) && r.status === "published");
  const notes = store.notifications.filter((n) => n.toRole === "parent").slice(0, 4);
  const attendance = store.studentAttendance.filter((a) => childIds.has(a.studentId));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
        <p className="text-gray-500">Monitor your child/ward&apos;s attendance, fees, and published results.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Children Linked", value: String(children.length), icon: Users, color: "bg-blue-500" },
          { label: "Outstanding Fees", value: formatCurrency(outstanding), icon: DollarSign, color: outstanding > 0 ? "bg-red-500" : "bg-green-600" },
          { label: "Published Results", value: String(publishedResults.length), icon: FileCheck, color: "bg-purple-500" },
          { label: "Notifications", value: String(store.notifications.filter((n) => n.toRole === "parent" && !n.read).length), icon: Bell, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={s.color + " p-3 rounded-lg"}><Icon className="h-6 w-6 text-white" /></div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        {children.map((child) => {
          const childResults = publishedResults.filter((r) => r.studentId === child.id);
          const avg = childResults.length ? Math.round(childResults.reduce((s, r) => s + r.total, 0) / childResults.length) : 0;
          const childPayments = myPayments.filter((p) => p.studentId === child.id);
          const bal = childPayments.reduce((s, p) => s + p.balance, 0);
          const att = attendance.filter((a) => a.studentId === child.id);
          const present = att.filter((a) => a.status === "verified").length;
          const attPct = att.length ? Math.round((present / att.length) * 100) : 0;
          return (
            <Card key={child.id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-700 font-medium">{child.firstName[0]}{child.lastName[0]}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{child.firstName} {child.lastName}</h3>
                      <p className="text-sm text-gray-500">{child.className} | {child.admissionNo}</p>
                    </div>
                  </div>
                  <Badge variant={child.status === "active" ? "success" : "gray"}>{child.status}</Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Attendance</p><p className={`text-lg font-bold mt-1 ${attPct >= 85 ? "text-green-600" : "text-amber-600"}`}>{attPct}%</p></div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Avg (published)</p><p className={`text-lg font-bold mt-1 ${avg >= 70 ? "text-green-600" : "text-amber-600"}`}>{avg}%</p></div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Fee Balance</p><p className={`text-lg font-bold mt-1 ${bal > 0 ? "text-red-600" : "text-green-600"}`}>{formatCurrency(bal)}</p></div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Class</p><p className="text-sm font-medium mt-2 text-gray-700">{child.className}</p></div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {children.length === 0 && <Card><CardContent className="p-6 text-gray-500">No linked children found for this demo parent account.</CardContent></Card>}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3"><h2 className="font-semibold text-gray-900">Recent Notifications</h2><Link href="/parent/notifications" className="text-sm text-purple-600">View all</Link></div>
            <div className="space-y-3">
              {notes.map((n) => (<div key={n.id} className="p-3 bg-gray-50 rounded-lg"><p className="text-sm font-medium text-gray-900">{n.title}</p><p className="text-xs text-gray-500 mt-1">{n.message}</p></div>))}
              {notes.length === 0 && <p className="text-sm text-gray-500">No notifications yet.</p>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <h2 className="font-semibold text-gray-900 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Link href="/parent/attendance" className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center gap-2"><CalendarDays className="h-4 w-4 text-purple-600" />Submit arrival</Link>
              <Link href="/parent/payments" className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center gap-2"><DollarSign className="h-4 w-4 text-purple-600" />Fees &amp; payments</Link>
              <Link href="/parent/results" className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center gap-2"><FileCheck className="h-4 w-4 text-purple-600" />View results</Link>
              <Link href="/parent/notifications" className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center gap-2"><Bell className="h-4 w-4 text-purple-600" />Notifications</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
