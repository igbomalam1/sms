"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Users, GraduationCap, BookOpen, DollarSign, TrendingUp, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Total Students", value: "486", icon: Users, change: "+12", color: "bg-blue-500" },
  { label: "Teachers", value: "48", icon: GraduationCap, change: "+2", color: "bg-green-500" },
  { label: "Classes", value: "24", icon: BookOpen, change: "0", color: "bg-purple-500" },
  { label: "Revenue", value: "₦4.2M", icon: DollarSign, change: "+15%", color: "bg-yellow-500" },
];

const recentActivities = [
  { action: "John Doe submitted an assignment", time: "5 min ago", type: "submission" },
  { action: "New student enrolled: Jane Smith", time: "1 hour ago", type: "enrollment" },
  { action: "Fee payment of ₦50,000 received", time: "3 hours ago", type: "payment" },
  { action: "CBT exam scheduled: Mathematics", time: "5 hours ago", type: "exam" },
  { action: "New teacher added: Mr. Adebayo", time: "1 day ago", type: "teacher" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back, Admin</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <span className="text-xs text-green-600 font-medium">{stat.change} this month</span>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Recent Activities</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((act, i) => (
                <div key={i} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-0">
                  <Activity className="h-4 w-4 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-700">{act.action}</p>
                    <span className="text-xs text-gray-400">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Quick Actions</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Add Student", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
                { label: "Add Teacher", color: "bg-green-50 text-green-700 hover:bg-green-100" },
                { label: "Create Exam", color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
                { label: "Post News", color: "bg-yellow-50 text-yellow-700 hover:bg-yellow-100" },
                { label: "Manage Fees", color: "bg-red-50 text-red-700 hover:bg-red-100" },
                { label: "View Reports", color: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100" },
              ].map((btn) => (
                <button
                  key={btn.label}
                  className={`p-3 rounded-lg text-sm font-medium transition-colors ${btn.color}`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
