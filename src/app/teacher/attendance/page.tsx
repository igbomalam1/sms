"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Users } from "lucide-react";

const initialRequests = [
  { id: 1, student: "John Doe", class: "SSS 1A", date: "2026-03-15", time: "7:45 AM", status: "pending" },
  { id: 2, student: "Jane Smith", class: "SSS 1B", date: "2026-03-15", time: "7:50 AM", status: "pending" },
  { id: 3, student: "Mike Johnson", class: "JSS 3A", date: "2026-03-15", time: "8:05 AM", status: "pending" },
  { id: 4, student: "Sarah Williams", class: "SSS 1A", date: "2026-03-15", time: "7:30 AM", status: "approved" },
  { id: 5, student: "David Brown", class: "SSS 1A", date: "2026-03-14", time: "8:15 AM", status: "rejected" },
];

const todayAttendance = [
  { student: "John Doe", class: "SSS 1A", time: "7:45 AM", status: "present" },
  { student: "David Brown", class: "SSS 1A", time: "7:50 AM", status: "present" },
  { student: "Emily Clark", class: "SSS 1A", time: "8:00 AM", status: "late" },
  { student: "Frank Lee", class: "SSS 1A", time: "-", status: "absent" },
  { student: "Grace Hall", class: "SSS 1A", time: "7:40 AM", status: "present" },
];

export default function TeacherAttendance() {
  const [requests, setRequests] = useState(initialRequests);
  const [selectedClass, setSelectedClass] = useState("SSS 1A");

  const approve = (id: number) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: "approved" } : r));
  };

  const reject = (id: number) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: "rejected" } : r));
  };

  const pendingCount = requests.filter(r => r.status === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance Management</h1>
        <p className="text-gray-500">Review and approve student attendance</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Pending Approvals", value: pendingCount, color: "bg-yellow-500" },
          { label: "Approved Today", value: requests.filter(r => r.status === "approved").length, color: "bg-green-500" },
          { label: "Total Students", value: "120", color: "bg-blue-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} p-3 rounded-lg`}>
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Attendance Requests</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {requests.map((req) => (
              <div key={req.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{req.student}</h3>
                    <Badge variant={
                      req.status === "approved" ? "success" :
                      req.status === "rejected" ? "danger" : "warning"
                    }>{req.status}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>{req.class}</span><span>{req.date}</span><span>Submitted at {req.time}</span>
                  </div>
                </div>
                {req.status === "pending" && (
                  <div className="flex items-center space-x-2">
                    <Button size="sm" onClick={() => approve(req.id)}>
                      <CheckCircle className="h-3 w-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600" onClick={() => reject(req.id)}>
                      <XCircle className="h-3 w-3 mr-1" /> Reject
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Today&apos;s Attendance - {selectedClass}</h2>
            <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
              <option>SSS 1A</option><option>SSS 1B</option><option>JSS 3A</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {todayAttendance.map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium">{a.student.split(" ").map(n => n[0]).join("")}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.student}</p>
                    <p className="text-xs text-gray-500">{a.time}</p>
                  </div>
                </div>
                <Badge variant={
                  a.status === "present" ? "success" :
                  a.status === "late" ? "warning" : "danger"
                }>{a.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
