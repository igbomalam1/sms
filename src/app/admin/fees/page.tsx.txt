"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Plus, DollarSign } from "lucide-react";

const feesData = [
  { name: "Tuition Fee", amount: "₦150,000", class: "SSS 1-3", term: "First Term", due: "2026-03-15", status: "active" },
  { name: "Development Fee", amount: "₦25,000", class: "All Classes", term: "First Term", due: "2026-03-15", status: "active" },
  { name: "Sports Fee", amount: "₦10,000", class: "All Classes", term: "First Term", due: "2026-03-15", status: "active" },
  { name: "Library Fee", amount: "₦5,000", class: "All Classes", term: "First Term", due: "2026-03-15", status: "inactive" },
  { name: "Exam Fee", amount: "₦15,000", class: "SSS 1-3", term: "Second Term", due: "2026-06-30", status: "active" },
];

const columns = [
  { key: "name", header: "Fee Name" },
  { key: "amount", header: "Amount" },
  { key: "class", header: "Class" },
  { key: "term", header: "Term" },
  { key: "due", header: "Due Date" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "active" ? "success" : "danger"}>{item.status}</Badge>
  )},
];

export default function FeesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fee Management</h1>
          <p className="text-gray-500">Manage school fees and payments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">View Payments</Button>
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Fee
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Fees", value: "₦5.2M", change: "12 fee types" },
          { label: "Collected", value: "₦3.8M", change: "73% collected" },
          { label: "Outstanding", value: "₦1.4M", change: "27% pending" },
          { label: "Defaulters", value: "45", change: "students" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">{s.label}</p>
                <DollarSign className="h-4 w-4 text-gray-400" />
              </div>
              <p className="text-xl font-bold text-gray-900">{s.value}</p>
              <span className="text-xs text-gray-500">{s.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Fee Structure</h2>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={feesData} />
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Fee" size="lg">
        <form className="space-y-4">
          <Input label="Fee Name" placeholder="e.g. Tuition Fee" />
          <Input label="Amount (₦)" type="number" placeholder="0.00" />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>All Classes</option>
                <option>SSS 1-3</option>
                <option>JSS 1-3</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>First Term</option>
                <option>Second Term</option>
                <option>Third Term</option>
              </select>
            </div>
          </div>
          <Input label="Due Date" type="date" />
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Fee</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
