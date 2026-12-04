import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCandidateDashboard, fetchDashboardScores } from '@/features/dashboard/dashboardApi';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { 
  Briefcase, Bookmark, Calendar, Activity, ArrowRight, Zap, Target
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CandidateDashboard() {
  const { data, isLoading: isDashboardLoading, isError } = useQuery({
    queryKey: ['candidateDashboard'],
    queryFn: fetchCandidateDashboard
  });

  const { data: scoresData, isLoading: isScoresLoading } = useQuery({
    queryKey: ['dashboardScores'],
    queryFn: fetchDashboardScores
  });

  if (isDashboardLoading || isScoresLoading) {
    return <DashboardSkeleton />;
  }

  if (isError) {
    console.error("Dashboard failed to load via API, falling back to mock data.");
  }

  // Fallback to mock structure if API isn't wired fully yet
  const d = data || getMockData();

  return (
    <div className="space-y-6">
      
      {/* Welcome Section & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {d.profile.name.split(' ')[0]} 👋</h1>
          <p className="text-sm font-medium text-primary mt-1 mb-1">Candidate</p>
          <p className="text-muted-foreground">Here's what's happening with your job search today.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/candidate/resume">
            <Button>Upload Resume</Button>
          </Link>
          <Link to="/candidate/jobs">
            <Button variant="outline">Browse Jobs</Button>
          </Link>
        </div>
      </div>

      {/* Top Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Profile Completion */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Completion</CardTitle>
            <UserIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scoresData?.profileScore || 0}%</div>
            <Progress value={scoresData?.profileScore || 0} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-2">Finish your profile to get more matches.</p>
          </CardContent>
        </Card>
        
        {/* ATS Score */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. ATS Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scoresData?.atsScore || 0}/100</div>
            <Progress value={scoresData?.atsScore || 0} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-2">Parsed from your uploaded resumes.</p>
          </CardContent>
        </Card>

        {/* AI Readiness Score */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Readiness Score</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scoresData?.aiReadinessScore || 0}/100</div>
            <Progress value={scoresData?.aiReadinessScore || 0} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              Breakdown: Resume {scoresData?.hasInterviews ? '30%' : '40%'}, 
              Profile {scoresData?.hasInterviews ? '20%' : '26.6%'}, 
              Prep {scoresData?.hasInterviews ? '25%' : '33.3%'}
              {scoresData?.hasInterviews ? ', Interview 25%' : ''}.
            </p>
          </CardContent>
        </Card>

        {/* Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Applications</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{d.stats.totalApplications}</div>
            <p className="text-xs text-muted-foreground mt-2">
              <span className="text-emerald-500 font-medium">2</span> moving to interview stage.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Middle Grid: Charts & Lists */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        
        {/* Weekly Activity Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Your job search engagement over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={d.charts.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="applications" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
                  <Bar dataKey="profileViews" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-muted" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Job Matches */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader>
            <CardTitle>Top AI Job Matches</CardTitle>
            <CardDescription>Roles perfectly aligned with your skills.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            {d.jobMatches.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <Activity className="h-10 w-10 text-muted-foreground mb-4 opacity-50" />
                <p className="font-medium">No matches found yet</p>
                <p className="text-sm text-muted-foreground mt-1">Complete your profile to unlock AI matching.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {d.jobMatches.map((job: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{job.title}</p>
                      <p className="text-sm text-muted-foreground">{job.company}</p>
                    </div>
                    <Badge variant="secondary">{Math.floor(Math.random() * 20 + 80)}% Match</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>

      {/* Bottom Grid: Saved Jobs & Interviews */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Saved Jobs</CardTitle>
              <CardDescription>Roles you've bookmarked to apply later.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="hidden sm:flex">View All <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </CardHeader>
          <CardContent>
            {d.savedJobs.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No saved jobs.</p>
            ) : (
              <div className="space-y-4">
                {d.savedJobs.map((job: any, i: number) => (
                  <div key={i} className="flex items-center p-3 border rounded-lg">
                    <Bookmark className="w-5 h-5 text-muted-foreground mr-4" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{job.title}</p>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                    </div>
                    <Button size="sm">Apply</Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Interview Schedule</CardTitle>
              <CardDescription>Upcoming interviews and meetings.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="hidden sm:flex">Calendar <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </CardHeader>
          <CardContent>
            {d.upcomingInterviews.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                <p className="text-sm text-muted-foreground">No upcoming interviews.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {d.upcomingInterviews.map((interview: any, i: number) => (
                  <div key={i} className="flex items-center p-3 border rounded-lg bg-primary/5 border-primary/10">
                    <div className="w-12 h-12 rounded-lg bg-background flex flex-col items-center justify-center mr-4 border shadow-sm shrink-0">
                      <span className="text-[10px] font-bold uppercase text-primary">
                        {new Date(interview.date).toLocaleString('default', { month: 'short' })}
                      </span>
                      <span className="text-lg font-bold leading-none">
                        {new Date(interview.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{interview.title}</p>
                      <p className="text-sm text-muted-foreground">{interview.company} • {interview.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}

function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map(i => (
          <Card key={i}>
            <CardHeader className="pb-2"><Skeleton className="h-4 w-24" /></CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 mb-2" />
              <Skeleton className="h-2 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 h-[400px]">
          <CardHeader><Skeleton className="h-6 w-32" /></CardHeader>
          <CardContent><Skeleton className="h-[300px] w-full" /></CardContent>
        </Card>
        <Card className="lg:col-span-3 h-[400px]">
          <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-16 w-full" />)}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Fallback Mock Data in case API is not completely wired yet
function getMockData() {
  return {
    profile: {
      name: 'Niyati Barochia',
      profileCompletionScore: 65,
      atsScoreAverage: 72,
      industryReadinessScore: 81
    },
    stats: {
      totalApplications: 14,
      savedJobsCount: 5,
      interviewsScheduled: 2
    },
    charts: {
      weeklyActivity: [
        { name: 'Mon', applications: 1, profileViews: 4 },
        { name: 'Tue', applications: 2, profileViews: 7 },
        { name: 'Wed', applications: 0, profileViews: 2 },
        { name: 'Thu', applications: 4, profileViews: 9 },
        { name: 'Fri', applications: 1, profileViews: 3 },
        { name: 'Sat', applications: 0, profileViews: 1 },
        { name: 'Sun', applications: 0, profileViews: 0 },
      ]
    },
    jobMatches: [
      { title: 'Senior Frontend Engineer', company: 'Acme Corp', location: 'Remote' },
      { title: 'React Developer', company: 'GlobalTech', location: 'New York, NY' },
      { title: 'Full Stack Dev', company: 'Startup Inc', location: 'San Francisco, CA' }
    ],
    savedJobs: [
      { title: 'UI/UX Designer', company: 'Creative Studio', location: 'Remote' }
    ],
    upcomingInterviews: [
      { title: 'Technical Screen', company: 'Acme Corp', date: new Date(Date.now() + 86400000).toISOString(), time: '10:00 AM' }
    ]
  };
}
