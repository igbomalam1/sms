"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { computeResultStatusTotals, todayISO } from "@/lib/demo/store";
import { Users, GraduationCap, DollarSign, UserCheck, BookOpen, AlertCircle, Calendar, Bell, ClipboardList, ArrowRight, Clock } from "lucide-react";

export default function AdminDashboard() {
  const { store } = useDemo();
  const [term, setTerm] = useState(store.settings.term);
  const [session, setSession] = useState(store.settings.session);
  const [cls, setCls] = useState("all");

  const classes = Array.from(new Set(store.students.map(s => s.className)));
  const students = store.students.filter(s => cls === "all" || s.className === cls);
  const payments = store.payments.filter(p => (term === "all" || p.term === term) && (session === "all" || p.session === session) && (cls === "all" || p.className === cls));
  const attendanceToday = store.studentAttendance.filter(a => a.date === todayISO() && (cls === "all" || a.className === cls));
  const staffToday = store.staffAttendance.filter(a => a.date === todayISO());
  const results = store.results.filter(r => (term === "all" || r.term === term) && (session === "all" || r.session === session) && (cls === "all" || r.className === cls));
  const exams = store.examSubmissions.filter(e => (term === "all" || e.term === term) && (session === "all" || e.session === session) && (cls === "all" || e.className === cls));

  const totalExpected = payments.reduce((s,p)=>s+p.amountDue,0);
  const totalCollected = payments.reduce((s,p)=>s+p.amountPaid,0);
  const totalOutstanding = payments.reduce((s,p)=>s+p.balance,0);
  const pendingApprovals = store.payments.filter(p=>p.status==="pending_approval").length;
  const verifiedAttendance = attendanceToday.filter(a=>a.status==="verified").length;
  const pendingAttendance = attendanceToday.filter(a=>a.status==="pending_verification").length;
  const checkedOut = attendanceToday.filter(a=>!!a.checkoutAt).length;
  const staffPresent = staffToday.length;
  const staffLate = staffToday.filter(a=>a.status==="late").length;
  const resultTotals = computeResultStatusTotals(results);
  const lessonCompletion = 72; // demo metric derived display; weekly plans tracked in teacher workspace
  const pendingComms = store.announcements.filter(a=>a.status==="pending_approval").length;

  const sectionCounts = students.reduce((acc: Record<string, number>, s) => { acc[s.section] = (acc[s.section]||0)+1; return acc; }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">School Owner Command Centre</h1>
          <p className="text-gray-500">Whole-school overview for {store.settings.schoolName}.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <select value={session} onChange={e=>setSession(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option value="2025/2026">2025/2026</option>
            <option value="2024/2025">2024/2025</option>
            <option value="all">All Sessions</option>
          </select>
          <select value={term} onChange={e=>setTerm(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option>First Term</option><option>Second Term</option><option>Third Term</option><option value="all">All Terms</option>
          </select>
          <select value={cls} onChange={e=>setCls(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option value="all">All Classes</option>
            {classes.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Total Students", value: students.length, icon: GraduationCap, color: "bg-blue-500", href: "/admin/students", note: `${Object.keys(sectionCounts).length} sections` },
          { label: "Total Staff", value: store.staff.length, icon: Users, color: "bg-indigo-500", href: "/admin/teachers", note: "Active staff records" },
          { label: "Fees Collected", value: formatCurrency(totalCollected), icon: DollarSign, color: "bg-green-500", href: "/admin/bursary", note: `Outstanding ${formatCurrency(totalOutstanding)}` },
          { label: "Pending Approvals", value: pendingApprovals + pendingComms, icon: AlertCircle, color: "bg-amber-500", href: "/admin/bursary", note: `${pendingApprovals} payments, ${pendingComms} comms` },
        ].map((s) => { const Icon = s.icon; return (
          <Link key={s.label} href={s.href} className="block">
            <Card className="hover:shadow-md transition-shadow h-full"><CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                  <p className="text-xs text-gray-500 mt-2">{s.note}</p>
                </div>
                <div className={`${s.color} p-3 rounded-lg`}><Icon className="h-5 w-5 text-white" /></div>
              </div>
            </CardContent></Card>
          </Link>
        ); })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader><div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">School Population</h2><Link href="/admin/students" className="text-xs text-blue-600 hover:underline">View</Link></div></CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(sectionCounts).length === 0 ? <p className="text-sm text-gray-500">No students for filter.</p> : Object.entries(sectionCounts).map(([section, count]) => (
              <div key={section} className="flex items-center justify-between text-sm"><span className="text-gray-700">{section}</span><span className="font-semibold text-gray-900">{count}</span></div>
            ))}
            <div className="pt-2 border-t text-sm flex items-center justify-between"><span className="text-gray-500">Filtered total</span><span className="font-bold">{students.length}</span></div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader><div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">Attendance (Today)</h2><Link href="/admin/attendance" className="text-xs text-blue-600 hover:underline">Manage</Link></div></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Staff checked in</span><span className="font-semibold">{staffPresent} / {store.staff.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Staff late</span><span className="font-semibold text-amber-700">{staffLate}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Student arrivals verified</span><span className="font-semibold text-green-700">{verifiedAttendance}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Pending verification</span><span className="font-semibold text-amber-700">{pendingAttendance}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Checked out</span><span className="font-semibold">{checkedOut}</span></div>
            <div className="pt-2 border-t flex gap-2">
              <Link href="/admin/attendance" className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200">Staff codes</Link>
              <Link href="/admin/student-attendance" className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200">Student attendance</Link>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader><div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">Academic & Exams</h2><Link href="/admin/exams" className="text-xs text-blue-600 hover:underline">Examiner</Link></div></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Lesson completion (weekly)</span><span className="font-semibold">{lessonCompletion}%</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Exam papers approved</span><span className="font-semibold text-green-700">{exams.filter(e=>e.status==='approved').length}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Exam papers submitted</span><span className="font-semibold text-amber-700">{exams.filter(e=>e.status==='submitted').length}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Exam papers not started</span><span className="font-semibold text-red-600">{exams.filter(e=>e.status==='not_started').length}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Results published</span><span className="font-semibold">{resultTotals.published}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Results awaiting approval</span><span className="font-semibold text-amber-700">{resultTotals.submitted}</span></div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">Finance Summary</h2><Link href="/admin/bursary" className="text-sm text-blue-600 hover:underline flex items-center">Open bursary <ArrowRight className="h-4 w-4 ml-1" /></Link></div></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-green-50 rounded-lg p-3"><p className="text-xs text-gray-500">Collected</p><p className="font-bold text-green-700 mt-1">{formatCurrency(totalCollected)}</p></div>
              <div className="bg-red-50 rounded-lg p-3"><p className="text-xs text-gray-500">Outstanding</p><p className="font-bold text-red-700 mt-1">{formatCurrency(totalOutstanding)}</p></div>
              <div className="bg-blue-50 rounded-lg p-3"><p className="text-xs text-gray-500">Expected</p><p className="font-bold text-blue-700 mt-1">{formatCurrency(totalExpected)}</p></div>
            </div>
            <div className="space-y-2">
              {store.payments.filter(p=>p.status==='pending_approval' || p.balance>0).slice(0,5).map(p => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <div><p className="font-medium text-gray-900">{p.studentName}</p><p className="text-xs text-gray-500">{p.className} â€¢ {p.term}</p></div>
                  <div className="text-right">
                    <p className={p.balance>0?"text-red-600 font-medium":"text-green-700 font-medium"}>{formatCurrency(p.balance)}</p>
                    <Badge variant={p.status==="paid"?"success":p.status==="pending_approval"?"info":p.status==="partial"?"warning":"danger"}>{p.status.replace('_',' ')}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">Operations & Communications</h2><Link href="/admin/announcements" className="text-sm text-blue-600 hover:underline">Open</Link></div></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-lg bg-gray-50"><p className="text-gray-500">Pending communications</p><p className="text-xl font-bold text-gray-900 mt-1">{pendingComms}</p></div>
              <div className="p-3 rounded-lg bg-gray-50"><p className="text-gray-500">Recent audit actions</p><p className="text-xl font-bold text-gray-900 mt-1">{store.auditLogs.length}</p></div>
            </div>
            <div className="space-y-2">
              {store.announcements.slice(0,4).map(a => (
                <div key={a.id} className="flex items-start justify-between gap-3 text-sm border-b border-gray-100 pb-2 last:border-0">
                  <div><p className="font-medium text-gray-900">{a.title}</p><p className="text-xs text-gray-500">{a.authorName} â€¢ {a.audience}</p></div>
                  <Badge variant={a.status==='approved'?'success':a.status==='pending_approval'?'warning':'gray'}>{a.status.replace('_',' ')}</Badge>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Recent system activity</p>
              <div className="space-y-2">
                {store.auditLogs.slice(0,4).map(l => (
                  <div key={l.id} className="text-xs text-gray-600 flex gap-2"><Clock className="h-3.5 w-3.5 mt-0.5 text-gray-400 shrink-0" /><span><span className="font-medium text-gray-800">{l.actorName}</span> â€” {l.details}</span></div>
                ))}
                {store.auditLogs.length === 0 && <p className="text-sm text-gray-500">No activity yet.</p>}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


