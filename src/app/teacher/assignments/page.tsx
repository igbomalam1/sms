"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { Plus } from "lucide-react";

const assignmentsData = [
  { title: "Algebra Problem Set", cls: "SSS 1A", subject: "Mathematics", due: "2026-03-20", submissions: 28, status: "active" },
  { title: "Trigonometry Quiz", cls: "SSS 1B", subject: "Mathematics", due: "2026-03-22", submissions: 15, status: "active" },
  { title: "Statistics Project", cls: "SSS 2A", subject: "Further Maths", due: "2026-03-15", submissions: 22, status: "closed" },
  { title: "Geometry Worksheet", cls: "JSS 3A", subject: "Mathematics", due: "2026-03-25", submissions: 0, status: "draft" },
];

const columns = [
  { key: "title", header: "Assignment" },
  { key: "cls", header: "Class" },
  { key: "subject", header: "Subject" },
  { key: "due", header: "Due Date" },
  { key: "submissions", header: "Submissions" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "active" ? "success" : item.status === "draft" ? "gray" : "info"}>{item.status}</Badge>
  )},
];

export default function TeacherAssignments() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-500">Create and manage assignments</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> New Assignment
        </Button>
      </div>
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">All Assignments</h2></CardHeader>
        <CardContent><Table columns={columns} data={assignmentsData} /></CardContent>
      </Card>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Assignment" size="lg">
        <form className="space-y-4">
          <Input label="Title" placeholder="Assignment title" />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>SSS 1A</option><option>SSS 1B</option><option>JSS 3A</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Mathematics</option><option>Further Maths</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Total Marks" type="number" placeholder="100" />
            <Input label="Due Date" type="date" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea rows={4} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Assignment description..." />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Assignment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
