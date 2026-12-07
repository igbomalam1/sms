"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { gradeForScore, nowISO, uid } from "@/lib/demo/store";

export default function TeacherResultsPage() {
  const { store, update, session } = useDemo();
  const [show, setShow] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);
  const [form, setForm] = useState({ studentId: "", className: "JSS 2A", subject: "Mathematics", term: store.settings.term, session: store.settings.session, ca1: 0, ca2: 0, exam: 0 });

  const myResults = store.results.filter(r => !session || r.teacherId === session.id || session.role === 'admin');
  const classStudents = store.students.filter(s => s.className === form.className);

  const open = () => { setForm(f => ({ ...f, studentId: classStudents[0]?.id || "" })); setShow(true); };

  const save = (submit: boolean) => {
    const student = store.students.find(s => s.id === form.studentId);
    if (!student) { setFeedback({ text: "Select a student before saving this result.", type: "error" }); return; }
    if (!form.subject.trim()) { setFeedback({ text: "Enter the subject for this result.", type: "error" }); return; }
    const total = Number(form.ca1) + Number(form.ca2) + Number(form.exam);
    const { grade, remark } = gradeForScore(total);
    const rec = {
      id: uid('res'), studentId: student.id, studentName: `${student.firstName} ${student.lastName}`, className: form.className, subject: form.subject,
      term: form.term, session: form.session, ca1: Number(form.ca1), ca2: Number(form.ca2), exam: Number(form.exam), total, grade, remark,
      teacherId: session?.id || 'u_teacher1', status: submit ? 'submitted' as const : 'draft' as const,
    };
    update(prev => ({
      ...prev,
      results: [rec, ...prev.results],
      notifications: submit ? [{ id: uid('n'), toRole: 'admin' as const, title: 'Results submitted', message: `${session?.name || 'Teacher'} submitted ${rec.subject} result for ${rec.studentName} (${rec.className}) for review.`, date: nowISO(), read: false, type: 'info' as const }, ...prev.notifications] : prev.notifications,
      auditLogs: [{ id: uid('audit'), actorId: session?.id || 'teacher', actorName: session?.name || 'Teacher', action: submit ? 'RESULT_SUBMITTED' : 'RESULT_DRAFT_SAVED', details: `${submit ? 'Submitted' : 'Saved'} ${rec.subject} result for ${rec.studentName} (${total})`, date: nowISO() }, ...prev.auditLogs]
    }));
    setShow(false);
    setFeedback({
      text: submit
        ? `Result submitted for approval. ${rec.studentName} — ${rec.subject}: ${total}/100 (${grade}).`
        : `Draft saved. ${rec.studentName} — ${rec.subject}: ${total}/100 (${grade}).`,
      type: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Results Entry</h1>
          <p className="text-gray-500">Record CA/exam scores. Totals and grades are computed automatically using the school grading scale.</p>
        </div>
        <Button onClick={open}>Add Result</Button>
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">My Result Records</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: 'studentName', header: 'Student' },
              { key: 'className', header: 'Class' },
              { key: 'subject', header: 'Subject' },
              { key: 'total', header: 'Total' },
              { key: 'grade', header: 'Grade', render: (r:any) => <Badge variant={r.grade==='A'?'success':r.grade==='F'?'danger':'info'}>{r.grade}</Badge> },
              { key: 'status', header: 'Status', render: (r:any) => <Badge variant={r.status==='published'?'success':r.status==='approved'?'info':r.status==='submitted'?'warning':r.status==='returned'?'danger':'gray'}>{r.status}</Badge> },
            ] as any}
            data={myResults as any}
            emptyMessage="No results recorded yet."
          />
        </CardContent>
      </Card>

      <Modal isOpen={show} onClose={()=>setShow(false)} title="Add Student Result" size="lg">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.className} onChange={e=>{ const cls=e.target.value; const first = store.students.find(s=>s.className===cls); setForm({...form, className: cls, studentId: first?.id || ""}); }}>
                {Array.from(new Set(store.students.map(s=>s.className))).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.studentId} onChange={e=>setForm({...form, studentId:e.target.value})}>
                {classStudents.map(s => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject</label><input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.subject} onChange={e=>setForm({...form, subject:e.target.value})} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Term</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.term} onChange={e=>setForm({...form, term:e.target.value})}><option>First Term</option><option>Second Term</option><option>Third Term</option></select></div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CA 1 (0-15)</label><input type="number" min={0} max={15} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.ca1} onChange={e=>setForm({...form, ca1:Number(e.target.value)})} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CA 2 (0-15)</label><input type="number" min={0} max={15} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.ca2} onChange={e=>setForm({...form, ca2:Number(e.target.value)})} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Exam (0-70)</label><input type="number" min={0} max={70} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.exam} onChange={e=>setForm({...form, exam:Number(e.target.value)})} /></div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-sm">Total: <strong>{Number(form.ca1)+Number(form.ca2)+Number(form.exam)}</strong> / 100 • Grade: <strong>{gradeForScore(Number(form.ca1)+Number(form.ca2)+Number(form.exam)).grade}</strong> ({gradeForScore(Number(form.ca1)+Number(form.ca2)+Number(form.exam)).remark})</div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={()=>setShow(false)}>Cancel</Button>
            <Button variant="outline" onClick={()=>save(false)}>Save draft</Button>
            <Button onClick={()=>save(true)}>Submit for approval</Button>
          </div>
        </div>
      </Modal>
      <FeedbackModal open={!!feedback} onClose={() => setFeedback(null)} message={feedback?.text || ""} type={feedback?.type || "info"} title={feedback?.type === "error" ? "Result not saved" : "Result saved"} />
    </div>
  );
}
