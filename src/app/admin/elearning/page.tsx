"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, PlayCircle, Video, Users, BarChart3, Trash2, Edit } from "lucide-react";

interface Course {
  id: number;
  title: string;
  instructor: string;
  subject: string;
  class: string;
  lessons: number;
  students: number;
  status: string;
  videoUrl: string;
}

const initialCourses: Course[] = [
  { id: 1, title: "Algebra Fundamentals", instructor: "Mr. Adebayo", subject: "Mathematics", class: "SSS 1", lessons: 12, students: 85, status: "published", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
  { id: 2, title: "English Grammar Basics", instructor: "Mrs. Grace", subject: "English", class: "All", lessons: 8, students: 120, status: "published", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
  { id: 3, title: "Physics Motion Laws", instructor: "Dr. Emeka", subject: "Physics", class: "SSS 2", lessons: 10, students: 45, status: "draft", videoUrl: "" },
];

export default function AdminELearning() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [showCreate, setShowCreate] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", subject: "Mathematics", class: "SSS 1", instructor: "", videoUrl: "" });

  const handleCreate = () => {
    if (!newCourse.title) return;
    setCourses([{ id: courses.length + 1, ...newCourse, lessons: 0, students: 0, status: "published" }, ...courses]);
    setShowCreate(false);
    setNewCourse({ title: "", subject: "Mathematics", class: "SSS 1", instructor: "", videoUrl: "" });
  };

  const handleDelete = (id: number) => setCourses(courses.filter(c => c.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">E-Learning Management</h1>
          <p className="text-gray-500">Upload and manage video lectures</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-2" /> Upload Course
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Courses", value: courses.length, icon: PlayCircle, color: "bg-blue-500" },
          { label: "Published", value: courses.filter(c => c.status === "published").length, icon: Video, color: "bg-green-500" },
          { label: "Total Students", value: courses.reduce((a, c) => a + c.students, 0), icon: Users, color: "bg-purple-500" },
          { label: "Total Lessons", value: courses.reduce((a, c) => a + c.lessons, 0), icon: BarChart3, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div><p className="text-sm text-gray-500">{s.label}</p><p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p></div>
                <div className={`${s.color} p-3 rounded-lg`}><Icon className="h-6 w-6 text-white" /></div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">All Courses</h2></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <Badge variant={course.status === "published" ? "success" : "gray"}>{course.status}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>{course.subject}</span><span>{course.class}</span>
                    <span>{course.instructor}</span><span>{course.lessons} lessons</span>
                    <span>{course.students} students</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline"><Edit className="h-3 w-3" /></Button>
                  <Button size="sm" variant="outline" className="text-red-600" onClick={() => handleDelete(course.id)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Upload New Course" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Course Title *</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} placeholder="e.g. Algebra Fundamentals" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.instructor} onChange={e => setNewCourse({ ...newCourse, instructor: e.target.value })} placeholder="e.g. Mr. Adebayo" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.subject} onChange={e => setNewCourse({ ...newCourse, subject: e.target.value })}>
                <option>Mathematics</option><option>English</option><option>Physics</option><option>Chemistry</option><option>Biology</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.class} onChange={e => setNewCourse({ ...newCourse, class: e.target.value })}>
              <option>All</option><option>SSS 1</option><option>SSS 2</option><option>SSS 3</option><option>JSS 1</option><option>JSS 2</option><option>JSS 3</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Video URL (YouTube embed)</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.videoUrl} onChange={e => setNewCourse({ ...newCourse, videoUrl: e.target.value })} placeholder="https://www.youtube.com/embed/..." />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Upload Course</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
