"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { todayISO, nowISO, formatTime, uid } from "@/lib/demo/store";
import { UserCheck, Clock, ShieldCheck, AlertTriangle } from "lucide-react";

export default function TeacherCheckinPage() {
  const { store, update, session } = useDemo();
  const [staffId, setStaffId] = useState(session?.staffId || "");
  const [name, setName] = useState(session?.name || "");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{type:'success'|'error'; text:string} | null>(null);

  const today = todayISO();
  const myRecord = useMemo(() => store.staffAttendance.find(r => r.staffId === (session?.staffId || staffId) && r.date === today), [store.staffAttendance, session?.staffId, staffId, today]);
  const myHistory = useMemo(() => store.staffAttendance.filter(r => r.staffId === (session?.staffId || staffId)).slice(0, 10), [store.staffAttendance, session?.staffId, staffId]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const sid = staffId.trim();
    const nm = name.trim().toLowerCase();
    const cd = code.trim().toUpperCase();
    if (!sid || !nm || !cd) { setMessage({type:'error', text:'Enter your name, staff ID and daily code.'}); return; }

    const staff = store.staff.find(s => s.staffId.toLowerCase() === sid.toLowerCase());
    if (!staff) { setMessage({type:'error', text:'Staff ID not found. Use your registered staff ID.'}); return; }
    if (!staff.name.toLowerCase().includes(nm) && !nm.includes(staff.name.toLowerCase().split(' ')[0])) {
      // allow loose match but prevent obvious mismatch
      const first = staff.name.toLowerCase().split(' ')[0];
      if (!nm.includes(first)) { setMessage({type:'error', text:'Name does not match the staff record for this Staff ID.'}); return; }
    }
    if (session && session.staffId && session.staffId !== staff.staffId) {
      setMessage({type:'error', text:'You are signed in as a different staff account. Use your own account.'}); return;
    }

    const codeRow = store.staffAttendanceCodes.find(c => c.staffId === staff.staffId && c.date === today && c.code.toUpperCase() === cd);
    if (!codeRow) {
      setMessage({type:'error', text:'Invalid code. Check the code issued for today for this staff member.'}); return;
    }
    if (codeRow.used) { setMessage({type:'error', text:'This code has already been used for check-in today.'}); return; }

    const already = store.staffAttendance.find(r => r.staffId === staff.staffId && r.date === today);
    if (already) { setMessage({type:'error', text:`You have already checked in today at ${already.time}.`}); return; }

    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const late = hour > 8 || (hour === 8 && minute > 15); // simple school rule for demo
    const status: 'present' | 'late' = late ? 'late' : 'present';
    const time = formatTime(now);

    update(prev => ({
      ...prev,
      staffAttendanceCodes: prev.staffAttendanceCodes.map(c => c.id === codeRow.id ? { ...c, used: true, usedAt: nowISO() } : c),
      staffAttendance: [{ id: uid('sa'), staffId: staff.staffId, staffName: staff.name, role: staff.role, date: today, time, status, method: 'code' }, ...prev.staffAttendance],
      auditLogs: [{ id: uid('audit'), actorId: session?.id || staff.id, actorName: staff.name, action: 'STAFF_CHECKED_IN', details: `${staff.name} checked in (${status}) using daily code`, date: nowISO() }, ...prev.auditLogs],
      notifications: [{ id: uid('n'), toRole: 'admin', title: 'Staff check-in recorded', message: `${staff.name} checked in at ${time} (${status}).`, date: nowISO(), read: false, type: status === 'late' ? 'warning' : 'success' }, ...prev.notifications]
    }));
    setCode('');
    setMessage({type:'success', text:`Check-in successful. Recorded at ${time} (${status}). Management dashboard updated.`});
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Daily Check-In</h1>
        <p className="text-gray-500">Enter the daily attendance code issued to you by the school administrator/gate personnel.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">Check in for {today}</h2></CardHeader>
          <CardContent>
            {myRecord ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-green-800 font-semibold"><ShieldCheck className="h-5 w-5" />Checked in successfully</div>
                <p className="text-sm text-green-700 mt-2">Date: {myRecord.date}</p>
                <p className="text-sm text-green-700">Time: {myRecord.time}</p>
                <p className="text-sm text-green-700">Status: <span className="font-medium capitalize">{myRecord.status}</span></p>
                <p className="text-xs text-green-700 mt-2">This record is visible to school management.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input value={name} onChange={e=>setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="Your registered name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Staff ID</label>
                  <input value={staffId} onChange={e=>setStaffId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="e.g. STF-TCH-001" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Daily Attendance Code</label>
                  <input value={code} onChange={e=>setCode(e.target.value.toUpperCase())} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono tracking-wider" placeholder="e.g. TCH-4821" />
                  <p className="text-xs text-gray-500 mt-1">Code is date-specific, single-use, and linked to your staff account.</p>
                </div>
                <Button type="submit" className="w-full"><UserCheck className="h-4 w-4 mr-2" />Check In</Button>
              </form>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">My Attendance History</h2></CardHeader>
          <CardContent className="space-y-2">
            {myHistory.length === 0 ? <p className="text-sm text-gray-500">No attendance records yet.</p> : myHistory.map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{r.date}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1"><Clock className="h-3 w-3" />{r.time} • {r.method}</p>
                </div>
                <Badge variant={r.status==='present'?'success':r.status==='late'?'warning':'danger'}>{r.status}</Badge>
              </div>
            ))}
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>If your code is invalid/expired, contact the school administrator. Codes are generated per day and can only be used once.</span>
            </div>
          </CardContent>
        </Card>
      </div>
      <FeedbackModal open={!!message} onClose={() => setMessage(null)} message={message?.text || ""} type={message?.type || "info"} title={message?.type === "success" ? "Checked in" : "Check-in failed"} />
    </div>
  );
}
