"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { useDemo } from "@/lib/demo/use-demo-store";

export default function GateDashboardPage() {
  const { store } = useDemo();
  const today = new Date().toISOString().slice(0, 10);
  const todayLogs = store.gateLogs.filter((g) => g.date === today);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gate / Security</h1>
        <p className="text-gray-500">Visitor and pickup logging (demo). Linked to real student records for context.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Logs today</p><p className="text-2xl font-bold mt-1">{todayLogs.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Open (on premises)</p><p className="text-2xl font-bold mt-1 text-amber-600">{store.gateLogs.filter(g=>!g.timeOut).length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Total logs</p><p className="text-2xl font-bold mt-1">{store.gateLogs.length}</p></CardContent></Card>
      </div>
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Gate Logs</h2></CardHeader>
        <CardContent>
          <Table columns={[
            { key: "date", header: "Date" },
            { key: "visitorName", header: "Visitor" },
            { key: "purpose", header: "Purpose" },
            { key: "studentName", header: "Student", render: (r:any)=> r.studentName || "—" },
            { key: "timeIn", header: "Time In" },
            { key: "timeOut", header: "Time Out", render: (r:any)=> r.timeOut || <Badge variant="warning">On premises</Badge> },
          ] as any} data={store.gateLogs as any} />
        </CardContent>
      </Card>
    </div>
  );
}
