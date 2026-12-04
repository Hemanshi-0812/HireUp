import { useEffect, useState } from 'react';
import { getCompanies, updateCompanyStatus } from '@/features/admin/adminApi';
import { Check, X, ShieldAlert, Building, Eye, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CompanyManagement() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected, suspended
  const [newCredentials, setNewCredentials] = useState<{ email: string; password: string; companyName: string } | null>(null);

  useEffect(() => {
    fetchCompanies();
  }, [filter]);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const data = await getCompanies(filter === 'all' ? undefined : filter);
      setCompanies(data.companies);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch companies');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (companyId: string, status: 'approve' | 'reject' | 'suspend') => {
    try {
      const result = await updateCompanyStatus(companyId, status);
      
      // Optimistic update
      setCompanies(companies.map(c => {
        if (c._id === companyId) {
          return {
            ...c,
            registrationStatus: status === 'approve' ? 'approved' : status === 'reject' ? 'rejected' : 'suspended',
            isActive: status === 'approve'
          };
        }
        return c;
      }));

      // If approved, show credentials
      if (status === 'approve' && result.credentials) {
        setNewCredentials({
          email: result.credentials.email,
          password: result.credentials.password,
          companyName: result.company.name
        });
      }

    } catch (err: any) {
      alert(err.message);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Approved</span>;
      case 'pending':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">Pending</span>;
      case 'rejected':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">Rejected</span>;
      case 'suspended':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">Suspended</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-8 h-8 text-indigo-600" />
            Company Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Review and manage employer registrations</p>
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'suspended'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === f ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Company Info</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Recruiters</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Created At</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">Loading companies...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-red-500">{error}</td>
                </tr>
              ) : companies.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <Building className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                    <p className="text-slate-500 dark:text-slate-400">No companies found matching this filter.</p>
                  </td>
                </tr>
              ) : (
                companies.map((company) => (
                  <tr key={company._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                          {company.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{company.name}</p>
                          <a href={company.website} target="_blank" rel="noreferrer" className="text-xs text-indigo-500 hover:underline line-clamp-1">{company.website}</a>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-700 dark:text-slate-300">{company.recruiters?.length || 0} Member(s)</p>
                      {company.recruiters?.[0] && (
                        <p className="text-xs text-slate-500">{company.recruiters[0].email}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(company.registrationStatus)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(company.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {company.registrationStatus !== 'approved' && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400"
                            onClick={() => handleStatusUpdate(company._id, 'approve')}
                          >
                            <Check className="w-4 h-4 mr-1" /> Approve
                          </Button>
                        )}
                        {company.registrationStatus === 'pending' && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400"
                            onClick={() => handleStatusUpdate(company._id, 'reject')}
                          >
                            <X className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        )}
                        {company.registrationStatus === 'approved' && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-400"
                            onClick={() => handleStatusUpdate(company._id, 'suspend')}
                          >
                            <ShieldAlert className="w-4 h-4 mr-1" /> Suspend
                          </Button>
                        )}
                        <Button size="icon" variant="ghost" className="text-slate-400 hover:text-indigo-600" title="View Details">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Credentials Modal */}
      {newCredentials && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Company Approved!</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Temporary credentials have been generated for <strong>{newCredentials.companyName}</strong>. 
              Please copy these now, as they will not be shown again.
            </p>
            
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 space-y-3 mb-6 font-mono text-sm border border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-slate-500 block mb-1">Login Email</span>
                <div className="font-semibold text-slate-900 dark:text-white select-all">{newCredentials.email}</div>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">Temporary Password</span>
                <div className="font-semibold text-slate-900 dark:text-white select-all">{newCredentials.password}</div>
              </div>
            </div>
            
            <Button className="w-full" onClick={() => setNewCredentials(null)}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
