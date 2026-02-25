'use client';

import React from "react"

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  FileUp,
  Sparkles,
  AlertCircle,
  Check,
  Loader,
  Eye,
  FileText,
  Brain,
} from 'lucide-react';

interface ExtractionResult {
  success: boolean;
  analysis?: string;
  error?: string;
  details?: string;
}

interface PreviewData {
  fileName: string;
  fileSize: number;
  uploadedAt: Date;
  extractedText?: string;
  analysis?: string;
}

export default function AIResumeAnalyzer() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [processingStage, setProcessingStage] = useState<
    'uploading' | 'extracting' | 'analyzing' | 'generating' | 'complete'
  >('uploading');

  const stages = [
    { id: 'uploading', label: 'Uploading', icon: FileUp },
    { id: 'extracting', label: 'Extracting Content', icon: FileText },
    { id: 'analyzing', label: 'Analyzing', icon: Brain },
    { id: 'generating', label: 'Generating Output', icon: Sparkles },
    { id: 'complete', label: 'Complete', icon: Check },
  ];

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = async (selectedFile: File) => {
    // Validate file
    const validTypes = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(selectedFile.type)) {
      setError('Invalid file type. Please upload PDF, DOCX, DOC, or TXT files only.');
      return;
    }

    if (selectedFile.size > maxSize) {
      setError('File size exceeds 5MB limit.');
      return;
    }

    setFile(selectedFile);
    setError(null);
    setShowPreview(false);
    await analyzeResume(selectedFile);
  };

  const analyzeResume = async (selectedFile: File) => {
    setIsProcessing(true);
    setProcessingStage('uploading');

    try {
      // Simulate file reading and processing stages
      const fileText = await readFileAsText(selectedFile);

      setProcessingStage('extracting');
      await new Promise((resolve) => setTimeout(resolve, 800));

      setProcessingStage('analyzing');
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setProcessingStage('generating');

      // Send to AI API
      const response = await fetch('/api/extract-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: fileText }),
      });

      if (!response.ok) {
        throw new Error('Failed to process resume');
      }

      const data: ExtractionResult = await response.json();
      setResult(data);
      setProcessingStage('complete');

      // Set preview data
      setPreviewData({
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        uploadedAt: new Date(),
        extractedText: fileText,
        analysis: data.analysis,
      });

      // Auto-show preview after a short delay
      setTimeout(() => setShowPreview(true), 500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred during processing'
      );
      setProcessingStage('uploading');
    } finally {
      setIsProcessing(false);
    }
  };

  const readFileAsText = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve((e.target?.result as string) || '');
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const resetForm = () => {
    setFile(null);
    setResult(null);
    setError(null);
    setShowPreview(false);
    setPreviewData(null);
    setProcessingStage('uploading');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const currentStageIndex = stages.findIndex((s) => s.id === processingStage);

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        className={`relative rounded-xl border-2 border-dashed transition-all duration-300 p-12 text-center cursor-pointer ${
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        } ${isProcessing ? 'opacity-60 pointer-events-none' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          accept=".pdf,.docx,.doc,.txt"
          className="hidden"
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center justify-center gap-4">
          {!isProcessing ? (
            <>
              <div className="rounded-full bg-primary/10 p-4 animate-in fade-in">
                <FileUp className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">
                  Drop your resume here
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  or click to browse (PDF, DOCX, DOC, TXT up to 5MB)
                </p>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Loader className="h-8 w-8 text-primary animate-spin" />
              <div>
                <p className="text-lg font-semibold text-foreground">
                  Processing your resume...
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  AI is analyzing your document
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Processing Stages */}
      {isProcessing && (
        <div className="bg-card rounded-lg border border-border p-6 animate-in slide-in-from-bottom-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Processing Stages
          </h3>
          <div className="space-y-3">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === currentStageIndex;
              const isComplete = idx < currentStageIndex;

              return (
                <div
                  key={stage.id}
                  className={`flex items-center gap-3 transition-all duration-300 ${
                    isActive
                      ? 'opacity-100'
                      : isComplete
                        ? 'opacity-70'
                        : 'opacity-40'
                  }`}
                >
                  <div
                    className={`flex-shrink-0 rounded-full p-1 ${
                      isComplete
                        ? 'bg-green-100 text-green-600'
                        : isActive
                          ? 'bg-primary/20 text-primary'
                          : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {isComplete ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Icon
                        className={`h-4 w-4 ${isActive ? 'animate-pulse' : ''}`}
                      />
                    )}
                  </div>
                  <span className="text-sm font-medium">{stage.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex gap-3 animate-in slide-in-from-top-2">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-600 dark:text-red-400">
              Error
            </p>
            <p className="text-sm text-red-600 dark:text-red-300 mt-1">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Result and Actions */}
      {result && !isProcessing && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
            <Check className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-600 dark:text-green-400">
                Resume Analyzed Successfully!
              </p>
              <p className="text-sm text-green-600 dark:text-green-300 mt-1">
                Your resume has been processed by AI. View the detailed analysis
                and generated content.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => setShowPreview(true)}
              className="gap-2 flex-1 bg-primary hover:bg-primary/90"
            >
              <Eye className="h-4 w-4" />
              View Analysis
            </Button>
            <Button
              onClick={resetForm}
              variant="outline"
              className="flex-1 border-border bg-transparent"
            >
              Upload Another
            </Button>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && previewData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom-8">
            <div className="sticky top-0 bg-card border-b border-border p-4 sm:p-6 flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Resume Analysis
              </h2>
              <button
                onClick={() => setShowPreview(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              {/* File Info */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-2">
                  File Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">File Name</p>
                    <p className="font-medium text-foreground truncate">
                      {previewData.fileName}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">File Size</p>
                    <p className="font-medium text-foreground">
                      {(previewData.fileSize / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Uploaded At</p>
                    <p className="font-medium text-foreground">
                      {previewData.uploadedAt.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Analysis */}
              {previewData.analysis && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    AI Analysis & Insights
                  </h3>
                  <div className="prose prose-sm dark:prose-invert max-w-none text-foreground whitespace-pre-wrap text-sm leading-relaxed">
                    {previewData.analysis}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  onClick={() => setShowPreview(false)}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Generate Documents
                </Button>
                <Button
                  onClick={resetForm}
                  variant="outline"
                  className="flex-1 border-border bg-transparent"
                >
                  Upload New Resume
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
