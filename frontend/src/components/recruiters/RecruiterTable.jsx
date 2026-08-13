import { Mail, Pencil, Trash2, UserCog, Building2 } from "lucide-react";

const RecruiterTable = ({ recruiters = [], loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400 shadow-sm">
        Loading recruiters...
      </div>
    );
  }

  if (!recruiters.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
        No recruiters found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-500">Recruiter</th>
            <th className="px-4 py-3 font-medium text-slate-500">Email</th>
            <th className="px-4 py-3 font-medium text-slate-500">Company</th>
            <th className="px-4 py-3 font-medium text-slate-500">Joined</th>
            <th className="px-4 py-3 font-medium text-slate-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {recruiters.map((recruiter) => (
            <tr key={recruiter._id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                    <UserCog size={16} />
                  </div>
                  <span className="font-medium text-slate-900">{recruiter.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Mail size={13} className="text-slate-400" />
                  {recruiter.email}
                </span>
              </td>
              <td className="px-4 py-3">
                {recruiter.company?.name ? (
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <Building2 size={13} className="text-slate-400" />
                    {recruiter.company.name}
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                    Unassigned
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-slate-500">
                {recruiter.createdAt
                  ? new Date(recruiter.createdAt).toLocaleDateString()
                  : "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit?.(recruiter)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary-600"
                    aria-label="Edit recruiter"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => onDelete?.(recruiter)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete recruiter"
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

export default RecruiterTable;