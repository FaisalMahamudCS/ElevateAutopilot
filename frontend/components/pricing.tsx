'use client';
import { Button } from '@/components/ui/button';
import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

const plans = [
    {
        name: 'Starter',
        price: 'Free',
        period: '',
        description: 'Try CareerPilot with limited features',
        features: [
            'Browse AI-scraped jobs',
            '5 fit score checks/month',
            'Basic application tracker',
            'Wishlist up to 10 jobs',
        ],
        cta: 'Start Free',
        highlighted: false,
    },
    {
        name: 'Pro',
        price: '$19',
        period: '/mo',
        description: 'Full autopilot for serious job seekers',
        features: [
            'Unlimited job scraping',
            'Unlimited fit scoring',
            'Resume tailoring per job',
            'AI cover letter generator',
            'Kanban pipeline tracker',
            'Bulk apply (up to 50/day)',
            'Interview prep materials',
            'Priority support',
        ],
        cta: 'Go Pro',
        highlighted: true,
    },
    {
        name: 'Enterprise',
        price: '$49',
        period: '/mo',
        description: 'For career coaches & agencies',
        features: [
            'Everything in Pro',
            'Multi-user dashboards',
            'Custom scraping rules',
            'API access',
            'White-label reports',
            'Dedicated account manager',
        ],
        cta: 'Contact Sales',
        highlighted: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="relative bg-background py-24 sm:py-32">
            <div className="absolute inset-0 -z-10">
                <div className="absolute right-1/4 top-0 h-[500px] w-[500px] rounded-full bg-indigo-600/5 blur-[120px]"></div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">Pricing</p>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                        Plans that fit <span className="text-violet-400">your ambition</span>
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Start free and upgrade when you&apos;re ready to go full autopilot.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative rounded-2xl border p-8 transition-all duration-500 hover:shadow-2xl ${plan.highlighted
                                    ? 'border-violet-500/30 bg-gradient-to-b from-violet-500/[0.08] to-transparent scale-105 shadow-xl shadow-violet-500/10'
                                    : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-1 text-xs font-bold text-white shadow-lg">
                                        <Sparkles className="h-3 w-3" />
                                        Most Popular
                                    </div>
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                                <p className="text-sm text-muted-foreground">{plan.description}</p>
                            </div>

                            <div className="mb-8">
                                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                            </div>

                            <ul className="mb-8 space-y-3">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-sm">
                                        <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-violet-400' : 'text-emerald-400'}`} />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/dashboard">
                                <Button
                                    className={`w-full py-5 font-semibold transition-all duration-300 ${plan.highlighted
                                            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40'
                                            : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                                        }`}
                                >
                                    {plan.cta}
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
