"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, FileCheck } from "lucide-react";

export default function ResultChecker() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Result Checker</h1>
          <p className="text-blue-100 text-lg">Check your academic results online</p>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-lg mx-auto px-4">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 text-center">Enter Your Details</h2>
            </CardHeader>
            <CardContent>
              {!checked ? (
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setChecked(true); }}>
                  <Input label="Admission Number" placeholder="e.g. STU001" required />
                  <Input label="PIN Number" type="password" placeholder="Enter result checker PIN" required />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                      <option>First Term</option>
                      <option>Second Term</option>
                      <option>Third Term</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                      <option>2025/2026</option>
                      <option>2024/2025</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full">
                    <Search className="mr-2 h-4 w-4" /> Check Result
                  </Button>
                </form>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <FileCheck className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Result Found</h3>
                  <p className="text-sm text-gray-500">John Doe - SSS 1A</p>
                  <div className="bg-gray-50 rounded-lg p-4 text-left space-y-2 text-sm">
                    <div className="flex justify-between"><span>Mathematics</span><span className="font-bold text-green-600">A</span></div>
                    <div className="flex justify-between"><span>English</span><span className="font-bold text-blue-600">B</span></div>
                    <div className="flex justify-between"><span>Physics</span><span className="font-bold text-yellow-600">C</span></div>
                    <div className="border-t pt-2 flex justify-between"><span className="font-bold">Average</span><span className="font-bold">78.5%</span></div>
                  </div>
                  <Button variant="outline" onClick={() => setChecked(false)}>Check Another</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
