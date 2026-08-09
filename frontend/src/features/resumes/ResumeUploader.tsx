import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUploadResume } from './resumeApi';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

export function ResumeUploader() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const { mutateAsync: uploadResume } = useUploadResume();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10MB limit.");
      return false;
    }
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      setError("Only PDF, DOC, and DOCX files are allowed.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        startUpload(selectedFile);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        startUpload(selectedFile);
      }
    }
  };

  const startUpload = async (fileToUpload: File) => {
    setStatus('uploading');
    setProgress(0);
    try {
      await uploadResume({
        file: fileToUpload,
        onProgress: (p) => setProgress(p)
      });
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFile(null);
        setProgress(0);
      }, 3000);
    } catch (err: any) {
      setStatus('error');
      setError(err.message || "An error occurred during upload.");
    }
  };

  const cancelUpload = () => {
    // Note: XMLHttpRequest cancellation logic would go here, 
    // but for simplicity in UI state we just reset
    setStatus('idle');
    setFile(null);
    setProgress(0);
    setError(null);
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              dragActive ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-accent/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
            />
            <div className="flex flex-col items-center justify-center space-y-4 cursor-pointer" onClick={onButtonClick}>
              <div className="p-4 bg-primary/10 rounded-full">
                <UploadCloud className="w-10 h-10 text-primary" />
              </div>
              <div>
                <p className="text-lg font-semibold">Drag & drop your resume here</p>
                <p className="text-sm text-muted-foreground mt-1">or click to browse files</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4">
                <span>PDF, DOC, DOCX</span>
                <span>•</span>
                <span>Max 10MB</span>
              </div>
            </div>
            {error && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <span className="flex items-center text-sm text-destructive bg-destructive/10 px-3 py-1 rounded-full">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {error}
                </span>
              </div>
            )}
          </motion.div>
        )}

        {status === 'uploading' && file && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border rounded-xl p-6 bg-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={cancelUpload}>
                <X className="w-5 h-5 text-muted-foreground hover:text-destructive" />
              </Button>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Uploading...</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </motion.div>
        )}

        {status === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-emerald-500/20 bg-emerald-500/5 rounded-xl p-8 text-center flex flex-col items-center"
          >
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
            </motion.div>
            <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">Upload Complete!</h3>
            <p className="text-sm text-emerald-600/80 dark:text-emerald-400/80 mt-2">Your resume has been securely stored.</p>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-destructive/20 bg-destructive/5 rounded-xl p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-destructive/10 rounded-full">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="font-semibold text-destructive">Upload Failed</p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => file && startUpload(file)}>
              Retry
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
