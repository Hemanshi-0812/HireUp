import { useEffect, useState } from "react";
import { RefreshCw, Building2 } from "lucide-react";
import { getReports } from "../../services/reportService";
import ReportChart from "../../components/reports/ReportChart";
import ExportButton from "../../components/reports/ExportButton";
import Loader from "../../components/common/Loader";

const CompanyLogo = ({ logo, name }) => {
  const [error, setError] = useState(false);
  if (logo && !error) {
    return (
      <img
        src={logo}
        alt={name}
        onError={() => setError(true)}
        className="h-8 w-8 rounded-lg object-cover border border-slate-200 shrink-0"
      />
    );
  }
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 border border-slate-200">
      {name ? name.charAt(0).toUpperCase() : <Building2 size={16} />}
    </div>
  );
};

const Reports = () => {
  const [topCompanies, setTopCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = () => {
    setLoading(true);
    getReports()
      .then((res) => {
        const companies = Array.isArray(res.data?.topCompanies) ? res.data.topCompanies : [];
        setTopCompanies(companies);
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to load reports"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) return <Loader fullScreen={false} />;
  if (error) return (
    <div className="space-y-4">
      <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>
      <button onClick={fetchReports} className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
        <RefreshCw size={16} /> Try Again
      </button>
    </div>
  );

  const normalizedTopCompanies = Array.isArray(topCompanies) ? topCompanies : [];
  const chartData = normalizedTopCompanies.slice(0, 5).map((c) => ({
    label: c?.companyName || "Unknown company",
    value: Number(c?.jobCount) || 0,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-sm text-slate-500">Top companies by job postings</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={fetchReports}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          <ExportButton data={normalizedTopCompanies} filename="companies-report" />
        </div>
      </div>

      <ReportChart title="Top 5 Companies by Job Postings" data={chartData} color="#059669" />

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-500">Logo</th>
              <th className="px-4 py-3 font-medium text-slate-500">Company</th>
              <th className="px-4 py-3 font-medium text-slate-500">Jobs Posted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {normalizedTopCompanies.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-500">
                  No companies found.
                </td>
              </tr>
            ) : (
              normalizedTopCompanies.map((c) => (
                <tr key={c?.companyName || "unknown-company"} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <CompanyLogo logo={c?.logo} name={c?.companyName} />
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">{c?.companyName || "Unknown company"}</td>
                  <td className="px-4 py-3 text-slate-600">{c?.jobCount ?? 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;