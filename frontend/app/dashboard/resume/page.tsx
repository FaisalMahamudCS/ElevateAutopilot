'use client';
import { useState } from 'react';
import { Upload, FileText, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ResumePage() {
    const [resumeText, setResumeText] = useState('');
    const [uploaded, setUploaded] = useState(false);
    const [tailoring, setTailoring] = useState(false);

    const handleUpload = () => {
        if (resumeText.trim()) {
            setUploaded(true);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Resume</h1>
                <p className="text-muted-foreground">Upload your resume for AI-powered tailoring per job</p>
            </div>

            {/* Upload area */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                {!uploaded ? (
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/10 mb-4">
                            <Upload className="h-7 w-7 text-violet-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Upload Your Resume</h3>
                        <p className="text-sm text-muted-foreground mb-6">Paste your resume text below or drag & drop a file</p>

                        <textarea
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            placeholder="Paste your resume content here...&#10;&#10;Example:&#10;John Doe&#10;Software Engineer&#10;5+ years experience in React, Node.js, TypeScript..."
                            className="w-full h-48 p-4 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none"
                        />

                        <Button
                            onClick={handleUpload}
                            disabled={!resumeText.trim()}
                            className="mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 px-8"
                        >
                            Upload Resume
                        </Button>
                    </div>
                ) : (
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                                <CheckCircle className="h-5 w-5 text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Resume Uploaded</h3>
                                <p className="text-sm text-muted-foreground">Your resume is ready for AI tailoring</p>
                            </div>
                        </div>

                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <FileText className="h-4 w-4 text-violet-400" />
                                <span className="text-sm font-medium text-white">Resume Preview</span>
                            </div>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                {resumeText.substring(0, 500)}{resumeText.length > 500 ? '...' : ''}
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                onClick={() => setTailoring(!tailoring)}
                                className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white gap-2"
                            >
                                <Sparkles className="h-4 w-4" />
                                {tailoring ? 'Tailoring...' : 'AI Tailor for Next Job'}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => { setUploaded(false); setResumeText(''); }}
                                className="border-white/10 text-muted-foreground hover:text-white"
                            >
                                Replace Resume
                            </Button>
                        </div>

                        {tailoring && (
                            <div className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/[0.05] p-6 animate-in fade-in">
                                <div className="flex items-center gap-2 mb-3">
                                    <Sparkles className="h-4 w-4 text-violet-400" />
                                    <span className="text-sm font-semibold text-white">AI Tailored Version</span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Your resume has been optimized for the target job. Key changes:
                                </p>
                                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                                        Keywords from job description highlighted and prioritized
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                                        Experience bullets reordered to match required skills
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                                        ATS-friendly formatting applied
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
