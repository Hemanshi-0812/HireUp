import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Video, Phone, MapPin, Star, PlayCircle } from 'lucide-react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { getRecruiterInterviews, updateInterview } from '../../services/recruiterApi';

const MODE_ICON = { Video, Phone, 'In-Person': MapPin, Online: Video, Offline: MapPin };

const STATUS_FILTERS = ['All', 'Scheduled', 'Completed', 'Cancelled', 'Rescheduled', 'No-Show'];

const Interviews = () => {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [statusFilter, setStatusFilter] = useState('All');

    const [editTarget, setEditTarget] = useState(null);
    const [editForm, setEditForm] = useState({ scheduledAt: '', status: 'Scheduled', feedback: '', rating: '' });
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);

    const load = async () => {
        setLoading(true);
        try {
            const params = statusFilter !== 'All' ? { status: statusFilter } : undefined;
            const res = await getRecruiterInterviews(params);
            setInterviews(res.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load interviews.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [statusFilter]);

    const sorted = useMemo(
        () => [...interviews].sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt)),
        [interviews]
    );

    const openEdit = (interview) => {
        setEditTarget(interview);
        setEditForm({
            scheduledAt: interview.scheduledAt ? new Date(interview.scheduledAt).toISOString().slice(0, 16) : '',
            status: interview.status,
            feedback: interview.feedback || '',
            rating: interview.rating || '',
        });
        setSaveError(null);
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm((f) => ({ ...f, [name]: value }));
    };

    const submitEdit = async (e) => {
        e.preventDefault();
        if (!editTarget) return;
        setSaving(true);
        setSaveError(null);
        try {
            const payload = {
                status: editForm.status,
                feedback: editForm.feedback,
            };
            if (editForm.rating) payload.rating = Number(editForm.rating);
            if (editForm.status === 'Rescheduled' && editForm.scheduledAt) {
                payload.scheduledAt = new Date(editForm.scheduledAt).toISOString();
            }
            await updateInterview(editTarget._id, payload);
            setEditTarget(null);
            load();
        } catch (err) {
            setSaveError(err.response?.data?.message || 'Failed to update interview.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Interviews</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        All interviews you've scheduled across your job postings.
                    </p>
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-800 dark:text-white"
                >
                    {STATUS_FILTERS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>

            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md mb-4 text-sm">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-slate-500 dark:text-slate-400">Loading interviews...</div>
            ) : sorted.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-10 text-center text-slate-500 dark:text-slate-400">
                    No interviews found. Schedule one from a job's applicant list.
                </div>
            ) : (
                <div className="space-y-3">
                    {sorted.map((iv) => {
                        const ModeIcon = MODE_ICON[iv.mode] || Video;
                        return (
                            <button
                                key={iv._id}
                                onClick={() => openEdit(iv)}
                                className="w-full text-left bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-primary-300 dark:hover:border-primary-600"
                            >
                                <div className="flex items-center gap-3 sm:w-56 shrink-0">
                                    <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-600 dark:text-primary-300">
                                        <CalendarClock size={18} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">{iv.candidate?.name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{iv.job?.title}</p>
                                    </div>
                                </div>
                                <div className="flex-1 text-sm text-slate-600 dark:text-slate-300">
                                    {new Date(iv.scheduledAt).toLocaleString(undefined, {
                                        weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                                    })}
                                    <span className="mx-2 text-slate-300 dark:text-slate-600">•</span>
                                    {iv.round}
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                                        iv.mode === 'In-Person' || iv.mode === 'Offline'
                                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'
                                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                                    }`}>
                                        <ModeIcon size={12} />
                                        {iv.mode === 'In-Person' || iv.mode === 'Offline' ? 'In-person' : 'Online'}
                                    </span>
                                </div>
                                {iv.rating && (
                                    <div className="flex items-center gap-1 text-sm text-amber-500 shrink-0">
                                        <Star size={15} fill="currentColor" /> {iv.rating}/5
                                    </div>
                                )}
                                <div className="flex items-center gap-2 shrink-0">
                                    <StatusBadge status={iv.status} />
                                    {iv.mode === 'In-Person' || iv.mode === 'Offline' ? (
                                        <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200">
                                            <MapPin size={14} />
                                            In-person
                                        </span>
                                    ) : (
                                        <Link
                                            to={`/recruiter/interviews/${iv._id}/live`}
                                            state={{ interview: iv }}
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center gap-1 rounded-md bg-primary-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-primary-700"
                                        >
                                            <PlayCircle size={14} />
                                            Join Live
                                        </Link>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Manage Interview">
                {editTarget && (
                    <form onSubmit={submitEdit} className="space-y-4">
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                            <strong>{editTarget.candidate?.name}</strong> — {editTarget.job?.title}
                        </p>
                        {saveError && (
                            <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md text-sm">
                                {saveError}
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                            <select
                                name="status"
                                value={editForm.status}
                                onChange={handleEditChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                            >
                                {['Scheduled', 'Completed', 'Cancelled', 'Rescheduled', 'No-Show'].map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                        {editForm.status === 'Rescheduled' && (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">New Date & Time</label>
                                <input
                                    type="datetime-local"
                                    name="scheduledAt"
                                    value={editForm.scheduledAt}
                                    onChange={handleEditChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                />
                            </div>
                        )}
                        {editForm.status === 'Completed' && (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Rating (1-5)</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    name="rating"
                                    value={editForm.rating}
                                    onChange={handleEditChange}
                                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                />
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Feedback</label>
                            <textarea
                                name="feedback"
                                rows={3}
                                value={editForm.feedback}
                                onChange={handleEditChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                            />
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setEditTarget(null)}
                                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="px-5 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-medium rounded-md shadow-sm"
                            >
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default Interviews;
