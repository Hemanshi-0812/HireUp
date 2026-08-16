import React, { useEffect, useState } from 'react';
import { Building2, Globe, MapPin, Image as ImageIcon } from 'lucide-react';
import { getCompanyProfile, saveCompanyProfile } from '../../services/recruiterApi';

const emptyForm = { name: '', description: '', website: '', location: '', logo: '' };

const CompanyProfile = () => {
    const [form, setForm] = useState(emptyForm);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const [hasProfile, setHasProfile] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await getCompanyProfile();
                setForm({
                    name: res.data.name || '',
                    description: res.data.description || '',
                    website: res.data.website || '',
                    location: res.data.location || '',
                    logo: res.data.logo || '',
                });
                setHasProfile(true);
            } catch (err) {
                if (err.response?.status !== 404) {
                    setError('Could not load company profile.');
                }
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);
        setError(null);
        try {
            await saveCompanyProfile(form);
            setHasProfile(true);
            setMessage('Company profile saved successfully.');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save company profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="text-slate-500 dark:text-slate-400">Loading company profile...</div>;
    }

    return (
        <div className="max-w-3xl">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Company Profile</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
                {hasProfile
                    ? 'Update your company details shown to candidates.'
                    : 'Create your company profile before posting jobs.'}
            </p>

            {message && (
                <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 p-3 rounded-md mb-4 text-sm">
                    {message}
                </div>
            )}
            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-md mb-4 text-sm">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 space-y-5"
            >
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        <Building2 size={14} className="inline mr-1 -mt-0.5" /> Company Name
                    </label>
                    <input
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:text-white"
                        placeholder="Acme Inc."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Description
                    </label>
                    <textarea
                        name="description"
                        required
                        rows={4}
                        value={form.description}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:text-white"
                        placeholder="Tell candidates what your company does..."
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            <Globe size={14} className="inline mr-1 -mt-0.5" /> Website
                        </label>
                        <input
                            name="website"
                            type="url"
                            value={form.website}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:text-white"
                            placeholder="https://acme.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            <MapPin size={14} className="inline mr-1 -mt-0.5" /> Location
                        </label>
                        <input
                            name="location"
                            required
                            value={form.location}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:text-white"
                            placeholder="San Francisco, CA"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        <ImageIcon size={14} className="inline mr-1 -mt-0.5" /> Logo URL
                    </label>
                    <input
                        name="logo"
                        type="url"
                        value={form.logo}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:text-white"
                        placeholder="https://acme.com/logo.png"
                    />
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white font-medium rounded-md shadow-sm text-sm"
                    >
                        {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CompanyProfile;
