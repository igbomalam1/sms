"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, Video, File, BookOpen, FolderOpen } from "lucide-react";

const contentStats = [
  { label: "Lesson Notes", value: "120", icon: FileText, color: "bg-blue-500" },
  { label: "Assignments", value: "45", icon: BookOpen, color: "bg-green-500" },
  { label: "Videos", value: "30", icon: Video, color: "bg-purple-500" },
  { label: "Documents", value: "200", icon: File, color: "bg-yellow-500" },
];

const recentContent = [
  { title: "Algebra Lesson Notes - SSS 1", type: "Lesson Note", author: "Mr. Adebayo", date: "2 days ago", status: "Published" },
  { title: "Essay Writing Assignment", type: "Assignment", author: "Mrs. Grace", date: "3 days ago", status: "Published" },
  { title: "Photosynthesis Video", type: "Video", author: "Dr. Emeka", date: "5 days ago", status: "Draft" },
  { title: "Past Questions - Physics", type: "Document", author: "Mr. Chidi", date: "1 week ago", status: "Published" },
  { title: "Civic Education Notes", type: "Lesson Note", author: "Mr. Okonkwo", date: "1 week ago", status: "Published" },
];

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-500">Manage learning materials and resources</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <FolderOpen className="h-4 w-4 mr-2" /> Categories
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" /> Upload Content
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contentStats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={`${s.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Recent Content</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentContent.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge size="sm">{item.type}</Badge>
                    <span className="text-xs text-gray-500">by {item.author}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                </div>
                <Badge variant={item.status === "Published" ? "success" : "warning"}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
