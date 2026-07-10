"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE_NAME } from "@/lib/constants";
import { Save, Building, Mail, Phone, Globe } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage school and system settings</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900 flex items-center">
            <Building className="h-4 w-4 mr-2" /> School Information
          </h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="School Name" defaultValue={SITE_NAME} />
              <Input label="School Slogan" defaultValue="Excellence in Education" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Email" type="email" defaultValue="hello@devicodes.com" icon={<Mail className="h-4 w-4 text-gray-400" />} />
              <Input label="Phone" defaultValue="+2349042714164" icon={<Phone className="h-4 w-4 text-gray-400" />} />
            </div>
            <Input label="Address" defaultValue="DevI Software Academy, Nigeria" />
            <Input label="Website" defaultValue="https://devicodes.com" icon={<Globe className="h-4 w-4 text-gray-400" />} />
            <div className="flex justify-end">
              <Button type="submit"><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Academic Settings</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Academic Year</label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <option>2025-2026</option>
                  <option>2024-2025</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Term</label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <option>First Term</option>
                  <option>Second Term</option>
                  <option>Third Term</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">School Session</label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <option>2025/2026</option>
                  <option>2024/2025</option>
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="CA Weight (%)" type="number" defaultValue="40" />
              <Input label="Exam Weight (%)" type="number" defaultValue="60" />
            </div>
            <div className="flex justify-end">
              <Button type="submit"><Save className="h-4 w-4 mr-2" /> Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Payment Settings</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Payment Gateway</label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                  <option>Paystack</option>
                  <option>Flutterwave</option>
                </select>
              </div>
              <Input label="Public Key" placeholder="pk_test_..." />
            </div>
            <Input label="Secret Key" placeholder="sk_test_..." type="password" />
            <div className="flex justify-end">
              <Button type="submit"><Save className="h-4 w-4 mr-2" /> Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Notification Settings</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { label: "Email Notifications", description: "Send email notifications to parents and students", enabled: true },
              { label: "SMS Notifications", description: "Send SMS alerts for important updates", enabled: false },
              { label: "Fee Reminders", description: "Automated reminders for outstanding fees", enabled: true },
              { label: "Exam Notifications", description: "Notify students about upcoming exams", enabled: true },
            ].map((setting) => (
              <div key={setting.label} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{setting.label}</p>
                  <p className="text-xs text-gray-500">{setting.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
