'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Rocket, LayoutDashboard, Briefcase, Heart,
    KanbanSquare, FileText, Settings, Menu, X, ChevronLeft
} from 'lucide-react';

const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { href: '/dashboard/jobs', icon: Briefcase, label: 'Jobs' },
    { href: '/dashboard/wishlist', icon: Heart, label: 'Wishlist' },
    { href: '/dashboard/applications', icon: KanbanSquare, label: 'Applications' },
    { href: '/dashboard/resume', icon: FileText, label: 'Resume' },
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar - Desktop */}
            <aside className={`hidden md:flex flex-col border-r border-white/5 bg-background transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-[260px]'}`}>
                {/* Logo */}
                <div className="flex items-center justify-between p-4 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shrink-0">
                            <Rocket className="h-4.5 w-4.5 text-white" />
                        </div>
                        {!collapsed && <span className="text-lg font-bold text-white">CareerPilot</span>}
                    </Link>
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-white hover:bg-white/5 transition"
                    >
                        <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 p-3 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-violet-500/10 text-violet-400 shadow-sm'
                                        : 'text-muted-foreground hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <item.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-violet-400' : ''}`} />
                                {!collapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Sidebar */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
                    <aside className="absolute left-0 top-0 bottom-0 w-[260px] bg-background border-r border-white/5 flex flex-col animate-in slide-in-from-left">
                        <div className="flex items-center justify-between p-4 border-b border-white/5">
                            <Link href="/" className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
                                    <Rocket className="h-4.5 w-4.5 text-white" />
                                </div>
                                <span className="text-lg font-bold text-white">CareerPilot</span>
                            </Link>
                            <button onClick={() => setMobileOpen(false)} className="p-1.5 text-muted-foreground hover:text-white">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <nav className="flex-1 p-3 space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-violet-500/10 text-violet-400' : 'text-muted-foreground hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        <item.icon className={`h-5 w-5 ${isActive ? 'text-violet-400' : ''}`} />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </aside>
                </div>
            )}

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="flex items-center gap-4 border-b border-white/5 px-6 py-4 md:py-3">
                    <button
                        className="md:hidden p-2 text-muted-foreground hover:text-white"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    <div className="flex-1" />
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                            U
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
