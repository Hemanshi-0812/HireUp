import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useMatchJob } from './resumeApi';
import { Sparkles, Loader2, Target, Briefcase, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

interface JobMatchModalProps {
  resumeId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function JobMatchModal({ resumeId, isOpen, onClose }: JobMatchModalProps) {
  const { mutateAsync: matchJob, isPending } = useMatchJob();
  const [jobId, setJobId] = useState('');
  const [matchData, setMatchData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMatch = async () => {
    if (!resumeId || !jobId.trim()) return;
    setError(null);
    setMatchData(null);
    
    try {
      const data = await matchJob({ id: resumeId, jobId });
      setMatchData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to match job. Ensure Job ID is valid.');
    }
  };

  const resetAndClose = () => {
    setMatchData(null);
    setJobId('');
    setError(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && resetAndClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" /> AI Job Match Analyzer
          </DialogTitle>
          <DialogDescription>
            Enter a Job ID to compare your resume against the job description and find missing keywords.
          </DialogDescription>
        </DialogHeader>

        {!matchData ? (
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Job ID</label>
              <Input 
                placeholder="Paste the Job ID here..."
                value={jobId}
                onChange={(e) => setJobId(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">You can find Job IDs in the Jobs section url.</p>
            </div>

            {error && <p className="text-sm text-destructive font-medium">{error}</p>}

            <div className="flex justify-end pt-4">
              <Button onClick={handleMatch} disabled={!jobId.trim() || isPending || !resumeId}>
                {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                {isPending ? 'Analyzing Match...' : 'Analyze Match'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 py-4">
            <div className="flex flex-col items-center justify-center p-6 border rounded-xl bg-muted/10">
              <div className="text-4xl font-bold mb-2 flex items-center gap-2">
                {matchData.matchPercent}% Match
              </div>
              <Progress value={matchData.matchPercent} className="w-64 h-3" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Matched Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {matchData.matchedSkills.map((skill: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-emerald-500/10 text-emerald-600 text-xs rounded-md border border-emerald-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-red-500">
                  <AlertTriangle className="w-4 h-4" /> Missing Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {matchData.missingSkills.map((skill: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-red-500/10 text-red-600 text-xs rounded-md border border-red-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <h4 className="font-semibold flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" /> AI Recommendations
              </h4>
              <ul className="space-y-2">
                {matchData.recommendations.map((rec: string, i: number) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-primary">•</span> {rec}
                  </li>
                ))}
              </ul>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setMatchData(null)}>Check Another Job</Button>
              <Button onClick={resetAndClose}>Close</Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
