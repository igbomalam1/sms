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
import { Plus, CheckCircle, Send } from "lucide-react";

export default function AnnouncementsAdminPage() {
  const { store, update, session } = useDemo();
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState<"success" | "error" | "warning" | "info">("success");
  const [form, setForm] = useState({ title: "", body: "", audience: "all", channel: "in_app" });

  const create = () => {
    if (!form.title.trim() || !form.body.trim()) {
      setMsgType("error");
      setMsg("Enter a title and message before creating the announcement.");
      return;
    }
    const rec: any = { id: uid("ann"), title: form.title.trim(), message: form.body.trim(), audience: form.audience, channel: form.channel, status: "pending_approval", createdBy: session?.name || "Admin", createdAt: nowISO() };
    update((prev) => ({ ...prev, announcements: [rec, ...prev.announcements], auditLogs: [{ id: uid("audit"), actorId: session?.id || "admin", actorName: session?.name || "Admin", action: "ANNOUNCEMENT_CREATED", details: `Created announcement "${rec.title}"`, date: nowISO() }, ...prev.auditLogs] }));
    setShow(false);
    setForm({ title: "", body: "", audience: "all", channel: "in_app" });
    setMsg("Announcement created and pending approval.");
    setMsgType("success");
  };

  const act = (id: string, status: "approved" | "sent") => {
    update((prev) => {
      const ann = prev.announcements.find((a) => a.id === id);
      const targets = ann?.audience === "all" ? ["parent", "teacher", "student"] : ann?.audience === "parents" ? ["parent"] : ann?.audience === "teachers" ? ["teacher"] : ann?.audience === "students" ? ["student"] : [];
      return {
        ...prev,
        announcements: prev.announcements.map((a) => (a.id === id ? { ...a, status, approvedBy: status === "approved" ? (session?.name || "Owner") : a.approvedBy, sentAt: status === "sent" ? nowISO() : a.sentAt } : a)),
        notifications: status === "sent" ? [...targets.map((t: any) => ({ id: uid("n"), toRole: t, title: ann?.title || "Announcement", message: ann?.message || "", date: nowISO(), read: false, type: "info" as const })), ...prev.notifications] : prev.notifications,
        auditLogs: [{ id: uid("audit"), actorId: session?.id || "admin", actorName: session?.name || "Admin", action: status === "sent" ? "ANNOUNCEMENT_SENT" : "ANNOUNCEMENT_APPROVED", details: `${status} "${ann?.title}"`, date: nowISO() }, ...prev.auditLogs],
      };
    });
    setMsg(status === "sent" ? "Announcement published to in-app notifications for the selected audience." : "Announcement approved.");
    setMsgType("success");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements / Communications</h1>
          <p className="text-gray-500">Draft, approve, and publish announcements. In-app delivery is real in this demo; SMS/Email are marked as manual/integration-needed.</p>
        </div>
        <Button onClick={() => setShow(true)}><Plus className="h-4 w-4 mr-2" />New announcement</Button>
      </div>
      <FeedbackModal open={!!msg} onClose={() => setMsg("")} message={msg} type={msgType} title={msgType === "error" ? "Announcement not created" : "Announcement updated"} />
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Announcement Queue</h2></CardHeader>
        <CardContent>
          <Table
            columns={[
              { key: "title", header: "Title", render: (r: any) => <div><p className="font-medium text-gray-900">{r.title}</p><p className="text-xs text-gray-500 line-clamp-1">{r.message}</p></div> },
              { key: "audience", header: "Audience" },
              { key: "channel", header: "Channel", render: (r: any) => <span className="text-xs">{r.channel}{r.channel !== "in_app" ? " (manual/integration)" : ""}</span> },
              { key: "status", header: "Status", render: (r: any) => <Badge variant={r.status === "sent" ? "success" : r.status === "approved" ? "info" : r.status === "pending_approval" ? "warning" : "gray"}>{r.status.replace("_", " ")}</Badge> },
              { key: "actions", header: "Actions", render: (r: any) => (
                <div className="flex gap-2 flex-wrap">
                  {r.status === "pending_approval" && <Button size="sm" variant="outline" onClick={() => act(r.id, "approved")}><CheckCircle className="h-3 w-3 mr-1" />Approve</Button>}
                  {(r.status === "approved" || r.status === "pending_approval") && <Button size="sm" onClick={() => act(r.id, "sent")}><Send className="h-3 w-3 mr-1" />Publish in-app</Button>}
                </div>
              ) },
            ] as any}
            data={store.announcements as any}
            emptyMessage="No announcements yet."
          />
        </CardContent>
      </Card>

      <Modal isOpen={show} onClose={() => setShow(false)} title="New Announcement" size="lg">
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label><textarea className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Audience</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}><option value="all">All</option><option value="parents">Parents</option><option value="teachers">Teachers</option><option value="students">Students</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Channel</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}><option value="in_app">In-app (working)</option><option value="sms">SMS (integration needed)</option><option value="email">Email (integration needed)</option></select></div>
          </div>
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2">This demo does not claim SMS/Email delivery. Only in-app notifications are actually created.</p>
          <div className="flex justify-end gap-3"><Button variant="outline" onClick={() => setShow(false)}>Cancel</Button><Button onClick={create}>Create</Button></div>
        </div>
      </Modal>
    </div>
  );
}
