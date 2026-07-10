"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CalendarCheck, FileText, DollarSign, TrendingUp, Bell } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back, John Doe</p>
        </div>
        <Badge variant="success" size="md">Active Student</Badge>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Classes Attended", value: "42", icon: BookOpen, change: "85%", color: "bg-blue-500" },
          { label: "Assignments Due", value: "3", icon: FileText, change: "2 overdue", color: "bg-yellow-500" },
          { label: "Attendance Rate", value: "92%", icon: CalendarCheck, change: "This term", color: "bg-green-500" },
          { label: "Fee Balance", value: "₦25,000", icon: DollarSign, change: "Due in 7 days", color: "bg-red-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
                  <span className="text-xs text-gray-500">{s.change}</span>
                </div>
                <div className={`${s.color} p-3 rounded-lg`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Upcoming Assignments</h2>
            <div className="space-y-3">
              {[
                { title: "Mathematics Assignment", subject: "Math", due: "Tomorrow", status: "pending" },
                { title: "English Essay", subject: "English", due: "In 3 days", status: "pending" },
                { title: "Physics Lab Report", subject: "Physics", due: "In 5 days", status: "submitted" },
              ].map((a) => (
                <div key={a.title} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.title}</p>
                    <span className="text-xs text-gray-500">{a.subject} - {a.due}</span>
                  </div>
                  <Badge variant={a.status === "submitted" ? "success" : "warning"} size="sm">{a.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Recent Grades</h2>
            <div className="space-y-3">
              {[
                { subject: "Mathematics", score: 85, grade: "A" },
                { subject: "English", score: 72, grade: "B" },
                { subject: "Physics", score: 68, grade: "C" },
              ].map((g) => (
                <div key={g.subject} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-900">{g.subject}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">{g.score}%</span>
                    <Badge variant={g.grade === "A" ? "success" : g.grade === "B" ? "info" : "warning"} size="sm">{g.grade}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
