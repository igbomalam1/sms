"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, Video, File, Download } from "lucide-react";

const materials = [
  { title: "Algebra Notes - Week 1", type: "Lesson Note", cls: "SSS 1A", date: "2 days ago", downloads: 28 },
  { title: "Trigonometry Video Tutorial", type: "Video", cls: "SSS 1B", date: "5 days ago", downloads: 15 },
  { title: "Past Questions - Further Maths", type: "Document", cls: "SSS 2A", date: "1 week ago", downloads: 22 },
  { title: "Geometry Worksheet", type: "Worksheet", cls: "JSS 3A", date: "3 days ago", downloads: 20 },
];

export default function TeacherMaterials() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teaching Materials</h1>
          <p className="text-gray-500">Upload and manage learning resources</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" /> Upload Material</Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Materials", value: "24", icon: FileText, color: "bg-blue-500" },
          { label: "Lesson Notes", value: "12", icon: FileText, color: "bg-green-500" },
          { label: "Videos", value: "5", icon: Video, color: "bg-purple-500" },
          { label: "Documents", value: "7", icon: File, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={s.color + " p-3 rounded-lg"}><Icon className="h-6 w-6 text-white" /></div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">Recent Uploads</h2></CardHeader>
        <CardContent>
          {materials.map((m, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg mb-2">
              <div>
                <p className="text-sm font-medium text-gray-900">{m.title}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge size="sm">{m.type}</Badge>
                  <span className="text-xs text-gray-500">{m.cls}</span>
                  <span className="text-xs text-gray-400">{m.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">{m.downloads} downloads</span>
                <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
