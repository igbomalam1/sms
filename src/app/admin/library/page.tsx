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

export default function LibraryPage() {
  const { store, update } = useDemo();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ title: "", author: "", isbn: "", copies: 1 });
  const [feedback, setFeedback] = useState<{ text: string; type: FeedbackType } | null>(null);
  const add = () => {
    if (!form.title.trim()) { setFeedback({ text: "Enter a book title before saving.", type: "error" }); return; }
    update(prev=>({...prev, books:[{ id: uid('book'), title: form.title.trim(), author: form.author.trim()||'Unknown', isbn: form.isbn.trim()||'-', totalCopies: Number(form.copies)||1, availableCopies: Number(form.copies)||1 }, ...prev.books]}));
    setShow(false);
    setFeedback({ text: `"${form.title.trim()}" was added to the library catalog.`, type: "success" });
    setForm({title:"",author:"",isbn:"",copies:1});
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap"><div><h1 className="text-2xl font-bold text-gray-900">Library</h1><p className="text-gray-500">Book catalog (demo). Tracks availability counts.</p></div><Button onClick={()=>setShow(true)}>Add book</Button></div>
      <div className="grid sm:grid-cols-3 gap-4"><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Titles</p><p className="text-2xl font-bold mt-1">{store.books.length}</p></CardContent></Card><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Total copies</p><p className="text-2xl font-bold mt-1">{store.books.reduce((s,b)=>s+b.totalCopies,0)}</p></CardContent></Card><Card><CardContent className="p-4"><p className="text-sm text-gray-500">Available</p><p className="text-2xl font-bold mt-1 text-green-600">{store.books.reduce((s,b)=>s+b.availableCopies,0)}</p></CardContent></Card></div>
      <Card><CardHeader><h2 className="font-semibold text-gray-900">Catalog</h2></CardHeader><CardContent><Table columns={[{key:'title',header:'Title'},{key:'author',header:'Author'},{key:'isbn',header:'ISBN'},{key:'availableCopies',header:'Availability',render:(r:any)=><Badge variant={r.availableCopies>0?'success':'danger'}>{r.availableCopies}/{r.totalCopies}</Badge>} ] as any} data={store.books as any} /></CardContent></Card>
      <Modal isOpen={show} onClose={()=>setShow(false)} title="Add Book" size="md"><div className="space-y-4"><Input label="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /><Input label="Author" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} /><Input label="ISBN" value={form.isbn} onChange={e=>setForm({...form,isbn:e.target.value})} /><Input label="Copies" type="number" value={form.copies} onChange={e=>setForm({...form,copies:Number(e.target.value)})} /><div className="flex justify-end gap-3"><Button variant="outline" onClick={()=>setShow(false)}>Cancel</Button><Button onClick={add}>Save</Button></div></div></Modal>
      <FeedbackModal open={!!feedback} onClose={() => setFeedback(null)} message={feedback?.text || ""} type={feedback?.type || "info"} title={feedback?.type === "error" ? "Book not added" : "Book added"} />
    </div>
  );
}
