"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { uid, nowISO } from "@/lib/demo/store";
import type { ExamQuestion, ExamSubmission } from "@/lib/demo/types";
import { Plus, Trash2, Eye, Send, Save, FileText } from "lucide-react";

const emptyQ = (): ExamQuestion => ({ id: uid('q'), type: 'objective', text: '', options: ['', '', '', ''], correctIndex: 0, marks: 2 });

export default function TeacherExamsPage() {
  const { store, update, session } = useDemo();
  const [show, setShow] = useState(false);
  const [preview, setPreview] = useState<ExamSubmission | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ className: 'JSS 2A', subject: 'Mathematics', session: store.settings.session, term: store.settings.term, examType: 'First Term Examination', durationMinutes: 60, instructions: 'Answer all questions.', totalMarks: 60 });
  const [questions, setQuestions] = useState<ExamQuestion[]>([emptyQ()]);
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);

  const mine = useMemo(() => store.examSubmissions.filter(e => !session || e.teacherId === session.id || session.role === 'admin' || session.role === 'super_admin'), [store.examSubmissions, session]);
  const classes = Array.from(new Set(store.students.map(s => s.className)));

  const openNew = () => { setEditingId(null); setForm({ className: classes[0] || 'JSS 2A', subject: 'Mathematics', session: store.settings.session, term: store.settings.term, examType: 'First Term Examination', durationMinutes: 60, instructions: 'Answer all questions. Show workings where necessary.', totalMarks: 60 }); setQuestions([emptyQ()]); setShow(true); };
  const openEdit = (e: ExamSubmission) => { setEditingId(e.id); setForm({ className: e.className, subject: e.subject, session: e.session, term: e.term, examType: e.examType, durationMinutes: e.durationMinutes, instructions: e.instructions, totalMarks: e.totalMarks }); setQuestions(e.questions.length ? e.questions.map(q=>({...q, options: q.options ? [...q.options] : undefined})) : [emptyQ()]); setShow(true); };

  const setQ = (i: number, patch: Partial<ExamQuestion>) => setQuestions(prev => prev.map((q, idx) => idx === i ? { ...q, ...patch } : q));
  const setOpt = (qi: number, oi: number, val: string) => setQuestions(prev => prev.map((q, idx) => idx === qi ? { ...q, options: (q.options || ['', '', '', '']).map((o, j) => j === oi ? val : o) } : q));
  const removeQ = (i: number) => setQuestions(prev => prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev);

  const save = (status: 'draft' | 'submitted') => {
    if (!form.subject || !form.className) { setFeedback({ text: "Select a class and enter a subject before saving.", type: "error" }); return; }
    const cleaned = questions.filter(q => q.text.trim());
    if (status === 'submitted' && cleaned.length === 0) { setFeedback({ text: "Add at least one question before submitting for review.", type: "error" }); return; }
    const totalMarks = cleaned.reduce((s, q) => s + (Number(q.marks) || 0), 0) || form.totalMarks;
    const actor = session?.name || 'Teacher';
    const teacherId = session?.id || 'u_teacher1';
    update(prev => {
      const base: ExamSubmission = {
        id: editingId || uid('ex'),
        teacherId,
        teacherName: actor,
        classId: form.className.replace(/\s+/g,''),
        className: form.className,
        subject: form.subject,
        session: form.session,
        term: form.term,
        examType: form.examType,
        durationMinutes: Number(form.durationMinutes) || 60,
        totalMarks,
        instructions: form.instructions,
        status,
        questions: cleaned,
        submittedAt: status === 'submitted' ? nowISO() : prev.examSubmissions.find(e=>e.id===editingId)?.submittedAt,
        updatedAt: nowISO(),
      };
      const exists = prev.examSubmissions.some(e => e.id === base.id);
      const examSubmissions = exists ? prev.examSubmissions.map(e => e.id === base.id ? { ...e, ...base } : e) : [base, ...prev.examSubmissions];
      const notifications = status === 'submitted' ? [{ id: uid('n'), toRole: 'examiner' as const, title: 'Exam paper submitted', message: `${actor} submitted ${base.subject} (${base.className}, ${base.term}) for review.`, date: nowISO(), read: false, type: 'info' as const }, ...prev.notifications] : prev.notifications;
      const auditLogs = [{ id: uid('audit'), actorId: teacherId, actorName: actor, action: status === 'submitted' ? 'EXAM_SUBMITTED' : 'EXAM_DRAFT_SAVED', details: `${status === 'submitted' ? 'Submitted' : 'Saved draft'} ${base.subject} for ${base.className} (${base.term})`, date: nowISO() }, ...prev.auditLogs];
      return { ...prev, examSubmissions, notifications, auditLogs };
    });
    setShow(false);
    setFeedback({
      text: status === 'submitted'
        ? `${form.subject} (${form.className}) was submitted to the examiner for review and printing.`
        : `Draft saved for ${form.subject} (${form.className}). You can continue editing later.`,
      type: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Exam Preparation</h1>
          <p className="text-gray-500">Prepare actual exam questions, arrange them, and submit to the examiner for approval/printing.</p>
        </div>
        <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />New exam paper</Button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'My Papers', value: mine.length },
          { label: 'Approved', value: mine.filter(e=>e.status==='approved').length },
          { label: 'Submitted', value: mine.filter(e=>e.status==='submitted').length },
          { label: 'Draft/Not started', value: mine.filter(e=>e.status==='draft' || e.status==='not_started').length },
        ].map(s => <Card key={s.label}><CardContent className="p-4"><p className="text-sm text-gray-500">{s.label}</p><p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p></CardContent></Card>)}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">My exam submissions</h2></CardHeader>
        <CardContent className="space-y-3">
          {mine.length === 0 && <p className="text-sm text-gray-500">No exam papers yet. Create one for your assigned class/subject.</p>}
          {mine.map(exam => (
            <div key={exam.id} className="p-4 border border-gray-100 rounded-lg flex items-center justify-between gap-3 flex-wrap hover:bg-gray-50">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-medium text-gray-900">{exam.subject} — {exam.className}</h3>
                  <Badge variant={exam.status==='approved'?'success':exam.status==='submitted'?'info':exam.status==='returned'?'danger':'gray'}>{exam.status.replace('_',' ')}</Badge>
                </div>
                <p className="text-sm text-gray-500 mt-1">{exam.examType} • {exam.term} {exam.session} • {exam.questions.length} questions • {exam.totalMarks} marks • {exam.durationMinutes} mins</p>
                {exam.status==='returned' && exam.returnedReason && <p className="text-xs text-red-600 mt-1">Returned: {exam.returnedReason}</p>}
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={()=>setPreview(exam)}><Eye className="h-3 w-3 mr-1" />Preview</Button>
                <Button size="sm" variant="outline" onClick={()=>openEdit(exam)} disabled={exam.status==='approved'}><FileText className="h-3 w-3 mr-1" />{exam.status==='approved'?'Locked':'Edit'}</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Modal isOpen={show} onClose={()=>setShow(false)} title={editingId ? "Edit Exam Paper" : "Create Exam Paper"} size="xl">
        <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Class</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.className} onChange={e=>setForm({...form, className:e.target.value})}>{classes.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject</label><input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.subject} onChange={e=>setForm({...form, subject:e.target.value})} placeholder="e.g. Mathematics" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.examType} onChange={e=>setForm({...form, examType:e.target.value})}><option>First Term Examination</option><option>Mid-Term Test</option><option>Second Term Examination</option><option>Third Term Examination</option><option>Mock Examination</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label><input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.durationMinutes} onChange={e=>setForm({...form, durationMinutes:Number(e.target.value)})} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Session</label><input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.session} onChange={e=>setForm({...form, session:e.target.value})} /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Term</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.term} onChange={e=>setForm({...form, term:e.target.value})}><option>First Term</option><option>Second Term</option><option>Third Term</option></select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label><textarea className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" rows={2} value={form.instructions} onChange={e=>setForm({...form, instructions:e.target.value})} /></div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Questions ({questions.length})</h3>
              <Button size="sm" variant="outline" onClick={()=>setQuestions([...questions, emptyQ()])}><Plus className="h-3 w-3 mr-1" />Add question</Button>
            </div>
            <div className="space-y-4">
              {questions.map((q, qi) => (
                <div key={q.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-gray-700">Question {qi + 1}</span>
                    <div className="flex items-center gap-2">
                      <select className="border border-gray-300 rounded px-2 py-1 text-xs" value={q.type} onChange={e=>setQ(qi,{ type: e.target.value as any, options: e.target.value==='objective' ? (q.options?.length? q.options : ['', '', '', '']) : undefined, correctIndex: e.target.value==='objective' ? (q.correctIndex ?? 0) : undefined })}>
                        <option value="objective">Objective</option>
                        <option value="theory">Theory</option>
                      </select>
                      <input type="number" className="w-20 border border-gray-300 rounded px-2 py-1 text-xs" value={q.marks} onChange={e=>setQ(qi,{ marks: Number(e.target.value) })} min={1} />
                      <span className="text-xs text-gray-500">marks</span>
                      {questions.length > 1 && <button onClick={()=>removeQ(qi)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>}
                    </div>
                  </div>
                  <textarea className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" rows={2} placeholder="Enter question text..." value={q.text} onChange={e=>setQ(qi,{ text: e.target.value })} />
                  {q.type === 'objective' && (
                    <div className="grid sm:grid-cols-2 gap-2">
                      {(q.options || ['', '', '', '']).map((opt, oi) => (
                        <label key={oi} className="flex items-center gap-2 text-sm">
                          <input type="radio" name={`correct-${q.id}`} checked={q.correctIndex === oi} onChange={()=>setQ(qi,{ correctIndex: oi })} />
                          <span className="text-gray-500 w-5">{String.fromCharCode(65+oi)}.</span>
                          <input className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm" value={opt} onChange={e=>setOpt(qi, oi, e.target.value)} placeholder={`Option ${String.fromCharCode(65+oi)}`} />
                        </label>
                      ))}
                      <p className="text-xs text-gray-500 sm:col-span-2">Select the radio button for the correct option.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t">
            <Button variant="outline" onClick={()=>setShow(false)}>Cancel</Button>
            <Button variant="outline" onClick={()=>save('draft')}><Save className="h-4 w-4 mr-2" />Save draft</Button>
            <Button onClick={()=>save('submitted')}><Send className="h-4 w-4 mr-2" />Submit to examiner</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!preview} onClose={()=>setPreview(null)} title="Exam Preview" size="xl">
        {preview && (
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
            <div className="border border-gray-200 rounded-lg p-6 bg-white">
              <div className="text-center border-b pb-4">
                <h2 className="text-xl font-bold text-gray-900">{store.settings.schoolName}</h2>
                <p className="text-sm text-gray-600">{preview.session} • {preview.term}</p>
                <p className="text-base font-semibold mt-1">{preview.examType}</p>
                <p className="text-sm text-gray-700 mt-1">{preview.subject} — {preview.className}</p>
                <div className="flex justify-center gap-6 mt-2 text-sm text-gray-600">
                  <span>Duration: {preview.durationMinutes} minutes</span>
                  <span>Total Marks: {preview.totalMarks}</span>
                </div>
              </div>
              <div className="mt-4 text-sm">
                <p className="font-medium">Instructions:</p>
                <p className="text-gray-700">{preview.instructions}</p>
              </div>
              <div className="mt-4 space-y-4">
                {preview.questions.map((q, i) => (
                  <div key={q.id} className="text-sm">
                    <p className="font-medium text-gray-900">{i+1}. {q.text} <span className="text-gray-400 font-normal">({q.marks} mark{q.marks===1?'':'s'})</span></p>
                    {q.type === 'objective' && q.options && (
                      <div className="mt-2 grid sm:grid-cols-2 gap-1 pl-4">
                        {q.options.map((opt, oi) => <div key={oi} className="text-gray-700">{String.fromCharCode(65+oi)}. {opt}</div>)}
                      </div>
                    )}
                    {q.type === 'theory' && <div className="mt-2 ml-4 border-b border-dotted border-gray-300 h-8" />}
                  </div>
                ))}
                {preview.questions.length === 0 && <p className="text-gray-500">No questions added yet.</p>}
              </div>
            </div>
            <div className="flex justify-end"><Button variant="outline" onClick={()=>setPreview(null)}>Close</Button></div>
          </div>
        )}
      </Modal>
      <FeedbackModal open={!!feedback} onClose={() => setFeedback(null)} message={feedback?.text || ""} type={feedback?.type || "info"} title={feedback?.type === "error" ? "Paper not saved" : "Exam paper saved"} />
    </div>
  );
}
