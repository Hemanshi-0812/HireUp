import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useParseResume, useAutoFillProfile } from './resumeApi';
import { Loader2, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';

interface ResumeParserModalProps {
  resume: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeParserModal({ resume, isOpen, onClose }: ResumeParserModalProps) {
  const { mutateAsync: parseResume, isPending: isParsing } = useParseResume();
  const { mutateAsync: autoFillProfile, isPending: isSaving } = useAutoFillProfile();

  const [parsedData, setParsedData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && resume && !parsedData && !isParsing && !error && !success) {
      handleParse();
    }
  }, [isOpen, resume]);

  const handleParse = async () => {
    setError(null);
    try {
      const data = await parseResume(resume._id);
      setParsedData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to parse resume');
    }
  };

  const handleSave = async () => {
    try {
      await autoFillProfile(parsedData);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setParsedData(null);
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to save profile');
    }
  };

  const renderConfidenceBadge = (confidence: number) => {
    let color = 'bg-emerald-500/10 text-emerald-600';
    if (confidence < 80) color = 'bg-yellow-500/10 text-yellow-600';
    if (confidence < 60) color = 'bg-red-500/10 text-red-600';

    return (
      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${color}`}>
        {confidence}%
      </span>
    );
  };

  const handleFieldChange = (field: string, value: string) => {
    setParsedData((prev: any) => ({
      ...prev,
      [field]: { ...prev[field], value }
    }));
  };

  // Prevent closing when clicking outside to avoid losing edited data
  const handleOpenChange = (open: boolean) => {
    if (!open && !isParsing && !isSaving) {
      onClose();
      setParsedData(null);
      setError(null);
      setSuccess(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> AI Resume Parser
          </DialogTitle>
          <DialogDescription>
            Review and edit the extracted information before we auto-fill your profile.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 bg-muted/30">
          {isParsing && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="text-muted-foreground font-medium animate-pulse">Our AI is reading your resume...</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4 text-center">
              <AlertTriangle className="w-12 h-12 text-destructive" />
              <div>
                <p className="font-semibold text-destructive">Parsing Failed</p>
                <p className="text-muted-foreground">{error}</p>
              </div>
              <Button onClick={handleParse}>Try Again</Button>
            </div>
          )}

          {success && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-500" />
              <p className="text-xl font-bold text-emerald-600">Profile Updated!</p>
            </div>
          )}

          {parsedData && !isParsing && !success && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div className="space-y-4 col-span-1 md:col-span-2">
                <h3 className="font-semibold border-b pb-2">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="flex justify-between items-center">
                      Full Name {renderConfidenceBadge(parsedData.name?.confidence || 0)}
                    </Label>
                    <Input value={parsedData.name?.value || ''} onChange={(e) => handleFieldChange('name', e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="flex justify-between items-center">
                      Email {renderConfidenceBadge(parsedData.email?.confidence || 0)}
                    </Label>
                    <Input value={parsedData.email?.value || ''} onChange={(e) => handleFieldChange('email', e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="flex justify-between items-center">
                      Phone {renderConfidenceBadge(parsedData.phone?.confidence || 0)}
                    </Label>
                    <Input value={parsedData.phone?.value || ''} onChange={(e) => handleFieldChange('phone', e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="flex justify-between items-center">
                      LinkedIn {renderConfidenceBadge(parsedData.linkedIn?.confidence || 0)}
                    </Label>
                    <Input value={parsedData.linkedIn?.value || ''} onChange={(e) => handleFieldChange('linkedIn', e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Arrays like Experience could be editable, but for simplicity we render them as raw JSON or basic lists in this MVP */}
              <div className="space-y-4">
                <h3 className="font-semibold border-b pb-2 flex justify-between">
                  Experience {parsedData.experience?.[0] ? renderConfidenceBadge(parsedData.experience[0].confidence || 0) : ''}
                </h3>
                {parsedData.experience?.map((exp: any, i: number) => (
                  <div key={i} className="bg-background border p-3 rounded-lg text-sm">
                    <p className="font-semibold">{exp.role} @ {exp.company}</p>
                    <p className="text-muted-foreground">{exp.duration}</p>
                    <p className="mt-2 line-clamp-2">{exp.description}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold border-b pb-2 flex justify-between">
                  Education {parsedData.education?.[0] ? renderConfidenceBadge(parsedData.education[0].confidence || 0) : ''}
                </h3>
                {parsedData.education?.map((edu: any, i: number) => (
                  <div key={i} className="bg-background border p-3 rounded-lg text-sm">
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-muted-foreground">{edu.institution} ({edu.year})</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 md:col-span-2">
                <h3 className="font-semibold border-b pb-2 flex justify-between">
                  Skills {parsedData.skills ? renderConfidenceBadge(parsedData.skills.confidence || 0) : ''}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {parsedData.skills?.value?.map((skill: string, i: number) => (
                    <span key={i} className="bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">{skill}</span>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

        {parsedData && !isParsing && !success && (
          <DialogFooter className="p-4 border-t bg-background">
            <Button variant="ghost" onClick={onClose} disabled={isSaving}>Cancel</Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Confirm & Auto-Fill Profile
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
