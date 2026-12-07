"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { formatCurrency } from "@/lib/utils";
import { uid, nowISO, todayISO } from "@/lib/demo/store";
import { DollarSign, CheckCircle, XCircle, Printer, Download, Bell, Search, Receipt, Users, AlertCircle, FileText } from "lucide-react";

export default function BursaryPage() {
  const { store, update, session } = useDemo();
  const [tab, setTab] = useState<"overview" | "pending" | "ledgers" | "debtors" | "transactions">("overview");
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);
  const [receiptPaymentId, setReceiptPaymentId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("info");
  const [messageTitle, setMessageTitle] = useState("");

  const payments = store.payments;
  const classes = Array.from(new Set(payments.map(p => p.className)));

  const stats = useMemo(() => {
    const totalExpected = payments.reduce((s, p) => s + p.amountDue, 0);
    const totalCollected = payments.reduce((s, p) => s + p.amountPaid, 0);
    const totalOutstanding = payments.reduce((s, p) => s + Math.max(p.balance, 0), 0);
    const pending = payments.filter(p => p.status === "pending_approval").length;
    const paid = payments.filter(p => p.status === "paid").length;
    const partial = payments.filter(p => p.status === "partial").length;
    const unpaid = payments.filter(p => p.status === "unpaid").length;
    const todayCollected = store.transactions
      .filter(t => t.status === "approved" && t.date === todayISO())
      .reduce((s, t) => s + t.amount, 0);
    return { totalExpected, totalCollected, totalOutstanding, pending, paid, partial, unpaid, todayCollected };
  }, [payments, store.transactions]);

  const filteredPayments = payments.filter(p => {
    const matchQ = `${p.studentName} ${p.className} ${p.studentId}`.toLowerCase().includes(query.toLowerCase());
    const matchClass = classFilter === "all" || p.className === classFilter;
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchQ && matchClass && matchStatus;
  });

  const debtors = payments.filter(p => (p.status === "unpaid" || p.status === "partial") && (classFilter === "all" || p.className === classFilter) && (`${p.studentName} ${p.className}`.toLowerCase().includes(query.toLowerCase())));

  const selectedPayment = payments.find(p => p.id === selectedPaymentId) || null;
  const receiptPayment = payments.find(p => p.id === receiptPaymentId) || null;
  const receiptTx = receiptPayment ? store.transactions.filter(t => t.paymentId === receiptPayment.id && t.status === "approved").slice(-1)[0] : null;

  const actOnPayment = (paymentId: string, action: "approve" | "reject") => {
    const actor = session?.name || "Bursar";
    update(prev => {
      const paymentsNext = prev.payments.map(p => {
        if (p.id !== paymentId) return p;
        if (action === "approve") {
          if (p.status !== "pending_approval") return p; // prevent duplicate
          return { ...p, status: p.balance <= 0 ? "paid" : "partial", approvedAt: nowISO(), approvedBy: actor } as any;
        }
        // reject: roll back pending amount to balance
        const pendingTx = prev.transactions.find(t => t.paymentId === p.id && t.status === "pending");
        const rollback = pendingTx ? pendingTx.amount : 0;
        const amountPaid = Math.max(0, p.amountPaid - rollback);
        const balance = p.amountDue - amountPaid;
        return { ...p, amountPaid, balance, status: balance <= 0 ? "paid" : amountPaid > 0 ? "partial" : "unpaid", approvedAt: nowISO(), approvedBy: actor, notes: action === "reject" ? "Last manual payment rejected" : p.notes };
      });
      const txNext = prev.transactions.map(t => {
        if (t.paymentId !== paymentId || t.status !== "pending") return t;
        return { ...t, status: action === "approve" ? "approved" : "rejected", approvedBy: actor, approvedAt: nowISO() } as any;
      });
      const target = prev.payments.find(p => p.id === paymentId);
      const notif = target ? [{
        id: uid("n"),
        toRole: "parent" as const,
        toUserId: prev.students.find(s => s.id === target.studentId)?.parentId,
        title: action === "approve" ? "Payment Approved" : "Payment Rejected",
        message: `${action === "approve" ? "Your" : "A"} payment for ${target.studentName} (${formatCurrency(target.amountDue - target.balance)}) was ${action}d by ${actor}.`,
        date: nowISO(),
        read: false,
        type: action === "approve" ? ("success" as const) : ("warning" as const),
      }] : [];
      const audit = target ? [{
        id: uid("audit"),
        actorId: session?.id || "bursar",
        actorName: actor,
        action: action === "approve" ? "PAYMENT_APPROVED" : "PAYMENT_REJECTED",
        details: `${action} payment for ${target.studentName} (${target.reference || "no ref"})`,
        date: nowISO(),
      }] : [];
      return { ...prev, payments: paymentsNext, transactions: txNext, notifications: [...notif, ...prev.notifications], auditLogs: [...audit, ...prev.auditLogs] };
    });
    setMessage(action === "approve" ? "Payment approved. Student balance and parent portal updated." : "Payment rejected and pending amount rolled back.");
    setMessageType(action === "approve" ? "success" : "error");
    setMessageTitle(action === "approve" ? "Payment approved" : "Payment rejected");
    setSelectedPaymentId(null);
  };

  const sendReminder = (payment: any) => {
    update(prev => {
      const student = prev.students.find(s => s.id === payment.studentId);
      return {
        ...prev,
        notifications: [
          { id: uid("n"), toRole: "parent" as const, toUserId: student?.parentId, title: "Fee Payment Reminder", message: `Reminder: ${payment.studentName} (${payment.className}) has an outstanding balance of ${formatCurrency(payment.balance)} for ${payment.term} ${payment.session}.`, date: nowISO(), read: false, type: "warning" as const },
          ...prev.notifications,
        ],
        auditLogs: [
          { id: uid("audit"), actorId: session?.id || "bursar", actorName: session?.name || "Bursar", action: "PAYMENT_REMINDER_SENT", details: `Reminder sent to parent of ${payment.studentName} for ${formatCurrency(payment.balance)}`, date: nowISO() },
          ...prev.auditLogs,
        ],
      };
    });
    setMessageType("success");
    setMessage(`Reminder sent to parent of ${payment.studentName}.`);
    setMessageTitle("Reminder sent");
  };

  const sendBulkReminders = () => {
    const targets = debtors;
    if (targets.length === 0) {
      setMessageType("warning");
      setMessageTitle("No debtors found");
      setMessage("There are no outstanding balances matching the current filters.");
      return;
    }
    update(prev => {
      const notes = targets.map(p => {
        const student = prev.students.find(s => s.id === p.studentId);
        return { id: uid("n"), toRole: "parent" as const, toUserId: student?.parentId, title: "Fee Payment Reminder", message: `Reminder: ${p.studentName} (${p.className}) has an outstanding balance of ${formatCurrency(p.balance)} for ${p.term}.`, date: nowISO(), read: false, type: "warning" as const };
      });
      return {
        ...prev,
        notifications: [...notes, ...prev.notifications],
        auditLogs: [{ id: uid("audit"), actorId: session?.id || "bursar", actorName: session?.name || "Bursar", action: "BULK_REMINDERS_SENT", details: `Sent ${targets.length} payment reminders`, date: nowISO() }, ...prev.auditLogs],
      };
    });
    setMessageType("success");
    setMessage(`Bulk reminders sent for ${targets.length} debtor(s).`);
    setMessageTitle("Reminders sent");
  };

  const exportDebtorsCSV = () => {
    const rows = [["Student","Admission/ID","Class","Term","Session","Amount Due","Amount Paid","Balance","Status"], ...debtors.map(d => [d.studentName,d.studentId,d.className,d.term,d.session,String(d.amountDue),String(d.amountPaid),String(d.balance),d.status])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `debtors-${todayISO()}.csv`; a.click();
    URL.revokeObjectURL(url);
    setMessageType("success");
    setMessageTitle("Export ready");
    setMessage(`Debtors CSV downloaded (${debtors.length} record${debtors.length === 1 ? "" : "s"}).`);
  };

  const printDebtors = () => {
    const html = `<!doctype html><html><head><title>Debtors List</title><style>
      body{font-family:Arial,sans-serif;padding:24px;color:#111} h1{font-size:20px;margin:0} h2{font-size:14px;color:#555;margin:4px 0 16px}
      table{width:100%;border-collapse:collapse;margin-top:12px} th,td{border:1px solid #ddd;padding:8px;font-size:12px;text-align:left} th{background:#f5f5f5}
      .meta{margin:8px 0 16px;font-size:12px;color:#444} @media print{button{display:none}}
    </style></head><body>
      <h1>${store.settings.schoolName}</h1><h2>Outstanding Payments / Debtors List</h2>
      <div class="meta">Session: ${store.settings.session} | Term: ${store.settings.term} | Generated: ${new Date().toLocaleString()} | Class filter: ${classFilter}</div>
      <table><thead><tr><th>#</th><th>Student</th><th>Class</th><th>Amount Due</th><th>Paid</th><th>Balance</th><th>Status</th></tr></thead>
      <tbody>${debtors.map((d,i)=>`<tr><td>${i+1}</td><td>${d.studentName}</td><td>${d.className}</td><td>${formatCurrency(d.amountDue)}</td><td>${formatCurrency(d.amountPaid)}</td><td>${formatCurrency(d.balance)}</td><td>${d.status}</td></tr>`).join("")}</tbody></table>
      <p class="meta" style="margin-top:16px"><strong>Total outstanding:</strong> ${formatCurrency(debtors.reduce((s,d)=>s+d.balance,0))} | <strong>Students:</strong> ${debtors.length}</p>
      <script>window.onload=()=>window.print()</script></body></html>`;
    const w = window.open("", "_blank"); if (w) { w.document.write(html); w.document.close(); }
    setMessageType("info");
    setMessageTitle("Print view opened");
    setMessage("The debtors list was opened in a print window.");
  };

  const printReceipt = (p: any) => setReceiptPaymentId(p.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bursary / Financial Command Centre</h1>
          <p className="text-gray-500">Fees, approvals, debtors, receipts and financial records.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={exportDebtorsCSV}><Download className="h-4 w-4 mr-2" />Export debtors CSV</Button>
          <Button variant="outline" size="sm" onClick={printDebtors}><Printer className="h-4 w-4 mr-2" />Print debtors list</Button>
        </div>
      </div>

      <FeedbackModal open={!!message} onClose={() => setMessage("")} message={message} type={messageType} title={messageTitle || undefined} />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Total Expected Fees", value: formatCurrency(stats.totalExpected), icon: FileText, color: "bg-blue-500" },
          { label: "Total Collected", value: formatCurrency(stats.totalCollected), icon: DollarSign, color: "bg-green-500" },
          { label: "Total Outstanding", value: formatCurrency(stats.totalOutstanding), icon: AlertCircle, color: "bg-red-500" },
          { label: "Today's Collections", value: formatCurrency(stats.todayCollected), icon: Receipt, color: "bg-indigo-500" },
        ].map((s) => { const Icon = s.icon; return (
          <Card key={s.label}><CardContent className="p-4 flex items-center justify-between"><div><p className="text-sm text-gray-500">{s.label}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p></div><div className={`${s.color} p-3 rounded-lg`}><Icon className="h-6 w-6 text-white" /></div></CardContent></Card>
        ); })}
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Fully Paid Students</p><p className="text-2xl font-bold text-green-700 mt-1">{stats.paid}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Partially Paid</p><p className="text-2xl font-bold text-amber-600 mt-1">{stats.partial}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Unpaid Students</p><p className="text-2xl font-bold text-red-600 mt-1">{stats.unpaid}</p></CardContent></Card>
        <Card className={stats.pending > 0 ? "ring-2 ring-amber-300" : ""}><CardContent className="p-4"><p className="text-sm text-gray-500">Pending Manual Approvals</p><p className="text-2xl font-bold text-amber-700 mt-1">{stats.pending}</p></CardContent></Card>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(["overview","pending","ledgers","debtors","transactions"] as const).map(t => (
          <button key={t} onClick={()=>setTab(t)} className={`px-3 py-2 rounded-lg text-sm font-medium border ${tab===t?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-700 border-gray-200 hover:bg-gray-50"}`}>
            {t === "pending" ? `Pending approvals (${stats.pending})` : t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search student or class..." className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm w-64" />
              </div>
              <select value={classFilter} onChange={e=>setClassFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option value="all">All Classes</option>
                {classes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="partial">Partial</option>
                <option value="unpaid">Unpaid</option>
                <option value="pending_approval">Pending Approval</option>
              </select>
            </div>
            {tab === "debtors" && <Button size="sm" onClick={sendBulkReminders}><Bell className="h-4 w-4 mr-2" />Send bulk reminders</Button>}
          </div>
        </CardHeader>
        <CardContent>
          {tab === "overview" && (
            <Table
              columns={[
                { key: "studentName", header: "Student" },
                { key: "className", header: "Class" },
                { key: "amountDue", header: "Amount Due", render: (r: any) => formatCurrency(r.amountDue) },
                { key: "amountPaid", header: "Paid", render: (r: any) => <span className="text-green-700 font-medium">{formatCurrency(r.amountPaid)}</span> },
                { key: "balance", header: "Balance", render: (r: any) => <span className={r.balance > 0 ? "text-red-600 font-medium" : "text-gray-600"}>{formatCurrency(r.balance)}</span> },
                { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "paid" ? "success" : r.status === "partial" ? "warning" : r.status === "pending_approval" ? "info" : "danger"}>{r.status.replace("_"," ")}</Badge> },
                { key: "actions", header: "Actions", render: (r: any) => (
                  <div className="flex gap-2">
                    {r.status === "pending_approval" && <Button size="sm" onClick={() => setSelectedPaymentId(r.id)}>Review</Button>}
                    {r.balance > 0 && r.status !== "pending_approval" && <Button size="sm" variant="outline" onClick={() => sendReminder(r)}><Bell className="h-3 w-3 mr-1" />Remind</Button>}
                    {r.amountPaid > 0 && <Button size="sm" variant="outline" onClick={() => printReceipt(r)}><Receipt className="h-3 w-3 mr-1" />Receipt</Button>}
                  </div>
                )},
              ] as any}
              data={filteredPayments as any}
            />
          )}

          {tab === "pending" && (
            <Table
              columns={[
                { key: "studentName", header: "Student" },
                { key: "className", header: "Class" },
                { key: "amountPaid", header: "Submitted Amount", render: (r: any) => formatCurrency(r.amountPaid) },
                { key: "method", header: "Method" },
                { key: "reference", header: "Reference" },
                { key: "submittedAt", header: "Submitted", render: (r: any) => r.submittedAt ? new Date(r.submittedAt).toLocaleString() : "-" },
                { key: "actions", header: "Action", render: (r: any) => <Button size="sm" onClick={() => setSelectedPaymentId(r.id)}>Review & Decide</Button> },
              ] as any}
              data={payments.filter(p => p.status === "pending_approval") as any}
              emptyMessage="No pending manual payments."
            />
          )}

          {tab === "ledgers" && (
            <div className="space-y-4">
              {filteredPayments.map(p => {
                const txs = store.transactions.filter(t => t.studentId === p.studentId);
                return (
                  <div key={p.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="font-semibold text-gray-900">{p.studentName} <span className="text-gray-400 font-normal">• {p.className}</span></h3>
                        <p className="text-sm text-gray-500">{p.section} | {p.term} | {p.session}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={p.status === "paid" ? "success" : p.status === "partial" ? "warning" : p.status === "pending_approval" ? "info" : "danger"}>{p.status.replace("_"," ")}</Badge>
                        <div className="text-sm text-gray-600">Balance: <span className={p.balance>0?"text-red-600 font-semibold":"text-green-700 font-semibold"}>{formatCurrency(p.balance)}</span></div>
                      </div>
                    </div>
                    <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
                      <div className="bg-gray-50 rounded p-2"><span className="text-gray-500">Amount due:</span> <span className="font-medium">{formatCurrency(p.amountDue)}</span></div>
                      <div className="bg-gray-50 rounded p-2"><span className="text-gray-500">Paid:</span> <span className="font-medium text-green-700">{formatCurrency(p.amountPaid)}</span></div>
                      <div className="bg-gray-50 rounded p-2"><span className="text-gray-500">Reference:</span> <span className="font-medium">{p.reference || "-"}</span></div>
                    </div>
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Transaction history</p>
                      {txs.length === 0 ? <p className="text-sm text-gray-500">No transactions.</p> : (
                        <div className="space-y-1">
                          {txs.map(t => (
                            <div key={t.id} className="flex items-center justify-between text-sm border-t border-gray-100 py-1.5">
                              <span className="text-gray-700">{t.date} • {t.method} • {t.reference}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{formatCurrency(t.amount)}</span>
                                <Badge variant={t.status === "approved" ? "success" : t.status === "pending" ? "warning" : "danger"}>{t.status}</Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "debtors" && (
            <Table
              columns={[
                { key: "studentName", header: "Student" },
                { key: "className", header: "Class" },
                { key: "term", header: "Term" },
                { key: "amountDue", header: "Due", render: (r: any) => formatCurrency(r.amountDue) },
                { key: "amountPaid", header: "Paid", render: (r: any) => formatCurrency(r.amountPaid) },
                { key: "balance", header: "Outstanding", render: (r: any) => <span className="text-red-600 font-semibold">{formatCurrency(r.balance)}</span> },
                { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "partial" ? "warning" : "danger"}>{r.status}</Badge> },
                { key: "actions", header: "Action", render: (r: any) => <Button size="sm" variant="outline" onClick={()=>sendReminder(r)}><Bell className="h-3 w-3 mr-1" />Remind</Button> },
              ] as any}
              data={debtors as any}
              emptyMessage="No debtors found for the selected filters."
            />
          )}

          {tab === "transactions" && (
            <Table
              columns={[
                { key: "date", header: "Date" },
                { key: "studentName", header: "Student" },
                { key: "amount", header: "Amount", render: (r: any) => formatCurrency(r.amount) },
                { key: "method", header: "Method" },
                { key: "reference", header: "Reference" },
                { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "approved" ? "success" : r.status === "pending" ? "warning" : "danger"}>{r.status}</Badge> },
                { key: "recordedBy", header: "Recorded By" },
              ] as any}
              data={store.transactions.slice().reverse() as any}
            />
          )}
        </CardContent>
      </Card>

      <Modal isOpen={!!selectedPayment} onClose={() => setSelectedPaymentId(null)} title="Review Manual Payment" size="lg">
        {selectedPayment && (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Student:</span> <span className="font-medium text-gray-900">{selectedPayment.studentName}</span></div>
              <div><span className="text-gray-500">Class:</span> <span className="font-medium">{selectedPayment.className}</span></div>
              <div><span className="text-gray-500">Amount due:</span> <span className="font-medium">{formatCurrency(selectedPayment.amountDue)}</span></div>
              <div><span className="text-gray-500">Amount submitted:</span> <span className="font-medium text-green-700">{formatCurrency(selectedPayment.amountPaid)}</span></div>
              <div><span className="text-gray-500">Balance after approval:</span> <span className="font-medium">{formatCurrency(selectedPayment.balance)}</span></div>
              <div><span className="text-gray-500">Method:</span> <span className="font-medium">{selectedPayment.method || "-"}</span></div>
              <div><span className="text-gray-500">Reference:</span> <span className="font-medium">{selectedPayment.reference || "-"}</span></div>
              <div><span className="text-gray-500">Submitted:</span> <span className="font-medium">{selectedPayment.submittedAt ? new Date(selectedPayment.submittedAt).toLocaleString() : "-"}</span></div>
            </div>
            {selectedPayment.notes && <div className="bg-gray-50 rounded p-3 text-sm"><span className="text-gray-500">Notes:</span> {selectedPayment.notes}</div>}
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => actOnPayment(selectedPayment.id, "reject")}><XCircle className="h-4 w-4 mr-2" />Reject</Button>
              <Button onClick={() => actOnPayment(selectedPayment.id, "approve")}><CheckCircle className="h-4 w-4 mr-2" />Approve payment</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={!!receiptPayment} onClose={() => setReceiptPaymentId(null)} title="Payment Receipt" size="lg">
        {receiptPayment && (
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-5 bg-white" id="receipt-area">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{store.settings.schoolName}</h2>
                  <p className="text-sm text-gray-500">Official Payment Receipt</p>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div>Receipt: {receiptTx?.reference || receiptPayment.reference || `RCP-${receiptPayment.id}`}</div>
                  <div>Date: {receiptTx?.date || new Date().toLocaleDateString()}</div>
                </div>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
                <div><span className="text-gray-500">Student:</span> <span className="font-medium">{receiptPayment.studentName}</span></div>
                <div><span className="text-gray-500">Class:</span> <span className="font-medium">{receiptPayment.className}</span></div>
                <div><span className="text-gray-500">Session/Term:</span> <span className="font-medium">{receiptPayment.session} / {receiptPayment.term}</span></div>
                <div><span className="text-gray-500">Status:</span> <span className="font-medium">{receiptPayment.status.replace("_"," ")}</span></div>
              </div>
              <table className="w-full mt-4 text-sm border-collapse">
                <thead><tr className="border-b"><th className="text-left py-2">Description</th><th className="text-right py-2">Amount</th></tr></thead>
                <tbody>
                  <tr className="border-b"><td className="py-2">Total fees due</td><td className="py-2 text-right">{formatCurrency(receiptPayment.amountDue)}</td></tr>
                  <tr className="border-b"><td className="py-2">Amount paid</td><td className="py-2 text-right font-medium text-green-700">{formatCurrency(receiptPayment.amountPaid)}</td></tr>
                  <tr><td className="py-2 font-semibold">Outstanding balance</td><td className="py-2 text-right font-semibold">{formatCurrency(receiptPayment.balance)}</td></tr>
                </tbody>
              </table>
              <p className="text-xs text-gray-500 mt-4">This is a system-generated receipt for the approved payment record. For manual payments, confirmation is subject to school accountant approval.</p>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4 mr-2" />Print</Button>
              <Button onClick={() => setReceiptPaymentId(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
