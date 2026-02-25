'use client';
import { useState } from 'react';
import { Heart, MapPin, DollarSign, Building2, ExternalLink, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const sampleJobs = [
    {
        id: '1', title: 'Senior Full Stack Developer', company: 'TechCorp Global',
        location: 'San Francisco, CA', salary: '$150K - $200K', remote: true,
        skills: ['React', 'Node.js', 'TypeScript', 'Python', 'AWS'],
        source: 'LinkedIn', postedAt: 'Feb 20', fitScore: 92, wishlisted: false,
    },
    {
        id: '2', title: 'AI/ML Engineer', company: 'DataMind AI',
        location: 'New York, NY', salary: '$160K - $220K', remote: false,
        skills: ['Python', 'PyTorch', 'NLP', 'MLOps', 'Docker'],
        source: 'Indeed', postedAt: 'Feb 18', fitScore: 78, wishlisted: true,
    },
    {
        id: '3', title: 'Frontend Engineer - React', company: 'DesignFlow Studio',
        location: 'Austin, TX', salary: '$120K - $160K', remote: true,
        skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'Figma'],
        source: 'Company', postedAt: 'Feb 22', fitScore: 85, wishlisted: false,
    },
    {
        id: '4', title: 'Backend Engineer (Go)', company: 'CloudScale Systems',
        location: 'Seattle, WA', salary: '$140K - $190K', remote: false,
        skills: ['Go', 'Kubernetes', 'gRPC', 'PostgreSQL', 'Redis'],
        source: 'LinkedIn', postedAt: 'Feb 19', fitScore: 61, wishlisted: false,
    },
    {
        id: '5', title: 'DevOps / Platform Engineer', company: 'InfraHero Inc.',
        location: 'Remote', salary: '$130K - $175K', remote: true,
        skills: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD', 'Python'],
        source: 'Indeed', postedAt: 'Feb 21', fitScore: 73, wishlisted: true,
    },
    {
        id: '6', title: 'Product Designer (UI/UX)', company: 'CraftPixel',
        location: 'Los Angeles, CA', salary: '$110K - $145K', remote: true,
        skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'],
        source: 'Company', postedAt: 'Feb 23', fitScore: 45, wishlisted: false,
    },
    {
        id: '7', title: 'Data Engineer', company: 'ByteStream Analytics',
        location: 'Chicago, IL', salary: '$135K - $180K', remote: false,
        skills: ['Python', 'SQL', 'Spark', 'Airflow', 'BigQuery'],
        source: 'LinkedIn', postedAt: 'Feb 17', fitScore: 68, wishlisted: false,
    },
    {
        id: '8', title: 'Mobile Developer (React Native)', company: 'AppVenture Labs',
        location: 'Miami, FL', salary: '$115K - $155K', remote: true,
        skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'Firebase'],
        source: 'Indeed', postedAt: 'Feb 24', fitScore: 82, wishlisted: false,
    },
];

function getScoreColor(score: number) {
    if (score >= 80) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (score >= 60) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
}

export default function JobsPage() {
    const [jobs, setJobs] = useState(sampleJobs);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleWishlist = (id: string) => {
        setJobs(jobs.map(j => j.id === id ? { ...j, wishlisted: !j.wishlisted } : j));
    };

    const filtered = jobs.filter(j =>
        j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Jobs Feed</h1>
                <p className="text-muted-foreground">AI-scraped jobs matched to your profile</p>
            </div>

            {/* Search & Filter */}
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by title, company, or skill..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/30"
                    />
                </div>
                <Button variant="outline" className="border-white/10 text-muted-foreground hover:text-white hover:bg-white/5 gap-2">
                    <Filter className="h-4 w-4" /> Filters
                </Button>
            </div>

            {/* Job Cards */}
            <div className="grid gap-4">
                {filtered.map((job) => (
                    <div key={job.id} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04] hover:border-white/10 group">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-lg font-semibold text-white group-hover:text-violet-200 transition truncate">{job.title}</h3>
                                    <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full border ${getScoreColor(job.fitScore)}`}>
                                        {job.fitScore}% fit
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{job.company}</span>
                                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                                    <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{job.salary}</span>
                                    {job.remote && <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">Remote</span>}
                                </div>

                                <div className="flex flex-wrap gap-1.5 mb-3">
                                    {job.skills.map(s => (
                                        <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/5">
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                    <span>via {job.source}</span>
                                    <span>·</span>
                                    <span>{job.postedAt}</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 shrink-0">
                                <button
                                    onClick={() => toggleWishlist(job.id)}
                                    className={`p-2 rounded-xl border transition-all ${job.wishlisted
                                            ? 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                                            : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:text-rose-400 hover:border-rose-500/20'
                                        }`}
                                >
                                    <Heart className={`h-4 w-4 ${job.wishlisted ? 'fill-current' : ''}`} />
                                </button>
                                <button className="p-2 rounded-xl border border-white/10 bg-white/[0.03] text-muted-foreground hover:text-white hover:border-white/20 transition">
                                    <ExternalLink className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
