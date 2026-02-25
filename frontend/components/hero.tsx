'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      {/* Dynamic gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-600/8 blur-[120px] animate-pulse"></div>
        <div className="absolute right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-indigo-600/8 blur-[100px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute left-1/3 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[100px] animate-pulse" style={{ animationDelay: '3s' }}></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-60"></div>
      </div>

      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-2 animate-in fade-in slide-in-from-top-4" style={{ animationDuration: '0.6s' }}>
          <Sparkles className="h-4 w-4 text-violet-400" />
          <span className="text-sm font-medium text-violet-300">AI-Powered Autonomous Job Agent</span>
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-balance animate-in fade-in slide-in-from-bottom-4" style={{ animationDuration: '0.7s', animationDelay: '0.1s' }}>
          <span className="text-white">Stop Hunting Jobs.</span>
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Let AI Hunt for You.
          </span>
        </h1>

        {/* Subtext */}
        <p className="mb-10 text-lg sm:text-xl text-muted-foreground/80 text-balance max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4" style={{ animationDuration: '0.7s', animationDelay: '0.2s' }}>
          CareerPilot scrapes live job postings, scores your fit, tailors your resume,
          writes cover letters, and applies — all on autopilot. You just review and interview.
        </p>

        {/* CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-in fade-in slide-in-from-bottom-4" style={{ animationDuration: '0.7s', animationDelay: '0.3s' }}>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-base px-8 py-6 shadow-2xl shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-105"
            >
              Launch Your Autopilot
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="border-white/10 text-white/80 hover:bg-white/5 hover:text-white text-base px-8 py-6 transition-all duration-300 hover:border-white/20"
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-in fade-in" style={{ animationDuration: '0.7s', animationDelay: '0.5s' }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Zap className="h-4 w-4 text-amber-400" />
              <span className="text-2xl font-bold text-white">10x</span>
            </div>
            <span className="text-xs text-muted-foreground">Faster Applying</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Target className="h-4 w-4 text-emerald-400" />
              <span className="text-2xl font-bold text-white">85%</span>
            </div>
            <span className="text-xs text-muted-foreground">Match Accuracy</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <span className="text-2xl font-bold text-white">24/7</span>
            </div>
            <span className="text-xs text-muted-foreground">Always Scouting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
