"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

export default function StudentProfile() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-500">Manage your personal information</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <Avatar name="John Doe" size="xl" />
              <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                <Camera className="h-3 w-3" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
              <p className="text-sm text-gray-500">SSS 1A - Student</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge variant="success">Active</Badge>
                <span className="text-xs text-gray-400">Admission No: STU001</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Personal Information</h2>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-2 gap-4">
            <Input label="First Name" defaultValue="John" />
            <Input label="Last Name" defaultValue="Doe" />
            <Input label="Email" type="email" defaultValue="john@example.com" />
            <Input label="Phone" defaultValue="+234 800 000 0000" />
            <Input label="Date of Birth" type="date" defaultValue="2008-05-15" />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" defaultValue="male">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Input label="Address" defaultValue="123 Main Street, City" />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Guardian Information</h2>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-2 gap-4">
            <Input label="Parent/Guardian Name" defaultValue="Mr. James Doe" />
            <Input label="Parent Phone" defaultValue="+234 800 111 2222" />
            <Input label="Parent Email" type="email" defaultValue="james@example.com" />
            <Input label="Relationship" defaultValue="Father" />
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit">Update Info</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
