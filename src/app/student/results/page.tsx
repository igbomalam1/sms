"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo/use-demo-store";

export default function StudentResultsPage() {
  const { store, session } = useDemo();
  const studentId = (session?.linkedStudentIds || [])[0] || "stu_1";
  const student = store.students.find((s) => s.id === studentId);
  const rows = store.results.filter((r) => r.studentId === studentId && r.status === "published");
  const avg = rows.length ? (rows.reduce((s, r) => s + r.total, 0) / rows.length).toFixed(1) : "0";

  const printReport = () => {
    if (!student || rows.length === 0) return;
    const html = `<!doctype html><html><head><title>Report Card</title><style>body{font-family:Arial;padding:24px;color:#111}.box{max-width:900px;margin:0 auto;border:1px solid #ddd;padding:24px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ddd;padding:8px;font-size:13px}th{background:#f8fafc}</style></head><body><div class='box'><h1 style='margin:0;color:#1d4ed8'>${store.settings.schoolName}</h1><p>Student Report Card</p><p><b>Student:</b> ${student.firstName} ${student.lastName} &nbsp; <b>Class:</b> ${student.className} &nbsp; <b>Term:</b> ${store.settings.term} ${store.settings.session}</p><table><thead><tr><th>Subject</th><th>CA1</th><th>CA2</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r.subject}</td><td>${r.ca1}</td><td>${r.ca2}</td><td>${r.exam}</td><td>${r.total}</td><td>${r.grade}</td><td>${r.remark}</td></tr>`).join("")}</tbody></table><p style='margin-top:12px'><b>Average:</b> ${avg}%</p></div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open("", "_blank"); if (w) { w.document.write(html); w.document.close(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Results</h1>
          <p className="text-gray-500">Only published results are shown.</p>
        </div>
        <Button variant="outline" onClick={printReport} disabled={rows.length === 0}>Print report card</Button>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Student</p><p className="text-lg font-semibold mt-1">{student ? `${student.firstName} ${student.lastName}` : "N/A"}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Published subjects</p><p className="text-2xl font-bold mt-1">{rows.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Average</p><p className="text-2xl font-bold mt-1 text-green-600">{avg}%</p></CardContent></Card>
      </div>
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Published Results</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "subject", header: "Subject" },
              { key: "ca1", header: "CA1" },
              { key: "ca2", header: "CA2" },
              { key: "exam", header: "Exam" },
              { key: "total", header: "Total" },
              { key: "grade", header: "Grade", render: (r: any) => <Badge variant={r.grade === "A" ? "success" : r.grade === "F" ? "danger" : "info"}>{r.grade}</Badge> },
              { key: "remark", header: "Remark" },
            ] as any}
            data={rows as any}
            emptyMessage="No published results yet."
          />
        </CardContent>
      </Card>
    </div>
  );
}
