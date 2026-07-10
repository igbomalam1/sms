"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Plus, Users } from "lucide-react";

const initialClasses = [
  { name: "SSS 1A", section: "Senior Secondary", students: 35, teacher: "Mr. Adebayo Ola", subjects: 12 },
  { name: "SSS 1B", section: "Senior Secondary", students: 32, teacher: "Mrs. Grace Obi", subjects: 12 },
  { name: "JSS 1A", section: "Junior Secondary", students: 38, teacher: "Mr. Chidi Okafor", subjects: 10 },
  { name: "Primary 5", section: "Primary", students: 40, teacher: "Ms. Funmi Adeleke", subjects: 8 },
  { name: "Nursery 2", section: "Nursery", students: 25, teacher: "Mrs. Ada Eze", subjects: 5 },
];

const columns = [
  { key: "name", header: "Class" },
  { key: "section", header: "Section" },
  { key: "students", header: "Students" },
  { key: "teacher", header: "Class Teacher" },
  { key: "subjects", header: "Subjects" },
];

export default function ClassesPage() {
  const [classes, setClasses] = useState(initialClasses);
  const [showModal, setShowModal] = useState(false);
  const [newClass, setNewClass] = useState({ name: "", section: "Senior Secondary", teacher: "" });

  const handleCreate = () => {
    if (!newClass.name) return;
    setClasses([{ ...newClass, students: 0, subjects: 0 }, ...classes]);
    setShowModal(false);
    setNewClass({ name: "", section: "Senior Secondary", teacher: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Classes</h1>
          <p className="text-gray-500">Manage classes and allocations</p>
        </div>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Class
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Classes", value: String(classes.length + 19), color: "bg-blue-500" },
          { label: "Total Students", value: "486", color: "bg-green-500" },
          { label: "Avg. Class Size", value: "20", color: "bg-purple-500" },
          { label: "Active Classes", value: "22", color: "bg-yellow-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} p-3 rounded-lg`}>
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">All Classes</h2>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={classes} />
        </CardContent>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add New Class" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class Name *</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newClass.name} onChange={e => setNewClass({ ...newClass, name: e.target.value })} placeholder="e.g. SSS 2A" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newClass.section} onChange={e => setNewClass({ ...newClass, section: e.target.value })}>
              <option>Senior Secondary</option><option>Junior Secondary</option><option>Primary</option><option>Nursery</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class Teacher</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newClass.teacher} onChange={e => setNewClass({ ...newClass, teacher: e.target.value })} placeholder="e.g. Mr. Adebayo" />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Save Class</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
