"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Play, Clock, BookOpen, BarChart3, X } from "lucide-react";

const courses = [
  { id: 1, title: "Mathematics for SSS 1", lessons: 12, duration: "6 hours", progress: 60, instructor: "Mr. Adebayo", difficulty: "Intermediate", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
  { id: 2, title: "English Grammar Mastery", lessons: 8, duration: "4 hours", progress: 25, instructor: "Mrs. Grace", difficulty: "Beginner", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 3, title: "Physics Fundamentals", lessons: 15, duration: "8 hours", progress: 0, instructor: "Dr. Emeka", difficulty: "Advanced", videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk" },
  { id: 4, title: "Chemistry Essentials", lessons: 10, duration: "5 hours", progress: 45, instructor: "Mr. Chidi", difficulty: "Intermediate", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
];

export default function ELearning() {
  const [playingCourse, setPlayingCourse] = useState<typeof courses[0] | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">E-Learning</h1>
        <p className="text-gray-500">Access your courses and learning materials</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", value: "4", icon: BookOpen, color: "bg-blue-500" },
          { label: "Lessons Completed", value: "18", icon: Play, color: "bg-green-500" },
          { label: "Study Hours", value: "12.5", icon: Clock, color: "bg-purple-500" },
          { label: "Avg. Progress", value: "32%", icon: BarChart3, color: "bg-yellow-500" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center justify-between">
                <div><p className="text-sm text-gray-500">{s.label}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p></div>
                <div className={`${s.color} p-3 rounded-lg`}><Icon className="h-5 w-5 text-white" /></div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500">by {course.instructor}</p>
                </div>
                <Badge variant="info">{course.difficulty}</Badge>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center"><Play className="h-3 w-3 mr-1" />{course.lessons} lessons</span>
                <span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{course.duration}</span>
              </div>
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-medium text-gray-900">{course.progress}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
              <Button size="sm" className="w-full" onClick={() => setPlayingCourse(course)}>
                <Play className="h-4 w-4 mr-2" />
                {course.progress > 0 ? "Continue Learning" : "Start Course"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal isOpen={!!playingCourse} onClose={() => setPlayingCourse(null)} title={playingCourse?.title || ""} size="xl">
        {playingCourse && (
          <div className="space-y-4">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
              <iframe
                src={playingCourse.videoUrl}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">by {playingCourse.instructor}</p>
                <p className="text-sm text-gray-500">{playingCourse.lessons} lessons | {playingCourse.duration}</p>
              </div>
              <Badge variant="info">{playingCourse.difficulty}</Badge>
            </div>
            <div className="mb-2">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-500">Progress</span>
                <span className="font-medium">{playingCourse.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: `${playingCourse.progress}%` }} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
