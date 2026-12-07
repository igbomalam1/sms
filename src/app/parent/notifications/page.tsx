"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FeedbackModal } from "@/components/ui/feedback-modal";
import { useDemo } from "@/lib/demo/use-demo-store";

export default function ParentNotifications() {
  const { store, update } = useDemo();
  const [readMsg, setReadMsg] = useState("");
  const notes = store.notifications.filter((n) => n.toRole === "parent");
  const markAll = () => {
    update((prev) => ({ ...prev, notifications: prev.notifications.map((n) => (n.toRole === "parent" ? { ...n, read: true } : n)) }));
    setReadMsg("All notifications have been marked as read.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500">Payment confirmations, attendance updates, announcements, and result notices.</p>
        </div>
        <Button variant="outline" onClick={markAll}>Mark all read</Button>
      </div>
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Inbox</h2></CardHeader>
        <CardContent className="space-y-3">
          {notes.map((n) => (
            <div key={n.id} className={`p-4 rounded-lg border ${n.read ? "bg-white border-gray-200" : "bg-purple-50 border-purple-200"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900">{n.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{new Date(n.date).toLocaleString()}</p>
                </div>
                <Badge variant={n.type === "success" ? "success" : n.type === "warning" ? "warning" : "info"}>{n.type || "info"}</Badge>
              </div>
            </div>
          ))}
          {notes.length === 0 && <p className="text-sm text-gray-500">No notifications yet.</p>}
        </CardContent>
      </Card>
      <FeedbackModal open={!!readMsg} onClose={() => setReadMsg("")} message={readMsg} type="success" title="Notifications updated" />
    </div>
  );
}
