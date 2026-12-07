"use client";

import { useState, type FormEvent } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";
import { nowISO, uid } from "@/lib/demo/store";
import { Save, Building, Palette } from "lucide-react";

export default function SettingsPage() {
  const { store, update, session } = useDemo();
  const [form, setForm] = useState({
    schoolName: store.settings.schoolName,
    slogan: store.settings.slogan,
    address: store.settings.address,
    phone: store.settings.phone,
    email: store.settings.email,
    session: store.settings.session,
    term: store.settings.term,
    primaryColor: store.settings.primaryColor,
    accentColor: store.settings.accentColor,
  });
  const [msg, setMsg] = useState("");

  const save = (e: FormEvent) => {
    e.preventDefault();
    update(prev => ({ ...prev, settings: { ...prev.settings, ...form }, auditLogs: [{ id: uid('audit'), actorId: session?.id || 'admin', actorName: session?.name || 'Admin', action: 'SETTINGS_UPDATED', details: 'Updated school demo settings', date: nowISO() }, ...prev.auditLogs] }));
    setMsg("Settings saved to demo store.");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage school configuration used by the demo (saved in localStorage).</p>
      </div>
      <FeedbackModal open={!!msg} onClose={() => setMsg("")} message={msg} type="success" title="Settings saved" />

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900 flex items-center"><Building className="h-4 w-4 mr-2" /> School Information</h2></CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={save}>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="School Name" value={form.schoolName} onChange={e=>setForm({...form, schoolName: e.target.value})} />
              <Input label="School Slogan" value={form.slogan} onChange={e=>setForm({...form, slogan: e.target.value})} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
              <Input label="Phone" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
            </div>
            <Input label="Address" value={form.address} onChange={e=>setForm({...form, address: e.target.value})} />
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Current Session</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.session} onChange={e=>setForm({...form, session:e.target.value})}><option>2025/2026</option><option>2024/2025</option><option>2026/2027</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Current Term</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.term} onChange={e=>setForm({...form, term:e.target.value})}><option>First Term</option><option>Second Term</option><option>Third Term</option></select></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Primary color (hex)" value={form.primaryColor} onChange={e=>setForm({...form, primaryColor: e.target.value})} />
              <Input label="Accent color (hex)" value={form.accentColor} onChange={e=>setForm({...form, accentColor: e.target.value})} />
            </div>
            <p className="text-xs text-gray-500 flex items-center gap-2"><Palette className="h-3.5 w-3.5" />Color values are stored for demo configuration; full theme propagation can be wired in production.</p>
            <div className="flex justify-end"><Button type="submit"><Save className="h-4 w-4 mr-2" /> Save Changes</Button></div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
