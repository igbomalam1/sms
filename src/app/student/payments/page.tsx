"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table } from "@/components/ui/table";
import { CreditCard, Download } from "lucide-react";

const payments = [
  { fee: "Tuition Fee", amount: "₦150,000", paid: "₦150,000", balance: "₦0", date: "2026-01-15", status: "completed" },
  { fee: "Development Fee", amount: "₦25,000", paid: "₦25,000", balance: "₦0", date: "2026-01-15", status: "completed" },
  { fee: "Sports Fee", amount: "₦10,000", paid: "₦0", balance: "₦10,000", date: "-", status: "pending" },
  { fee: "Exam Fee", amount: "₦15,000", paid: "₦0", balance: "₦15,000", date: "-", status: "pending" },
];

const columns = [
  { key: "fee", header: "Fee Type" },
  { key: "amount", header: "Amount" },
  { key: "paid", header: "Paid" },
  { key: "balance", header: "Balance" },
  { key: "date", header: "Payment Date" },
  { key: "status", header: "Status", render: (item: any) => (
    <Badge variant={item.status === "completed" ? "success" : "warning"}>{item.status}</Badge>
  )},
];

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-500">View fee payments and make new payments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" /> Receipts
          </Button>
          <Button size="sm">
            <CreditCard className="h-4 w-4 mr-2" /> Pay Now
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total Fees", value: "₦200,000" },
          { label: "Total Paid", value: "₦175,000", color: "text-green-600" },
          { label: "Outstanding", value: "₦25,000", color: "text-red-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color || "text-gray-900"}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Payment History</h2>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={payments} />
        </CardContent>
      </Card>
    </div>
  );
}
