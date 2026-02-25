'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Rocket, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25 transition-transform group-hover:scale-110">
            <Rocket className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            CareerPilot
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#how" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors duration-200">
            How it works
          </a>
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors duration-200">
            Features
          </a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors duration-200">
            Pricing
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-muted-foreground hover:text-white hover:bg-white/5">
              Log In
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40">
              Get Started Free
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-muted-foreground hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-background/95 backdrop-blur-xl px-4 pb-4 animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-3 py-4">
            <a href="#how" className="text-sm font-medium text-muted-foreground hover:text-white transition" onClick={() => setMobileOpen(false)}>How it works</a>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition" onClick={() => setMobileOpen(false)}>Features</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition" onClick={() => setMobileOpen(false)}>Pricing</a>
          </nav>
          <div className="flex flex-col gap-2">
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-center text-muted-foreground">Log In</Button>
            </Link>
            <Link href="/dashboard">
              <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white">Get Started Free</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
