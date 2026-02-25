'use client';
import { useState } from 'react';
import { Building2, GripVertical, ChevronRight } from 'lucide-react';

type Stage = 'scraped' | 'reviewed' | 'applied' | 'interview' | 'offer' | 'rejected';

interface AppItem {
    id: string;
    title: string;
    company: string;
    fitScore: number;
    stage: Stage;
}

const stages: { key: Stage; label: string; color: string; dotColor: string }[] = [
    { key: 'scraped', label: 'Scraped', color: 'border-slate-500/20', dotColor: 'bg-slate-400' },
    { key: 'reviewed', label: 'Reviewed', color: 'border-blue-500/20', dotColor: 'bg-blue-400' },
    { key: 'applied', label: 'Applied', color: 'border-violet-500/20', dotColor: 'bg-violet-400' },
    { key: 'interview', label: 'Interview', color: 'border-amber-500/20', dotColor: 'bg-amber-400' },
    { key: 'offer', label: 'Offer', color: 'border-emerald-500/20', dotColor: 'bg-emerald-400' },
    { key: 'rejected', label: 'Rejected', color: 'border-rose-500/20', dotColor: 'bg-rose-400' },
];

const initialApps: AppItem[] = [
    { id: '1', title: 'Senior Full Stack Developer', company: 'TechCorp Global', fitScore: 92, stage: 'applied' },
    { id: '2', title: 'AI/ML Engineer', company: 'DataMind AI', fitScore: 78, stage: 'reviewed' },
    { id: '3', title: 'Frontend Engineer', company: 'DesignFlow Studio', fitScore: 85, stage: 'interview' },
    { id: '4', title: 'Backend Engineer (Go)', company: 'CloudScale Systems', fitScore: 61, stage: 'scraped' },
    { id: '5', title: 'DevOps Engineer', company: 'InfraHero Inc.', fitScore: 73, stage: 'applied' },
    { id: '6', title: 'Product Designer', company: 'CraftPixel', fitScore: 45, stage: 'rejected' },
    { id: '7', title: 'Data Engineer', company: 'ByteStream Analytics', fitScore: 68, stage: 'scraped' },
    { id: '8', title: 'Mobile Developer', company: 'AppVenture Labs', fitScore: 82, stage: 'offer' },
];

function getScoreColor(score: number) {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-amber-400';
    return 'text-rose-400';
}

export default function ApplicationsPage() {
    const [apps, setApps] = useState(initialApps);
    const [draggedItem, setDraggedItem] = useState<string | null>(null);

    const moveToStage = (id: string, newStage: Stage) => {
        setApps(apps.map(a => a.id === id ? { ...a, stage: newStage } : a));
    };

    const handleDragStart = (id: string) => setDraggedItem(id);
    const handleDragEnd = () => setDraggedItem(null);

    const handleDrop = (stage: Stage) => {
        if (draggedItem) {
            moveToStage(draggedItem, stage);
            setDraggedItem(null);
        }
    };

    return (
        <div className="space-y-6 h-full">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Application Tracker</h1>
                <p className="text-muted-foreground">Drag cards between columns to update status</p>
            </div>

            {/* Kanban Board */}
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2" style={{ minHeight: '60vh' }}>
                {stages.map((stage) => {
                    const stageApps = apps.filter(a => a.stage === stage.key);
                    return (
                        <div
                            key={stage.key}
                            className={`shrink-0 w-[280px] rounded-2xl border ${stage.color} bg-white/[0.01] flex flex-col`}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDrop(stage.key)}
                        >
                            {/* Column header */}
                            <div className="p-4 border-b border-white/5">
                                <div className="flex items-center gap-2">
                                    <div className={`h-2.5 w-2.5 rounded-full ${stage.dotColor}`}></div>
                                    <span className="text-sm font-semibold text-white">{stage.label}</span>
                                    <span className="ml-auto text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
                                        {stageApps.length}
                                    </span>
                                </div>
                            </div>

                            {/* Cards */}
                            <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
                                {stageApps.map((app) => (
                                    <div
                                        key={app.id}
                                        draggable
                                        onDragStart={() => handleDragStart(app.id)}
                                        onDragEnd={handleDragEnd}
                                        className={`rounded-xl border border-white/5 bg-white/[0.03] p-4 cursor-grab active:cursor-grabbing transition-all hover:bg-white/[0.06] hover:border-white/10 ${draggedItem === app.id ? 'opacity-50 scale-95' : ''
                                            }`}
                                    >
                                        <div className="flex items-start gap-2 mb-2">
                                            <GripVertical className="h-4 w-4 text-muted-foreground/30 mt-0.5 shrink-0" />
                                            <div className="min-w-0">
                                                <h4 className="text-sm font-medium text-white leading-tight truncate">{app.title}</h4>
                                                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                                    <Building2 className="h-3 w-3" />
                                                    <span className="truncate">{app.company}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between mt-3">
                                            <span className={`text-xs font-bold ${getScoreColor(app.fitScore)}`}>
                                                {app.fitScore}% fit
                                            </span>
                                            {/* Quick move */}
                                            <div className="flex gap-1">
                                                {stages.filter(s => s.key !== stage.key).slice(0, 2).map(s => (
                                                    <button
                                                        key={s.key}
                                                        onClick={() => moveToStage(app.id, s.key)}
                                                        className="p-1 rounded text-muted-foreground/40 hover:text-white transition"
                                                        title={`Move to ${s.label}`}
                                                    >
                                                        <ChevronRight className="h-3 w-3" />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
