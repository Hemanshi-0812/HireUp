import React, { useState } from 'react';
import { useExtractSkills, useCompareSkills, useExtractedSkills } from '@/features/skills/skillApi';
import { useResumes } from '@/features/resumes/resumeApi';
import { SkillRadarChart } from '@/features/skills/SkillRadarChart';
import { SkillGraph } from '@/features/skills/SkillGraph';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Zap, Target, TrendingUp, Sparkles, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SkillAnalytics() {
  const { data: resumes } = useResumes();
  
  const [selectedResumeId, setSelectedResumeId] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [comparisonResult, setComparisonResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: extractionData, isLoading: isSkillsLoading } = useExtractedSkills(selectedResumeId);
  const detailedSkills = extractionData?.skills || [];
  
  const { mutateAsync: extractSkills, isPending: isExtracting } = useExtractSkills();
  const { mutateAsync: compareSkills, isPending: isComparing } = useCompareSkills();

  const handleExtract = async () => {
    if (!selectedResumeId) {
      setError("Please select a resume first");
      return;
    }
    setError(null);
    try {
      await extractSkills({ resumeId: selectedResumeId });
    } catch (err: any) {
      setError(err.message || 'Failed to extract skills');
    }
  };

  const handleCompare = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description");
      return;
    }
    if (!selectedResumeId) {
      setError("Please select a resume and extract skills first");
      return;
    }
    setError(null);
    try {
      const result = await compareSkills({ resumeId: selectedResumeId, jobDescription });
      setComparisonResult(result);
    } catch (err: any) {
      setError(err.message || 'Failed to compare skills');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Skill Analytics</h1>
        <p className="text-muted-foreground mt-1">Deeply analyze your skillset, visualize your market value, and find your skill gaps.</p>
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg border border-destructive/20 font-medium">
          {error}
        </div>
      )}

      {/* Extraction Section */}
      <Card className="bg-gradient-to-r from-primary/10 via-background to-background border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-primary" /> Deep AI Skill Extraction
          </CardTitle>
          <CardDescription>
            Let our AI read your resume and extract a hyper-detailed graph of your skills, including market demand and experience levels.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <Select value={selectedResumeId} onValueChange={(val: any) => setSelectedResumeId(val)}>
            <SelectTrigger className="w-full sm:w-[300px] bg-background">
              <SelectValue placeholder="Select a Resume">
                {selectedResumeId && resumes ? (resumes.find((r: any) => r._id === selectedResumeId)?.title || `Resume ${selectedResumeId.substring(0, 4)}`) : "Select a Resume"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {resumes?.map((r: any) => (
                <SelectItem key={r._id} value={r._id}>{r.title || `Resume ${r._id.substring(0, 4)}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleExtract} disabled={isExtracting || !selectedResumeId} className="w-full sm:w-auto">
            {isExtracting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {isExtracting ? 'Extracting...' : 'Extract Detailed Skills'}
          </Button>
        </CardContent>
      </Card>

      {/* Visualizations */}
      {detailedSkills.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkillRadarChart detailedSkills={detailedSkills} />
          <SkillGraph detailedSkills={detailedSkills} />
          
          {/* Skill List Breakdown */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Extracted Skills Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {detailedSkills.map((skill: any, i: number) => (
                  <div key={i} className="flex flex-col p-4 border rounded-xl bg-card hover:border-primary/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-lg">{skill.name}</span>
                      <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                        {skill.confidence}% Conf
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground mt-2">
                      <p>Category: <span className="font-medium text-foreground">{skill.category}</span></p>
                      <p>Experience: <span className="font-medium text-foreground">{skill.experience_level}</span></p>
                      <p>Market Demand: <span className="font-medium text-emerald-500">{skill.market_demand ?? 'Not available'}</span></p>
                      <p className="text-xs mt-2 border-t pt-2 opacity-70 flex flex-wrap gap-1">
                        Sources: {skill.evidence?.slice(0, 2).map((e: string, idx: number) => `"${e}"`).join(', ')}{skill.evidence?.length > 2 ? '...' : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Comparison Engine */}
      {detailedSkills.length > 0 && (
        <Card className="border-t-4 border-t-primary shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" /> Job Gap Analysis
            </CardTitle>
            <CardDescription>
              Paste a Job Description below to see exactly what skills you are missing and prioritize your learning.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="Paste Job Description here..." 
              className="min-h-[150px]"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <Button onClick={handleCompare} disabled={isComparing || !jobDescription} className="w-full sm:w-auto">
              {isComparing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <TrendingUp className="w-4 h-4 mr-2" />}
              {isComparing ? 'Analyzing Gap...' : 'Analyze Skill Gap'}
            </Button>

            {comparisonResult && (
              <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center bg-primary text-primary-foreground w-24 h-24 rounded-full shadow-lg">
                    <span className="text-3xl font-bold">{comparisonResult.jobMatchPercent}%</span>
                    <span className="text-xs uppercase tracking-wider">Match</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Analysis Complete</h3>
                    <p className="text-muted-foreground">Here is what you need to focus on to get this job.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Missing Skills */}
                  <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
                    <h4 className="font-semibold text-destructive flex items-center gap-2 mb-4">
                      <Zap className="w-4 h-4" /> Missing Skills & Priority
                    </h4>
                    <div className="space-y-3">
                      {comparisonResult.missingSkills?.map((ms: any, i: number) => (
                        <div key={i} className="flex items-center justify-between bg-background p-3 rounded-lg border shadow-sm">
                          <div>
                            <p className="font-semibold">{ms.name}</p>
                            <p className="text-xs text-muted-foreground">{ms.reason}</p>
                          </div>
                          <Badge variant={ms.priority === 'High' ? 'destructive' : 'secondary'}>
                            {ms.priority} Priority
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strong Matches */}
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
                    <h4 className="font-semibold text-emerald-600 flex items-center gap-2 mb-4">
                      <Sparkles className="w-4 h-4" /> Strong Matches
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {comparisonResult.matchedSkills?.map((match: any, i: number) => (
                        <Badge key={i} className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200 text-sm py-1">
                          {match.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recommended Changes */}
                {comparisonResult.recommendedChanges?.length > 0 && (
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                    <h4 className="font-semibold text-primary flex items-center gap-2 mb-4">
                      <Target className="w-4 h-4" /> Recommended Resume Changes
                    </h4>
                    <ul className="space-y-2 list-disc list-inside text-sm">
                      {comparisonResult.recommendedChanges.map((change: string, i: number) => (
                        <li key={i} className="text-muted-foreground">{change}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

    </div>
  );
}
