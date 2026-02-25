'use client';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Software Engineer',
    quote: 'I went from 3 hours/day job hunting to 15 minutes of review. CareerPilot landed me 4 interviews in my first week.',
    stars: 5,
  },
  {
    name: 'James M.',
    role: 'Product Manager',
    quote: 'The fit scoring is insanely accurate. It flagged skill gaps I didn\'t even know I had and helped me tailor every application.',
    stars: 5,
  },
  {
    name: 'Priya R.',
    role: 'Data Scientist',
    quote: 'Cover letters used to take me 45 minutes each. Now CareerPilot generates perfect ones in seconds. Game changer.',
    stars: 5,
  },
];

const stats = [
  { value: '12,000+', label: 'Jobs Scraped Daily' },
  { value: '4,200+', label: 'Applications Sent' },
  { value: '850+', label: 'Interviews Landed' },
  { value: '96%', label: 'User Satisfaction' },
];

export default function SocialProof() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">Testimonials</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Loved by job seekers everywhere
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
