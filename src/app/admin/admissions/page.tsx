"use client";
import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { nowISO, uid } from "@/lib/demo/store";

export default function AdmissionsPage() {
  const { store, update, session } = useDemo();
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState<"success" | "error" | "warning" | "info">("success");
  const setStatus = (id: string, status: 'approved'|'rejected'|'enrolled') => {
    update(prev => {
      const lead = prev.admissions.find(a=>a.id===id);
      let students = prev.students;
      let payments = prev.payments;
      if (status === 'enrolled' && lead) {
        const admissionNo = `ADM-${lead.id.slice(-4).toUpperCase()}`;
        const exists = prev.students.some((s) => s.admissionNo === admissionNo);
        if (!exists) {
          const studentId = uid('stu');
          const className = lead.classApplied || "JSS 1A";
          const section = className.includes('SSS') ? 'Senior Secondary' as const : className.includes('JSS') ? 'Junior Secondary' as const : className.includes('Primary') ? 'Primary' as const : 'Nursery' as const;
          students = [{ id: studentId, admissionNo, firstName: lead.studentName.split(' ')[0] || lead.studentName, lastName: lead.studentName.split(' ').slice(1).join(' ') || 'Student', gender: 'Male', classId: className.toLowerCase().replace(/\s+/g, ''), className, arm: 'A', section, parentId: 'u_parent', parentName: lead.parentName, status: 'active' }, ...students];
          payments = [{ id: uid('pay'), studentId, studentName: lead.studentName, className, section, term: store.settings.term, session: store.settings.session, amountDue: lead.amount, amountPaid: 0, balance: lead.amount, status: 'unpaid' as const }, ...payments];
        }
      }
      return { ...prev, students, payments, admissions: prev.admissions.map(a => a.id===id ? { ...a, status } : a), auditLogs: [{ id: uid('audit'), actorId: session?.id||'admin', actorName: session?.name||'Admin', action: 'ADMISSION_UPDATED', details: `${lead?.studentName} -> ${status}`, date: nowISO() }, ...prev.auditLogs] };
    });
    setMsg(`Application marked ${status}.`);
    setMsgType(status === "rejected" ? "error" : "success");
  };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Admissions</h1><p className="text-gray-500">Track enquiries/applications. Approving/enrolling can create a demo student + fee record.</p></div>
      <FeedbackModal open={!!msg} onClose={() => setMsg("")} message={msg} type={msgType} title={msgType === "error" ? "Application rejected" : "Admission updated"} />
      <Card><CardHeader><h2 className="font-semibold text-gray-900">Applications</h2></CardHeader><CardContent>
        <Table columns={[
          { key:'studentName', header:'Student' }, { key:'parentName', header:'Parent' }, { key:'phone', header:'Phone' }, { key:'classApplied', header:'Class' },
          { key:'amount', header:'Fee', render:(r:any)=>formatCurrency(r.amount) },
          { key:'status', header:'Status', render:(r:any)=><Badge variant={r.status==='enrolled'?'success':r.status==='approved'?'info':r.status==='rejected'?'danger':'warning'}>{r.status}</Badge> },
          { key:'actions', header:'Actions', render:(r:any)=> <div className="flex gap-2 flex-wrap">{r.status!=='approved' && r.status!=='enrolled' && <Button size="sm" variant="outline" onClick={()=>setStatus(r.id,'approved')}>Approve</Button>}{r.status!=='enrolled' && <Button size="sm" onClick={()=>setStatus(r.id,'enrolled')}>Enroll</Button>}{r.status!=='rejected' && r.status!=='enrolled' && <Button size="sm" variant="outline" onClick={()=>setStatus(r.id,'rejected')}>Reject</Button>}</div> }
        ] as any} data={store.admissions as any} />
      </CardContent></Card>
    </div>
  );
}
