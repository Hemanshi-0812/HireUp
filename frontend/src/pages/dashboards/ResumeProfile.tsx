import React, { useState, useEffect } from 'react';
import { useResumes, useRenameResume, useResumeAnalysis, useAnalyzeResume } from '@/features/resumes/resumeApi';
import { ResumeUploader } from '@/features/resumes/ResumeUploader';
import { ResumeCard } from '@/features/resumes/ResumeCard';
import { ResumeVersionsModal } from '@/features/resumes/ResumeVersionsModal';
import { ResumeParserModal } from '@/features/resumes/ResumeParserModal';
import { AiRewriteModal } from '@/features/resumes/AiRewriteModal';
import { JobMatchModal } from '@/features/resumes/JobMatchModal';
import { Skeleton } from '@/components/ui/skeleton';
import { FileSearch, Target, Activity, Zap, Loader2, Sparkles, CheckCircle2, AlertTriangle, Maximize2, Download, Briefcase, Wand2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function ResumeProfile() {
  const { data: resumes, isLoading } = useResumes();
  const { mutate: renameResume } = useRenameResume();
  const { mutateAsync: analyzeResume, isPending: isAnalyzing } = useAnalyzeResume();

  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);
  const [versionsResume, setVersionsResume] = useState<any>(null);
  const [parseResumeTarget, setParseResumeTarget] = useState<any>(null);
  const [rewriteResumeId, setRewriteResumeId] = useState<string | null>(null);
  const [jobMatchResumeId, setJobMatchResumeId] = useState<string | null>(null);
  const [renameData, setRenameData] = useState<{ id: string, title: string } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectedResume = resumes?.find((r: any) => r._id === selectedResumeId);
  const { data: analysis, isLoading: isLoadingAnalysis, error: analysisError } = useResumeAnalysis(selectedResumeId);

  useEffect(() => {
    if (resumes && resumes.length > 0 && !selectedResumeId) {
      const defaultResume = resumes.find((r: any) => r.isDefault) || resumes[0];
      setSelectedResumeId(defaultResume._id);
    }
  }, [resumes, selectedResumeId]);

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (renameData) {
      renameResume({ id: renameData.id, title: renameData.title });
      setRenameData(null);
    }
  };

  const handleAnalyze = async () => {
    if (selectedResumeId) {
      await analyzeResume(selectedResumeId);
    }
  };

  const renderAnalysisContent = () => {
    if (isLoadingAnalysis) return <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" /></div>;
    if (analysisError && !analysis) {
      return (
        <div className="p-8 text-center border rounded-xl bg-muted/20">
          <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold">Not Analyzed Yet</h3>
          <p className="text-muted-foreground text-sm mb-4">Run an AI analysis to get ATS scores and heatmap indicators.</p>
          <Button onClick={handleAnalyze} disabled={isAnalyzing}>
            {isAnalyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            Analyze Resume
          </Button>
        </div>
      );
    }
    if (!analysis) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> AI Intelligence Dashboard</h3>
          <Button variant="outline" size="sm" onClick={handleAnalyze} disabled={isAnalyzing}>
            {isAnalyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : 'Re-analyze'}
          </Button>
        </div>
        
        <div className="grid gap-4 md:grid-cols-3">
          {/* ATS Score */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-muted-foreground" /> ATS Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{analysis.atsScore}/100</div>
              <Progress value={analysis.atsScore} className="mt-2 h-2" />
            </CardContent>
          </Card>
          
          {/* Heatmap Health */}
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Activity className="w-4 h-4 text-muted-foreground" /> Section Health Heatmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 h-10 mt-1">
                {Object.entries(analysis.sectionScores || {}).map(([key, val]: [string, any]) => {
                  let bgColor = 'bg-emerald-500';
                  if (val < 80) bgColor = 'bg-yellow-500';
                  if (val < 60) bgColor = 'bg-red-500';
                  return (
                    <div key={key} className="flex-1 flex flex-col group relative">
                      <div className={`w-full h-2 rounded-full ${bgColor}`} />
                      <span className="text-[10px] mt-1 text-muted-foreground uppercase text-center font-medium truncate">{key}</span>
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded pointer-events-none z-10 whitespace-nowrap">
                        {val}/100
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Heatmap Recommendations */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" /> AI Suggestions
              </CardTitle>
              <Button variant="outline" size="sm" onClick={() => setRewriteResumeId(selectedResumeId)}>
                <Wand2 className="w-4 h-4 mr-2" /> Optimize Text
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
              {analysis.heatmapIndicators?.map((ind: any, i: number) => (
                <div key={i} className="flex gap-3 p-3 rounded-lg border bg-muted/10">
                  <div className="mt-0.5 shrink-0">
                    {ind.status === 'strong' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : 
                     ind.status === 'weak' ? <AlertTriangle className="w-5 h-5 text-red-500" /> : 
                     <AlertTriangle className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold capitalize">{ind.section}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-background border">{ind.status.replace('_', ' ')}</span>
                    </div>
                    <p className="text-sm font-medium mt-1">{ind.problem}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{ind.suggestion}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Job Match Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" /> Job Match Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl bg-muted/20 text-center h-[250px]">
                <Target className="w-10 h-10 text-muted-foreground mb-3 opacity-30" />
                <h3 className="font-medium">Compare with a Job</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-4">Select a saved job to see your match percentage and missing skills.</p>
                <Button variant="secondary" onClick={() => setJobMatchResumeId(selectedResumeId)}>
                  Run Job Match
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto h-[calc(100vh-80px)] flex flex-col pt-4">
      <div className="flex items-center justify-between shrink-0 px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Resume Management</h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage versions, parse content, and optimize your resume with AI.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        {/* Left Column: List */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6 overflow-y-auto pr-2 pb-4 scrollbar-thin">
          <div className="bg-card border rounded-2xl p-5 shadow-sm shrink-0 hover:shadow-md transition-shadow">
            <ResumeUploader />
          </div>

          <div className="space-y-3 mt-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-2 flex items-center gap-2">
              <FileSearch className="w-4 h-4" /> Your Uploaded Resumes
            </h3>
            {isLoading ? (
              <>
                <Skeleton className="h-32 rounded-xl" />
                <Skeleton className="h-32 rounded-xl" />
              </>
            ) : !resumes || resumes.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl bg-muted/20 text-center">
                <FileSearch className="w-12 h-12 text-muted-foreground mb-3 opacity-20" />
                <h3 className="font-semibold text-sm">No resumes</h3>
                <p className="text-muted-foreground text-xs mt-1">Upload a resume to begin.</p>
              </div>
            ) : (
              resumes.map((resume: any) => (
                <div key={resume._id} onClick={() => setSelectedResumeId(resume._id)} className={`cursor-pointer transition-all duration-200 ${selectedResumeId === resume._id ? 'ring-2 ring-primary ring-offset-2 ring-offset-background rounded-2xl scale-[1.02] shadow-md' : 'opacity-85 hover:opacity-100 hover:scale-[1.01]'}`}>
                  <ResumeCard 
                    resume={resume} 
                    onPreview={() => {}} // Disabled since preview is inline
                    onVersions={setVersionsResume}
                    onRename={(r) => setRenameData({ id: r._id, title: r.title })}
                    onParse={setParseResumeTarget}
                  />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Preview & Intelligence */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col overflow-y-auto pb-4 gap-6 pr-2 scrollbar-thin">
          {selectedResume ? (
            <>
              {/* AI Intelligence Row (Moved above preview for better visibility) */}
              {renderAnalysisContent()}

              {/* Preview Box */}
              <div className="bg-muted/10 border border-muted rounded-2xl flex flex-col min-h-[700px] shrink-0 overflow-hidden relative group shadow-sm">
                <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm p-1 rounded-lg border shadow-sm">
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => window.open(selectedResume.versions[selectedResume.versions.length - 1].fileUrl, '_blank')}>
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => {
                    const a = document.createElement('a');
                    a.href = selectedResume.versions[selectedResume.versions.length - 1].fileUrl;
                    a.download = selectedResume.title;
                    a.click();
                  }}>
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                <iframe 
                  src={`https://docs.google.com/viewer?url=${encodeURIComponent(selectedResume.versions[selectedResume.versions.length - 1].fileUrl)}&embedded=true`} 
                  className="w-full h-full bg-white"
                  title={selectedResume.title}
                />
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center border rounded-xl bg-muted/10">
              <p className="text-muted-foreground">Select a resume to view</p>
            </div>
          )}
        </div>
      </div>

      <ResumeVersionsModal resume={versionsResume} isOpen={!!versionsResume} onClose={() => setVersionsResume(null)} />
      <ResumeParserModal resume={parseResumeTarget} isOpen={!!parseResumeTarget} onClose={() => setParseResumeTarget(null)} />
      <AiRewriteModal resumeId={rewriteResumeId} isOpen={!!rewriteResumeId} onClose={() => setRewriteResumeId(null)} />
      <JobMatchModal resumeId={jobMatchResumeId} isOpen={!!jobMatchResumeId} onClose={() => setJobMatchResumeId(null)} />

      <Dialog open={!!renameData} onOpenChange={(open) => !open && setRenameData(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Resume</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleRenameSubmit}>
            <div className="py-4">
              <Input 
                value={renameData?.title || ''} 
                onChange={(e) => setRenameData(prev => prev ? { ...prev, title: e.target.value } : null)}
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setRenameData(null)}>Cancel</Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
