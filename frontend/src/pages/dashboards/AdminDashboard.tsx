import { useEffect, useState } from 'react';
import { getDashboardStats } from '@/features/admin/adminApi';
import { Activity, Users, Building, ShieldCheck, Check, X, FileText, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AdminDashboard() {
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

  if (loading) return <div className="p-8 text-center text-slate-500">Loading dashboard...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
  if (!stats) return null;

  const { stats: mainStats, charts } = stats;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Overview</h1>
        <p className="text-sm font-medium text-indigo-600 mt-1 mb-1">System Administrator</p>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Monitor platform health, approve companies, and track usage.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<Users className="w-5 h-5 text-blue-600" />} label="Candidates" value={mainStats.totalCandidates} bg="bg-blue-50 dark:bg-blue-900/20" />
        <StatCard icon={<Building className="w-5 h-5 text-indigo-600" />} label="Companies" value={mainStats.totalCompanies} bg="bg-indigo-50 dark:bg-indigo-900/20" />
        <StatCard icon={<Activity className="w-5 h-5 text-green-600" />} label="Jobs Posted" value={mainStats.totalJobsPosted} bg="bg-green-50 dark:bg-green-900/20" />
        <StatCard icon={<ShieldCheck className="w-5 h-5 text-orange-600" />} label="Pending Approvals" value={mainStats.pendingCompanyApprovals} bg="bg-orange-50 dark:bg-orange-900/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-500" /> Application Trends
            </h2>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.applicationsOverTime}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="_id" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#1e293b' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-5 h-5 text-slate-500" /> Platform Metrics
          </h2>
          <div className="space-y-4">
            <MetricRow label="New Candidates (7d)" value={mainStats.newSignupsThisWeek.candidates} icon={<Users className="w-4 h-4" />} />
            <MetricRow label="New Companies (7d)" value={mainStats.newSignupsThisWeek.companies} icon={<Building className="w-4 h-4" />} />
            <MetricRow label="Applications (30d)" value={mainStats.applicationsThisMonth} icon={<SendIcon className="w-4 h-4" />} />
            <MetricRow label="Total AI Analyses" value={mainStats.skillAnalysisRunsCount} icon={<Bot className="w-4 h-4" />} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, bg }: { icon: React.ReactNode, label: string, value: string | number, bg: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className={`${bg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
    </div>
  );
}

function MetricRow({ label, value, icon }: { label: string, value: number, icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
        <div className="bg-slate-200 dark:bg-slate-700 p-2 rounded-lg text-slate-500 dark:text-slate-400">
          {icon}
        </div>
        <span className="font-medium">{label}</span>
      </div>
      <span className="font-bold text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

// Simple Send icon to match lucide
function SendIcon(props: any) {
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
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}
