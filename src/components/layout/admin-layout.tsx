"use client";

import { useState } from "react";
import { AdminSidebar } from "./admin-sidebar";
import { NotificationPanel } from "@/components/ui/notification-panel";
import { DemoSessionBar } from "@/components/demo/demo-session-bar";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 h-14 flex items-center justify-between shrink-0">
          <div className="text-sm text-gray-500 font-medium">DevI School Management System</div>
          <NotificationPanel color="blue" />
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <DemoSessionBar tone="blue" />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
