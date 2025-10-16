'use client'

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Bell, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Mock checkbox component
const Checkbox = ({ id, label, defaultChecked = false }: { id: string; label: string; defaultChecked?: boolean }) => (
  <div className="flex items-center">
    <input
      id={id}
      type="checkbox"
      defaultChecked={defaultChecked}
      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
    />
    <label htmlFor={id} className="ml-3 text-sm text-gray-700">
      {label}
    </label>
  </div>
);

export default function NotificationsTemplate() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/docs/templates"
            className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Templates
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Notification Settings</h1>
          <p className="text-gray-600">Control how you receive important updates and alerts.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Communication Channels</CardTitle>
            <CardDescription>
              Choose how you want to be notified for different types of events.
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-gray-200">
            {/* Application Updates */}
            <div className="py-6">
              <h3 className="text-lg font-semibold text-gray-900">Application Updates</h3>
              <p className="mb-4 text-sm text-gray-600">
                Notifications about the status of your submitted applications.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Checkbox id="app-email" label="Email" defaultChecked />
                <Checkbox id="app-sms" label="SMS" defaultChecked />
                <Checkbox id="app-push" label="Push Notification" />
              </div>
            </div>

            {/* Security Alerts */}
            <div className="py-6">
              <h3 className="text-lg font-semibold text-gray-900">Security Alerts</h3>
              <p className="mb-4 text-sm text-gray-600">
                Receive alerts for suspicious login activity or password changes.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Checkbox id="sec-email" label="Email" defaultChecked />
                <Checkbox id="sec-sms" label="SMS" />
                <Checkbox id="sec-push" label="Push Notification" />
              </div>
            </div>

            {/* General Announcements */}
            <div className="py-6">
              <h3 className="text-lg font-semibold text-gray-900">General Announcements</h3>
              <p className="mb-4 text-sm text-gray-600">
                Stay informed about new government services and public announcements.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Checkbox id="news-email" label="Email" defaultChecked />
                <Checkbox id="news-sms" label="SMS" />
                <Checkbox id="news-push" label="Push Notification" defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex justify-end">
          <Button>Save Preferences</Button>
        </div>
      </div>
    </div>
  );
}
