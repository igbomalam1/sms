"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { Plus } from "lucide-react";

const initialSubjects = [
  { code: "MTH", name: "Mathematics", teacher: "Mr. Adebayo Ola", classes: "SSS 1-3, JSS 1-3", students: 280 },
  { code: "ENG", name: "English Studies", teacher: "Mrs. Grace Obi", classes: "All Classes", students: 486 },
  { code: "PHY", name: "Physics", teacher: "Dr. Emeka Nwosu", classes: "SSS 1-3", students: 95 },
  { code: "BIO", name: "Biology", teacher: "Ms. Funmi Adeleke", classes: "SSS 1-3", students: 95 },
  { code: "CHM", name: "Chemistry", teacher: "Mr. Chidi Okafor", classes: "SSS 1-3", students: 95 },
  { code: "CIV", name: "Civic Education", teacher: "Mr. John Okonkwo", classes: "All Classes", students: 486 },
];

const columns = [
  { key: "code", header: "Code" },
  { key: "name", header: "Subject" },
  { key: "teacher", header: "Teacher" },
  { key: "classes", header: "Classes" },
  { key: "students", header: "Students" },
];

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [showModal, setShowModal] = useState(false);
  const [newSubject, setNewSubject] = useState({ code: "", name: "", teacher: "", classes: "All Classes" });

  const handleCreate = () => {
    if (!newSubject.name || !newSubject.code) return;
    setSubjects([{ ...newSubject, students: 0 }, ...subjects]);
    setShowModal(false);
    setNewSubject({ code: "", name: "", teacher: "", classes: "All Classes" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Subjects</h1>
          <p className="text-gray-500">Manage subjects and teacher assignments</p>
        </div>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Subject
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table columns={columns} data={subjects} />
        </CardContent>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add New Subject" size="lg">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Code *</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newSubject.code} onChange={e => setNewSubject({ ...newSubject, code: e.target.value })} placeholder="e.g. MTH" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name *</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newSubject.name} onChange={e => setNewSubject({ ...newSubject, name: e.target.value })} placeholder="e.g. Mathematics" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Teacher</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newSubject.teacher} onChange={e => setNewSubject({ ...newSubject, teacher: e.target.value })} placeholder="e.g. Mr. Adebayo" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classes</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newSubject.classes} onChange={e => setNewSubject({ ...newSubject, classes: e.target.value })}>
              <option>All Classes</option><option>SSS 1-3</option><option>JSS 1-3</option><option>Primary</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Save Subject</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
