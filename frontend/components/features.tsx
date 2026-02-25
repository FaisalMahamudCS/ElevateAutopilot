'use client';
import {
  Search, BarChart3, KanbanSquare, FileText,
  Mail, Rocket, GraduationCap
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Job Scraper Agent',
    description: 'Continuously crawls LinkedIn, Indeed, and company career pages. Deduplicates, normalizes, and stores structured job data.',
    tag: 'Always On',
    color: 'from-violet-500 to-violet-600',
  },
  {
    icon: BarChart3,
    title: 'Fit Scoring Agent',
    description: 'Scores each job against your resume and preferences (0–100). Explains the match, flags skill gaps, and recommends action.',
    tag: 'AI Powered',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: KanbanSquare,
    title: 'Application Tracker',
    description: 'Kanban-style pipeline tracking every job across stages: Scraped → Reviewed → Applied → Interview → Offer → Rejected.',
    tag: 'Visual',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: FileText,
    title: 'Resume Tailoring Agent',
    description: 'Dynamically rewrites and reorders resume bullets to mirror each job description\'s keywords — without fabricating.',
    tag: 'Per-Job',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Mail,
    title: 'Cover Letter Agent',
    description: 'Generates a unique, non-generic cover letter per application using job context, company research, and your tone.',
    tag: 'Unique',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Rocket,
    title: 'Bulk Apply Agent',
    description: 'Queues and fires multiple applications at a controlled rate with per-job payload customization and retry logic.',
    tag: 'Autonomous',
    color: 'from-rose-500 to-rose-600',
  },
  {
    icon: GraduationCap,
    title: 'Interview Prep Agent',
    description: 'Generates likely interview questions, suggested answers based on your experience, and a company research brief.',
    tag: 'Smart Prep',
    color: 'from-purple-500 to-purple-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-background py-24 sm:py-32">
      {/* Subtle glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/5 blur-[150px]"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">7 Autonomous Agents</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Your entire job hunt, <span className="text-violet-400">automated</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Each agent handles a critical piece of the pipeline — from sourcing to prepping for interviews.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-500 hover:bg-white/[0.05] hover:border-white/10 hover:shadow-xl ${i === features.length - 1 && features.length % 3 !== 0 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
            >
              {/* Tag */}
              <div className="absolute top-6 right-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/50 bg-white/5 px-2 py-1 rounded-full">
                  {feature.tag}
                </span>
              </div>

              {/* Icon */}
              <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="mb-3 text-lg font-semibold text-white group-hover:text-violet-100 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
