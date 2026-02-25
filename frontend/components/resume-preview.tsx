'use client';

import React from "react"

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
}

const templates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean, contemporary design with bold typography',
    preview: (
      <div className="bg-white text-gray-900 p-8 h-full flex flex-col space-y-6">
        {/* Header */}
        <div className="border-b-2 border-indigo-600 pb-4">
          <h1 className="text-3xl font-bold text-gray-900">ALEX JOHNSON</h1>
          <p className="text-indigo-600 font-semibold">Product Designer & Creative Lead</p>
          <p className="text-sm text-gray-600 mt-1">
            San Francisco, CA | alex@example.com | (415) 555-0123 | linkedin.com/in/alexjohnson
          </p>
        </div>

        {/* About */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Professional Summary
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Innovative product designer with 8+ years of experience creating user-centered digital
            products for Fortune 500 companies. Specialized in design systems and customer experience
            optimization.
          </p>
        </div>

        {/* Experience */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Professional Experience
          </h2>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between items-baseline">
                <p className="font-semibold text-gray-900">Senior Product Designer</p>
                <p className="text-xs text-gray-600">2021 - Present</p>
              </div>
              <p className="text-sm text-indigo-600 font-medium">TechCorp Inc., San Francisco</p>
              <ul className="text-xs text-gray-700 mt-1 space-y-1 ml-4">
                <li>• Led design of customer dashboard used by 500K+ users</li>
                <li>• Increased conversion by 34% through UX optimization</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Key Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {['UI/UX Design', 'Figma', 'User Research', 'Design Systems'].map((skill) => (
              <span
                key={skill}
                className="inline-block bg-indigo-100 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for senior leadership roles',
    preview: (
      <div className="bg-gray-50 text-gray-900 p-8 h-full flex flex-col space-y-5">
        {/* Sidebar-like Header */}
        <div>
          <div className="mb-2">
            <h1 className="text-2xl font-bold text-gray-900">SARAH CHEN</h1>
            <div className="h-0.5 w-12 bg-blue-600 mt-2"></div>
          </div>
          <p className="text-sm font-semibold text-blue-600 mb-3">Chief Technology Officer</p>
          <p className="text-xs text-gray-600 space-y-0.5">
            <div>san-francisco, CA | sarah.chen@example.com</div>
            <div>+1 (415) 555-0124 | linkedin.com/in/sarahchen</div>
          </p>
        </div>

        {/* Experience */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest">
            Career Highlights
          </h3>
          <div className="space-y-2">
            <div className="pl-3 border-l-2 border-blue-600">
              <p className="font-semibold text-sm text-gray-900">VP Engineering</p>
              <p className="text-xs text-blue-600">Global Tech Solutions | 2020 - Present</p>
              <p className="text-xs text-gray-700 mt-1">
                Scaled engineering team from 10 to 50+ engineers, achieving $100M ARR
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {['Strategic Leadership', 'Tech Strategy', 'Team Building', 'P&L Management'].map(
              (skill) => (
                <div key={skill} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  <span className="text-gray-700">{skill}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design for creative professionals',
    preview: (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 text-gray-900 p-8 h-full flex flex-col space-y-6">
        {/* Header with accent */}
        <div className="space-y-3">
          <div className="inline-block">
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              MAYA PATEL
            </h1>
          </div>
          <p className="text-lg font-bold text-gray-900">Creative Director & Brand Strategist</p>
          <p className="text-sm text-gray-600">
            Los Angeles, CA • maya.patel@example.com • (213) 555-0125
          </p>
        </div>

        {/* Highlights */}
        <div className="bg-white rounded-lg p-4 space-y-3">
          <h2 className="font-bold text-gray-900 text-sm">Featured Projects</h2>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Brand Redesign - Tech Startup</p>
                <p className="text-xs text-gray-600">Increased brand recognition by 85%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills with gradient */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-gray-900">Expertise</h3>
          <div className="flex flex-wrap gap-2">
            {['Brand Strategy', 'Creative Direction', 'Design Thinking'].map((skill) => (
              <span
                key={skill}
                className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-xs px-3 py-1.5 rounded-full font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

export default function ResumePreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTemplate = templates[currentIndex];

  const nextTemplate = () => {
    setCurrentIndex((prev) => (prev + 1) % templates.length);
  };

  const prevTemplate = () => {
    setCurrentIndex((prev) => (prev - 1 + templates.length) % templates.length);
  };

  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Professional Templates</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Beautiful Resume Templates
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from professionally designed templates that showcase your qualifications and
            impress hiring managers
          </p>
        </div>

        {/* Template Showcase */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="rounded-lg shadow-2xl overflow-hidden bg-white animate-in fade-in slide-in-from-bottom-4">
              <div className="aspect-[8.5/11] flex items-center justify-center bg-gray-100">
                <div className="w-full h-full bg-white">
                  {currentTemplate.preview}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <Card className="border border-border bg-card p-6 space-y-4 animate-in fade-in slide-in-from-right-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{currentTemplate.name}</h3>
                <p className="text-sm text-muted-foreground">{currentTemplate.description}</p>
              </div>

              {/* Template Navigation */}
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">
                  {currentIndex + 1} of {templates.length}
                </div>
                <div className="space-y-2">
                  {templates.map((template, idx) => (
                    <button
                      key={template.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        idx === currentIndex
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="pt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-foreground mb-3">Features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>ATS-optimized formatting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Customizable colors & fonts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Professional layouts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Export as PDF</span>
                  </li>
                </ul>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Sparkles className="h-4 w-4" />
                Customize This Template
              </Button>
            </Card>

            {/* Template Navigation Buttons */}
            <div className="flex gap-3">
              <button
                onClick={prevTemplate}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border bg-card hover:bg-muted transition-colors p-3"
                aria-label="Previous template"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextTemplate}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border bg-card hover:bg-muted transition-colors p-3"
                aria-label="Next template"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
