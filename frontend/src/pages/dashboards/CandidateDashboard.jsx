<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { CalendarClock, MapPin, Video, Clock3 } from 'lucide-react';
import { getCandidateInterviews } from '../../services/recruiterApi';

const CandidateDashboard = () => {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadInterviews = async () => {
            try {
                const res = await getCandidateInterviews();
                setInterviews(res.data || []);
                setError(null);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load interviews.');
            } finally {
                setLoading(false);
            }
        };

        loadInterviews();
    }, []);

    const formatInterviewDate = (dateString) =>
        new Date(dateString).toLocaleString(undefined, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });

    const isOnlineMode = (mode) => mode === 'Video' || mode === 'Online';

=======
import React from 'react';

const CandidateDashboard = () => {
>>>>>>> origin/vedi
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Candidate Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Profile Completion</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">85%</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Applied Jobs</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">12</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Interviews</h3>
<<<<<<< HEAD
                    <p className="mt-2 text-3xl font-bold text-primary-600">{interviews.length}</p>
                </div>
            </div>

            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming Interviews</h3>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{interviews.length} scheduled</span>
                </div>

                {error && (
                    <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-500/10 dark:text-red-300">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-slate-500 dark:text-slate-400">Loading interviews...</p>
                ) : interviews.length === 0 ? (
                    <p className="text-slate-500 dark:text-slate-400">No interviews scheduled yet.</p>
                ) : (
                    <div className="space-y-3">
                        {interviews.map((interview) => {
                            const online = isOnlineMode(interview.mode);
                            return (
                                <div
                                    key={interview._id}
                                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                                >
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <p className="text-base font-semibold text-slate-900 dark:text-white">
                                                {interview.job?.title || 'Interview'}
                                            </p>
                                            <p className="mt-1 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                                <CalendarClock size={15} />
                                                {formatInterviewDate(interview.scheduledAt)}
                                            </p>
                                        </div>

                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                                                online
                                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                                                    : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'
                                            }`}
                                        >
                                            {online ? <Video size={12} /> : <MapPin size={12} />}
                                            {online ? 'Online' : 'In-person'}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                        <span className="inline-flex items-center gap-2">
                                            <Clock3 size={14} />
                                            {interview.round || 'Screening'}
                                        </span>
                                    </div>

                                    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/80">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                                            {online ? 'Meeting link' : 'Interview address'}
                                        </p>
                                        <div className="mt-2 flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                                            {online ? <Video size={14} className="mt-0.5 text-emerald-600 dark:text-emerald-400" /> : <MapPin size={14} className="mt-0.5 text-amber-600 dark:text-amber-400" />}
                                            <span className="break-words">
                                                {interview.location || (online ? 'Virtual meeting link will be shared here.' : 'Office address not provided yet.')}
                                            </span>
                                        </div>

                                        {!online && interview.notes && (
                                            <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                                                    Details
                                                </p>
                                                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{interview.notes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

=======
                    <p className="mt-2 text-3xl font-bold text-primary-600">2</p>
                </div>
            </div>
            
>>>>>>> origin/vedi
            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recommended Jobs</h3>
                <p className="text-slate-600 dark:text-slate-400">AI job matching features will be implemented here.</p>
            </div>
        </div>
    );
};

export default CandidateDashboard;
