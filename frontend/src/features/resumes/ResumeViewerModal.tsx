import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Maximize2, Download } from 'lucide-react';

interface ResumeViewerModalProps {
  resume: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeViewerModal({ resume, isOpen, onClose }: ResumeViewerModalProps) {
  if (!resume) return null;

  const currentVersion = resume.versions[resume.versions.length - 1];

  const handleFullscreen = () => {
    window.open(currentVersion.fileUrl, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
          <div>
            <DialogTitle>{resume.title}</DialogTitle>
            <DialogDescription>Version {resume.versions.length} • Updated {new Date(resume.updatedAt).toLocaleDateString()}</DialogDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleFullscreen}>
              <Maximize2 className="w-4 h-4" />
            </Button>
            <Button variant="default" size="sm" onClick={() => window.open(currentVersion.fileUrl, '_blank')}>
              <Download className="w-4 h-4 mr-2" /> Download
            </Button>
          </div>
        </DialogHeader>
        <div className="flex-1 bg-muted/50 p-4">
          <iframe 
            src={`https://docs.google.com/viewer?url=${encodeURIComponent(currentVersion.fileUrl)}&embedded=true`} 
            className="w-full h-full rounded-md shadow-sm border bg-white"
            title={resume.title}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
