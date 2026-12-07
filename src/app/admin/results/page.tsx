"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { nowISO, uid } from "@/lib/demo/store";
import { Printer, CheckCircle, XCircle, UploadCloud, Eye } from "lucide-react";

export default function ResultsPage() {
  const { store, update, session } = useDemo();
  const [statusFilter, setStatusFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [selected, setSelected] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("info");
  const [messageTitle, setMessageTitle] = useState("");

  const notify = (text: string, type: FeedbackType = "success", title?: string) => {
    setMessageType(type);
    setMessageTitle(title || "");
    setMessage(text);
  };

  const classes = Array.from(new Set(store.results.map((r) => r.className)));
  const filtered = store.results.filter(
    (r) => (statusFilter === "all" || r.status === statusFilter) && (classFilter === "all" || r.className === classFilter)
  );

  const setStatus = (ids: string[], status: any) => {
    if (ids.length === 0) {
      notify("No matching records to update.", "warning", "No records selected");
      return;
    }
    update((prev) => {
      const affected = prev.results.filter((r) => ids.includes(r.id));
      return {
        ...prev,
        results: prev.results.map((r) =>
          ids.includes(r.id)
            ? {
                ...r,
                status,
                publishedAt: status === "published" ? nowISO() : r.publishedAt,
                approvedAt: status === "approved" ? nowISO() : r.approvedAt,
              }
            : r
        ),
        notifications: [
          ...affected.map((a) => ({
            id: uid("n"),
            toRole: "parent" as const,
            title: status === "published" ? "Result published" : `Result ${status}`,
            message: `${a.studentName}'s ${a.subject} result (${a.term}) is now ${status}.`,
            date: nowISO(),
            read: false,
            type: (status === "published" ? "success" : status === "returned" ? "warning" : "info") as any,
          })),
          ...affected.map((a) => ({
            id: uid("n"),
            toRole: "student" as const,
            title: status === "published" ? "Result published" : `Result ${status}`,
            message: `Your ${a.subject} result (${a.term}) is now ${status}.`,
            date: nowISO(),
            read: false,
            type: (status === "published" ? "success" : "info") as any,
          })),
          ...prev.notifications,
        ],
        auditLogs: [
          {
            id: uid("audit"),
            actorId: session?.id || "admin",
            actorName: session?.name || "Admin",
            action: `RESULT_${String(status).toUpperCase()}`,
            details: `${ids.length} result record(s) marked ${status}`,
            date: nowISO(),
          },
          ...prev.auditLogs,
        ],
      };
    });
    notify(
      `${ids.length} result(s) marked as ${status}.`,
      status === "returned" ? "error" : "success",
      status === "returned" ? "Results returned" : status === "published" ? "Results published" : "Results approved"
    );
  };

  const printReportCard = (studentName: string, className: string, term: string, sess: string) => {
    const rows = store.results.filter(
      (r) =>
        r.studentName === studentName &&
        r.className === className &&
        r.term === term &&
        r.session === sess &&
        (r.status === "approved" || r.status === "published")
    );
    if (rows.length === 0) {
      notify("No approved/published results for this student's report card yet.", "warning", "Report card unavailable");
      return;
    }
    const total = rows.reduce((s, r) => s + r.total, 0);
    const avg = (total / rows.length).toFixed(1);
    const html = `<!doctype html><html><head><title>Report Card - ${studentName}</title><style>
      body{font-family:Arial,sans-serif;padding:24px;color:#111} .box{max-width:900px;margin:0 auto;border:1px solid #ddd;padding:24px}
      h1{margin:0;color:#1d4ed8} table{width:100%;border-collapse:collapse;margin-top:16px} th,td{border:1px solid #ddd;padding:8px;font-size:13px}
      th{background:#f8fafc}.meta{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:10px;font-size:13px}
    </style></head><body><div class="box">
      <div style="text-align:center"><h1>${store.settings.schoolName}</h1><p>${store.settings.address}</p><p><strong>STUDENT REPORT CARD</strong></p></div>
      <div class="meta"><div><strong>Student:</strong> ${studentName}</div><div><strong>Class:</strong> ${className}</div><div><strong>Term:</strong> ${term}</div><div><strong>Session:</strong> ${sess}</div></div>
      <table><thead><tr><th>Subject</th><th>CA1</th><th>CA2</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead><tbody>
      ${rows
        .map(
          (r) =>
            `<tr><td>${r.subject}</td><td>${r.ca1}</td><td>${r.ca2}</td><td>${r.exam}</td><td>${r.total}</td><td>${r.grade}</td><td>${r.remark}</td></tr>`
        )
        .join("")}
      </tbody></table>
      <p style="margin-top:12px"><strong>Average:</strong> ${avg}% &nbsp; <strong>Subjects:</strong> ${rows.length}</p>
      <p style="margin-top:28px;font-size:12px;color:#555">Generated from approved school records. Signature/Stamp: ____________________</p>
    </div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(html);
      w.document.close();
    }
    notify(`Report card opened in a print window for ${studentName}.`, "success", "Print view opened");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Results Approval &amp; Publishing</h1>
          <p className="text-gray-500">
            Review teacher-submitted results, approve/return, publish to parents/students, and print report cards.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            onClick={() => setStatus(filtered.filter((r) => r.status === "submitted").map((r) => r.id), "approved")}
            disabled={!filtered.some((r) => r.status === "submitted")}
          >
            <CheckCircle className="h-4 w-4 mr-2" /> Approve submitted (filtered)
          </Button>
          <Button
            onClick={() => setStatus(filtered.filter((r) => r.status === "approved").map((r) => r.id), "published")}
            disabled={!filtered.some((r) => r.status === "approved")}
          >
            <UploadCloud className="h-4 w-4 mr-2" /> Publish approved (filtered)
          </Button>
        </div>
      </div>
      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type={messageType} title={messageTitle || undefined} />

      <Card>
        <CardHeader>
          <div className="flex gap-3 flex-wrap items-end">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Status</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="draft">Draft</option>
                <option value="submitted">Submitted</option>
                <option value="approved">Approved</option>
                <option value="published">Published</option>
                <option value="returned">Returned</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Class</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                <option value="all">All classes</option>
                {classes.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="text-xs text-gray-500 ml-auto">Published results become visible in parent/student portals.</div>
          </div>
        </CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "studentName", header: "Student" },
              { key: "className", header: "Class" },
              { key: "subject", header: "Subject" },
              { key: "term", header: "Term" },
              { key: "total", header: "Total", render: (r: any) => <span className="font-medium">{r.total}</span> },
              { key: "grade", header: "Grade", render: (r: any) => <Badge variant={r.grade === "A" ? "success" : r.grade === "F" ? "danger" : "info"}>{r.grade}</Badge> },
              { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "published" ? "success" : r.status === "approved" ? "info" : r.status === "submitted" ? "warning" : r.status === "returned" ? "danger" : "gray"}>{r.status}</Badge> },
              {
                key: "actions",
                header: "Actions",
                render: (r: any) => (
                  <div className="flex gap-2 flex-wrap">
                    <Button size="sm" variant="outline" onClick={() => setSelected(r)}><Eye className="h-3 w-3 mr-1" />View</Button>
                    {r.status === "submitted" && <Button size="sm" onClick={() => setStatus([r.id], "approved")}><CheckCircle className="h-3 w-3 mr-1" />Approve</Button>}
                    {r.status === "submitted" && <Button size="sm" variant="outline" onClick={() => setStatus([r.id], "returned")}><XCircle className="h-3 w-3 mr-1" />Return</Button>}
                    {r.status === "approved" && <Button size="sm" onClick={() => setStatus([r.id], "published")}><UploadCloud className="h-3 w-3 mr-1" />Publish</Button>}
                    <Button size="sm" variant="outline" onClick={() => printReportCard(r.studentName, r.className, r.term, r.session)}><Printer className="h-3 w-3 mr-1" />Report</Button>
                  </div>
                ),
              },
            ] as any}
            data={filtered as any}
            emptyMessage="No results found for this filter."
          />
        </CardContent>
      </Card>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Result detail" size="md">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div><span className="text-gray-500">Student:</span> <span className="font-medium">{selected.studentName}</span></div>
              <div><span className="text-gray-500">Class:</span> {selected.className}</div>
              <div><span className="text-gray-500">Subject:</span> {selected.subject}</div>
              <div><span className="text-gray-500">Term/Session:</span> {selected.term} / {selected.session}</div>
              <div><span className="text-gray-500">CA1:</span> {selected.ca1}</div>
              <div><span className="text-gray-500">CA2:</span> {selected.ca2}</div>
              <div><span className="text-gray-500">Exam:</span> {selected.exam}</div>
              <div><span className="text-gray-500">Total/Grade:</span> <strong>{selected.total}</strong> ({selected.grade}, {selected.remark})</div>
            </div>
            <div>
              <Badge variant={selected.status === "published" ? "success" : selected.status === "approved" ? "info" : selected.status === "submitted" ? "warning" : "gray"}>
                {selected.status}
              </Badge>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
