"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Download, Upload, Search, Plus } from "lucide-react";

const initialResults = [
  { student: "John Doe", class: "SSS 1A", subject: "Mathematics", ca: 28, exam: 62, total: 90, grade: "A", term: "First Term" },
  { student: "Jane Smith", class: "SSS 2B", subject: "English", ca: 25, exam: 55, total: 80, grade: "B", term: "First Term" },
  { student: "Mike Johnson", class: "JSS 3A", subject: "Science", ca: 20, exam: 50, total: 70, grade: "B", term: "First Term" },
  { student: "Sarah Williams", class: "Primary 5", subject: "Math", ca: 18, exam: 40, total: 58, grade: "C", term: "First Term" },
  { student: "David Brown", class: "SSS 1A", subject: "Physics", ca: 22, exam: 45, total: 67, grade: "C", term: "First Term" },
];

const columns = [
  { key: "student", header: "Student" },
  { key: "class", header: "Class" },
  { key: "subject", header: "Subject" },
  { key: "ca", header: "CA Score" },
  { key: "exam", header: "Exam Score" },
  { key: "total", header: "Total" },
  { key: "grade", header: "Grade", render: (item: any) => {
    const color = item.grade === "A" ? "success" : item.grade === "B" ? "info" : "warning";
    return <Badge variant={color}>{item.grade}</Badge>;
  }},
];

function getGrade(total: number) {
  if (total >= 75) return "A";
  if (total >= 60) return "B";
  if (total >= 45) return "C";
  return "F";
}

export default function ResultsPage() {
  const [results, setResults] = useState(initialResults);
  const [showModal, setShowModal] = useState(false);
  const [newResult, setNewResult] = useState({ student: "", class: "SSS 1A", subject: "Mathematics", ca: 0, exam: 0, term: "First Term" });

  const handleCreate = () => {
    if (!newResult.student) return;
    const total = newResult.ca + newResult.exam;
    const grade = getGrade(total);
    setResults([{ ...newResult, total, grade }, ...results]);
    setShowModal(false);
    setNewResult({ student: "", class: "SSS 1A", subject: "Mathematics", ca: 0, exam: 0, term: "First Term" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Results Management</h1>
          <p className="text-gray-500">Manage student academic results</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" /> Import
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          <Button size="sm" onClick={() => setShowModal(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Result
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>All Classes</option><option>SSS 1A</option><option>SSS 2B</option>
              </select>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>First Term</option><option>Second Term</option><option>Third Term</option>
              </select>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>2025-2026</option><option>2024-2025</option>
              </select>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input placeholder="Search student..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={results} />
        </CardContent>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Result" size="lg">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.student} onChange={e => setNewResult({ ...newResult, student: e.target.value })} placeholder="e.g. John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.class} onChange={e => setNewResult({ ...newResult, class: e.target.value })}>
                <option>SSS 1A</option><option>SSS 2B</option><option>JSS 3A</option><option>Primary 5</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.subject} onChange={e => setNewResult({ ...newResult, subject: e.target.value })}>
              <option>Mathematics</option><option>English</option><option>Physics</option><option>Chemistry</option><option>Biology</option>
            </select>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CA Score (out of 30)</label>
              <input type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.ca || ""} onChange={e => setNewResult({ ...newResult, ca: Number(e.target.value) })} min={0} max={30} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exam Score (out of 70)</label>
              <input type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.exam || ""} onChange={e => setNewResult({ ...newResult, exam: Number(e.target.value) })} min={0} max={70} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newResult.term} onChange={e => setNewResult({ ...newResult, term: e.target.value })}>
              <option>First Term</option><option>Second Term</option><option>Third Term</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Save Result</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
