"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Calendar, MapPin, Clock, Edit, Trash2 } from "lucide-react";

const eventsData = [
  { id: 1, title: "Annual Science Fair", date: "2026-03-15", time: "9:00 AM", location: "School Hall", category: "Academic", status: "upcoming", attendees: 200 },
  { id: 2, title: "Inter-House Sports Competition", date: "2026-04-05", time: "8:00 AM", location: "Sports Field", category: "Sports", status: "upcoming", attendees: 350 },
  { id: 3, title: "Parent-Teacher Conference", date: "2026-03-20", time: "2:00 PM", location: "Classrooms", category: "Meeting", status: "upcoming", attendees: 150 },
  { id: 4, title: "Cultural Day Celebration", date: "2026-02-28", time: "10:00 AM", location: "School Auditorium", category: "Cultural", status: "completed", attendees: 400 },
  { id: 5, title: "Mid-Term Examination", date: "2026-03-25", time: "8:00 AM", location: "All Classes", category: "Academic", status: "upcoming", attendees: 486 },
];

export default function EventsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Events</h1>
          <p className="text-gray-500">Manage school events and activities</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Create Event
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Upcoming", value: "4", color: "bg-blue-500" },
          { label: "This Month", value: "3", color: "bg-green-500" },
          { label: "Completed", value: "8", color: "bg-purple-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} p-3 rounded-lg`}>
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">All Events</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {eventsData.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-50 text-blue-700 rounded-lg p-3 text-center min-w-[60px]">
                    <div className="text-xl font-bold">{new Date(event.date).getDate()}</div>
                    <div className="text-xs">{new Date(event.date).toLocaleString("default", { month: "short" })}</div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900">{event.title}</h3>
                      <Badge variant={event.status === "upcoming" ? "info" : "success"}>{event.status}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{event.time}</span>
                      <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" />{event.location}</span>
                      <span>{event.category}</span>
                      <span>{event.attendees} expected</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline"><Edit className="h-3 w-3" /></Button>
                  <Button size="sm" variant="outline" className="text-red-600"><Trash2 className="h-3 w-3" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Event" size="lg">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
            <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="e.g. Science Fair" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input type="time" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="e.g. School Hall" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                <option>Academic</option>
                <option>Sports</option>
                <option>Cultural</option>
                <option>Meeting</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea rows={3} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Event description..." />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Event</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
