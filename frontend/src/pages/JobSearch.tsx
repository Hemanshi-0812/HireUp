import { useState, useEffect } from 'react';
import { Search, MapPin, DollarSign, Briefcase, Filter, X, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { searchJobs, applyForJob } from '@/features/jobs/jobApi';

export default function JobSearch() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [keyword, setKeyword] = useState('');
  const [jobType, setJobType] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [location, setLocation] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [jobType, experienceLevel]); // Re-fetch on filter change

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const data = await searchJobs({ keyword, jobType, experienceLevel, location });
      setJobs(Array.isArray(data) ? data : data.jobs || []);
    } catch (err: any) {
      setError(err.message || 'Failed to search jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleApply = async (jobId: string) => {
    try {
      await applyForJob(jobId);
      alert('Successfully applied for the job!');
      // Optionally update UI to reflect applied status
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Find Your Next Role</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Discover opportunities that match your skills and experience.</p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 flex flex-col sm:flex-row bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-1">
          <div className="flex-1 relative flex items-center border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800 p-2">
            <Search className="w-5 h-5 text-slate-400 shrink-0 mx-2" />
            <input 
              type="text" 
              placeholder="Job title, keywords, or company..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white px-2"
            />
          </div>
          <div className="flex-1 relative flex items-center p-2">
            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mx-2" />
            <input 
              type="text" 
              placeholder="City, state, or 'Remote'"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white px-2"
            />
          </div>
        </div>
        <Button type="submit" className="h-[60px] px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
          Search Jobs
        </Button>
        <Button 
          type="button"
          variant="outline" 
          onClick={() => setShowFilters(!showFilters)}
          className={`h-[60px] px-6 rounded-2xl border-slate-200 dark:border-slate-800 ${showFilters ? 'bg-slate-100 dark:bg-slate-800' : 'bg-white dark:bg-slate-900'}`}
        >
          <Filter className="w-5 h-5" />
        </Button>
      </form>

      {/* Extended Filters (Toggleable) */}
      {showFilters && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-wrap gap-4 animate-in slide-in-from-top-2">
          <div className="w-full sm:w-auto flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Job Type</label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="block w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Any Job Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div className="w-full sm:w-auto flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Experience Level</label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="block w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Any Experience Level</option>
              <option value="Entry">Entry Level</option>
              <option value="Mid">Mid Level</option>
              <option value="Senior">Senior Level</option>
              <option value="Lead">Lead / Manager</option>
            </select>
          </div>
          <div className="w-full flex justify-end items-end">
            <Button 
              variant="ghost" 
              onClick={() => { setJobType(''); setExperienceLevel(''); }}
              className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}

      {/* Jobs Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-slate-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            Searching for jobs...
          </div>
        ) : error ? (
          <div className="col-span-full py-12 text-center text-red-500">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="col-span-full py-12 text-center flex flex-col items-center">
            <Briefcase className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No jobs found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Try adjusting your search filters to find more roles.</p>
          </div>
        ) : (
          jobs.map(job => (
            <div key={job._id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 overflow-hidden">
                  {job.postedBy?.logo ? (
                    <img src={job.postedBy.logo} alt={job.postedBy.name} className="w-full h-full object-cover" />
                  ) : (
                    <Building2 className="w-6 h-6 text-slate-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight truncate">{job.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{job.postedBy?.name}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{job.location?.isRemote ? 'Remote' : job.location?.city || 'Location N/A'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{job.jobType} • {job.experienceLevel}</span>
                </div>
                {job.salaryRange && (job.salaryRange.min || job.salaryRange.max) && (
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <DollarSign className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>
                      {job.salaryRange.min ? `${job.salaryRange.currency} ${job.salaryRange.min.toLocaleString()}` : ''} 
                      {job.salaryRange.min && job.salaryRange.max ? ' - ' : ''}
                      {job.salaryRange.max ? `${job.salaryRange.max.toLocaleString()}` : ''}
                    </span>
                  </div>
                )}
              </div>

              {job.skillsRequired?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {job.skillsRequired.slice(0, 3).map((skill: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                      {skill}
                    </span>
                  ))}
                  {job.skillsRequired.length > 3 && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      +{job.skillsRequired.length - 3} more
                    </span>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto flex gap-3">
                <Button className="flex-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white" onClick={() => handleApply(job._id)}>
                  Apply Now
                </Button>
                {/* Could add a view details modal/page here */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
