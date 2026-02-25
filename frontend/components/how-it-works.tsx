'use client';
import { Upload, Brain, Send, CalendarCheck } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    step: '01',
    title: 'Upload Your Resume',
    description: 'Drop your resume and set your job preferences — target roles, skills, locations, salary range.',
    color: 'from-violet-500 to-violet-600',
    glow: 'violet',
  },
  {
    icon: Brain,
    step: '02',
    title: 'AI Matches & Scores',
    description: 'Our agents scan job boards 24/7, score each match, and rank opportunities by fit.',
    color: 'from-indigo-500 to-indigo-600',
    glow: 'indigo',
  },
  {
    icon: Send,
    step: '03',
    title: 'Auto-Tailor & Apply',
    description: 'Resumes and cover letters are rewritten per job. Applications fire autonomously at a controlled rate.',
    color: 'from-cyan-500 to-cyan-600',
    glow: 'cyan',
  },
  {
    icon: CalendarCheck,
    step: '04',
    title: 'Track & Prep',
    description: 'Full Kanban pipeline with stage tracking. When you reach interview, get AI-generated prep materials.',
    color: 'from-emerald-500 to-emerald-600',
    glow: 'emerald',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">How It Works</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From resume to interview in <span className="text-violet-400">4 steps</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Set it once and let CareerPilot work on autopilot. You review matches and show up to interviews.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <div
              key={item.step}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10 hover:shadow-2xl"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Step number */}
              <div className="absolute -top-3 right-6 text-xs font-bold text-muted-foreground/40 bg-background px-2">
                STEP {item.step}
              </div>

              {/* Icon */}
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                <item.icon className="h-7 w-7 text-white" />
              </div>

              <h3 className="mb-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 w-8 border-t border-dashed border-white/10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
