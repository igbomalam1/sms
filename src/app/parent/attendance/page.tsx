"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { todayISO, nowISO, uid } from "@/lib/demo/store";
import { CheckCircle, Clock, MapPin, UserCheck } from "lucide-react";

export default function ParentAttendancePage() {
  const { store, update, session } = useDemo();
  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("info");
  const [messageTitle, setMessageTitle] = useState("");

  const notify = (text: string, type: FeedbackType = "success", title?: string) => {
    setMessageType(type);
    setMessageTitle(title || "");
    setMessage(text);
  };

  const children = useMemo(() => {
    const ids = session?.linkedStudentIds || [];
    return store.students.filter(s => ids.includes(s.id));
  }, [store.students, session]);

  const activeChildId = selectedChildId || children[0]?.id || "";
  const child = children.find(c => c.id === activeChildId);
  const today = todayISO();

  const todayRecord = store.studentAttendance.find(r => r.studentId === activeChildId && r.date === today);
  const history = store.studentAttendance.filter(r => r.studentId === activeChildId).slice(0, 20);

  const submitArrival = () => {
    if (!child || !session) return;
    if (todayRecord) { notify("Arrival already submitted for today.", "warning", "Already submitted"); return; }
    update(prev => ({
      ...prev,
      studentAttendance: [{ id: uid("sta"), studentId: child.id, studentName: `${child.firstName} ${child.lastName}`, className: child.className, date: today, submittedByParentId: session.id, submittedAt: nowISO(), status: "pending_verification" }, ...prev.studentAttendance],
      notifications: [
        { id: uid("n"), toRole: "teacher" as const, title: "Student arrival submitted", message: `${child.firstName} ${child.lastName} (${child.className}) arrival submitted by parent. Please verify physical presence.`, date: nowISO(), read: false, type: "info" as const },
        { id: uid("n"), toRole: "admin" as const, title: "Student arrival submitted", message: `${child.firstName} ${child.lastName} arrival submitted (pending teacher verification).`, date: nowISO(), read: false, type: "info" as const },
        ...prev.notifications,
      ],
      auditLogs: [{ id: uid("audit"), actorId: session.id, actorName: session.name, action: "STUDENT_ARRIVAL_SUBMITTED", details: `Parent submitted arrival for ${child.firstName} ${child.lastName}`, date: nowISO() }, ...prev.auditLogs]
    }));
    notify("Arrival submitted. Status is pending teacher verification (not yet confirmed attendance).", "success", "Arrival submitted");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance & Pickup</h1>
        <p className="text-gray-500">Submit your child's arrival and track teacher verification and checkout.</p>
      </div>

      {children.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {children.map(c => (
            <button key={c.id} onClick={() => setSelectedChildId(c.id)} className={`px-3 py-2 rounded-lg text-sm border ${activeChildId===c.id?"bg-purple-600 text-white border-purple-600":"bg-white border-gray-200 text-gray-700"}`}>
              {c.firstName} {c.lastName} ({c.className})
            </button>
          ))}
        </div>
      )}

      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type={messageType} title={messageTitle || undefined} />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">Today's Arrival — {child ? `${child.firstName} ${child.lastName}` : "No child linked"}</h2></CardHeader>
          <CardContent className="space-y-4">
            {!child && <p className="text-sm text-gray-500">No child is linked to this parent account.</p>}
            {child && !todayRecord && (
              <>
                <p className="text-sm text-gray-600">Submit when your child is on the way or has arrived at school. The class teacher will confirm physical presence.</p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">A parent submission is recorded as <strong>Pending Verification</strong>. It does not count as confirmed attendance until the teacher verifies the student is physically present.</div>
                <Button onClick={submitArrival}><CheckCircle className="h-4 w-4 mr-2" />Submit Arrival for {child.firstName}</Button>
              </>
            )}
            {child && todayRecord && (
              <div className="space-y-3">
                <div className={`p-4 rounded-lg border ${todayRecord.status === 'verified' ? 'bg-green-50 border-green-200' : todayRecord.status === 'pending_verification' ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-gray-900">Arrival submitted</p>
                      <p className="text-sm text-gray-600">{new Date(todayRecord.submittedAt).toLocaleString()}</p>
                    </div>
                    <Badge variant={todayRecord.status==='verified'?'success':todayRecord.status==='pending_verification'?'warning':'danger'}>{todayRecord.status.replace(/_/g,' ')}</Badge>
                  </div>
                  {todayRecord.verifiedAt && <p className="text-sm text-green-700 mt-2"><UserCheck className="h-4 w-4 inline mr-1" />Verified by {todayRecord.verifiedBy} at {new Date(todayRecord.verifiedAt).toLocaleTimeString()}</p>}
                  {todayRecord.checkoutAt && <p className="text-sm text-blue-700 mt-1"><Clock className="h-4 w-4 inline mr-1" />Checked out at {new Date(todayRecord.checkoutAt).toLocaleTimeString()} by {todayRecord.checkoutBy}{todayRecord.pickedUpBy ? ` • Picked up by ${todayRecord.pickedUpBy}` : ''}</p>}
                </div>
                <div className="text-xs text-gray-500 space-y-1">
                  <p><span className="font-medium">Status meaning:</span></p>
                  <p>• Pending verification = parent reported arrival; teacher has not confirmed physical presence.</p>
                  <p>• Verified = teacher confirmed student is physically present at school.</p>
                  <p>• Checkout = teacher recorded departure/pickup.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold text-gray-900">Attendance History</h2></CardHeader>
          <CardContent className="space-y-2">
            {history.length === 0 ? <p className="text-sm text-gray-500">No attendance records yet.</p> : history.map(r => (
              <div key={r.id} className="p-3 border border-gray-100 rounded-lg flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{r.date}</p>
                  <p className="text-xs text-gray-500">Submitted {new Date(r.submittedAt).toLocaleTimeString()}{r.verifiedAt ? ` • Verified ${new Date(r.verifiedAt).toLocaleTimeString()}` : ''}{r.checkoutAt ? ` • Out ${new Date(r.checkoutAt).toLocaleTimeString()}` : ''}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={r.status==='verified'?'success':r.status==='pending_verification'?'warning':'danger'}>{r.status.replace(/_/g,' ')}</Badge>
                  {r.checkoutAt && <Badge variant="info">checked out</Badge>}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
