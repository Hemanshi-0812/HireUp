import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useImproveResume } from './resumeApi';
import { Sparkles, Loader2, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AiRewriteModalProps {
  resumeId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AiRewriteModal({ resumeId, isOpen, onClose }: AiRewriteModalProps) {
  const { mutateAsync: improveResume, isPending } = useImproveResume();
  const [section, setSection] = useState('Experience');
  const [currentText, setCurrentText] = useState('');
  const [improvedText, setImprovedText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleImprove = async () => {
    if (!resumeId || !currentText.trim()) return;
    setError(null);
    setImprovedText('');
    
    try {
      const data = await improveResume({ id: resumeId, data: { section, currentText } });
      setImprovedText(data.improvedText);
    } catch (err: any) {
      setError(err.message || 'Failed to generate improvement.');
    }
  };

  const resetAndClose = () => {
    setImprovedText('');
    setCurrentText('');
    setError(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && resetAndClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> AI Resume Optimizer
          </DialogTitle>
          <DialogDescription>
            Paste a bullet point or paragraph from your resume below. Our AI will optimize it for ATS systems and impact.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex gap-2">
            {['Summary', 'Experience', 'Projects', 'Skills'].map(s => (
              <Badge 
                key={s} 
                variant={section === s ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSection(s)}
              >
                {s}
              </Badge>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Original Text</label>
            <Textarea 
              placeholder="e.g. Led a team of 5 to build a web app."
              rows={4}
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
            />
          </div>

          {error && <p className="text-sm text-destructive font-medium">{error}</p>}

          <div className="flex justify-end">
            <Button onClick={handleImprove} disabled={!currentText.trim() || isPending || !resumeId}>
              {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Wand2 className="w-4 h-4 mr-2" />}
              {isPending ? 'Optimizing...' : 'Optimize with AI'}
            </Button>
          </div>

          {improvedText && (
            <div className="space-y-2 pt-4 border-t mt-4">
              <label className="text-sm font-medium flex items-center gap-2 text-emerald-600">
                <Sparkles className="w-4 h-4" /> AI Suggestion
              </label>
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg whitespace-pre-wrap text-sm">
                {improvedText}
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Copy this text and update your resume file, then re-upload a new version.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={resetAndClose}>Close</Button>
          {improvedText && (
            <Button onClick={() => navigator.clipboard.writeText(improvedText)}>
              Copy to Clipboard
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
