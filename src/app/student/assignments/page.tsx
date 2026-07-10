"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { FileText, Download, Upload } from "lucide-react";

const assignments = [
  { title: "Algebra Problem Set", subject: "Mathematics", due: "2026-03-20", status: "pending", marks: 100 },
  { title: "Essay on Climate Change", subject: "English", due: "2026-03-22", status: "submitted", marks: 50 },
  { title: "Physics Lab Report", subject: "Physics", due: "2026-03-25", status: "graded", marks: 100, score: 85 },
  { title: "Chemistry Worksheet", subject: "Chemistry", due: "2026-03-18", status: "pending", marks: 50 },
  { title: "Biology Diagram", subject: "Biology", due: "2026-03-28", status: "submitted", marks: 30 },
];

const columns = [
  { key: "title", header: "Assignment" },
  { key: "subject", header: "Subject" },
  { key: "due", header: "Due Date" },
  { key: "marks", header: "Total Marks" },
  { key: "score", header: "Score", render: (item: any) => item.score ? `${item.score}/${item.marks}` : "-" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "graded" ? "success" : item.status === "submitted" ? "info" : "warning"}>{item.status}</Badge>
  )},
];

export default function AssignmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-500">View and submit your assignments</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" /> Download All
        </Button>
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Current Assignments</h2>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={assignments} />
        </CardContent>
      </Card>
    </div>
  );
}
