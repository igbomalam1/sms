"use client";



import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import { Modal } from "@/components/ui/modal";

import { Table } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";

import { useDemo } from "@/lib/demo/use-demo-store";

import { nowISO, uid } from "@/lib/demo/store";

import type { ExamSubmission } from "@/lib/demo/types";

import { Printer, Eye, CheckCircle, Undo2, Send } from "lucide-react";



export default function ExaminerWorkspacePage() {

  const { store, update, session } = useDemo();

  const [sessionYear, setSessionYear] = useState(store.settings.session);

  const [term, setTerm] = useState(store.settings.term);

  const [examType, setExamType] = useState("First Term Examination");

  const [cls, setCls] = useState("JSS 2A");

  const [preview, setPreview] = useState<ExamSubmission | null>(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("info");
  const [messageTitle, setMessageTitle] = useState("");
  const [returnTarget, setReturnTarget] = useState<ExamSubmission | null>(null);
  const [returnReason, setReturnReason] = useState("");
  const [returnFromPreview, setReturnFromPreview] = useState(false);

  const notify = (text: string, type: FeedbackType = "success", title?: string) => {
    setMessageType(type);
    setMessageTitle(title || "");
    setMessage(text);
  };

  const askReturn = (exam: ExamSubmission, fromPreview = false) => {
    setReturnTarget(exam);
    setReturnReason("");
    setReturnFromPreview(fromPreview);
  };

  const confirmReturn = () => {
    if (!returnTarget) return;
    const reason = returnReason.trim() || "Correction required";
    setStatus(returnTarget, "returned", reason);
    if (returnFromPreview) {
      setPreview({ ...returnTarget, status: "returned", returnedReason: reason });
    }
    setReturnTarget(null);
    setReturnReason("");
    setReturnFromPreview(false);
  };



  const classes = Array.from(new Set(store.students.map(s => s.className)));

  const classSubs = store.examSubmissions.filter(e => e.className === cls && e.session === sessionYear && e.term === term && e.examType === examType);

  const fallbackSubjects = ["Mathematics", "English Language", "Basic Science", "Civic Education", "Computer Studies"];

  const subjects = Array.from(new Set([...fallbackSubjects, ...classSubs.map(s=>s.subject)]));



  const rows = subjects.map(subject => {

    const found = store.examSubmissions.find(e => e.className===cls && e.subject===subject && e.session===sessionYear && e.term===term && e.examType===examType);

    return found || { id: `missing-${subject}`, className: cls, subject, teacherName: '-', status: 'not_started', questions: [], totalMarks: 0, durationMinutes: 0, session: sessionYear, term, examType, instructions: '', teacherId: '', classId: '', updatedAt: '' } as any;

  });



  const canManage = ["super_admin","admin","principal","examiner","ict"].includes(session?.role || "");



  const setStatus = (exam: any, status: ExamSubmission['status'], reason?: string) => {

    if (!exam || String(exam.id).startsWith('missing-')) return;

    update(prev => ({

      ...prev,

      examSubmissions: prev.examSubmissions.map(e => e.id === exam.id ? { ...e, status, approvedAt: status==='approved'? nowISO(): e.approvedAt, approvedBy: status==='approved' ? (session?.name || 'Examiner') : e.approvedBy, returnedReason: status==='returned' ? (reason || 'Returned for correction') : undefined, updatedAt: nowISO() } : e),

      notifications: [{ id: uid('n'), toRole: 'teacher', title: `Exam ${status}`, message: `${exam.subject} (${exam.className}) was ${status.replace('_',' ')} by ${session?.name || 'Examiner'}. ${status==='returned' ? `Reason: ${reason || 'Correction required'}` : ''}`.trim(), date: nowISO(), read: false, type: status==='approved' ? 'success' : status==='returned' ? 'warning' : 'info' }, ...prev.notifications],

      auditLogs: [{ id: uid('audit'), actorId: session?.id || 'examiner', actorName: session?.name || 'Examiner', action: `EXAM_${status.toUpperCase()}`, details: `${exam.subject} ${exam.className} ${status}`, date: nowISO() }, ...prev.auditLogs]

    }));

    notify(
      `${exam.subject} marked as ${status.replace('_',' ')}.`,
      status === 'returned' ? 'error' : status === 'approved' ? 'success' : 'info',
      status === 'approved' ? 'Exam paper approved' : status === 'returned' ? 'Exam paper returned' : 'Exam updated'
    );

  };



  const printPaper = (exam: ExamSubmission) => {

    if (exam.status !== 'approved') { notify('Only approved exam papers can be treated as final for printing. Approve first.', 'warning', 'Approval required'); return; }

    const html = paperHtml(store.settings.schoolName, exam);

    const w = window.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); }

    update(prev => ({ ...prev, auditLogs: [{ id: uid('audit'), actorId: session?.id || 'examiner', actorName: session?.name || 'Examiner', action: 'EXAM_PRINTED', details: `Printed ${exam.subject} for ${exam.className} (${exam.term})`, date: nowISO() }, ...prev.auditLogs] }));

    notify(`Print view opened for ${exam.subject} (${exam.className}).`, 'success', 'Print view opened');

  };



  const printAllApproved = () => {

    const approved = rows.filter((r:any) => r.status === 'approved');

    if (approved.length === 0) { notify('No approved papers to print for this class/filter.', 'warning', 'Nothing to print'); return; }

    const html = `<!doctype html><html><head><title>${cls} - Approved Exam Pack</title><style>${paperCss()}</style></head><body>${approved.map((e:any)=>paperBody(store.settings.schoolName,e)).join('<div class="page-break"></div>')}<script>window.onload=()=>window.print()</script></body></html>`;

    const w = window.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); }

    update(prev => ({ ...prev, auditLogs: [{ id: uid('audit'), actorId: session?.id || 'examiner', actorName: session?.name || 'Examiner', action: 'EXAM_PACK_PRINTED', details: `Printed ${approved.length} approved paper(s) for ${cls} (${term})`, date: nowISO() }, ...prev.auditLogs] }));

    notify(`${approved.length} approved paper(s) opened in a print window for ${cls}.`, 'success', 'Print view opened');

  };



  const remindTeacher = (exam: any) => {

    update(prev => ({ ...prev, notifications: [{ id: uid('n'), toRole: 'teacher' as const, title: 'Exam submission reminder', message: `Please submit ${exam.subject} exam paper for ${cls} (${term}, ${sessionYear}).`, date: nowISO(), read: false, type: 'warning' as const }, ...prev.notifications] }));

    notify(`Reminder sent for ${exam.subject}.`, 'success', 'Reminder sent');

  };



  return (

    <div className="space-y-6">

      <div className="flex items-start justify-between gap-4 flex-wrap">

        <div>

          <h1 className="text-2xl font-bold text-gray-900">Examiner Workspace</h1>

          <p className="text-gray-500">Review teacher-submitted exam papers, approve them, and print actual question papers by class.</p>

        </div>

        <div className="flex gap-2 flex-wrap">

          <Button variant="outline" onClick={printAllApproved}><Printer className="h-4 w-4 mr-2" />Print all approved (class)</Button>

        </div>

      </div>



      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type={messageType} title={messageTitle || undefined} />

      <Modal isOpen={!!returnTarget} onClose={() => setReturnTarget(null)} title="Return exam paper for correction">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Explain what the teacher needs to correct. The paper will be marked as returned and the teacher will be notified.
          </p>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Reason for return</label>
            <Input
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              placeholder="e.g. Question 4 has no correct option"
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setReturnTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmReturn}>Return paper</Button>
          </div>
        </div>
      </Modal>



      <Card>

        <CardHeader>

          <div className="flex gap-3 flex-wrap items-end">

            <div><label className="block text-xs text-gray-500 mb-1">Session</label><select value={sessionYear} onChange={e=>setSessionYear(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm"><option>2025/2026</option><option>2024/2025</option></select></div>

            <div><label className="block text-xs text-gray-500 mb-1">Term</label><select value={term} onChange={e=>setTerm(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm"><option>First Term</option><option>Second Term</option><option>Third Term</option></select></div>

            <div><label className="block text-xs text-gray-500 mb-1">Exam Type</label><select value={examType} onChange={e=>setExamType(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm"><option>First Term Examination</option><option>Mid-Term Test</option><option>Second Term Examination</option><option>Third Term Examination</option><option>Mock Examination</option></select></div>

            <div><label className="block text-xs text-gray-500 mb-1">Class</label><select value={cls} onChange={e=>setCls(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">{classes.map(c=><option key={c} value={c}>{c}</option>)}</select></div>

          </div>

        </CardHeader>

        <CardContent>

          <div className="mb-4 text-sm text-gray-600">Showing subjects for <span className="font-semibold text-gray-900">{cls}</span> ? {examType}, {term} {sessionYear}. Status is generated from actual teacher submissions.</div>

          <Table

            columns={[

              { key: 'subject', header: 'Subject' },

              { key: 'teacherName', header: 'Teacher', render: (r:any) => r.teacherName || '-' },

              { key: 'status', header: 'Status', render: (r:any) => <Badge variant={r.status==='approved'?'success':r.status==='submitted'?'info':r.status==='returned'?'danger':r.status==='draft'?'warning':'gray'}>{String(r.status).replace('_',' ')}</Badge> },

              { key: 'questions', header: 'Questions', render: (r:any) => r.questions?.length || 0 },

              { key: 'actions', header: 'Actions', render: (r:any) => (

                <div className="flex gap-2 flex-wrap">

                  {String(r.id).startsWith('missing-') ? (

                    <Button size="sm" variant="outline" onClick={()=>remindTeacher(r)}><Send className="h-3 w-3 mr-1" />Remind</Button>

                  ) : (

                    <>

                      <Button size="sm" variant="outline" onClick={()=>setPreview(r)}><Eye className="h-3 w-3 mr-1" />Review</Button>

                      {canManage && r.status === 'submitted' && <Button size="sm" onClick={()=>setStatus(r,'approved')}><CheckCircle className="h-3 w-3 mr-1" />Approve</Button>}

                      {canManage && r.status === 'submitted' && <Button size="sm" variant="outline" onClick={()=>askReturn(r)}><Undo2 className="h-3 w-3 mr-1" />Return</Button>}

                      <Button size="sm" variant="outline" onClick={()=>printPaper(r)} disabled={r.status!=='approved'}><Printer className="h-3 w-3 mr-1" />Print</Button>

                    </>

                  )}

                </div>

              )},

            ] as any}

            data={rows as any}

          />

        </CardContent>

      </Card>



      <Modal isOpen={!!preview} onClose={()=>setPreview(null)} title="Exam Review / Print Preview" size="xl">

        {preview && (

          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">

            <div className="flex items-center justify-between gap-3 flex-wrap">

              <div className="text-sm text-gray-600">Status: <Badge variant={preview.status==='approved'?'success':preview.status==='submitted'?'info':preview.status==='returned'?'danger':'gray'}>{preview.status.replace('_',' ')}</Badge></div>

              <div className="flex gap-2">

                {canManage && preview.status === 'submitted' && <Button size="sm" onClick={()=>{ setStatus(preview,'approved'); setPreview({...preview, status:'approved'}); }}><CheckCircle className="h-4 w-4 mr-1" />Approve</Button>}

                {canManage && preview.status === 'submitted' && <Button size="sm" variant="outline" onClick={()=>askReturn(preview, true)}><Undo2 className="h-4 w-4 mr-1" />Return</Button>}

                <Button size="sm" variant="outline" onClick={()=>printPaper(preview)} disabled={preview.status!=='approved'}><Printer className="h-4 w-4 mr-1" />Print / Save PDF</Button>

              </div>

            </div>

            <div className="border border-gray-200 rounded-lg p-6 bg-white">

              <div className="text-center border-b pb-4">

                <div className="mx-auto h-14 w-14 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xl mb-2">D</div>

                <h2 className="text-xl font-bold text-gray-900">{store.settings.schoolName}</h2>

                <p className="text-sm text-gray-600">{preview.session} ? {preview.term}</p>

                <p className="text-base font-semibold mt-1">{preview.examType}</p>

                <p className="text-sm text-gray-700 mt-1">{preview.subject} ? {preview.className}</p>

                <div className="flex justify-center gap-6 mt-2 text-sm text-gray-600 flex-wrap">

                  <span>Name: ____________________________</span>

                  <span>Duration: {preview.durationMinutes} minutes</span>

                  <span>Total Marks: {preview.totalMarks}</span>

                </div>

              </div>

              <div className="mt-4 text-sm"><p className="font-medium">Instructions:</p><p className="text-gray-700">{preview.instructions}</p></div>

              <div className="mt-4 space-y-4">

                {preview.questions.map((q, i) => (

                  <div key={q.id} className="text-sm break-inside-avoid">

                    <p className="font-medium text-gray-900">{i+1}. {q.text} <span className="text-gray-400 font-normal">({q.marks} mark{q.marks===1?'':'s'})</span></p>

                    {q.type === 'objective' && q.options && <div className="mt-2 grid sm:grid-cols-2 gap-1 pl-4">{q.options.map((opt, oi) => <div key={oi} className="text-gray-700">{String.fromCharCode(65+oi)}. {opt}</div>)}</div>}

                    {q.type === 'theory' && <div className="mt-3 ml-4 space-y-2">{Array.from({length: Math.max(3, Math.ceil(q.marks/2))}).map((_,k)=><div key={k} className="border-b border-dotted border-gray-300 h-6" />)}</div>}

                  </div>

                ))}

                {preview.questions.length === 0 && <p className="text-gray-500">No questions were submitted for this paper.</p>}

              </div>

            </div>

          </div>

        )}

      </Modal>

    </div>

  );

}



function paperCss() {

  return `body{font-family:Arial,sans-serif;padding:24px;color:#111} .paper{max-width:900px;margin:0 auto} .center{text-align:center} .school{font-size:24px;font-weight:700;margin:0} .meta{font-size:13px;color:#444;margin:2px 0} .rule{border:none;border-top:1px solid #999;margin:12px 0} .q{margin:14px 0;page-break-inside:avoid} .qnum{font-weight:700} .opts{display:grid;grid-template-columns:1fr 1fr;gap:4px 20px;margin:8px 0 0 20px} .line{border-bottom:1px dotted #888;height:22px;margin-left:20px} .footer{margin-top:28px;font-size:11px;color:#666;display:flex;justify-content:space-between} .page-break{page-break-before:always} @media print{body{padding:10mm}}`;

}



function paperBody(schoolName: string, exam: ExamSubmission) {

  return `<div class="paper">\n    <div class="center">\n      <div style="width:56px;height:56px;border-radius:50%;background:#1d4ed8;color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;font-weight:700;font-size:22px">D</div>\n      <h1 class="school">${schoolName}</h1>\n      <p class="meta">${exam.session} ? ${exam.term}</p>\n      <p class="meta" style="font-size:16px;font-weight:700;color:#111;margin-top:6px">${exam.examType}</p>\n      <p class="meta" style="font-size:14px;color:#111">${exam.subject} ? ${exam.className}</p>\n      <p class="meta">Name: ____________________________________________ &nbsp;&nbsp; Admission No: ____________________</p>\n      <p class="meta">Duration: ${exam.durationMinutes} minutes &nbsp;&nbsp; Total Marks: ${exam.totalMarks}</p>\n    </div>\n    <hr class="rule" />\n    <p><strong>Instructions:</strong> ${exam.instructions || 'Answer all questions.'}</p>\n    <div>${exam.questions.map((q,i)=>`<div class="q"><div><span class="qnum">${i+1}.</span> ${q.text} <span style="color:#666">(${q.marks} mark${q.marks===1?'':'s'})</span></div>${q.type==='objective' && q.options ? `<div class="opts">${q.options.map((o,oi)=>`<div>${String.fromCharCode(65+oi)}. ${o}</div>`).join('')}</div>` : `<div style="margin-top:8px">${Array.from({length:Math.max(3,Math.ceil(q.marks/2))}).map(()=>'<div class="line"></div>').join('')}</div>`}</div>`).join('')}</div>\n    <div class="footer"><span>${schoolName} ? ${exam.subject} ? ${exam.className}</span><span>Printed: ${new Date().toLocaleString()}</span></div>\n  </div>`;

}



function paperHtml(schoolName: string, exam: ExamSubmission) {

  return `<!doctype html><html><head><meta charset="utf-8" /><title>${exam.subject} - ${exam.className}</title><style>${paperCss()}</style></head><body>${paperBody(schoolName, exam)}<script>window.onload=()=>window.print()</script></body></html>`;

}

