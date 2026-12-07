"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { nowISO, uid, todayISO } from "@/lib/demo/store";
import { CreditCard, Download, Receipt, AlertCircle } from "lucide-react";

export default function ParentPayments() {
  const { store, update, session } = useDemo();
  const [selectedChildId, setSelectedChildId] = useState("");
  const [payOpen, setPayOpen] = useState(false);
  const [amount, setAmount] = useState<number>(0);
  const [method, setMethod] = useState("bank_transfer");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("info");
  const [messageTitle, setMessageTitle] = useState("");

  const notify = (text: string, type: FeedbackType = "success", title?: string) => {
    setMessageType(type);
    setMessageTitle(title || "");
    setMessage(text);
  };

  const children = useMemo(() => store.students.filter(s => (session?.linkedStudentIds || []).includes(s.id)), [store.students, session]);
  const activeChildId = selectedChildId || children[0]?.id || "";
  const child = children.find(c => c.id === activeChildId);

  const myPayments = store.payments.filter(p => p.studentId === activeChildId);
  const myTx = store.transactions.filter(t => t.studentId === activeChildId).slice().reverse();
  const totalDue = myPayments.reduce((s,p)=>s+p.amountDue,0);
  const totalPaid = myPayments.reduce((s,p)=>s+p.amountPaid,0);
  const outstanding = myPayments.reduce((s,p)=>s+p.balance,0);

  const submitPayment = () => {
    if (!child || !session) return;
    const target = myPayments.find(p => p.balance > 0) || myPayments[0];
    if (!target) { notify("No fee record found for this child.", "error", "Payment failed"); return; }
    const payAmount = Number(amount);
    if (!payAmount || payAmount <= 0) { notify("Enter a valid amount.", "error", "Payment failed"); return; }
    if (payAmount > target.balance + 1000000) { notify("Amount seems too high for this record.", "warning", "Check the amount"); return; }
    const ref = reference.trim() || `MAN-${Math.floor(100000 + Math.random()*900000)}`;
    update(prev => ({
      ...prev,
      payments: prev.payments.map(p => p.id === target.id ? { ...p, status: 'pending_approval' as const, amountPaid: p.amountPaid + payAmount, balance: Math.max(0, p.amountDue - (p.amountPaid + payAmount)), method, reference: ref, submittedAt: nowISO(), notes: note || 'Manual payment submitted by parent (awaiting bursary approval).' } : p),
      transactions: [{ id: uid('tx'), paymentId: target.id, studentId: child.id, studentName: `${child.firstName} ${child.lastName}`, amount: payAmount, method: method.replace('_',' '), reference: ref, date: todayISO(), status: 'pending' as const, recordedBy: session.name }, ...prev.transactions],
      notifications: [{ id: uid('n'), toRole: 'accountant' as const, title: 'Manual payment submitted', message: `${session.name} submitted ${formatCurrency(payAmount)} for ${child.firstName} ${child.lastName} (${ref}). Approval required.`, date: nowISO(), read: false, type: 'warning' as const }, ...prev.notifications],
      auditLogs: [{ id: uid('audit'), actorId: session.id, actorName: session.name, action: 'PAYMENT_SUBMITTED', details: `Submitted ${formatCurrency(payAmount)} for ${child.firstName} ${child.lastName} (${ref})`, date: nowISO() }, ...prev.auditLogs],
    }));
    setPayOpen(false);
    setAmount(0); setReference(""); setNote("");
    notify("Payment submitted for bursary approval. Balance will update after approval.", "success", "Payment submitted");
  };

  const receipt = (p: any) => {
    const tx = store.transactions.find(t => t.paymentId === p.id && t.status === 'approved') || store.transactions.find(t => t.paymentId === p.id);
    const html = `<!doctype html><html><head><title>Receipt</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#111} .box{max-width:720px;margin:0 auto;border:1px solid #ddd;padding:24px;border-radius:8px} h1{margin:0;font-size:22px} table{width:100%;border-collapse:collapse;margin-top:16px} td,th{padding:8px;border-bottom:1px solid #eee;text-align:left}</style></head><body><div class="box">
      <h1>${store.settings.schoolName}</h1><p style="color:#555;margin-top:4px">Official Payment Receipt</p>
      <p><strong>Receipt Ref:</strong> ${tx?.reference || p.reference || 'N/A'}<br/><strong>Date:</strong> ${tx?.date || new Date().toLocaleDateString()}</p>
      <p><strong>Student:</strong> ${p.studentName}<br/><strong>Class:</strong> ${p.className}<br/><strong>Session/Term:</strong> ${p.session} / ${p.term}</p>
      <table><tr><th>Description</th><th>Amount</th></tr>
      <tr><td>Total due</td><td>${formatCurrency(p.amountDue)}</td></tr>
      <tr><td>Amount paid (recorded)</td><td>${formatCurrency(p.amountPaid)}</td></tr>
      <tr><td><strong>Outstanding balance</strong></td><td><strong>${formatCurrency(p.balance)}</strong></td></tr></table>
      <p style="margin-top:14px;color:#555;font-size:12px">Status: ${p.status.replace('_',' ')}. Manual payments are valid after accountant approval.</p>
    </div><script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open('','_blank'); if (w) { w.document.write(html); w.document.close(); }
    notify("Receipt opened in a print window.", "info", "Receipt ready");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fees & Payments</h1>
          <p className="text-gray-500">View fee records, balances, receipts, and submit manual payments for approval.</p>
        </div>
        <div className="flex space-x-3">
          <Button size="sm" onClick={() => { setAmount(outstanding > 0 ? outstanding : 0); setPayOpen(true); }} disabled={!child}><CreditCard className="h-4 w-4 mr-2" /> Submit Payment</Button>
        </div>
      </div>

      {children.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {children.map(c => (
            <button key={c.id} onClick={()=>setSelectedChildId(c.id)} className={`px-3 py-2 rounded-lg text-sm border ${activeChildId===c.id?"bg-purple-600 text-white border-purple-600":"bg-white border-gray-200 text-gray-700"}`}>{c.firstName} {c.lastName}</button>
          ))}
        </div>
      )}

      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type={messageType} title={messageTitle || undefined} />

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total Fees (Selected Child)", value: formatCurrency(totalDue) },
          { label: "Total Paid", value: formatCurrency(totalPaid), color: "text-green-600" },
          { label: "Outstanding Balance", value: formatCurrency(outstanding), color: "text-red-600" },
        ].map((s) => (
          <Card key={s.label}><CardContent className="p-4"><p className="text-sm text-gray-500">{s.label}</p><p className={"text-2xl font-bold mt-1 " + (s.color || "text-gray-900")}>{s.value}</p></CardContent></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Fee Records</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "studentName", header: "Student" },
              { key: "className", header: "Class" },
              { key: "term", header: "Term" },
              { key: "amountDue", header: "Amount Due", render: (r:any) => formatCurrency(r.amountDue) },
              { key: "amountPaid", header: "Paid", render: (r:any) => <span className="text-green-700">{formatCurrency(r.amountPaid)}</span> },
              { key: "balance", header: "Balance", render: (r:any) => <span className={r.balance>0?"text-red-600 font-medium":"text-gray-700"}>{formatCurrency(r.balance)}</span> },
              { key: "status", header: "Status", render: (r:any) => <Badge variant={r.status==='paid'?'success':r.status==='pending_approval'?'info':r.status==='partial'?'warning':'danger'}>{r.status.replace('_',' ')}</Badge> },
              { key: "actions", header: "Receipt", render: (r:any) => <Button size="sm" variant="outline" onClick={()=>receipt(r)}><Receipt className="h-3 w-3 mr-1" />Receipt</Button> },
            ] as any}
            data={myPayments as any}
            emptyMessage="No fee records found for this child."
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Payment History / Transactions</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "date", header: "Date" },
              { key: "amount", header: "Amount", render: (r:any) => formatCurrency(r.amount) },
              { key: "method", header: "Method" },
              { key: "reference", header: "Reference" },
              { key: "status", header: "Status", render: (r:any) => <Badge variant={r.status==='approved'?'success':r.status==='pending'?'warning':'danger'}>{r.status}</Badge> },
            ] as any}
            data={myTx as any}
            emptyMessage="No transactions yet."
          />
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex gap-2"><AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />Manual payments appear as <strong>pending</strong> until approved by the bursary/accountant. Online gateway integration can be connected in production; this demo records and approves manual evidence safely.</div>
        </CardContent>
      </Card>

      <Modal isOpen={payOpen} onClose={()=>setPayOpen(false)} title="Submit Manual Payment" size="md">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Submit bank transfer/cash/POS payment details for bursary approval. This will not mark the fee as paid until approved.</p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (NGN)</label>
            <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={amount} onChange={e=>setAmount(Number(e.target.value))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={method} onChange={e=>setMethod(e.target.value)}>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="cash">Cash</option>
              <option value="pos">POS</option>
              <option value="online">Online (reference)</option>
            </select>
          </div>
          <Input label="Reference / Teller No." value={reference} onChange={e=>setReference(e.target.value)} placeholder="e.g. TRF-123456" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note / Evidence details</label>
            <textarea className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" rows={3} value={note} onChange={e=>setNote(e.target.value)} placeholder="Optional note for bursary..." />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={()=>setPayOpen(false)}>Cancel</Button>
            <Button onClick={submitPayment}>Submit for approval</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
