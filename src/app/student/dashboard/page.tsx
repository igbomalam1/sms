"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { BookOpen, CalendarCheck, FileText, DollarSign } from "lucide-react";

export default function StudentDashboard() {
  const { store, session } = useDemo();
  const studentId = (session?.linkedStudentIds || [])[0] || "stu_1";
  const student = store.students.find(s => s.id === studentId);
  const myResults = store.results.filter(r => r.studentId === studentId && r.status === "published");
  const myAttendance = store.studentAttendance.filter(a => a.studentId === studentId);
  const present = myAttendance.filter(a => a.status === "verified").length;
  const attPct = myAttendance.length ? Math.round((present / myAttendance.length) * 100) : 0;
  const myPayments = store.payments.filter(p => p.studentId === studentId);
  const balance = myPayments.reduce((s,p)=>s+p.balance,0);
  const avg = myResults.length ? Math.round(myResults.reduce((s,r)=>s+r.total,0)/myResults.length) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back, {student ? `${student.firstName} ${student.lastName}` : "Student"}</p>
        </div>
        <Badge variant="success" size="md">Active Student</Badge>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Published Results", value: String(myResults.length), icon: FileText, change: `Avg ${avg}%`, color: "bg-blue-500" },
          { label: "Assignments Due", value: String(store.assignments.filter(a=>a.status==='active').length), icon: BookOpen, change: "Active", color: "bg-yellow-500" },
          { label: "Attendance Rate", value: `${attPct}%`, icon: CalendarCheck, change: "This term", color: "bg-green-500" },
          { label: "Fee Balance", value: formatCurrency(balance), icon: DollarSign, change: balance>0?"Outstanding":"Cleared", color: balance>0?"bg-red-500":"bg-green-600" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}><CardContent className="p-4 flex items-center justify-between"><div><p className="text-sm text-gray-500">{s.label}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p><span className="text-xs text-gray-500">{s.change}</span></div><div className={`${s.color} p-3 rounded-lg`}><Icon className="h-5 w-5 text-white" /></div></CardContent></Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-gray-900">Active Assignments</h2><Link href="/student/assignments" className="text-sm text-blue-600">View all</Link></div>
          <div className="space-y-3">{store.assignments.filter(a=>a.status==='active').slice(0,4).map(a => (
            <div key={a.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"><div><p className="text-sm font-medium text-gray-900">{a.title}</p><span className="text-xs text-gray-500">{a.subject} • Due {a.dueDate}</span></div><Badge variant="warning" size="sm">active</Badge></div>
          ))}</div>
        </CardContent></Card>
        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-gray-900">Recent Published Results</h2><Link href="/student/results" className="text-sm text-blue-600">View all</Link></div>
          <div className="space-y-3">{myResults.slice(0,5).map((r) => (
            <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"><span className="text-sm font-medium text-gray-900">{r.subject}</span><div className="flex items-center space-x-3"><span className="text-sm text-gray-600">{r.total}%</span><Badge variant={r.grade === "A" ? "success" : r.grade === "F" ? "danger" : "info"} size="sm">{r.grade}</Badge></div></div>
          ))}{myResults.length===0 && <p className="text-sm text-gray-500">No published results yet.</p>}</div>
        </CardContent></Card>
      </div>
    </div>
  );
}
