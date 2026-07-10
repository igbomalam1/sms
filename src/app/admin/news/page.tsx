"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Newspaper, Edit, Trash2, Eye } from "lucide-react";

const newsData = [
  { id: 1, title: "Annual Science Fair 2026", excerpt: "Students showcase innovative projects at this year's science and technology exhibition.", date: "2026-03-15", category: "Events", status: "published", author: "Admin" },
  { id: 2, title: "National Exam Results Released", excerpt: "Our students achieve 98% pass rate in the national examinations.", date: "2026-02-28", category: "Achievements", status: "published", author: "Admin" },
  { id: 3, title: "New E-Learning Platform Launch", excerpt: "Introducing our state-of-the-art digital learning platform for students.", date: "2026-01-20", category: "News", status: "published", author: "Mr. Adebayo" },
  { id: 4, title: "Mid-Term Break Announcement", excerpt: "School will observe a mid-term break from March 28 to April 2.", date: "2026-03-10", category: "Announcement", status: "draft", author: "Admin" },
  { id: 5, title: "Parent-Teacher Meeting Scheduled", excerpt: "All parents are invited to the upcoming parent-teacher conference.", date: "2026-03-05", category: "Announcement", status: "published", author: "Mrs. Grace" },
];

export default function NewsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">News Management</h1>
          <p className="text-gray-500">Create and manage news articles</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Post News
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Published", value: "12", color: "bg-green-500" },
          { label: "Drafts", value: "3", color: "bg-yellow-500" },
          { label: "Total Views", value: "1,240", color: "bg-blue-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} p-3 rounded-lg`}>
                <Newspaper className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">All Articles</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {newsData.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-gray-900">{item.title}</h3>
                    <Badge variant={item.status === "published" ? "success" : "warning"}>{item.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-1">{item.excerpt}</p>
                  <div className="flex items-center space-x-3 mt-2 text-xs text-gray-400">
                    <span>{item.category}</span>
                    <span>by {item.author}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create News Article" size="lg">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Article title" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>News</option>
                <option>Events</option>
                <option>Achievements</option>
                <option>Announcement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Draft</option>
                <option>Published</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Short description" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea rows={6} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Write your article..." />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Publish</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
