import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, Users, Sparkles, X as XIcon, CalendarPlus } from 'lucide-react';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import {
    getRecruiterJobs,
    createJob,
    updateJob,
    deleteJob,
    generateJobDescription,
} from '../../services/recruiterApi';

const emptyForm = {
    title: '',
    description: '',
    requirementsText: '',
    location: '',
    type: 'Full-time',
    status: 'Open',
    salaryMin: '',
    salaryMax: '',
    currency: 'USD',
};

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];
const JOB_STATUSES = ['Open', 'Draft', 'Closed'];

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // filters
    const [keyword, setKeyword] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');

    // modal / form state
    const [modalOpen, setModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState(null);
    const [generating, setGenerating] = useState(false);

    // delete confirmation
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const loadJobs = async () => {
        setLoading(true);
        try {
            const res = await getRecruiterJobs();
            setJobs(res.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load jobs.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadJobs();
    }, []);

    const filteredJobs = useMemo(() => {
        return jobs.filter((job) => {
            const matchesKeyword =
                !keyword ||
                job.title.toLowerCase().includes(keyword.toLowerCase()) ||
                (job.location || '').toLowerCase().includes(keyword.toLowerCase());
            const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
            const matchesType = typeFilter === 'All' || job.type === typeFilter;
            return matchesKeyword && matchesStatus && matchesType;
        });
    }, [jobs, keyword, statusFilter, typeFilter]);

    const openCreateModal = () => {
        setEditingJob(null);
        setForm(emptyForm);
        setFormError(null);
        setModalOpen(true);
    };

    const openEditModal = (job) => {
        setEditingJob(job);
        setForm({
            title: job.title || '',
            description: job.description || '',
            requirementsText: (job.requirements || []).join(', '),
            location: job.location || '',
            type: job.type || 'Full-time',
            status: job.status || 'Open',
            salaryMin: job.salaryRange?.min ?? '',
            salaryMax: job.salaryRange?.max ?? '',
            currency: job.salaryRange?.currency || 'USD',
        });
        setFormError(null);
        setModalOpen(true);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    const handleGenerateDescription = async () => {
        if (!form.title) {
            setFormError('Enter a job title first so AI knows what to write about.');
            return;
        }
        setGenerating(true);
        setFormError(null);
        try {
            const res = await generateJobDescription(
                form.title,
                form.requirementsText || 'General industry skills',
                'Our Company'
            );

            const generated =
                res.data?.jobDescription ||
                res.data?.job_description ||
                res.data?.description ||
                '';

            if (!generated) {
                throw new Error('AI returned an empty description.');
            }

            setForm((f) => ({ ...f, description: generated }));
        } catch (err) {
            setFormError(err.response?.data?.message || err.message || 'AI generation failed. Try again or write manually.');
        } finally {
            setGenerating(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setFormError(null);

        const payload = {
            title: form.title,
            description: form.description,
            requirements: form.requirementsText
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            location: form.location,
            type: form.type,
            status: form.status,
            salaryRange: {
                min: form.salaryMin ? Number(form.salaryMin) : undefined,
                max: form.salaryMax ? Number(form.salaryMax) : undefined,
                currency: form.currency || 'USD',
            },
        };

        try {
            if (editingJob) {
                await updateJob(editingJob._id, payload);
            } else {
                await createJob(payload);
            }
            setModalOpen(false);
            loadJobs();
        } catch (err) {
            setFormError(err.response?.data?.message || 'Failed to save job. Do you have a company profile set up?');
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await deleteJob(deleteTarget._id);
            setDeleteTarget(null);
            loadJobs();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete job.');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Job Postings</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        Manage your open roles and track applicants.
                    </p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md shadow-sm"
                >
                    <Plus size={16} /> Post a Job
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Search by title or location..."
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-800 dark:text-white"
                >
                    <option value="All">All statuses</option>
                    {JOB_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-800 dark:text-white"
                >
                    <option value="All">All types</option>
                    {JOB_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                </select>
            </div>

            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md mb-4 text-sm">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-slate-500 dark:text-slate-400">Loading jobs...</div>
            ) : filteredJobs.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-10 text-center">
                    <p className="text-slate-500 dark:text-slate-400 mb-4">
                        {jobs.length === 0 ? "You haven't posted any jobs yet." : 'No jobs match your filters.'}
                    </p>
                    {jobs.length === 0 && (
                        <button
                            onClick={openCreateModal}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md"
                        >
                            <Plus size={16} /> Post your first job
                        </button>
                    )}
                </div>
            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                        <thead className="bg-slate-50 dark:bg-slate-900/40">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Title</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Location</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Type</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Applicants</th>
                                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {filteredJobs.map((job) => (
                                <tr key={job._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                                    <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">{job.title}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{job.location || '—'}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{job.type}</td>
                                    <td className="px-4 py-3 text-sm"><StatusBadge status={job.status} /></td>
                                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                                        {(job.applicants || []).length}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <Link
                                                to={`/recruiter/jobs/${job._id}/applicants`}
                                                title="View applicants and schedule interviews"
                                                className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-slate-700 rounded-md"
                                            >
                                                <Users size={16} />
                                            </Link>
                                            <Link
                                                to={`/recruiter/jobs/${job._id}/applicants`}
                                                title="Schedule interview"
                                                className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-700 rounded-md"
                                            >
                                                <CalendarPlus size={16} />
                                            </Link>
                                            <button
                                                title="Edit job"
                                                onClick={() => openEditModal(job)}
                                                className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-slate-700 rounded-md"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                                title="Delete job"
                                                onClick={() => setDeleteTarget(job)}
                                                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-slate-700 rounded-md"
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
            )}

            {/* Create / Edit Modal */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingJob ? 'Edit Job' : 'Post a New Job'}
                maxWidth="max-w-2xl"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    {formError && (
                        <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md text-sm">
                            {formError}
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Title</label>
                        <input
                            name="title"
                            required
                            value={form.title}
                            onChange={handleFormChange}
                            className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Senior Frontend Engineer"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                            <button
                                type="button"
                                onClick={handleGenerateDescription}
                                disabled={generating}
                                className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 disabled:opacity-60"
                            >
                                <Sparkles size={14} /> {generating ? 'Generating...' : 'Generate with AI'}
                            </button>
                        </div>
                        <textarea
                            name="description"
                            required
                            rows={6}
                            value={form.description}
                            onChange={handleFormChange}
                            className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Describe the role, responsibilities and what makes this opportunity great..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Requirements <span className="text-slate-400 font-normal">(comma-separated skills)</span>
                        </label>
                        <input
                            name="requirementsText"
                            value={form.requirementsText}
                            onChange={handleFormChange}
                            className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                            placeholder="React, Node.js, MongoDB, REST APIs"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Remote / New York, NY"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                            <select
                                name="type"
                                value={form.type}
                                onChange={handleFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                            >
                                {JOB_TYPES.map((t) => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Min Salary</label>
                            <input
                                name="salaryMin"
                                type="number"
                                value={form.salaryMin}
                                onChange={handleFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                placeholder="80000"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Max Salary</label>
                            <input
                                name="salaryMax"
                                type="number"
                                value={form.salaryMax}
                                onChange={handleFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                                placeholder="120000"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                            <select
                                name="status"
                                value={form.status}
                                onChange={handleFormChange}
                                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm dark:bg-slate-700 dark:text-white"
                            >
                                {JOB_STATUSES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="px-5 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-medium rounded-md shadow-sm"
                        >
                            {saving ? 'Saving...' : editingJob ? 'Save Changes' : 'Post Job'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete confirmation */}
            <Modal
                isOpen={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                title="Delete Job Posting"
            >
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                    Are you sure you want to delete <strong>{deleteTarget?.title}</strong>? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => setDeleteTarget(null)}
                        className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmDelete}
                        disabled={deleting}
                        className="inline-flex items-center gap-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-medium rounded-md"
                    >
                        <XIcon size={14} /> {deleting ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default Jobs;
