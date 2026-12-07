"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";

export default function ReportsPage() {
  const { store } = useDemo();
  const totalDue = store.payments.reduce((s,p)=>s+p.amountDue,0);
  const totalPaid = store.payments.reduce((s,p)=>s+p.amountPaid,0);
  const outstanding = store.payments.reduce((s,p)=>s+p.balance,0);
  const teacherCount = store.users.filter((u) => u.role === 'teacher').length;
  const published = store.results.filter(r=>r.status==='published').length;
  const pendingApprovals = store.payments.filter(p=>p.status==='pending_approval').length + store.examSubmissions.filter(e=>e.status==='submitted').length + store.results.filter(r=>r.status==='submitted').length;
  const print = () => {
    const html = `<!doctype html><html><head><title>School Report</title><style>body{font-family:Arial;padding:24px;color:#111}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.card{border:1px solid #ddd;padding:14px;border-radius:8px}</style></head><body><h1>${store.settings.schoolName}</h1><p>Operational summary (${store.settings.term}, ${store.settings.session})</p><div class='grid'><div class='card'><b>Students</b><div>${store.students.length}</div></div><div class='card'><b>Teachers/Staff</b><div>${teacherCount} / ${store.staff.length}</div></div><div class='card'><b>Fees Collected</b><div>${formatCurrency(totalPaid)}</div></div><div class='card'><b>Outstanding</b><div>${formatCurrency(outstanding)}</div></div><div class='card'><b>Expected Revenue</b><div>${formatCurrency(totalDue)}</div></div><div class='card'><b>Pending Approvals</b><div>${pendingApprovals}</div></div><div class='card'><b>Published Results</b><div>${published}</div></div><div class='card'><b>Attendance (today records)</b><div>${store.studentAttendance.filter(a=>a.date===new Date().toISOString().slice(0,10)).length}</div></div></div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open('','_blank'); if(w){w.document.write(html); w.document.close();}
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap"><div><h1 className="text-2xl font-bold text-gray-900">Reports</h1><p className="text-gray-500">Live summary from demo data across modules.</p></div><Button variant="outline" onClick={print}>Print summary</Button></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[["Students", String(store.students.length)],["Fees collected", formatCurrency(totalPaid)],["Outstanding", formatCurrency(outstanding)],["Pending approvals", String(pendingApprovals)],["Published results", String(published)],["Exam submissions", String(store.examSubmissions.length)],["Announcements", String(store.announcements.length)],["Audit logs", String(store.auditLogs.length)]].map(([k,v])=> (
          <Card key={k}><CardContent className="p-4"><p className="text-sm text-gray-500">{k}</p><p className="text-xl font-bold text-gray-900 mt-1">{v}</p></CardContent></Card>
        ))}
      </div>
      <Card><CardHeader><h2 className="font-semibold text-gray-900">Notes</h2></CardHeader><CardContent className="text-sm text-gray-600 space-y-2"><p>This report is generated from actual in-app demo records (localStorage-backed), not static placeholders.</p><p>For production, connect these metrics to Supabase views/RPCs and add exportable PDF/Excel pipelines.</p></CardContent></Card>
    </div>
  );
}