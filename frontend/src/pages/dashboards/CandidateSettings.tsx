import React, { useEffect, useState } from 'react';
import { useProfileQuery } from '@/features/profile/profileApi';
import { useUpdateSettings } from '@/features/settings/settingsApi';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Save, Shield, User, Briefcase, Lock, Bell, Download, Trash2 } from 'lucide-react';

export default function CandidateSettings() {
  const { data: profile, isLoading } = useProfileQuery();
  const { mutateAsync: saveSettings, isPending } = useUpdateSettings();

  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Forms states
  const [accountForm, setAccountForm] = useState({ email: '', phone: '', currentPassword: '', newPassword: '', confirmPassword: '', isTwoFactorEnabled: false });
  const [profileForm, setProfileForm] = useState({ name: '', bio: '', location: '', github: '', linkedin: '', portfolio: '', skills: '' });
  const [jobForm, setJobForm] = useState({ openToWork: false, openToWorkVisibility: 'All recruiters', desiredRoles: '', jobTypes: '', expectedSalary: '', availability: 'Immediate' });
  const [privacyForm, setPrivacyForm] = useState({ profileVisibility: 'Public', resumeDownloadPermission: 'Anyone who views profile', hideSalaryExpectations: false, hideCurrentEmployer: false });
  const [notificationForm, setNotificationForm] = useState({
    jobRecommendations: { email: true, push: true, sms: false },
    applicationUpdates: { email: true, push: true, sms: false },
    recruiterMessages: { email: true, push: true, sms: false },
    digestFrequency: 'Instant'
  });

  useEffect(() => {
    if (!profile) return;
    setAccountForm({
      email: profile.email || '',
      phone: profile.phone || '',
      currentPassword: '', newPassword: '', confirmPassword: '',
      isTwoFactorEnabled: profile.isTwoFactorEnabled || false,
    });
    setProfileForm({
      name: profile.name || '',
      bio: profile.bio || '',
      location: profile.location || '',
      github: profile.github || '',
      linkedin: profile.linkedin || '',
      portfolio: profile.portfolio || '',
      skills: profile.skills?.join(', ') || '',
    });
    setJobForm({
      openToWork: profile.careerPreferences?.openToWork || false,
      openToWorkVisibility: profile.careerPreferences?.openToWorkVisibility || 'All recruiters',
      desiredRoles: profile.careerPreferences?.desiredRoles?.join(', ') || '',
      jobTypes: profile.careerPreferences?.jobTypes?.join(', ') || '',
      expectedSalary: profile.careerPreferences?.expectedSalary || '',
      availability: profile.careerPreferences?.availability || 'Immediate',
    });
    setPrivacyForm({
      profileVisibility: profile.privacySettings?.profileVisibility || 'Public',
      resumeDownloadPermission: profile.privacySettings?.resumeDownloadPermission || 'Anyone who views profile',
      hideSalaryExpectations: profile.privacySettings?.hideSalaryExpectations || false,
      hideCurrentEmployer: profile.privacySettings?.hideCurrentEmployer || false,
    });
    if (profile.notificationPreferences) {
      setNotificationForm({
        ...notificationForm,
        ...profile.notificationPreferences
      });
    }
  }, [profile]);

  const handleSave = async (section: string, data: any) => {
    setMessage(null);
    try {
      await saveSettings({ section, data });
      setMessage({ type: 'success', text: `${section.charAt(0).toUpperCase() + section.slice(1)} settings saved successfully.` });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || `Failed to save ${section} settings.` });
    }
  };

  if (isLoading) {
    return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account settings and preferences.</p>
      </div>

      {message && (
        <div className={`p-4 rounded-lg border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-destructive/10 border-destructive/20 text-destructive'}`}>
          {message.text}
        </div>
      )}

      <Tabs defaultValue="account" orientation="vertical" className="flex flex-col md:flex-row items-start gap-6 w-full">
        <TabsList className="flex flex-row md:flex-col justify-start h-auto bg-transparent gap-2 w-full md:w-64 shrink-0 overflow-x-auto">
          <TabsTrigger value="account" className="justify-start data-[state=active]:bg-muted"><Shield className="w-4 h-4 mr-2 shrink-0" /> Account & Security</TabsTrigger>
          <TabsTrigger value="profile" className="justify-start data-[state=active]:bg-muted"><User className="w-4 h-4 mr-2 shrink-0" /> Profile</TabsTrigger>
          <TabsTrigger value="jobs" className="justify-start data-[state=active]:bg-muted"><Briefcase className="w-4 h-4 mr-2 shrink-0" /> Job Preferences</TabsTrigger>
          <TabsTrigger value="privacy" className="justify-start data-[state=active]:bg-muted"><Lock className="w-4 h-4 mr-2 shrink-0" /> Privacy Controls</TabsTrigger>
          <TabsTrigger value="notifications" className="justify-start data-[state=active]:bg-muted"><Bell className="w-4 h-4 mr-2 shrink-0" /> Notifications</TabsTrigger>
        </TabsList>

        <div className="flex-1 w-full max-w-full">
          {/* ACCOUNT & SECURITY */}
          <TabsContent value="account" className="mt-0 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your login email and phone number.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input value={accountForm.email} onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input value={accountForm.phone} onChange={(e) => setAccountForm({ ...accountForm, phone: e.target.value })} />
                </div>
                <Button onClick={() => handleSave('account', { email: accountForm.email, phone: accountForm.phone })} disabled={isPending}>
                  {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} Save Account Info
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Current Password</Label>
                  <Input type="password" value={accountForm.currentPassword} onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input type="password" value={accountForm.newPassword} onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })} />
                </div>
                <Button onClick={() => handleSave('account', { currentPassword: accountForm.currentPassword, newPassword: accountForm.newPassword })} disabled={isPending}>
                  Save Password
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Deactivating your account will hide your profile. Deleting it will permanently remove all data.</p>
                <div className="flex gap-4">
                  <Button variant="outline">Deactivate Account</Button>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PROFILE */}
          <TabsContent value="profile" className="mt-0 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Bio / Summary</Label>
                  <Textarea value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Skills (comma separated)</Label>
                  <Input value={profileForm.skills} onChange={(e) => setProfileForm({ ...profileForm, skills: e.target.value })} />
                </div>
                <Button onClick={() => handleSave('profile', { ...profileForm, skills: profileForm.skills.split(',').map(s => s.trim()).filter(Boolean) })} disabled={isPending}>
                  {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} Save Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* JOB PREFERENCES */}
          <TabsContent value="jobs" className="mt-0 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Job Search Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="openToWork" checked={jobForm.openToWork} onCheckedChange={(checked) => setJobForm({ ...jobForm, openToWork: !!checked })} />
                  <Label htmlFor="openToWork">I am open to work</Label>
                </div>
                {jobForm.openToWork && (
                  <div className="space-y-2 mt-4 pl-6 border-l-2 border-primary/20">
                    <Label>Visibility</Label>
                    <Select value={jobForm.openToWorkVisibility} onValueChange={(val) => setJobForm({ ...jobForm, openToWorkVisibility: val })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All recruiters">All recruiters</SelectItem>
                        <SelectItem value="Only companies I apply to">Only companies I apply to</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label>Desired Roles (comma separated)</Label>
                  <Input value={jobForm.desiredRoles} onChange={(e) => setJobForm({ ...jobForm, desiredRoles: e.target.value })} />
                </div>
                
                <div className="space-y-2">
                  <Label>Expected Salary</Label>
                  <Input value={jobForm.expectedSalary} onChange={(e) => setJobForm({ ...jobForm, expectedSalary: e.target.value })} placeholder="e.g. $100k - $120k" />
                </div>

                <div className="space-y-2">
                  <Label>Availability</Label>
                  <Select value={jobForm.availability} onValueChange={(val) => setJobForm({ ...jobForm, availability: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Immediate">Immediate</SelectItem>
                      <SelectItem value="15 days">15 days</SelectItem>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="60+ days">60+ days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={() => handleSave('job-preferences', { 
                  ...jobForm, 
                  desiredRoles: jobForm.desiredRoles.split(',').map(s => s.trim()).filter(Boolean),
                  jobTypes: jobForm.jobTypes.split(',').map(s => s.trim()).filter(Boolean)
                })} disabled={isPending}>
                  {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} Save Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PRIVACY */}
          <TabsContent value="privacy" className="mt-0 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Profile Visibility</Label>
                  <Select value={privacyForm.profileVisibility} onValueChange={(val) => setPrivacyForm({ ...privacyForm, profileVisibility: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Public">Public (Visible to everyone)</SelectItem>
                      <SelectItem value="Private">Private (Only visible when applying)</SelectItem>
                      <SelectItem value="Hidden from specific companies">Hidden from specific companies</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Resume Download Permission</Label>
                  <Select value={privacyForm.resumeDownloadPermission} onValueChange={(val) => setPrivacyForm({ ...privacyForm, resumeDownloadPermission: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Anyone who views profile">Anyone who views profile</SelectItem>
                      <SelectItem value="Only companies I've applied to">Only companies I've applied to</SelectItem>
                      <SelectItem value="Nobody">Nobody (View only)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="hideSalary" checked={privacyForm.hideSalaryExpectations} onCheckedChange={(checked) => setPrivacyForm({ ...privacyForm, hideSalaryExpectations: !!checked })} />
                  <Label htmlFor="hideSalary">Hide salary expectations from recruiters</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="hideEmployer" checked={privacyForm.hideCurrentEmployer} onCheckedChange={(checked) => setPrivacyForm({ ...privacyForm, hideCurrentEmployer: !!checked })} />
                  <Label htmlFor="hideEmployer">Hide current employer name</Label>
                </div>

                <Button onClick={() => handleSave('privacy', privacyForm)} disabled={isPending}>
                  {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} Save Privacy
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* NOTIFICATIONS */}
          <TabsContent value="notifications" className="mt-0 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Digest Frequency</Label>
                  <Select value={notificationForm.digestFrequency} onValueChange={(val) => setNotificationForm({ ...notificationForm, digestFrequency: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Instant">Instant</SelectItem>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Off">Off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Example of one notification setting for brevity */}
                <div className="pt-4 border-t">
                  <h4 className="mb-4 text-sm font-semibold">Job Recommendations</h4>
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="jobEmail" checked={notificationForm.jobRecommendations.email} onCheckedChange={(c) => setNotificationForm({ ...notificationForm, jobRecommendations: { ...notificationForm.jobRecommendations, email: !!c } })} />
                      <Label htmlFor="jobEmail">Email</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="jobPush" checked={notificationForm.jobRecommendations.push} onCheckedChange={(c) => setNotificationForm({ ...notificationForm, jobRecommendations: { ...notificationForm.jobRecommendations, push: !!c } })} />
                      <Label htmlFor="jobPush">Push</Label>
                    </div>
                  </div>
                </div>

                <Button onClick={() => handleSave('notifications', notificationForm)} disabled={isPending}>
                  {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} Save Notifications
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
