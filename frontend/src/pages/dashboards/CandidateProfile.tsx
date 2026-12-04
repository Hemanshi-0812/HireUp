import React, { useEffect, useState } from 'react';
import { useProfileQuery, useUpdateProfile, useResumesQuery, useUploadResume } from '@/features/profile/profileApi';
import { useDeleteResume } from '@/features/resumes/resumeApi';
import { ResumeViewerModal } from '@/features/resumes/ResumeViewerModal';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2, Save, User, MapPin, Link as LinkIcon, Code, UploadCloud, FileText, Eye, Download, Trash2 } from 'lucide-react';

export default function CandidateProfile() {
  const { data: profile, isLoading } = useProfileQuery();
  const { mutateAsync: saveProfile, isPending } = useUpdateProfile();
  const { data: resumes = [] } = useResumesQuery();
  const { mutateAsync: uploadResume, isPending: isUploading } = useUploadResume();
  const { mutateAsync: deleteResume } = useDeleteResume();

  const [form, setForm] = useState({
    name: '',
    bio: '',
    location: '',
    phone: '',
    github: '',
    linkedin: '',
    portfolio: '',
    skills: '',
    desiredRoles: '',
    preferredLocations: '',
    expectedSalary: '',
  });
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedResume, setSelectedResume] = useState<any>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setForm({
      name: profile.name || '',
      bio: profile.bio || '',
      location: profile.location || '',
      phone: profile.phone || '',
      github: profile.github || '',
      linkedin: profile.linkedin || '',
      portfolio: profile.portfolio || '',
      skills: profile.skills?.join(', ') || '',
      desiredRoles: profile.careerPreferences?.desiredRoles?.join(', ') || '',
      preferredLocations: profile.careerPreferences?.preferredLocations?.join(', ') || '',
      expectedSalary: profile.careerPreferences?.expectedSalary || '',
    });
  }, [profile]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    try {
      await saveProfile({
        name: form.name,
        bio: form.bio,
        location: form.location,
        phone: form.phone,
        github: form.github,
        linkedin: form.linkedin,
        portfolio: form.portfolio,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        careerPreferences: {
          desiredRoles: form.desiredRoles.split(',').map((s) => s.trim()).filter(Boolean),
          preferredLocations: form.preferredLocations.split(',').map((s) => s.trim()).filter(Boolean),
          expectedSalary: form.expectedSalary,
        },
      });
      setMessage('Profile updated successfully. Your completion score has been refreshed.');
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
    }
  };
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMessage(null);
    setError(null);

    try {
      await uploadResume(file);
      setMessage('Resume uploaded successfully.');
      if (e.target) {
        e.target.value = ''; // Reset file input
      }
    } catch (err: any) {
      setError(err.message || 'Failed to upload resume');
    }
  };

  const handleDeleteResume = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this resume?")) {
      try {
        await deleteResume(id);
        setMessage('Resume deleted successfully.');
      } catch (err: any) {
        setError(err.message || 'Failed to delete resume');
      }
    }
  };
  if (isLoading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  const completionScore = profile?.profileCompletionScore ?? 0;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground mt-1">
          Keep your profile up to date to improve job matches and dashboard scores.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Profile Completion
          </CardTitle>
          <CardDescription>Live score based on the information you have filled in.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold">{completionScore}%</span>
            <span className="text-sm text-muted-foreground">Updates instantly when you save</span>
          </div>
          <Progress value={completionScore} className="h-2" />
        </CardContent>
      </Card>

      {message && (
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-emerald-700 dark:text-emerald-400">
          {message}
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-destructive">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={form.location} onChange={(e) => handleChange('location', e.target.value)} placeholder="City, Country" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={4} value={form.bio} onChange={(e) => handleChange('bio', e.target.value)} placeholder="Write a short professional summary..." />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LinkIcon className="w-5 h-5" /> Social Links
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="github">GitHub</Label>
              <Input id="github" value={form.github} onChange={(e) => handleChange('github', e.target.value)} placeholder="https://github.com/username" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input id="linkedin" value={form.linkedin} onChange={(e) => handleChange('linkedin', e.target.value)} placeholder="https://linkedin.com/in/username" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="portfolio">Portfolio</Label>
              <Input id="portfolio" value={form.portfolio} onChange={(e) => handleChange('portfolio', e.target.value)} placeholder="https://yourportfolio.com" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" /> Skills & Career Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="skills">Skills (comma separated)</Label>
              <Input id="skills" value={form.skills} onChange={(e) => handleChange('skills', e.target.value)} placeholder="React, Node.js, Python" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desiredRoles">Desired Roles</Label>
              <Input id="desiredRoles" value={form.desiredRoles} onChange={(e) => handleChange('desiredRoles', e.target.value)} placeholder="Frontend Engineer, Full Stack Developer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferredLocations">Preferred Locations</Label>
              <Input id="preferredLocations" value={form.preferredLocations} onChange={(e) => handleChange('preferredLocations', e.target.value)} placeholder="Remote, Bangalore" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expectedSalary">Expected Salary</Label>
              <Input id="expectedSalary" value={form.expectedSalary} onChange={(e) => handleChange('expectedSalary', e.target.value)} placeholder="e.g. ₹12 LPA" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" /> Resumes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-2">
              {resumes.length > 0 ? (
                resumes.map((resume: any) => (
                  <div key={resume._id} className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="font-medium">{resume.title}</span>
                    </div>
                    {resume.versions?.[0]?.fileUrl && (
                      <div className="flex items-center gap-3">
                        <button onClick={() => { setSelectedResume(resume); setIsViewerOpen(true); }} type="button" title="View" className="text-primary hover:text-primary/80 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <a href={resume.versions[0].fileUrl} download title="Download" className="text-primary hover:text-primary/80 transition-colors">
                          <Download className="w-4 h-4" />
                        </a>
                        <button onClick={() => handleDeleteResume(resume._id)} type="button" title="Delete" className="text-destructive hover:text-destructive/80 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No resumes uploaded yet.</p>
              )}
            </div>

            <div className="mt-4">
              <Label htmlFor="resume-upload" className="cursor-pointer">
                <div className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {isUploading ? (
                      <Loader2 className="w-8 h-8 text-muted-foreground animate-spin mb-2" />
                    ) : (
                      <UploadCloud className="w-8 h-8 text-muted-foreground mb-2" />
                    )}
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">PDF, DOCX up to 5MB</p>
                  </div>
                  <Input 
                    id="resume-upload" 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.doc,.docx" 
                    onChange={handleFileUpload}
                    disabled={isUploading}
                  />
                </div>
              </Label>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending}>
            {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Profile
          </Button>
        </div>
      </form>

      <ResumeViewerModal 
        resume={selectedResume} 
        isOpen={isViewerOpen} 
        onClose={() => setIsViewerOpen(false)} 
      />
    </div>
  );
}
