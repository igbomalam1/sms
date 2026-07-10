"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const results = [
  { subject: "Mathematics", ca: 28, exam: 62, total: 90, grade: "A", remark: "Excellent", term: "First Term" },
  { subject: "English", ca: 25, exam: 55, total: 80, grade: "B", remark: "Very Good", term: "First Term" },
  { subject: "Physics", ca: 20, exam: 50, total: 70, grade: "C", remark: "Good", term: "First Term" },
  { subject: "Chemistry", ca: 22, exam: 48, total: 70, grade: "C", remark: "Good", term: "First Term" },
  { subject: "Biology", ca: 26, exam: 58, total: 84, grade: "B", remark: "Very Good", term: "First Term" },
];

const columns = [
  { key: "subject", header: "Subject" },
  { key: "ca", header: "CA" },
  { key: "exam", header: "Exam" },
  { key: "total", header: "Total" },
  { key: "grade", header: "Grade", render: (item: any) => {
    const vars: Record<string, "success" | "info" | "warning"> = { A: "success", B: "info", C: "warning" };
    return <Badge variant={vars[item.grade] || "gray"}>{item.grade}</Badge>;
  }},
  { key: "remark", header: "Remark" },
];

export default function AcademicsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Academic Records</h1>
        <p className="text-gray-500">View your academic performance</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Overall Average", value: "78.8%", color: "text-green-600" },
          { label: "Best Subject", value: "Mathematics (A)", color: "text-blue-600" },
          { label: "Subjects", value: "10", color: "text-purple-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Results - First Term 2025/2026</h2>
            <div className="flex space-x-2">
              <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm">
                <option>First Term</option>
                <option>Second Term</option>
                <option>Third Term</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={results} />
        </CardContent>
      </Card>
    </div>
  );
}
