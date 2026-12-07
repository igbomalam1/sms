"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { todayISO, uid, nowISO } from "@/lib/demo/store";
import { KeyRound, Printer, Copy, RefreshCw, CheckCircle2 } from "lucide-react";

function makeCode(prefix: string) {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function AdminStaffAttendancePage() {
  const { store, update, session } = useDemo();
  const [date, setDate] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0,10);
  });
  const [message, setMessage] = useState("");

  const codesForDate = store.staffAttendanceCodes.filter(c => c.date === date);
  const today = todayISO();
  const todayRecords = store.staffAttendance.filter(r => r.date === today);
  const staff = store.staff.filter(s => s.status === "active");

  const stats = useMemo(() => ({
    present: todayRecords.length,
    late: todayRecords.filter(r=>r.status==='late').length,
    absent: Math.max(0, staff.length - todayRecords.length),
    codesReady: codesForDate.length,
  }), [todayRecords, staff.length, codesForDate.length]);

  const generateCodes = () => {
    const actor = session?.name || 'Administrator';
    update(prev => {
      // remove unused codes for same date? keep history but avoid duplicates per staff/date
      const existingKeys = new Set(prev.staffAttendanceCodes.filter(c=>c.date===date).map(c=>c.staffId));
      const newCodes = prev.staff.filter(s=>s.status==='active' && !existingKeys.has(s.staffId)).map(s => ({
        id: uid('code'), staffId: s.staffId, staffName: s.name, code: makeCode(s.role.substring(0,3).toUpperCase()), date, used: false, createdAt: nowISO()
      }));
      const notifications = prev.staff.filter(s=>s.status==='active' && !existingKeys.has(s.staffId)).map(s => ({
        id: uid('n'), toRole: s.role, title: 'Daily attendance code', message: `Your attendance code for ${date} has been generated. Collect it from gate personnel or admin.`, date: nowISO(), read: false, type: 'info' as const
      }));
      return {
        ...prev,
        staffAttendanceCodes: [...newCodes, ...prev.staffAttendanceCodes],
        notifications: [...notifications, ...prev.notifications],
        auditLogs: [{ id: uid('audit'), actorId: session?.id || 'admin', actorName: actor, action: 'ATTENDANCE_CODES_GENERATED', details: `Generated ${newCodes.length} staff attendance code(s) for ${date}`, date: nowISO() }, ...prev.auditLogs]
      };
    });
    setMessage(`Attendance codes generated for ${date}. Share/print only for authorised gate personnel.`);
  };

  const regenerateOne = (staffId: string) => {
    update(prev => {
      const codes = prev.staffAttendanceCodes.map(c => {
        if (c.staffId === staffId && c.date === date && !c.used) {
          return { ...c, code: makeCode(c.staffId.split('-')[1] || 'STF'), createdAt: nowISO() };
        }
        return c;
      });
      return { ...prev, staffAttendanceCodes: codes, auditLogs: [{ id: uid('audit'), actorId: session?.id || 'admin', actorName: session?.name || 'Admin', action: 'ATTENDANCE_CODE_REGENERATED', details: `Regenerated code for ${staffId} (${date})`, date: nowISO() }, ...prev.auditLogs] };
    });
  };

  const copyCodes = async () => {
    const text = codesForDate.map(c => `${c.staffName} (${c.staffId}) - ${c.date}: ${c.code}`).join('\n');
    await navigator.clipboard.writeText(text);
    setMessage('Codes copied. You can paste into WhatsApp for gate personnel.');
  };

  const printCodes = () => {
    const html = `<!doctype html><html><head><title>Staff Attendance Codes</title><style>
      body{font-family:Arial,sans-serif;padding:24px;color:#111} h1{font-size:20px;margin:0} h2{font-size:13px;color:#555;margin:4px 0 16px}
      table{width:100%;border-collapse:collapse} th,td{border:1px solid #ddd;padding:8px;font-size:12px;text-align:left} th{background:#f5f5f5}
      .code{font-family:monospace;font-weight:700;font-size:14px;letter-spacing:1px}
      .warn{margin-top:14px;font-size:11px;color:#7a2e00;background:#fff7ed;border:1px solid #fed7aa;padding:10px;border-radius:6px}
    </style></head><body>
      <h1>${store.settings.schoolName}</h1><h2>Daily Staff Attendance Codes — ${date}</h2>
      <p style="font-size:12px;color:#444">Generated: ${new Date().toLocaleString()} | Generated for next school day use. Each code is staff-specific and date-specific.</p>
      <table><thead><tr><th>Staff Name</th><th>Staff ID</th><th>Date</th><th>Code</th><th>Status</th></tr></thead>
      <tbody>${codesForDate.map(c=>`<tr><td>${c.staffName}</td><td>${c.staffId}</td><td>${c.date}</td><td class="code">${c.code}</td><td>${c.used?'USED':'ACTIVE'}</td></tr>`).join('')}</tbody></table>
      <div class="warn"><strong>Confidential:</strong> Issue each code only to the identified staff member/gate process. Codes expire after the assigned date and cannot be reused after successful check-in.</div>
      <script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Attendance & Daily Codes</h1>
          <p className="text-gray-500">Generate individual daily check-in codes and monitor staff attendance.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
          <Button onClick={generateCodes}><KeyRound className="h-4 w-4 mr-2" />Generate codes</Button>
          <Button variant="outline" onClick={copyCodes} disabled={codesForDate.length===0}><Copy className="h-4 w-4 mr-2" />Copy</Button>
          <Button variant="outline" onClick={printCodes} disabled={codesForDate.length===0}><Printer className="h-4 w-4 mr-2" />Print</Button>
        </div>
      </div>

      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type="success" title="Attendance codes" />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Staff present today</p><p className="text-2xl font-bold text-green-700 mt-1">{stats.present}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Late arrivals</p><p className="text-2xl font-bold text-amber-700 mt-1">{stats.late}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Not checked in (today)</p><p className="text-2xl font-bold text-red-600 mt-1">{stats.absent}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Codes for selected date</p><p className="text-2xl font-bold text-blue-700 mt-1">{stats.codesReady}</p></CardContent></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">Daily codes ({date})</h2></CardHeader>
          <CardContent>
            <Table
              columns={[
                { key: 'staffName', header: 'Staff' },
                { key: 'staffId', header: 'Staff ID' },
                { key: 'code', header: 'Code', render: (r:any) => <span className="font-mono font-semibold tracking-wider">{r.code}</span> },
                { key: 'used', header: 'Status', render: (r:any) => <Badge variant={r.used ? 'success' : 'info'}>{r.used ? 'Used' : 'Active'}</Badge> },
                { key: 'actions', header: 'Action', render: (r:any) => <Button size="sm" variant="outline" onClick={()=>regenerateOne(r.staffId)} disabled={r.used}><RefreshCw className="h-3 w-3 mr-1" />Regenerate</Button> },
              ] as any}
              data={codesForDate as any}
              emptyMessage="No codes generated for this date yet."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">Today's check-ins ({today})</h2></CardHeader>
          <CardContent>
            <Table
              columns={[
                { key: 'staffName', header: 'Staff' },
                { key: 'role', header: 'Role' },
                { key: 'time', header: 'Time' },
                { key: 'status', header: 'Status', render: (r:any) => <Badge variant={r.status==='present'?'success':r.status==='late'?'warning':'danger'}>{r.status}</Badge> },
                { key: 'method', header: 'Method' },
              ] as any}
              data={todayRecords as any}
              emptyMessage="No staff check-ins recorded today."
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">How this works (proposal flow)</h2></CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <p><CheckCircle2 className="h-4 w-4 inline text-green-600 mr-1" />Admin generates next-day codes per staff member (date-specific, unique, one staff account).</p>
          <p><CheckCircle2 className="h-4 w-4 inline text-green-600 mr-1" />Codes can be printed/shared with gate personnel. Teacher receives their own code at arrival.</p>
          <p><CheckCircle2 className="h-4 w-4 inline text-green-600 mr-1" />Teacher checks in from Teacher Portal using staff ID + code. Code becomes used and cannot be reused.</p>
          <p><CheckCircle2 className="h-4 w-4 inline text-green-600 mr-1" />Management sees real-time check-in records and punctuality indicators on this page and dashboard.</p>
        </CardContent>
      </Card>
    </div>
  );
}
