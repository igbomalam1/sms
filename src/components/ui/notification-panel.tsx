"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Bell, X, Check, CheckCheck } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "warning" | "success";
}

const defaultNotifications: Notification[] = [
  { id: 1, title: "Fee Reminder", message: "Outstanding fees for Term 2 are due by April 15.", time: "2 hours ago", read: false, type: "warning" },
  { id: 2, title: "Exam Scheduled", message: "Mathematics Quiz has been scheduled for tomorrow.", time: "5 hours ago", read: false, type: "info" },
  { id: 3, title: "Assignment Graded", message: "Your Physics Lab Report has been graded.", time: "1 day ago", read: true, type: "success" },
  { id: 4, title: "New Course Available", message: "Physics Fundamentals course is now available.", time: "2 days ago", read: true, type: "info" },
];

export function NotificationPanel({ color = "purple" }: { color?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(defaultNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 relative">
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-2">
                <Bell className="h-5 w-5 text-gray-700" />
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                {unreadCount > 0 && <Badge variant="danger" size="sm">{unreadCount}</Badge>}
              </div>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-blue-600 hover:text-blue-700">
                    <CheckCheck className="h-4 w-4" />
                  </button>
                )}
                <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">No notifications</div>
              ) : (
                <div className="divide-y">
                  {notifications.map((n) => (
                    <div key={n.id} onClick={() => markAsRead(n.id)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${!n.read ? "bg-blue-50/50" : ""}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <p className={`text-sm ${!n.read ? "font-semibold" : "font-medium"} text-gray-900`}>{n.title}</p>
                            {!n.read && <div className="h-2 w-2 bg-blue-500 rounded-full shrink-0" />}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
