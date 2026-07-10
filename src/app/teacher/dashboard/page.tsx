"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, FileText, Laptop, Calendar } from "lucide-react";

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
        <p className="text-gray-500">Welcome back, Mr. Adebayo</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "My Classes", value: "4", icon: BookOpen, color: "bg-blue-500" },
          { label: "Total Students", value: "120", icon: Users, color: "bg-green-500" },
          { label: "Assignments", value: "8", icon: FileText, color: "bg-purple-500" },
          { label: "CBT Exams", value: "3", icon: Laptop, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={s.color + " p-3 rounded-lg"}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Today&apos;s Schedule</h2>
            {[
              { time: "08:00-08:45", cls: "SSS 1A", subject: "Mathematics" },
              { time: "09:00-09:45", cls: "SSS 1B", subject: "Mathematics" },
              { time: "10:00-10:45", cls: "JSS 3A", subject: "Mathematics" },
              { time: "12:00-12:45", cls: "SSS 2A", subject: "Further Maths" },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{s.time}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{s.subject}</p>
                  <p className="text-xs text-gray-500">{s.cls}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Recent Submissions</h2>
            {[
              { student: "John Doe", assignment: "Algebra Set", status: "submitted", time: "2 hours ago" },
              { student: "Jane Smith", assignment: "Algebra Set", status: "graded", time: "5 hours ago" },
              { student: "Mike Johnson", assignment: "Trigonometry", status: "late", time: "1 day ago" },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{s.student}</p>
                  <p className="text-xs text-gray-500">{s.assignment} - {s.time}</p>
                </div>
                <Badge variant={s.status === "graded" ? "success" : s.status === "submitted" ? "info" : "danger"}>{s.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
