import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft, FileText, CheckCircle2, XCircle, CalendarPlus,
    ChevronDown, ChevronUp, Sparkles, RefreshCw,
} from 'lucide-react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import {
    getApplicants,
    getCandidateRecommendations,
    updateApplicationStatus,
    shortlistApplication,
    rejectApplication,
    scheduleInterview,
} from '../../services/recruiterApi';

const ATS_STATUSES = ['Applied', 'Reviewed', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'];

const matchColor = (pct) => {
    if (pct === null || pct === undefined) return 'text-slate-400';
    if (pct >= 75) return 'text-emerald-600 dark:text-emerald-400';
    if (pct >= 50) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-500 dark:text-red-400';
};

const JobApplicants = () => {
    const { id: jobId } = useParams();
    const [applicants, setApplicants] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingAi, setLoadingAi] = useState(false);
    const [error, setError] = useState(null);
    const [expandedId, setExpandedId] = useState(null);
    const [sortByMatch, setSortByMatch] = useState(true);

    const [rejectTarget, setRejectTarget] = useState(null);
    const [rejectReason, setRejectReason] = useState('');
    const [rejecting, setRejecting] = useState(false);

    const [interviewTarget, setInterviewTarget] = useState(null);
    const [interviewForm, setInterviewForm] = useState({
        scheduledAt: '', durationMinutes: 30, mode: 'Online', location: '', round: 'Screening', notes: '',
    });
    const [scheduling, setScheduling] = useState(false);
    const [scheduleError, setScheduleError] = useState(null);
    const [scheduleSuccess, setScheduleSuccess] = useState(false);

    const loadApplicants = async () => {
        setLoading(true);
        try {
            const res = await getApplicants(jobId);
            setApplicants(res.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load applicants.');
        } finally {
            setLoading(false);
        }
    };

    const loadRecommendations = async () => {
        setLoadingAi(true);
        try {
            const res = await getCandidateRecommendations(jobId);
            setRecommendations(res.data);
        } catch (err) {
            console.error('AI recommendations failed to load', err);
        } finally {
            setLoadingAi(false);
        }
    };

    useEffect(() => {
        loadApplicants();
        loadRecommendations();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobId]);

    const recommendationMap = useMemo(() => {
        const map = {};
        recommendations.forEach((r) => {
            map[r.application] = r;
        });
        return map;
    }, [recommendations]);

    const rows = useMemo(() => {
        const combined = applicants.map((app) => {
            const rec = recommendationMap[app._id];
            return {
                ...app,
                matchPercentage: rec?.matchPercentage ?? null,
                atsScore: rec?.atsScore ?? null,
                skillGap: rec?.skillGap ?? null,
            };
        });
        if (sortByMatch) {
            combined.sort((a, b) => (b.matchPercentage ?? -1) - (a.matchPercentage ?? -1));
        }
        return combined;
    }, [applicants, recommendationMap, sortByMatch]);

    const handleStatusChange = async (applicationId, status) => {
        setApplicants((prev) => prev.map((a) => (a._id === applicationId ? { ...a, status } : a)));
        try {
            await updateApplicationStatus(applicationId, status);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update status.');
            loadApplicants();
        }
    };

    const handleShortlist = async (applicationId) => {
        setApplicants((prev) => prev.map((a) => (a._id === applicationId ? { ...a, status: 'Shortlisted' } : a)));
        try {
            await shortlistApplication(applicationId);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to shortlist candidate.');
            loadApplicants();
        }
    };

    const openReject = (application) => {
        setRejectTarget(application);
        setRejectReason('');
    };

    const confirmReject = async () => {
        if (!rejectTarget) return;
        setRejecting(true);
        try {
            await rejectApplication(rejectTarget._id, rejectReason);
            setApplicants((prev) =>
                prev.map((a) => (a._id === rejectTarget._id ? { ...a, status: 'Rejected' } : a))
            );
            setRejectTarget(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reject candidate.');
        } finally {
            setRejecting(false);
        }
    };

    const openSchedule = (application) => {
        setInterviewTarget(application);
        setInterviewForm({
            scheduledAt: '', durationMinutes: 30, mode: 'Online', location: '', round: 'Screening', notes: '',
        });
        setScheduleError(null);
        setScheduleSuccess(false);
    };

    const normalizeModeForServer = (mode) => {
        if (mode === 'Offline') return 'In-Person';
        if (mode === 'Online') return 'Video';
        return mode;
    };

    const handleInterviewFormChange = (e) => {
        const { name, value } = e.target;
        setInterviewForm((f) => ({ ...f, [name]: value }));
    };

    const submitSchedule = async (e) => {
        e.preventDefault();
        if (!interviewTarget) return;
        setScheduling(true);
        setScheduleError(null);
        try {
            await scheduleInterview({
                applicationId: interviewTarget._id,
                scheduledAt: new Date(interviewForm.scheduledAt).toISOString(),
                durationMinutes: Number(interviewForm.durationMinutes) || 30,
                mode: normalizeModeForServer(interviewForm.mode),
                location: interviewForm.location,
                round: interviewForm.round,
                notes: interviewForm.notes,
            });
            setApplicants((prev) =>
                prev.map((a) => (a._id === interviewTarget._id ? { ...a, status: 'Interviewing' } : a))
            );
            setScheduleSuccess(true);
        } catch (err) {
            setScheduleError(err.response?.data?.message || 'Failed to schedule interview.');
        } finally {
            setScheduling(false);
        }
    };

    return (
        <div>
            <Link
                to="/recruiter/jobs"
                className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600 mb-4"
            >
                <ArrowLeft size={16} /> Back to jobs
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Applicants</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        {rows.length} candidate{rows.length !== 1 ? 's' : ''} applied
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={loadRecommendations}
                        disabled={loadingAi}
                        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 dark:bg-slate-700 dark:text-primary-300 rounded-md"
                    >
                        <Sparkles size={16} className={loadingAi ? 'animate-pulse' : ''} />
                        {loadingAi ? 'Scoring candidates...' : 'Refresh AI Matching'}
                    </button>
                    <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <input
                            type="checkbox"
                            checked={sortByMatch}
                            onChange={(e) => setSortByMatch(e.target.checked)}
                            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                        />
                        Sort by AI match
                    </label>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md mb-4 text-sm">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-slate-500 dark:text-slate-400">Loading applicants...</div>
            ) : rows.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-10 text-center text-slate-500 dark:text-slate-400">
                    No applicants yet for this job.
                </div>
            ) : (
                <div className="space-y-3">
                    {rows.map((app) => (
                        <div
                            key={app._id}
                            className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
                        >
                            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                                {/* Candidate info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{app.candidate?.name}</h3>
                                        <StatusBadge status={app.status} />
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{app.candidate?.email}</p>
                                    {app.candidate?.skills?.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {app.candidate.skills.slice(0, 6).map((s) => (
                                                <span
                                                    key={s}
                                                    className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* AI Match % */}
                                <div className="text-center sm:w-28 shrink-0">
                                    <div className={`text-2xl font-bold ${matchColor(app.matchPercentage)}`}>
                                        {app.matchPercentage !== null ? `${Math.round(app.matchPercentage)}%` : '—'}
                                    </div>
                                    <div className="text-xs text-slate-400">AI Match</div>
                                </div>

                                {/* Resume link */}
                                {app.resume?.fileUrl && (
                                    <a
                                        href={app.resume.fileUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 shrink-0"
                                    >
                                        <FileText size={16} /> Resume
                                    </a>
                                )}

                                {/* ATS status dropdown */}
                                <select
                                    value={app.status}
                                    onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                    className="text-sm border border-slate-300 dark:border-slate-600 rounded-md px-2 py-2 dark:bg-slate-700 dark:text-white shrink-0"
                                >
                                    {ATS_STATUSES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>

                                {/* Quick actions */}
                                <div className="flex items-center gap-1 shrink-0">
                                    <button
                                        title="Shortlist"
                                        onClick={() => handleShortlist(app._id)}
                                        className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-700 rounded-md"
                                    >
                                        <CheckCircle2 size={18} />
                                    </button>
                                    <button
                                        title="Reject"
                                        onClick={() => openReject(app)}
                                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-slate-700 rounded-md"
                                    >
                                        <XCircle size={18} />
                                    </button>
                                    <button
                                        title="Schedule interview"
                                        onClick={() => openSchedule(app)}
                                        className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-slate-700 rounded-md"
                                    >
                                        <CalendarPlus size={18} />
                                    </button>
                                    <button
                                        title="Skill gap details"
                                        onClick={() => setExpandedId(expandedId === app._id ? null : app._id)}
                                        className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                                    >
                                        {expandedId === app._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </button>
                                </div>
                            </div>

                            {expandedId === app._id && (
                                <div className="border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30 p-4 sm:p-5">
                                    {app.skillGap ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase mb-2">
                                                    Matching Skills
                                                </p>
                                                <div className="flex flex-wrap gap-1">
                                                    {(app.skillGap.matching_skills || []).length > 0 ? (
                                                        app.skillGap.matching_skills.map((s) => (
                                                            <span key={s} className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                                                                {s}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-xs text-slate-400">None identified</span>
                                                    )}
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-red-500 uppercase mb-2">Missing Skills</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {(app.skillGap.missing_skills || []).length > 0 ? (
                                                        app.skillGap.missing_skills.map((s) => (
                                                            <span key={s} className="text-xs bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 px-2 py-0.5 rounded-full">
                                                                {s}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-xs text-slate-400">None — great fit!</span>
                                                    )}
                                                </div>
                                            </div>
                                            {app.atsScore !== null && (
                                                <div className="sm:col-span-2 text-sm text-slate-500 dark:text-slate-400">
                                                    ATS Score: <span className="font-medium text-slate-700 dark:text-slate-200">{Math.round(app.atsScore)}%</span>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                            <RefreshCw size={14} className="animate-spin" /> AI analysis pending — click "Refresh AI Matching" above.
                                        </p>
                                    )}
                                    {app.notes && (
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
                                            <span className="font-medium">Notes:</span> {app.notes}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Reject modal */}
            <Modal isOpen={!!rejectTarget} onClose={() => setRejectTarget(null)} title="Reject Candidate">
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    Reject <strong>{rejectTarget?.candidate?.name}</strong>'s application? An optional note will be
                    saved internally.
                </p>
                <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    rows={3}
                    placeholder="Reason (optional, internal only)"
                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white mb-4"
                />
                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => setRejectTarget(null)}
                        className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmReject}
                        disabled={rejecting}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-medium rounded-md"
                    >
                        {rejecting ? 'Rejecting...' : 'Confirm Reject'}
                    </button>
                </div>
            </Modal>

            {/* Schedule interview modal */}
            <Modal isOpen={!!interviewTarget} onClose={() => setInterviewTarget(null)} title="Schedule Interview">
                {scheduleSuccess ? (
                    <div className="text-center py-4">
                        <CheckCircle2 className="mx-auto text-emerald-500 mb-3" size={40} />
                        <p className="text-slate-700 dark:text-slate-200 font-medium">Interview scheduled!</p>
                        <button
                            onClick={() => setInterviewTarget(null)}
                            className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <form onSubmit={submitSchedule} className="space-y-4">
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                            Scheduling with <strong>{interviewTarget?.candidate?.name}</strong>
                        </p>
                        {scheduleError && (
                            <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md text-sm">
                                {scheduleError}
                            </div>
                        )}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date & Time</label>
                                <input
                                    type="datetime-local"
                                    name="scheduledAt"
                                    required
                                    value={interviewForm.scheduledAt}
                                    onChange={handleInterviewFormChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Duration (min)</label>
                                <input
                                    type="number"
                                    name="durationMinutes"
                                    value={interviewForm.durationMinutes}
                                    onChange={handleInterviewFormChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Mode</label>
                                <select
                                    name="mode"
                                    value={interviewForm.mode}
                                    onChange={handleInterviewFormChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                >
                                    <option value="Online">Online Interview</option>
                                    <option value="Offline">Offline / In-person Interview</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Round</label>
                                <input
                                    name="round"
                                    value={interviewForm.round}
                                    onChange={handleInterviewFormChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                    placeholder="Screening / Technical / Final"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Meeting Link / Location
                            </label>
                            <input
                                name="location"
                                value={interviewForm.location}
                                onChange={handleInterviewFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                placeholder={interviewForm.mode === 'Offline' ? 'Office address or in-person meeting location' : 'https://meet.google.com/... or video room link'}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Notes</label>
                            <textarea
                                name="notes"
                                rows={2}
                                value={interviewForm.notes}
                                onChange={handleInterviewFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                            />
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setInterviewTarget(null)}
                                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={scheduling}
                                className="px-5 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-medium rounded-md shadow-sm"
                            >
                                {scheduling ? 'Scheduling...' : 'Schedule Interview'}
                            </button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default JobApplicants;
