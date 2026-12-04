import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { History, Download, Eye, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ResumeVersionsModalProps {
  resume: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeVersionsModal({ resume, isOpen, onClose }: ResumeVersionsModalProps) {
  if (!resume) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="w-5 h-5" /> Version History: {resume.title}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {/* We reverse so the newest version is at the top */}
          {[...resume.versions].reverse().map((version: any, index: number) => {
            const isCurrent = index === 0;
            return (
              <div key={version._id || index} className={`flex items-center justify-between p-4 border rounded-xl ${isCurrent ? 'bg-primary/5 border-primary/20' : 'bg-card'}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">Version {version.versionNumber}</h4>
                    {isCurrent && <Badge variant="default" className="text-[10px] h-5">Current</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Uploaded {new Date(version.createdAt || resume.updatedAt).toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 font-mono bg-muted inline-block px-2 py-0.5 rounded">
                    {version.fileName} • {(version.fileSize / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button variant="outline" size="sm" onClick={() => window.open(version.fileUrl, '_blank')}>
                    <Eye className="w-4 h-4 mr-2" /> View
                  </Button>
                  {!isCurrent && (
                    <Button variant="secondary" size="sm">
                      <RotateCcw className="w-4 h-4 mr-2" /> Restore
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
