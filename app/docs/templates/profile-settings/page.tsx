'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, User, Lock, Bell, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Tab = 'profile' | 'password' | 'notifications' | 'delete';

const ProfileSettingsTemplate = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const TabButton = ({ tabName, currentTab, setTab, icon: Icon, children }: { tabName: Tab; currentTab: Tab; setTab: (tab: Tab) => void; icon: React.ElementType; children: React.ReactNode }) => (
    <button
      onClick={() => setTab(tabName)}
      className={cn(
        'flex w-full items-center space-x-3 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
        currentTab === tabName
          ? 'bg-blue-100 text-blue-800'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{children}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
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
          <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
          <p className="text-gray-600">Manage your profile, password, and notification preferences.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Sidebar Navigation */}
          <aside className="md:col-span-1">
            <nav className="space-y-1">
              <TabButton tabName="profile" currentTab={activeTab} setTab={setActiveTab} icon={User}>
                Profile Information
              </TabButton>
              <TabButton tabName="password" currentTab={activeTab} setTab={setActiveTab} icon={Lock}>
                Password
              </TabButton>
              <TabButton tabName="notifications" currentTab={activeTab} setTab={setActiveTab} icon={Bell}>
                Notifications
              </TabButton>
              <TabButton tabName="delete" currentTab={activeTab} setTab={setActiveTab} icon={Trash2}>
                Delete Account
              </TabButton>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="md:col-span-3">
            {activeTab === 'profile' && (
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-20 w-20 rounded-full bg-gray-200" />
                    <Button variant="outline">Change Avatar</Button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-medium">Full Name</label>
                      <Input id="fullName" defaultValue="Rajesh Kumar" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                      <Input id="email" type="email" defaultValue="rajesh.kumar@gov.in" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Save Changes</Button>
                </CardFooter>
              </Card>
            )}

            {activeTab === 'password' && (
              <Card>
                <CardHeader>
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>
                    For your security, please do not share your password with anyone.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="currentPassword">Current Password</label>
                    <Input id="currentPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="newPassword">New Password</label>
                    <Input id="newPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <Input id="confirmPassword" type="password" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Update Password</Button>
                </CardFooter>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Mock Switch component */}
                  <div className="flex items-center justify-between rounded-md border p-4">
                    <div>
                      <h3 className="font-medium">Application Updates</h3>
                      <p className="text-sm text-gray-600">Receive email about new application statuses.</p>
                    </div>
                    <div className="h-6 w-11 rounded-full bg-blue-600 p-1">
                      <div className="h-4 w-4 translate-x-4 transform rounded-full bg-white transition" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-md border p-4">
                    <div>
                      <h3 className="font-medium">Security Alerts</h3>
                      <p className="text-sm text-gray-600">Get notified about suspicious activity.</p>
                    </div>
                    <div className="h-6 w-11 rounded-full bg-blue-600 p-1">
                      <div className="h-4 w-4 translate-x-4 transform rounded-full bg-white transition" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'delete' && (
              <Card className="border-red-500">
                <CardHeader>
                  <CardTitle className="text-red-600">Delete Account</CardTitle>
                  <CardDescription>
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex flex-col items-start gap-4">
                  <Button variant="destructive" onClick={() => setShowDeleteConfirm(true)}>
                    Delete My Account
                  </Button>
                  {showDeleteConfirm && (
                    <div className="w-full rounded-md border border-yellow-300 bg-yellow-50 p-4">
                      <p className="font-medium">Are you sure?</p>
                      <p className="mb-4 text-sm text-yellow-800">
                        Please type your password to confirm.
                      </p>
                      <Input type="password" placeholder="Your Password" className="mb-2" />
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
                        <Button variant="destructive" size="sm">Confirm Deletion</Button>
                      </div>
                    </div>
                  )}
                </CardFooter>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsTemplate;
