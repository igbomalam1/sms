"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { todayISO, nowISO, uid } from "@/lib/demo/store";
import { CheckCircle, XCircle, Users, LogOut, UserCheck } from "lucide-react";

export default function TeacherAttendance() {
  const { store, update, session } = useDemo();
  const [selectedClass, setSelectedClass] = useState("all");
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const [pickup, setPickup] = useState("Parent/Guardian");
  const today = todayISO();

  const classes = Array.from(new Set(store.students.map(s => s.className)));
  const records = store.studentAttendance.filter(r => r.date === today && (selectedClass === "all" || r.className === selectedClass));
  const pending = records.filter(r => r.status === "pending_verification");
  const verified = records.filter(r => r.status === "verified");

  const verify = (id: string, ok: boolean) => {
    const teacher = session?.name || "Teacher";
    update(prev => {
      const rec = prev.studentAttendance.find(r => r.id === id);
      const next = prev.studentAttendance.map(r => r.id === id ? { ...r, status: ok ? ("verified" as const) : ("rejected" as const), verifiedBy: teacher, verifiedAt: nowISO() } : r);
      const student = rec ? prev.students.find(s => s.id === rec.studentId) : null;
      const notif = rec ? [{ id: uid("n"), toRole: "parent" as const, toUserId: student?.parentId, title: ok ? "Attendance Verified" : "Attendance Rejected", message: `${rec.studentName}'s arrival was ${ok ? "verified by the class teacher" : "rejected"}.`, date: nowISO(), read: false, type: ok ? "success" as const : "warning" as const }] : [];
      return { ...prev, studentAttendance: next, notifications: [...notif, ...prev.notifications], auditLogs: [{ id: uid("audit"), actorId: session?.id || "teacher", actorName: teacher, action: ok ? "STUDENT_ATTENDANCE_VERIFIED" : "STUDENT_ATTENDANCE_REJECTED", details: `${rec?.studentName || "Student"} ${ok ? "verified" : "rejected"}`, date: nowISO() }, ...prev.auditLogs] };
    });
    setFeedback({
      text: ok
        ? "Arrival verified. The parent has been notified and the student is marked present."
        : "Arrival rejected. The parent has been notified that physical presence was not confirmed.",
      type: ok ? "success" : "error",
    });
  };

  const startCheckout = (id: string) => {
    setPickup("Parent/Guardian");
    setCheckoutId(id);
  };

  const confirmCheckout = () => {
    if (!checkoutId) return;
    const teacher = session?.name || "Teacher";
    const pickedUpBy = pickup.trim() || "Parent/Guardian";
    update(prev => {
      const rec = prev.studentAttendance.find(r => r.id === checkoutId);
      const next = prev.studentAttendance.map(r => r.id === checkoutId ? { ...r, checkoutAt: nowISO(), checkoutBy: teacher, pickedUpBy } : r);
      const student = rec ? prev.students.find(s => s.id === rec.studentId) : null;
      const notif = rec ? [{ id: uid("n"), toRole: "parent" as const, toUserId: student?.parentId, title: "Student Checked Out", message: `${rec.studentName} was checked out at ${new Date().toLocaleTimeString()} by ${teacher}. Picked up by: ${pickedUpBy}.`, date: nowISO(), read: false, type: "info" as const }] : [];
      return { ...prev, studentAttendance: next, notifications: [...notif, ...prev.notifications], auditLogs: [{ id: uid("audit"), actorId: session?.id || "teacher", actorName: teacher, action: "STUDENT_CHECKED_OUT", details: `${rec?.studentName || "Student"} checked out. Pickup: ${pickedUpBy}`, date: nowISO() }, ...prev.auditLogs] };
    });
    setCheckoutId(null);
    setFeedback({ text: `Checkout recorded. The parent has been notified that the student left with ${pickedUpBy}.`, type: "success" });
  };

  const stats = useMemo(() => ({
    pending: pending.length,
    verified: verified.length,
    checkedOut: records.filter(r => !!r.checkoutAt).length,
  }), [records, pending.length, verified.length]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Student Attendance (Teacher Verification)</h1>
        <p className="text-gray-500">Review parent-submitted arrivals, verify physical presence, and record checkout.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Pending Verifications", value: stats.pending, color: "bg-yellow-500", icon: Users },
          { label: "Verified Present Today", value: stats.verified, color: "bg-green-500", icon: UserCheck },
          { label: "Checked Out", value: stats.checkedOut, color: "bg-blue-500", icon: LogOut },
        ].map((s) => { const Icon = s.icon; return (
          <Card key={s.label}><CardContent className="p-4 flex items-center justify-between"><div><p className="text-sm text-gray-500">{s.label}</p><p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p></div><div className={`${s.color} p-3 rounded-lg`}><Icon className="h-6 w-6 text-white" /></div></CardContent></Card>
        ); })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h2 className="font-semibold text-gray-900">Parent-submitted arrivals (pending verification)</h2>
            <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
              <option value="all">All classes</option>
              {classes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pending.length === 0 && <p className="text-sm text-gray-500">No pending arrival submissions for today.</p>}
            {pending.map((req) => (
              <div key={req.id} className="flex items-center justify-between p-4 rounded-lg border border-amber-100 bg-amber-50/40 gap-3 flex-wrap">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{req.studentName}</h3>
                    <Badge variant="warning">pending verification</Badge>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500 flex-wrap">
                    <span>{req.className}</span><span>{req.date}</span><span>Submitted at {new Date(req.submittedAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-xs text-amber-700 mt-1">Parent submission is not final attendance until you confirm physical presence.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" onClick={() => verify(req.id, true)}><CheckCircle className="h-3 w-3 mr-1" /> Verify Present</Button>
                  <Button size="sm" variant="outline" className="text-red-600" onClick={() => verify(req.id, false)}><XCircle className="h-3 w-3 mr-1" /> Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Today's attendance records</h2></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {records.length === 0 && <p className="text-sm text-gray-500">No attendance records for today.</p>}
            {records.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 gap-3 flex-wrap">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium">{a.studentName.split(" ").map(n => n[0]).join("").slice(0,2)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.studentName} <span className="text-gray-400 font-normal">• {a.className}</span></p>
                    <p className="text-xs text-gray-500">Submitted {new Date(a.submittedAt).toLocaleTimeString()}{a.verifiedAt ? ` • Verified ${new Date(a.verifiedAt).toLocaleTimeString()}` : ""}{a.checkoutAt ? ` • Checked out ${new Date(a.checkoutAt).toLocaleTimeString()}` : ""}</p>
                    {a.pickedUpBy && <p className="text-xs text-gray-500">Picked up by: {a.pickedUpBy}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={a.status === "verified" ? "success" : a.status === "pending_verification" ? "warning" : "danger"}>{a.status.replace(/_/g," ")}</Badge>
                  {a.status === "verified" && !a.checkoutAt && (
                    <Button size="sm" variant="outline" onClick={() => startCheckout(a.id)}><LogOut className="h-3 w-3 mr-1" />Check out</Button>
                  )}
                  {a.checkoutAt && <Badge variant="info">checked out</Badge>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={!!checkoutId} onClose={() => setCheckoutId(null)} title="Record student checkout">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Confirm who is collecting this student. This is recorded for safety and shared with the parent portal.</p>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Picked up by</label>
            <Input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Name of parent / authorised person" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setCheckoutId(null)}>Cancel</Button>
            <Button onClick={confirmCheckout}>Confirm checkout</Button>
          </div>
        </div>
      </Modal>

      <FeedbackModal
        open={!!feedback}
        onClose={() => setFeedback(null)}
        message={feedback?.text || ""}
        type={feedback?.type || "info"}
        title={feedback?.type === "error" ? "Arrival rejected" : feedback?.type === "success" ? "Attendance updated" : undefined}
      />
    </div>
  );
}
