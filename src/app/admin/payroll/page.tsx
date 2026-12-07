"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { nowISO, uid } from "@/lib/demo/store";
import { formatCurrency } from "@/lib/utils";
import { Plus, CheckCircle, Printer } from "lucide-react";

export default function PayrollPage() {
  const { store, update, session } = useDemo();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ staffName: "Mrs. Aisha Bello", month: "March 2026", baseSalary: 180000, allowances: 20000, deductions: 5000 });
  const [msg, setMsg] = useState("");

  const create = () => {
    const gross = Number(form.baseSalary) + Number(form.allowances);
    const net = gross - Number(form.deductions);
    const rec = { id: uid("payroll"), staffId: uid("staff"), staffName: form.staffName, month: form.month, basic: Number(form.baseSalary), allowances: Number(form.allowances), deductions: Number(form.deductions), net: net, status: "draft" as const };
    update((prev) => ({ ...prev, payroll: [rec, ...prev.payroll], auditLogs: [{ id: uid("audit"), actorId: session?.id || "admin", actorName: session?.name || "Admin", action: "PAYROLL_CREATED", details: `Created payroll for ${rec.staffName} (${rec.month})`, date: nowISO() }, ...prev.auditLogs] }));
    setShow(false);
    setMsg("Payroll record created (pending).");
  };

  const approve = (id: string, status: "approved" | "paid") => {
    update((prev) => {
      const rec = prev.payroll.find((p) => p.id === id);
      return { ...prev, payroll: prev.payroll.map((p) => (p.id === id ? { ...p, status, approvedBy: session?.name || "Owner", paidAt: status === "paid" ? nowISO() : p.paidAt } : p)), auditLogs: [{ id: uid("audit"), actorId: session?.id || "admin", actorName: session?.name || "Admin", action: status === "paid" ? "PAYROLL_PAID" : "PAYROLL_APPROVED", details: `${status} payroll for ${rec?.staffName} (${rec?.month})`, date: nowISO() }, ...prev.auditLogs] };
    });
    setMsg(`Payroll ${status}.`);
  };

  const printSlip = (p: any) => {
    const html = `<!doctype html><html><head><title>Payslip</title><style>body{font-family:Arial;padding:24px;color:#111}.box{max-width:700px;margin:0 auto;border:1px solid #ddd;padding:24px}table{width:100%;border-collapse:collapse}td{padding:8px;border-bottom:1px solid #eee}</style></head><body><div class="box"><h2>${store.settings.schoolName}</h2><p>Payslip - ${p.month}</p><table><tr><td>Staff</td><td><b>${p.staffName}</b></td></tr><tr><td>Base Salary</td><td>${formatCurrency(p.basic)}</td></tr><tr><td>Allowances</td><td>${formatCurrency(p.allowances)}</td></tr><tr><td>Deductions</td><td>${formatCurrency(p.deductions)}</td></tr><tr><td><b>Net Pay</b></td><td><b>${formatCurrency(p.net)}</b></td></tr><tr><td>Status</td><td>${p.status}</td></tr></table></div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payroll</h1>
          <p className="text-gray-500">Staff salary records, approvals, and payslips (demo workflow).</p>
        </div>
        <Button onClick={() => setShow(true)}><Plus className="h-4 w-4 mr-2" />Create payroll record</Button>
      </div>
      <FeedbackModal open={!!msg} onClose={() => setMsg("")} message={msg} type="success" title="Payroll updated" />
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Payroll Records</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "staffName", header: "Staff" },
              { key: "month", header: "Month" },
              { key: "net", header: "Net Pay", render: (r: any) => formatCurrency(r.net) },
              { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "paid" ? "success" : r.status === "approved" ? "info" : "warning"}>{r.status}</Badge> },
              { key: "actions", header: "Actions", render: (r: any) => (
                <div className="flex gap-2 flex-wrap">
                  {r.status === "draft" && <Button size="sm" onClick={() => approve(r.id, "approved")}><CheckCircle className="h-3 w-3 mr-1" />Approve</Button>}
                  {r.status === "approved" && <Button size="sm" onClick={() => approve(r.id, "paid")}><CheckCircle className="h-3 w-3 mr-1" />Mark paid</Button>}
                  <Button size="sm" variant="outline" onClick={() => printSlip(r)}><Printer className="h-3 w-3 mr-1" />Payslip</Button>
                </div>
              ) },
            ] as any}
            data={store.payroll as any}
            emptyMessage="No payroll records yet."
          />
        </CardContent>
      </Card>

      <Modal isOpen={show} onClose={() => setShow(false)} title="Create Payroll Record" size="md">
        <div className="space-y-4">
          <Input label="Staff name" value={form.staffName} onChange={(e) => setForm({ ...form, staffName: e.target.value })} />
          <Input label="Month (e.g. 2026-04)" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} />
          <div className="grid grid-cols-3 gap-4">
            <Input label="Base salary" type="number" value={form.baseSalary} onChange={(e) => setForm({ ...form, baseSalary: Number(e.target.value) })} />
            <Input label="Allowances" type="number" value={form.allowances} onChange={(e) => setForm({ ...form, allowances: Number(e.target.value) })} />
            <Input label="Deductions" type="number" value={form.deductions} onChange={(e) => setForm({ ...form, deductions: Number(e.target.value) })} />
          </div>
          <div className="text-sm text-gray-600">Net pay: <strong>{formatCurrency(Number(form.baseSalary) + Number(form.allowances) - Number(form.deductions))}</strong></div>
          <div className="flex justify-end gap-3"><Button variant="outline" onClick={() => setShow(false)}>Cancel</Button><Button onClick={create}>Create</Button></div>
        </div>
      </Modal>
    </div>
  );
}
