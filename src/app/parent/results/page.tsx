"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";

const resultsJohn = [
  { subject: "Mathematics", ca: 28, exam: 62, total: 90, grade: "A", remark: "Excellent" },
  { subject: "English", ca: 25, exam: 55, total: 80, grade: "B", remark: "Very Good" },
  { subject: "Physics", ca: 20, exam: 50, total: 70, grade: "C", remark: "Good" },
  { subject: "Chemistry", ca: 22, exam: 48, total: 70, grade: "C", remark: "Good" },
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

export default function ParentResults() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Results</h1>
        <p className="text-gray-500">View your children's academic results</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">John Doe - SSS 1A</h2>
            <div className="flex space-x-2">
              <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm">
                <option>First Term 2025/2026</option>
                <option>Second Term 2025/2026</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={resultsJohn} />
          <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
            <p className="text-sm text-gray-600">Overall Average: <span className="font-bold text-green-700">77.5%</span></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
