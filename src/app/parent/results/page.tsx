"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { useDemo } from "@/lib/demo/use-demo-store";

export default function ParentResultsPage() {
  const { store, session } = useDemo();
  const [selectedChildId, setSelectedChildId] = useState("");
  const children = store.students.filter((s) => (session?.linkedStudentIds || []).includes(s.id));
  const childId = selectedChildId || children[0]?.id || "";
  const child = children.find((c) => c.id === childId);
  const rows = store.results.filter((r) => r.studentId === childId && r.status === "published");
  const avg = rows.length ? (rows.reduce((s, r) => s + r.total, 0) / rows.length).toFixed(1) : "0";

  const printReport = () => {
    if (!child || rows.length === 0) return;
    const html = `<!doctype html><html><head><title>Report Card</title><style>body{font-family:Arial;padding:24px;color:#111}.box{max-width:900px;margin:0 auto;border:1px solid #ddd;padding:24px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ddd;padding:8px;font-size:13px}th{background:#f8fafc}</style></head><body><div class='box'><h1 style='margin:0;color:#1d4ed8'>${store.settings.schoolName}</h1><p>Student Report Card</p><p><b>Student:</b> ${child.firstName} ${child.lastName} &nbsp; <b>Class:</b> ${child.className} &nbsp; <b>Term:</b> ${store.settings.term} ${store.settings.session}</p><table><thead><tr><th>Subject</th><th>CA1</th><th>CA2</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r.subject}</td><td>${r.ca1}</td><td>${r.ca2}</td><td>${r.exam}</td><td>${r.total}</td><td>${r.grade}</td><td>${r.remark}</td></tr>`).join("")}</tbody></table><p style='margin-top:12px'><b>Average:</b> ${avg}%</p></div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Results</h1>
          <p className="text-gray-500">View published results for your child/ward. Draft and unapproved results are hidden.</p>
        </div>
        <Button variant="outline" onClick={printReport} disabled={rows.length === 0}>Print report card</Button>
      </div>

      {children.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {children.map((c) => (
            <button key={c.id} onClick={() => setSelectedChildId(c.id)} className={`px-3 py-2 rounded-lg text-sm border ${childId === c.id ? "bg-purple-600 text-white border-purple-600" : "bg-white border-gray-200 text-gray-700"}`}>
              {c.firstName} {c.lastName}
            </button>
          ))}
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Published subjects</p><p className="text-2xl font-bold mt-1">{rows.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Average</p><p className="text-2xl font-bold mt-1 text-green-600">{avg}%</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Child</p><p className="text-lg font-semibold mt-1">{child ? `${child.firstName} ${child.lastName}` : "N/A"}</p></CardContent></Card>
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
            emptyMessage="No published results yet. Results appear here only after admin approval/publish."
          />
        </CardContent>
      </Card>
    </div>
  );
}
