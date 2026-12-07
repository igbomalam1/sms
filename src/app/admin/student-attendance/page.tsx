"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { useDemo } from "@/lib/demo/use-demo-store";
import { todayISO } from "@/lib/demo/store";

export default function AdminStudentAttendancePage() {
  const { store } = useDemo();
  const [date, setDate] = useState(todayISO());
  const [cls, setCls] = useState("all");
  const classes = Array.from(new Set(store.students.map(s=>s.className)));
  const rows = store.studentAttendance.filter(a => a.date === date && (cls === 'all' || a.className === cls));

  const stats = useMemo(() => ({
    total: rows.length,
    verified: rows.filter(r=>r.status==='verified').length,
    pending: rows.filter(r=>r.status==='pending_verification').length,
    checkedOut: rows.filter(r=>!!r.checkoutAt).length,
  }), [rows]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Student Attendance Oversight</h1>
        <p className="text-gray-500">Review parent submissions, teacher verification, and checkout status.</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Records</p><p className="text-2xl font-bold mt-1">{stats.total}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Verified</p><p className="text-2xl font-bold text-green-700 mt-1">{stats.verified}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Pending verification</p><p className="text-2xl font-bold text-amber-700 mt-1">{stats.pending}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Checked out</p><p className="text-2xl font-bold text-blue-700 mt-1">{stats.checkedOut}</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex gap-3 flex-wrap items-center justify-between">
            <h2 className="font-semibold text-gray-900">Attendance records</h2>
            <div className="flex gap-2">
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
              <select value={cls} onChange={e=>setCls(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option value="all">All classes</option>
                {classes.map(c=> <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: 'studentName', header: 'Student' },
              { key: 'className', header: 'Class' },
              { key: 'submittedAt', header: 'Parent submitted', render: (r:any) => r.submittedAt ? new Date(r.submittedAt).toLocaleString() : '-' },
              { key: 'status', header: 'Status', render: (r:any) => <Badge variant={r.status==='verified'?'success':r.status==='pending_verification'?'warning':'danger'}>{r.status.replace(/_/g,' ')}</Badge> },
              { key: 'verifiedBy', header: 'Verified by', render: (r:any) => r.verifiedBy || '-' },
              { key: 'checkoutAt', header: 'Checkout', render: (r:any) => r.checkoutAt ? new Date(r.checkoutAt).toLocaleTimeString() : '-' },
              { key: 'pickedUpBy', header: 'Picked up by', render: (r:any) => r.pickedUpBy || '-' },
            ] as any}
            data={rows as any}
            emptyMessage="No attendance records for the selected filters."
          />
        </CardContent>
      </Card>
    </div>
  );
}
