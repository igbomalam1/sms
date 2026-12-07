"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { FeedbackModal, type FeedbackType } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { uid } from "@/lib/demo/store";

export default function TransportPage() {
  const { store, update } = useDemo();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ routeName: "", driver: "", busNumber: "", capacity: 20 });
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);
  const add = () => {
    if (!form.routeName.trim()) { setFeedback({ text: "Enter a route name before saving.", type: "error" }); return; }
    update(prev=>({...prev, routes:[{ id: uid('route'), ...form, capacity:Number(form.capacity)||20 }, ...prev.routes]}));
    setShow(false);
    setFeedback({ text: `${form.routeName.trim()} route was added.`, type: "success" });
    setForm({routeName:"",driver:"",busNumber:"",capacity:20});
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap"><div><h1 className="text-2xl font-bold text-gray-900">Transport</h1><p className="text-gray-500">Bus routes and drivers (demo module).</p></div><Button onClick={()=>setShow(true)}>Add route</Button></div>
      <div className="grid sm:grid-cols-3 gap-4"><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Routes</p><p className="text-2xl font-bold mt-1">{store.routes.length}</p></CardContent></Card><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Total capacity</p><p className="text-2xl font-bold mt-1">{store.routes.reduce((s,r)=>s+r.capacity,0)}</p></CardContent></Card><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Drivers</p><p className="text-2xl font-bold mt-1">{new Set(store.routes.map(r=>r.driver)).size}</p></CardContent></Card></div>
      <Card><CardHeader><h2 className="font-semibold text-gray-900">Routes</h2></CardHeader><CardContent><Table columns={[{key:'routeName',header:'Route'},{key:'driver',header:'Driver'},{key:'busNumber',header:'Bus'},{key:'capacity',header:'Capacity'}] as any} data={store.routes as any} /></CardContent></Card>
      <Modal isOpen={show} onClose={()=>setShow(false)} title="Add Route" size="md"><div className="space-y-4"><Input label="Route name" value={form.routeName} onChange={e=>setForm({...form,routeName:e.target.value})} /><Input label="Driver" value={form.driver} onChange={e=>setForm({...form,driver:e.target.value})} /><Input label="Bus number" value={form.busNumber} onChange={e=>setForm({...form,busNumber:e.target.value})} /><Input label="Capacity" type="number" value={form.capacity} onChange={e=>setForm({...form,capacity:Number(e.target.value)})} /><div className="flex justify-end gap-3"><Button variant="outline" onClick={()=>setShow(false)}>Cancel</Button><Button onClick={add}>Save</Button></div></div></Modal>
      <FeedbackModal open={!!feedback} onClose={() => setFeedback(null)} message={feedback?.text || ""} type={feedback?.type || "info"} title={feedback?.type === "error" ? "Route not added" : "Route added"} />
    </div>
  );
}
