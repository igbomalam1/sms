"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarCheck, Clock, XCircle, CheckCircle } from "lucide-react";

const attendanceHistory = [
  { date: "2026-03-15", day: "Monday", status: "present" },
  { date: "2026-03-14", day: "Friday", status: "present" },
  { date: "2026-03-13", day: "Thursday", status: "present" },
  { date: "2026-03-12", day: "Wednesday", status: "late" },
  { date: "2026-03-11", day: "Tuesday", status: "present" },
  { date: "2026-03-08", day: "Friday", status: "absent" },
  { date: "2026-03-07", day: "Thursday", status: "present" },
  { date: "2026-03-06", day: "Wednesday", status: "present" },
];

export default function AttendancePage() {
  const [todayStatus, setTodayStatus] = useState<"none" | "submitted" | "approved">("none");
  const [history, setHistory] = useState(attendanceHistory);

  const submitAttendance = () => {
    setTodayStatus("submitted");
    const today = new Date().toISOString().split("T")[0];
    const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
    setHistory([{ date: today, day: dayName, status: "submitted" }, ...history]);
  };

  const stats = [
    { label: "Present", value: history.filter(h => h.status === "present" || h.status === "approved").length, icon: CalendarCheck, color: "text-green-600" },
    { label: "Late", value: history.filter(h => h.status === "late").length, icon: Clock, color: "text-yellow-600" },
    { label: "Absent", value: history.filter(h => h.status === "absent").length, icon: XCircle, color: "text-red-600" },
  ];

  const totalDays = history.length;
  const presentDays = history.filter(h => h.status === "present" || h.status === "approved" || h.status === "late").length;
  const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
        <p className="text-gray-500">Track and submit your attendance</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">Today&apos;s Attendance</h2>
              <p className="text-sm text-gray-500 mt-1">
                {todayStatus === "none" && "You haven't marked attendance today."}
                {todayStatus === "submitted" && "Waiting for teacher approval..."}
                {todayStatus === "approved" && "Your attendance has been confirmed!"}
              </p>
            </div>
            {todayStatus === "none" && (
              <Button onClick={submitAttendance}>
                <CheckCircle className="h-4 w-4 mr-2" /> Mark Present
              </Button>
            )}
            {todayStatus === "submitted" && (
              <Badge variant="warning" size="lg">Pending Approval</Badge>
            )}
            {todayStatus === "approved" && (
              <Badge variant="success" size="lg">Approved</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center space-x-4">
                <Icon className={`h-8 w-8 ${s.color}`} />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Attendance Records</h2>
            <div className="text-sm text-gray-500">This Term: {attendanceRate}%</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {history.map((record, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-900">{record.date}</span>
                  <span className="text-sm text-gray-500">{record.day}</span>
                </div>
                <Badge
                  variant={
                    record.status === "present" || record.status === "approved" ? "success" :
                    record.status === "late" ? "warning" :
                    record.status === "submitted" ? "info" : "danger"
                  }
                >
                  {record.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
