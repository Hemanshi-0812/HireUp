import { useEffect, useState } from "react";
import { Users, Briefcase, Building2 } from "lucide-react";
import api from "../../services/api";
import { getDashboardAnalytics } from "../../services/analyticsService";
import StatisticsCard from "../../components/dashboard/StatisticsCard";
import DashboardCard from "../../components/dashboard/DashboardCard";
import Loader from "../../components/common/Loader";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPeople: 0,
    totalRecruiters: 0,
    totalCandidates: 0,
    totalCompanies: 0,
  });
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          api.get('/dashboard/stats'),
          getDashboardAnalytics(),
        ]);
        setStats(statsRes.data || {
          totalPeople: 0,
          totalRecruiters: 0,
          totalCandidates: 0,
          totalCompanies: 0,
        });
        setAnalyticsData(analyticsRes.data || null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullScreen={false} />;
  if (error) {
    return <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Platform overview at a glance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard label="People" number={stats.totalPeople || 0} icon={Users} />
        <DashboardCard title="Recruiters" value={stats.totalRecruiters || 0} icon={Briefcase} />
        <DashboardCard title="Candidates" value={stats.totalCandidates || 0} icon={Users} />
        <DashboardCard title="Companies" value={stats.totalCompanies || 0} icon={Building2} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <DashboardCard title="Total Jobs Posted" value={analyticsData?.stats?.jobs || 0} icon={Briefcase} />
      </div>
    </div>
  );
};

export default Dashboard;