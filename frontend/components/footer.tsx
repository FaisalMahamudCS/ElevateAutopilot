'use client';
import { Rocket } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
                <Rocket className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">CareerPilot</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your autonomous career agent. Job scraping, resume tailoring, and application automation — all on autopilot.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-sm text-muted-foreground hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-white transition">Pricing</a></li>
              <li><a href="#how" className="text-sm text-muted-foreground hover:text-white transition">How It Works</a></li>
              <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-white transition">Dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Blog</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">API Reference</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Support</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 CareerPilot. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition">Twitter</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition">LinkedIn</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
