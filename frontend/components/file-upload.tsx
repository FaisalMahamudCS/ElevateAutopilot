'use client';

import React from "react"

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FileUp, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function FileUploadSection() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateFile = (file: File): boolean => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (file.size > maxSize) {
      setError('File size must be less than 5MB');
      return false;
    }
    
    if (!allowedTypes.includes(file.type)) {
      setError('Please upload a PDF or DOCX file');
      return false;
    }
    
    setError(null);
    return true;
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      setFile(null);
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }, 5000);
    } catch (err) {
      setError('Failed to upload file. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="upload" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get Started Now
          </h2>
          <p className="text-lg text-muted-foreground">
            Upload your resume and we'll generate an enhanced version instantly
          </p>
        </div>

        <Card className="border-2 border-dashed border-primary/30 bg-card p-8 sm:p-12">
          {!success ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleFileDrop}
              className={`transition-colors duration-200 ${
                isDragging ? 'bg-primary/5' : ''
              }`}
            >
              {!file ? (
                <div className="flex flex-col items-center justify-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-4">
                    <FileUp className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="mb-2 font-semibold text-foreground">
                      Drag and drop your resume here
                    </p>
                    <p className="mb-4 text-muted-foreground">
                      or click to browse
                    </p>
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-sm font-medium text-primary hover:text-primary/80 transition"
                  >
                    Select File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileInput}
                    className="hidden"
                    aria-label="Upload resume"
                  />
                  <p className="mt-4 text-xs text-muted-foreground">
                    PDF or DOCX • Max 5MB
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-4">
                    <FileUp className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleUpload}
                      disabled={isLoading}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Generate Documents'
                      )}
                    </Button>
                    <Button
                      onClick={() => {
                        setFile(null);
                        if (fileInputRef.current) {
                          fileInputRef.current.value = '';
                        }
                      }}
                      disabled={isLoading}
                      variant="outline"
                      className="border-border hover:bg-muted"
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-6 flex items-center gap-3 rounded-lg bg-destructive/10 p-4 text-destructive">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <div className="rounded-lg bg-green-100 dark:bg-green-900/30 p-4">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-center">
                <p className="mb-2 font-semibold text-foreground">
                  Success! Your documents are ready
                </p>
                <p className="text-muted-foreground">
                  Check your email for download links
                </p>
              </div>
              <Button
                onClick={() => {
                  setSuccess(false);
                  setFile(null);
                  if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                  }
                }}
                className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Upload Another Resume
              </Button>
            </div>
          )}
        </Card>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          By uploading, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </section>
  );
}
