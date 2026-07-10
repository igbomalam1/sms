"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, PlayCircle, Video, Users, Trash2, Edit } from "lucide-react";

interface Course {
  id: number;
  title: string;
  subject: string;
  class: string;
  lessons: number;
  students: number;
  status: string;
  videoUrl: string;
}

const initialCourses: Course[] = [
  { id: 1, title: "Algebra Fundamentals", subject: "Mathematics", class: "SSS 1A", lessons: 12, students: 35, status: "published", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
  { id: 2, title: "Trigonometry Basics", subject: "Mathematics", class: "SSS 1B", lessons: 8, students: 32, status: "published", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
];

export default function TeacherELearning() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [showCreate, setShowCreate] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", subject: "Mathematics", class: "SSS 1A", videoUrl: "" });

  const handleCreate = () => {
    if (!newCourse.title) return;
    setCourses([{ id: courses.length + 1, ...newCourse, lessons: 0, students: 0, status: "published" }, ...courses]);
    setShowCreate(false);
    setNewCourse({ title: "", subject: "Mathematics", class: "SSS 1A", videoUrl: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">E-Learning</h1>
          <p className="text-gray-500">Upload lecture videos for your students</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-2" /> Upload Video
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "My Courses", value: courses.length },
          { label: "Published", value: courses.filter(c => c.status === "published").length },
          { label: "Total Students", value: courses.reduce((a, c) => a + c.students, 0) },
          { label: "Total Lessons", value: courses.reduce((a, c) => a + c.lessons, 0) },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div><p className="text-sm text-gray-500">{s.label}</p><p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p></div>
              <div className="bg-green-500 p-3 rounded-lg"><PlayCircle className="h-6 w-6 text-white" /></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">My Courses</h2></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <Badge variant="success">{course.status}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>{course.subject}</span><span>{course.class}</span>
                    <span>{course.lessons} lessons</span><span>{course.students} students</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline"><Edit className="h-3 w-3" /></Button>
                  <Button size="sm" variant="outline" className="text-red-600" onClick={() => setCourses(courses.filter(c => c.id !== course.id))}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Upload Video Lecture" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Course Title *</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} placeholder="e.g. Algebra Fundamentals" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.subject} onChange={e => setNewCourse({ ...newCourse, subject: e.target.value })}>
                <option>Mathematics</option><option>Further Maths</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.class} onChange={e => setNewCourse({ ...newCourse, class: e.target.value })}>
                <option>SSS 1A</option><option>SSS 1B</option><option>SSS 2A</option><option>JSS 3A</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Video URL (YouTube embed)</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newCourse.videoUrl} onChange={e => setNewCourse({ ...newCourse, videoUrl: e.target.value })} placeholder="https://www.youtube.com/embed/..." />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Upload</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
