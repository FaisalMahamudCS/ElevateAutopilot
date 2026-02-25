'use client';
import { User, Bell, Shield, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-3xl">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
                <p className="text-muted-foreground">Manage your account and preferences</p>
            </div>

            {/* Profile */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3 mb-6">
                    <User className="h-5 w-5 text-violet-400" />
                    <h3 className="text-lg font-semibold text-white">Profile</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Name</label>
                        <input
                            type="text"
                            defaultValue="Faisal"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Email</label>
                        <input
                            type="email"
                            defaultValue="faisal@example.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                </div>
            </div>

            {/* Job Preferences */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Palette className="h-5 w-5 text-indigo-400" />
                    <h3 className="text-lg font-semibold text-white">Job Preferences</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Target Roles</label>
                        <input
                            type="text"
                            defaultValue="Full Stack Developer, Software Engineer"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Locations</label>
                        <input
                            type="text"
                            defaultValue="Remote, San Francisco, New York"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Min Salary</label>
                        <input
                            type="text"
                            defaultValue="$100,000"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-muted-foreground mb-1.5">Key Skills</label>
                        <input
                            type="text"
                            defaultValue="React, Node.js, TypeScript, Python"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                        />
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Bell className="h-5 w-5 text-amber-400" />
                    <h3 className="text-lg font-semibold text-white">Notifications</h3>
                </div>
                <div className="space-y-4">
                    {[
                        'New job matches',
                        'Application status changes',
                        'Interview reminders',
                        'Weekly summary report',
                    ].map((item) => (
                        <label key={item} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition cursor-pointer">
                            <span className="text-sm text-muted-foreground">{item}</span>
                            <div className="relative w-10 h-6 bg-white/10 rounded-full transition-colors peer-checked:bg-violet-600">
                                <input type="checkbox" defaultChecked className="peer sr-only" />
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex justify-end">
                <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 px-8">
                    Save Changes
                </Button>
            </div>
        </div>
    );
}
