'use client';
import { useState } from 'react';
import { Heart, MapPin, DollarSign, Building2, Trash2, Send, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const initialWishlist = [
    {
        id: '2', title: 'AI/ML Engineer', company: 'DataMind AI',
        location: 'New York, NY', salary: '$160K - $220K', remote: false,
        skills: ['Python', 'PyTorch', 'NLP', 'MLOps'],
        fitScore: 78, priority: 'high', notes: 'Great match for ML skills',
    },
    {
        id: '5', title: 'DevOps / Platform Engineer', company: 'InfraHero Inc.',
        location: 'Remote', salary: '$130K - $175K', remote: true,
        skills: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD'],
        fitScore: 73, priority: 'medium', notes: '',
    },
    {
        id: '1', title: 'Senior Full Stack Developer', company: 'TechCorp Global',
        location: 'San Francisco, CA', salary: '$150K - $200K', remote: true,
        skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
        fitScore: 92, priority: 'high', notes: 'Top pick - apply ASAP',
    },
    {
        id: '8', title: 'Mobile Developer (React Native)', company: 'AppVenture Labs',
        location: 'Miami, FL', salary: '$115K - $155K', remote: true,
        skills: ['React Native', 'TypeScript', 'iOS', 'Android'],
        fitScore: 82, priority: 'low', notes: '',
    },
];

function getPriorityColor(priority: string) {
    if (priority === 'high') return 'text-rose-400 bg-rose-400/10';
    if (priority === 'medium') return 'text-amber-400 bg-amber-400/10';
    return 'text-emerald-400 bg-emerald-400/10';
}

function getScoreColor(score: number) {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-amber-400';
    return 'text-rose-400';
}

export default function WishlistPage() {
    const [wishlist, setWishlist] = useState(initialWishlist);

    const removeItem = (id: string) => {
        setWishlist(wishlist.filter(w => w.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Wishlist</h1>
                    <p className="text-muted-foreground">{wishlist.length} saved jobs</p>
                </div>
                <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white gap-2 shadow-lg shadow-violet-500/20">
                    <Send className="h-4 w-4" /> Apply All
                </Button>
            </div>

            {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Heart className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">No saved jobs yet</h3>
                    <p className="text-sm text-muted-foreground">Browse the jobs feed and tap the heart icon to save jobs here.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {wishlist.map((job) => (
                        <div key={job.id} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04] hover:border-white/10 group">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-semibold text-white truncate">{job.title}</h3>
                                        <span className={`shrink-0 text-xs font-bold ${getScoreColor(job.fitScore)}`}>
                                            {job.fitScore}%
                                        </span>
                                        <span className={`shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${getPriorityColor(job.priority)}`}>
                                            {job.priority}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{job.company}</span>
                                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                                        <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{job.salary}</span>
                                        {job.remote && <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">Remote</span>}
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mb-2">
                                        {job.skills.map(s => (
                                            <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/5">{s}</span>
                                        ))}
                                    </div>

                                    {job.notes && (
                                        <p className="text-xs text-violet-400 mt-2 italic">{job.notes}</p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-2 shrink-0">
                                    <Button size="sm" className="bg-violet-600 hover:bg-violet-500 text-white text-xs">
                                        Quick Apply
                                    </Button>
                                    <button className="p-2 rounded-xl border border-white/10 text-muted-foreground hover:text-white hover:border-white/20 transition">
                                        <ExternalLink className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => removeItem(job.id)}
                                        className="p-2 rounded-xl border border-white/10 text-muted-foreground hover:text-rose-400 hover:border-rose-500/20 transition"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
