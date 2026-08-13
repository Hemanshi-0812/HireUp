import { Briefcase, MapPin, Pencil, Trash2, Users } from "lucide-react";

const statusStyles = {
  Open: "bg-emerald-50 text-emerald-700",
  Closed: "bg-red-50 text-red-700",
  Draft: "bg-slate-100 text-slate-500",
};

const formatSalary = (range) => {
  if (!range || (!range.min && !range.max)) return "—";
  const currency = range.currency || "USD";
  if (range.min && range.max) return `${currency} ${range.min / 1000}k - ${range.max / 1000}k`;
  return `${currency} ${(range.min || range.max) / 1000}k`;
};

const JobTable = ({ jobs = [], loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400 shadow-sm">
        Loading jobs...
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
        No jobs found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-500">Job</th>
            <th className="px-4 py-3 font-medium text-slate-500">Company</th>
            <th className="px-4 py-3 font-medium text-slate-500">Type</th>
            <th className="px-4 py-3 font-medium text-slate-500">Salary</th>
            <th className="px-4 py-3 font-medium text-slate-500">Applicants</th>
            <th className="px-4 py-3 font-medium text-slate-500">Status</th>
            <th className="px-4 py-3 font-medium text-slate-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {jobs.map((job) => (
            <tr key={job._id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{job.title}</div>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <MapPin size={12} /> {job.location || "Remote"}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-600">
                {job.company?.name || "—"}
              </td>
              <td className="px-4 py-3 text-slate-600">{job.type}</td>
              <td className="px-4 py-3 text-slate-600">{formatSalary(job.salaryRange)}</td>
              <td className="px-4 py-3 text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Users size={14} className="text-slate-400" />
                  {job.applicants?.length || 0}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    statusStyles[job.status] || statusStyles.Draft
                  }`}
                >
                  {job.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit?.(job)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary-600"
                    aria-label="Edit job"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => onDelete?.(job)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete job"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobTable;