"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, DollarSign, FileCheck, Bell, BookOpen } from "lucide-react";

const childrenData = [
  { name: "John Doe", class: "SSS 1A", admission: "STU001", attendance: "95%", avgScore: "85%" },
  { name: "Jane Doe", class: "JSS 2B", admission: "STU002", attendance: "92%", avgScore: "78%" },
];

export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
        <p className="text-gray-500">Monitor your children's progress</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Children Enrolled", value: "2", icon: Users, color: "bg-blue-500" },
          { label: "Outstanding Fees", value: "N50,000", icon: DollarSign, color: "bg-red-500" },
          { label: "Upcoming Exams", value: "3", icon: FileCheck, color: "bg-purple-500" },
          { label: "Notifications", value: "5", icon: Bell, color: "bg-yellow-500" },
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

      <div className="space-y-6">
        {childrenData.map((child) => (
          <Card key={child.admission}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-700 font-medium">
                      {child.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{child.name}</h3>
                    <p className="text-sm text-gray-500">{child.class} | {child.admission}</p>
                  </div>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Attendance", value: child.attendance, color: child.attendance >= "90" ? "text-green-600" : "text-yellow-600" },
                  { label: "Average Score", value: child.avgScore, color: child.avgScore >= "80" ? "text-green-600" : "text-yellow-600" },
                  { label: "Fee Status", value: "Up to date", color: "text-green-600" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">{stat.label}</p>
                    <p className={"text-lg font-bold mt-1 " + stat.color}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
