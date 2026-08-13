import { useEffect, useState } from "react";
import { getDashboardAnalytics } from "../../services/analyticsService";
import DashboardCard from "../../components/dashboard/DashboardCard";
import ReportChart from "../../components/reports/ReportChart";
import Loader from "../../components/common/Loader";

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardAnalytics()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load analytics"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen={false} />;
  if (error) return <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>;

  const stats = data?.stats || {};
  const charts = data?.charts || {};
  const { candidates = 0, recruiters = 0, total = 0 } = stats?.users || {};
  const candidatePct = total ? Math.round((candidates / total) * 100) : 0;
  const recruiterPct = total ? Math.round((recruiters / total) * 100) : 0;

  const applicationsData = Array.isArray(charts?.applicationsOverTime)
    ? charts.applicationsOverTime.map((d) => ({
        label: d?._id || "Unknown",
        value: d?.count ?? 0,
      }))
    : [];

  const jobsByTypeData = Array.isArray(charts?.jobsByType)
    ? charts.jobsByType.map((d) => ({
        label: d?._id || "Unspecified",
        value: d?.count ?? 0,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-sm text-slate-500">Platform growth and activity trends</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <DashboardCard title="Total Users" value={total} />
        <DashboardCard title="Total Jobs" value={stats.jobs ?? 0} />
        <DashboardCard title="Total Applications" value={stats.applications ?? 0} />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">User Composition</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm text-slate-600 mb-1">
              <span>Candidates</span>
              <span>{candidates} ({candidatePct}%)</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-primary-600" style={{ width: `${candidatePct}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-slate-600 mb-1">
              <span>Recruiters</span>
              <span>{recruiters} ({recruiterPct}%)</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-purple-600" style={{ width: `${recruiterPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ReportChart title="Applications (Last 7 Days)" data={applicationsData} />
        <ReportChart title="Jobs by Type" data={jobsByTypeData} color="#7c3aed" />
      </div>
    </div>
  );
};

export default Analytics;