import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJobApplicants, getJobById, updateApplicantStatus } from '@/features/recruiter/recruiterApi';
import { Button } from '@/components/ui/button';
import { Users, ArrowLeft, Mail, MapPin, Briefcase, Download, Check, X, Clock } from 'lucide-react';

export default function JobApplicants() {
  const { id } = useParams();
  const [job, setJob] = useState<any>(null);
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobData, applicantsData] = await Promise.all([
        getJobById(id!),
        getJobApplicants(id!)
      ]);
      setJob(jobData);
      setApplicants(applicantsData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch applicants');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId: string, newStatus: string) => {
    try {
      await updateApplicantStatus(applicationId, newStatus);
      // Optimistic update
      setApplicants(applicants.map(app => 
        app._id === applicationId ? { ...app, status: newStatus } : app
      ));
    } catch (err: any) {
      alert(err.message);
    }
  };

  const filteredApplicants = applicants.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="p-8 text-center text-red-500">
        {error || 'Job not found'}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex items-center gap-4">
        <Link to="/recruiter/jobs">
          <Button variant="ghost" size="icon" className="shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{job.title}</h1>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'open' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'}`}>
              {job.status}
            </span>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location?.city || 'Remote'}</span>
            <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.jobType}</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {applicants.length} Applicants</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar border-b border-slate-200 dark:border-slate-800">
        {['all', 'applied', 'reviewing', 'shortlisted', 'interviewed', 'rejected', 'hired'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${filter === f ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className="ml-2 py-0.5 px-2 bg-slate-100 dark:bg-slate-800 rounded-full text-xs text-slate-600 dark:text-slate-400">
              {f === 'all' ? applicants.length : applicants.filter(a => a.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredApplicants.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center flex flex-col items-center">
            <Users className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No applicants found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-1">There are no candidates in this stage.</p>
          </div>
        ) : (
          filteredApplicants.map(app => (
            <div key={app._id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <img 
                src={app.candidate?.avatar || 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg'} 
                alt="" 
                className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">{app.candidate?.name || 'Unknown Candidate'}</h3>
                
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {app.candidate?.email}</span>
                  {app.candidate?.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {app.candidate.location}</span>}
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                </div>

                {app.matchScore !== undefined && (
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Match</span>
                    <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${app.matchScore}%` }}></div>
                    </div>
                    <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{app.matchScore}%</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto shrink-0">
                <select
                  value={app.status}
                  onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                  className={`block w-full sm:w-auto px-3 py-2 border rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-600 appearance-none
                    ${app.status === 'applied' ? 'bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300' : ''}
                    ${app.status === 'reviewing' ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400' : ''}
                    ${app.status === 'shortlisted' ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400' : ''}
                    ${app.status === 'interviewed' ? 'bg-purple-50 border-purple-200 text-purple-700 dark:bg-purple-900/20 dark:border-purple-800 dark:text-purple-400' : ''}
                    ${app.status === 'hired' ? 'bg-green-50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400' : ''}
                    ${app.status === 'rejected' ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400' : ''}
                  `}
                >
                  <option value="applied">Applied</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="interviewed">Interviewed</option>
                  <option value="hired">Hired</option>
                  <option value="rejected">Rejected</option>
                </select>
                
                <div className="flex gap-2 w-full sm:w-auto">
                  {app.resume && (
                    <a href={app.resume} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none">
                      <Button variant="outline" size="sm" className="w-full bg-white dark:bg-slate-900">
                        <Download className="w-4 h-4 mr-2" /> Resume
                      </Button>
                    </a>
                  )}
                  {/* Additional actions could go here */}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
