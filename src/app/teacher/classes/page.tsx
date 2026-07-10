"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen } from "lucide-react";

const myClasses = [
  { name: "SSS 1A", subject: "Mathematics", students: 35, schedule: "Mon, Wed, Fri 8:00-8:45", assignments: 3 },
  { name: "SSS 1B", subject: "Mathematics", students: 32, schedule: "Mon, Wed, Fri 9:00-9:45", assignments: 3 },
  { name: "JSS 3A", subject: "Mathematics", students: 28, schedule: "Tue, Thu 10:00-10:45", assignments: 2 },
  { name: "SSS 2A", subject: "Further Maths", students: 25, schedule: "Tue, Thu 12:00-12:45", assignments: 2 },
];

export default function TeacherClasses() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Classes</h1>
        <p className="text-gray-500">Manage your assigned classes</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Assigned Classes", value: "4", icon: BookOpen },
          { label: "Total Students", value: "120", icon: Users },
          { label: "Assignments Set", value: "10", icon: BookOpen },
          { label: "Avg. Performance", value: "78%", icon: Users },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Icon className="h-5 w-5 text-green-600" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Class List</h2>
        </CardHeader>
        <CardContent>
          {myClasses.map((cls) => (
            <div key={cls.name} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg mb-3 hover:shadow-sm">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-gray-900">{cls.name}</h3>
                  <Badge variant="info">{cls.subject}</Badge>
                </div>
                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                  <span>{cls.students} students</span>
                  <span>{cls.schedule}</span>
                  <span>{cls.assignments} assignments</span>
                </div>
              </div>
              <Button size="sm">View Class</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
