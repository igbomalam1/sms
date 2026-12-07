"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { uid } from "@/lib/demo/store";

export default function StaffPage() {
  const { store, update } = useDemo();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", role: "teacher", phone: "", email: "" });
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);
  const add = () => {
    if (!form.name.trim()) { setFeedback({ text: "Enter the staff member's full name before saving.", type: "error" }); return; }
    update(prev=>({...prev, staff:[{ id: uid('staff'), staffId: 'STF-' + Math.random().toString(36).slice(2,7).toUpperCase(), name: form.name.trim(), role: form.role as any, email: form.email, phone: form.phone, department: 'General', status: 'active' as const, basicSalary: 0, allowances: 0, deductions: 0 }, ...prev.staff]}));
    setShow(false);
    setFeedback({ text: `${form.name.trim()} was added to staff records.`, type: "success" });
    setForm({name:"",role:"teacher",phone:"",email:""});
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap"><div><h1 className="text-2xl font-bold text-gray-900">Staff Management</h1><p className="text-gray-500">Non-teaching and general staff records (demo).</p></div><Button onClick={()=>setShow(true)}>Add staff</Button></div>
      <Card><CardHeader><h2 className="font-semibold text-gray-900">Staff</h2></CardHeader><CardContent>
        <Table columns={[{key:'name',header:'Name'},{key:'role',header:'Role'},{key:'phone',header:'Phone'},{key:'email',header:'Email'},{key:'status',header:'Status',render:(r:any)=><Badge variant={r.status==='active'?'success':'gray'}>{r.status}</Badge>}]} data={store.staff as any} />
      </CardContent></Card>
      <Modal isOpen={show} onClose={()=>setShow(false)} title="Add Staff" size="md"><div className="space-y-4"><Input label="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /><div><label className="block text-sm font-medium text-gray-700 mb-1">Role</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="teacher">Teacher</option><option value="admin">Admin</option><option value="bursar">Bursar</option><option value="security">Security</option><option value="support">Support</option></select></div><Input label="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /><Input label="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><div className="flex justify-end gap-3"><Button variant="outline" onClick={()=>setShow(false)}>Cancel</Button><Button onClick={add}>Save</Button></div></div></Modal>
      <FeedbackModal open={!!feedback} onClose={() => setFeedback(null)} message={feedback?.text || ""} type={feedback?.type || "info"} title={feedback?.type === "error" ? "Staff not added" : "Staff added"} />
    </div>
  );
}
