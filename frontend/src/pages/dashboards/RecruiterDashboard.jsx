<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, CalendarClock, CheckCircle2, Plus, ArrowRight } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { getDashboardStats } from '../../services/recruiterApi';

const RecruiterDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await getDashboardStats();
                setStats(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load dashboard.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) {
        return <div className="text-slate-500 dark:text-slate-400">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-md text-sm">{error}</div>;
    }

    const shortlisted = stats?.applicationsByStatus?.Shortlisted || 0;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recruiter Dashboard</h1>
                <Link
                    to="/recruiter/jobs"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md shadow-sm"
                >
                    <Plus size={16} /> Post a Job
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={Briefcase} label="Total Jobs" value={stats?.totalJobs ?? 0} />
                <StatCard icon={Briefcase} label="Open Jobs" value={stats?.openJobs ?? 0} accent="text-emerald-600" />
                <StatCard icon={Users} label="Total Applicants" value={stats?.totalApplicants ?? 0} />
                <StatCard icon={CheckCircle2} label="Shortlisted" value={shortlisted} accent="text-primary-600" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Applications by status */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                        Applications by Status
                    </h3>
                    {stats?.applicationsByStatus && Object.keys(stats.applicationsByStatus).length > 0 ? (
                        <div className="space-y-3">
                            {Object.entries(stats.applicationsByStatus).map(([status, count]) => (
                                <div key={status} className="flex items-center justify-between">
                                    <StatusBadge status={status} />
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">{count}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">No applications yet.</p>
                    )}
                </div>

                {/* Upcoming interviews */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming Interviews</h3>
                        <Link to="/recruiter/interviews" className="text-sm text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
                            View all <ArrowRight size={14} />
                        </Link>
                    </div>
                    {stats?.upcomingInterviews?.length > 0 ? (
                        <div className="space-y-3">
                            {stats.upcomingInterviews.map((iv) => (
                                <div key={iv._id} className="flex items-center gap-3">
                                    <CalendarClock size={18} className="text-primary-500 shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                                            {iv.candidate?.name} &middot; {iv.job?.title}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {new Date(iv.scheduledAt).toLocaleString(undefined, {
                                                weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                                            })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">No upcoming interviews scheduled.</p>
                    )}
                </div>
            </div>

            {/* Recent jobs */}
            <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Job Postings</h3>
                    <Link to="/recruiter/jobs" className="text-sm text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
                        Manage jobs <ArrowRight size={14} />
                    </Link>
                </div>
                {stats?.recentJobs?.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                        {stats.recentJobs.map((job) => (
                            <Link
                                key={job._id}
                                to={`/recruiter/jobs/${job._id}/applicants`}
                                className="flex items-center justify-between py-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 -mx-2 px-2 rounded-md"
                            >
                                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{job.title}</span>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-slate-400">{(job.applicants || []).length} applicants</span>
                                    <StatusBadge status={job.status} />
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                        You haven't posted any jobs yet.{' '}
                        <Link to="/recruiter/jobs" className="text-primary-600 hover:underline">Post your first job</Link>.
                    </p>
                )}
=======
import React from 'react';

const RecruiterDashboard = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Recruiter Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Active Jobs</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">5</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Total Applicants</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">142</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Shortlisted</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">18</p>
                </div>
            </div>
            
            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Top AI Matches</h3>
                <p className="text-slate-600 dark:text-slate-400">AI candidate ranking and matching features will be implemented here.</p>
>>>>>>> origin/vedi
            </div>
        </div>
    );
};

<<<<<<< HEAD
const StatCard = ({ icon: Icon, label, value, accent = 'text-primary-600' }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</h3>
            <Icon size={18} className="text-slate-400" />
        </div>
        <p className={`mt-2 text-3xl font-bold ${accent}`}>{value}</p>
    </div>
);

=======
>>>>>>> origin/vedi
export default RecruiterDashboard;
