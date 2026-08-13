import { useState } from "react";
import {
  Building2,
  ExternalLink,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";

const CompanyLogo = ({ company }) => {
  const [error, setError] = useState(false);

  if (company.logo && !error) {
    return (
      <img
        src={company.logo}
        alt={company.name}
        onError={() => setError(true)}
        className="h-9 w-9 rounded-lg object-cover border border-slate-200 shrink-0"
      />
    );
  }

  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 border border-slate-200">
      {company.name ? company.name.charAt(0).toUpperCase() : <Building2 size={18} />}
    </div>
  );
};

const CompanyTable = ({
  companies = [],
  loading,
  onEdit,
  onDelete,
  onViewRecruiters,
}) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400 shadow-sm">
        Loading companies...
      </div>
    );
  }

  if (!companies.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
        No companies found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-500">
              Company
            </th>

            <th className="px-4 py-3 font-medium text-slate-500">
              Location
            </th>

            <th className="px-4 py-3 font-medium text-slate-500">
              Website
            </th>

            <th className="px-4 py-3 font-medium text-slate-500">
              Recruiters
            </th>

            <th className="px-4 py-3 font-medium text-slate-500">
              Joined
            </th>

            <th className="px-4 py-3 font-medium text-slate-500 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {companies.map((company) => (
            <tr key={company._id} className="hover:bg-slate-50">
              {/* Company */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <CompanyLogo company={company} />

                  <div>
                    <div className="font-medium text-slate-900">
                      {company.name}
                    </div>

                    <div className="max-w-xs truncate text-xs text-slate-400">
                      {company.description}
                    </div>
                  </div>
                </div>
              </td>

              {/* Location */}
              <td className="px-4 py-3 text-slate-600">
                {company.location || "—"}
              </td>

              {/* Website */}
              <td className="px-4 py-3">
                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                  >
                    Visit
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="text-slate-300">—</span>
                )}
              </td>

              {/* Recruiters */}
              <td className="px-4 py-3 text-slate-600">
                <button 
                  onClick={() => onViewRecruiters && onViewRecruiters(company)}
                  className="inline-flex items-center gap-1 hover:text-primary-600 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors"
                >
                  <Users size={14} className="text-slate-400" />
                  <span className="font-medium">{company.recruiters?.length || 0}</span>
                </button>
              </td>

              {/* Created Date */}
              <td className="px-4 py-3 text-slate-500">
                {company.createdAt
                  ? new Date(company.createdAt).toLocaleDateString()
                  : "—"}
              </td>

              {/* Actions */}
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(company)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(company)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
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

export default CompanyTable;