"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Image, Trash2, Eye } from "lucide-react";

const galleryItems = [
  { id: 1, title: "Science Fair 2026", category: "Events", date: "2026-03-15", type: "photo", count: 24 },
  { id: 2, title: "Sports Day", category: "Sports", date: "2026-03-10", type: "photo", count: 36 },
  { id: 3, title: "Cultural Day Celebration", category: "Events", date: "2026-02-28", type: "photo", count: 18 },
  { id: 4, title: "Inter-House Football", category: "Sports", date: "2026-02-20", type: "video", count: 5 },
  { id: 5, title: "Graduation Ceremony 2025", category: "Ceremony", date: "2025-12-15", type: "photo", count: 52 },
  { id: 6, title: "Art Exhibition", category: "Academics", date: "2025-11-20", type: "photo", count: 15 },
];

export default function GalleryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-500">Manage school photos and videos</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Upload Media
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Albums", value: "12", color: "bg-blue-500" },
          { label: "Photos", value: "245", color: "bg-green-500" },
          { label: "Videos", value: "18", color: "bg-purple-500" },
          { label: "This Month", value: "6", color: "bg-yellow-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} p-3 rounded-lg`}>
                <Image className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">All Albums</h2>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                  <Image className="h-12 w-12 text-blue-300" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                    <Badge variant={item.type === "video" ? "info" : "success"}>{item.type}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{item.category}</span>
                    <span>{item.count} items</span>
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-3">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" /> View
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload Media" size="lg">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Album Title</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="e.g. Science Fair 2026" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Events</option>
                <option>Sports</option>
                <option>Ceremony</option>
                <option>Academics</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Photo</option>
                <option>Video</option>
              </select>
            </div>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Image className="h-10 w-10 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Drop files here or click to upload</p>
            <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, MP4 (max 50MB)</p>
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Upload</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
