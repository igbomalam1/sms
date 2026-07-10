"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Send, Users, CheckCircle, Clock, Plus } from "lucide-react";

const notifications = [
  { id: 1, title: "Fee Payment Reminder", message: "Reminder: Outstanding fees for Term 2 are due by April 15.", audience: "Parents", date: "2026-03-15", status: "sent", read: 89 },
  { id: 2, title: "Mid-Term Break Notice", message: "School will observe mid-term break from March 28 to April 2.", audience: "All", date: "2026-03-12", status: "sent", read: 95 },
  { id: 3, title: "Science Fair Invitation", message: "You are invited to the Annual Science Fair on March 15.", audience: "Parents", date: "2026-03-10", status: "sent", read: 72 },
  { id: 4, title: "PTM Scheduled", message: "Parent-Teacher meeting scheduled for March 20.", audience: "Parents", date: "2026-03-08", status: "draft", read: 0 },
  { id: 5, title: "Staff Meeting", message: "Mandatory staff meeting on Monday at 2 PM.", audience: "Teachers", date: "2026-03-05", status: "sent", read: 100 },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500">Send and manage notifications</p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" /> New Notification
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Sent", value: "24", icon: Send, color: "bg-blue-500" },
          { label: "Recipients", value: "1,200", icon: Users, color: "bg-green-500" },
          { label: "Read Rate", value: "85%", icon: CheckCircle, color: "bg-purple-500" },
          { label: "Pending", value: "2", icon: Clock, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={`${s.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Notification History</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${item.status === "sent" ? "bg-green-50" : "bg-yellow-50"}`}>
                    <Bell className={`h-4 w-4 ${item.status === "sent" ? "text-green-600" : "text-yellow-600"}`} />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <Badge variant={item.status === "sent" ? "success" : "warning"}>{item.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{item.message}</p>
                    <div className="flex items-center space-x-3 mt-1 text-xs text-gray-400">
                      <span>To: {item.audience}</span>
                      <span>{item.date}</span>
                      {item.status === "sent" && <span>{item.read}% read</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
