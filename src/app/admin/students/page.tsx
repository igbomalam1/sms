"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Table } from "@/components/ui/table";
import { Plus, Search, Download } from "lucide-react";

const studentsData = [
  { id: "STU001", name: "John Doe", class: "SSS 1A", gender: "Male", status: "active", email: "john@example.com" },
  { id: "STU002", name: "Jane Smith", class: "SSS 2B", gender: "Female", status: "active", email: "jane@example.com" },
  { id: "STU003", name: "Mike Johnson", class: "JSS 3A", gender: "Male", status: "active", email: "mike@example.com" },
  { id: "STU004", name: "Sarah Williams", class: "Primary 5", gender: "Female", status: "inactive", email: "sarah@example.com" },
  { id: "STU005", name: "David Brown", class: "SSS 1A", gender: "Male", status: "active", email: "david@example.com" },
];

const columns = [
  { key: "id", header: "Admission No." },
  { key: "name", header: "Name" },
  { key: "class", header: "Class" },
  { key: "gender", header: "Gender" },
  { key: "email", header: "Email" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "active" ? "success" : "danger"}>{item.status}</Badge>
  )},
];

export default function StudentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Students</h1>
          <p className="text-gray-500">Manage all students</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Student
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                placeholder="Search students..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="text-sm text-gray-500">{studentsData.length} students</span>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={studentsData} />
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Student" size="lg">
        <form className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="First Name" placeholder="First name" />
            <Input label="Last Name" placeholder="Last name" />
          </div>
          <Input label="Email" type="email" placeholder="student@example.com" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Phone" placeholder="Phone number" />
            <Input label="Date of Birth" type="date" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Select Class</option>
                <option>SSS 1A</option>
                <option>SSS 2B</option>
              </select>
            </div>
          </div>
          <Input label="Address" placeholder="Home address" />
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Student</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
