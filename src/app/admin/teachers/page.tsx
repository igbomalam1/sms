"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

const teachersData = [
  { id: "TCH001", name: "Mr. Adebayo Ola", subject: "Mathematics", class: "SSS 1-3", status: "active", email: "adebayo@school.com" },
  { id: "TCH002", name: "Mrs. Grace Obi", subject: "English", class: "JSS 1-3", status: "active", email: "grace@school.com" },
  { id: "TCH003", name: "Dr. Emeka Nwosu", subject: "Physics", class: "SSS 1-3", status: "active", email: "emeka@school.com" },
  { id: "TCH004", name: "Ms. Funmi Adeleke", subject: "Biology", class: "SSS 1-3", status: "inactive", email: "funmi@school.com" },
  { id: "TCH005", name: "Mr. Chidi Okafor", subject: "Chemistry", class: "SSS 1-3", status: "active", email: "chidi@school.com" },
];

const columns = [
  { key: "id", header: "Staff ID" },
  { key: "name", header: "Name" },
  { key: "subject", header: "Subject" },
  { key: "class", header: "Class Assigned" },
  { key: "email", header: "Email" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "active" ? "success" : "danger"}>{item.status}</Badge>
  )},
];

export default function TeachersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teachers</h1>
          <p className="text-gray-500">Manage teaching staff</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Teacher
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input placeholder="Search teachers..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <span className="text-sm text-gray-500">{teachersData.length} teachers</span>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={teachersData} />
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Teacher" size="lg">
        <form className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="First Name" placeholder="First name" />
            <Input label="Last Name" placeholder="Last name" />
          </div>
          <Input label="Email" type="email" placeholder="teacher@school.com" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Phone" placeholder="Phone number" />
            <Input label="Specialization" placeholder="e.g. Mathematics" />
          </div>
          <Input label="Qualification" placeholder="e.g. B.Sc, M.Ed" />
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Teacher</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
