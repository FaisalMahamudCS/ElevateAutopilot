'use client';
import { Briefcase, Heart, Send, TrendingUp, ArrowUpRight, Clock } from 'lucide-react';
import Link from 'next/link';

const stats = [
    { label: 'Total Jobs', value: '48', icon: Briefcase, color: 'from-violet-500 to-violet-600', change: '+12 this week' },
    { label: 'Wishlist', value: '8', icon: Heart, color: 'from-rose-500 to-rose-600', change: '+3 new' },
    { label: 'Applied', value: '14', icon: Send, color: 'from-indigo-500 to-indigo-600', change: '5 pending' },
    { label: 'Interviews', value: '3', icon: TrendingUp, color: 'from-emerald-500 to-emerald-600', change: '1 this week' },
];

const recentActivity = [
    { action: 'Applied to', target: 'Senior Full Stack Developer at TechCorp', time: '2 hours ago', type: 'applied' },
    { action: 'Wishlisted', target: 'AI/ML Engineer at DataMind AI', time: '4 hours ago', type: 'wishlist' },
    { action: 'Moved to Interview', target: 'Frontend Engineer at DesignFlow', time: '1 day ago', type: 'interview' },
    { action: 'New match found', target: 'Backend Engineer at CloudScale', time: '1 day ago', type: 'match' },
    { action: 'Cover letter generated', target: 'DevOps Engineer at InfraHero', time: '2 days ago', type: 'cover' },
];

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
                <p className="text-muted-foreground">Your career autopilot at a glance</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04] hover:border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}>
                                <stat.icon className="h-5 w-5 text-white" />
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                        <div className="mt-2 text-xs text-violet-400">{stat.change}</div>
                    </div>
                ))}
            </div>

            {/* Two columns */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Activity */}
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {recentActivity.map((activity, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition">
                                <div className="mt-0.5">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-white">
                                        <span className="text-muted-foreground">{activity.action}</span>{' '}
                                        {activity.target}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                    <div className="grid gap-3">
                        <Link href="/dashboard/jobs" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition group">
                            <Briefcase className="h-5 w-5 text-violet-400" />
                            <div>
                                <p className="text-sm font-medium text-white group-hover:text-violet-200">Browse New Jobs</p>
                                <p className="text-xs text-muted-foreground">12 new matches today</p>
                            </div>
                        </Link>
                        <Link href="/dashboard/wishlist" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition group">
                            <Heart className="h-5 w-5 text-rose-400" />
                            <div>
                                <p className="text-sm font-medium text-white group-hover:text-rose-200">Review Wishlist</p>
                                <p className="text-xs text-muted-foreground">8 saved jobs</p>
                            </div>
                        </Link>
                        <Link href="/dashboard/applications" className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition group">
                            <Send className="h-5 w-5 text-indigo-400" />
                            <div>
                                <p className="text-sm font-medium text-white group-hover:text-indigo-200">Track Applications</p>
                                <p className="text-xs text-muted-foreground">14 in pipeline</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
