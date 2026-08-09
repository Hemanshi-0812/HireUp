import { useEffect, useState } from 'react';
import { getDashboardStats } from '@/features/recruiter/recruiterApi';
import { Briefcase, Users, CheckCircle, BarChart3, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function RecruiterDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold">Error Loading Dashboard</h3>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Active Jobs',
      value: stats?.activeJobs || 0,
      icon: Briefcase,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900/30'
    },
    {
      title: 'Total Applications',
      value: stats?.totalApplicationsReceived || 0,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      title: 'Closed Jobs',
      value: stats?.closedJobs || 0,
      icon: CheckCircle,
      color: 'text-slate-600',
      bgColor: 'bg-slate-100 dark:bg-slate-800'
    },
    {
      title: 'Profile Completeness',
      value: `${stats?.profileCompleteness || 0}%`,
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here is what's happening with your job postings today.</p>
        </div>
        <Link to="/recruiter/jobs">
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Briefcase className="w-4 h-4 mr-2" />
            Post New Job
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applicants */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applicants</h2>
            <Link to="/recruiter/jobs" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">View All</Link>
          </div>
          <div className="flex-1 overflow-auto">
            {stats?.recentApplicants?.length > 0 ? (
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Candidate</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Job Title</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Applied</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats.recentApplicants.map((app: any) => (
                    <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <img src={app.candidateAvatar || 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg'} alt="" className="w-8 h-8 rounded-full" />
                          <span className="font-medium text-slate-900 dark:text-white">{app.candidateName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                        {app.jobTitle}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="capitalize px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400">
                          {app.status || 'Applied'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400 flex flex-col items-center justify-center h-full">
                <Users className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-3" />
                <p>No recent applicants found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Highlights */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Highlights</h2>
          
          <div className="space-y-6 flex-1">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Top Performing Job</p>
              {stats?.topPerformingJob ? (
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white truncate">{stats.topPerformingJob.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stats.topPerformingJob.applicationsCount} applicants</p>
                </div>
              ) : (
                <p className="text-sm text-slate-400">Not enough data yet.</p>
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Weekly Activity</p>
              <div className="bg-indigo-50 dark:bg-indigo-900/10 rounded-xl p-4 border border-indigo-100 dark:border-indigo-900/30">
                <div className="flex items-end gap-2">
                  <h4 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stats?.applicationsThisWeek || 0}</h4>
                  <p className="text-sm text-indigo-600/80 dark:text-indigo-400/80 mb-1">new applications</p>
                </div>
                <p className="text-xs text-indigo-600/60 dark:text-indigo-400/60 mt-1">in the last 7 days</p>
              </div>
            </div>
            
            {stats?.profileCompleteness < 100 && (
              <div className="bg-orange-50 dark:bg-orange-900/10 rounded-xl p-4 border border-orange-100 dark:border-orange-900/30 mt-auto">
                <h4 className="font-semibold text-orange-800 dark:text-orange-400 text-sm">Complete Your Profile</h4>
                <p className="text-xs text-orange-700/80 dark:text-orange-400/80 mt-1 mb-3">
                  A complete profile attracts more candidates. You are at {stats?.profileCompleteness}%.
                </p>
                <Link to="/recruiter/profile">
                  <Button size="sm" variant="outline" className="w-full bg-white text-orange-700 border-orange-200 hover:bg-orange-100 dark:bg-slate-800 dark:text-orange-400 dark:border-orange-800 dark:hover:bg-slate-700">
                    Update Profile
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
