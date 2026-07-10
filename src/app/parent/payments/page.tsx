"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { CreditCard, Download } from "lucide-react";

const payments = [
  { student: "John Doe", fee: "Tuition Fee", amount: "N150,000", paid: "N150,000", bal: "N0", date: "2026-01-15", status: "completed" },
  { student: "John Doe", fee: "Development Fee", amount: "N25,000", paid: "N25,000", bal: "N0", date: "2026-01-15", status: "completed" },
  { student: "John Doe", fee: "Sports Fee", amount: "N10,000", paid: "N0", bal: "N10,000", date: "-", status: "pending" },
  { student: "Jane Doe", fee: "Tuition Fee", amount: "N150,000", paid: "N100,000", bal: "N50,000", date: "2026-01-20", status: "partial" },
  { student: "Jane Doe", fee: "Development Fee", amount: "N25,000", paid: "N25,000", bal: "N0", date: "2026-01-20", status: "completed" },
];

const columns = [
  { key: "student", header: "Student" },
  { key: "fee", header: "Fee Type" },
  { key: "amount", header: "Amount" },
  { key: "paid", header: "Paid" },
  { key: "bal", header: "Balance" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "completed" ? "success" : item.status === "partial" ? "warning" : "danger"}>
      {item.status}
    </Badge>
  )},
];

export default function ParentPayments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-500">Manage school fees and payments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" /> Receipts</Button>
          <Button size="sm"><CreditCard className="h-4 w-4 mr-2" /> Pay Now</Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total Fees", value: "N360,000" },
          { label: "Total Paid", value: "N300,000", color: "text-green-600" },
          { label: "Outstanding", value: "N60,000", color: "text-red-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={"text-2xl font-bold mt-1 " + (s.color || "text-gray-900")}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Payment History</h2></CardHeader>
        <CardContent><Table columns={columns} data={payments} /></CardContent>
      </Card>
    </div>
  );
}
