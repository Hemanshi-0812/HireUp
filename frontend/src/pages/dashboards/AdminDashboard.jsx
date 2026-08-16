<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminDashboard = () => {
    const [pendingRecruiters, setPendingRecruiters] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [stats, setStats] = useState({
        users: { total: 0, candidates: 0, recruiters: 0 },
        jobs: 0,
        applications: 0,
        companies: 0
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const [pendingRes, statsRes, usersRes] = await Promise.all([
                api.get('/admins/pending-recruiters').catch(() => ({ data: [] })),
                api.get('/admins/analytics').catch(() => ({ data: {} })),
                api.get('/admins/users').catch(() => ({ data: [] }))
            ]);

            setPendingRecruiters(pendingRes.data || []);
            if (statsRes.data && statsRes.data.stats) {
                setStats(statsRes.data.stats);
            }
            setAllUsers(usersRes.data || []);
        } catch (err) {
            console.error('Error fetching admin data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleApprove = async (recruiterId) => {
        try {
            setMessage('');
            setError('');
            const res = await api.put(`/admins/approve-recruiter/${recruiterId}`);
            setMessage(res.data.message || 'Recruiter approved successfully!');
            setPendingRecruiters(pendingRecruiters.filter(r => r._id !== recruiterId));
            fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Error approving recruiter');
        }
    };

    const handleReject = async (recruiterId) => {
        try {
            setMessage('');
            setError('');
            const res = await api.put(`/admins/reject-recruiter/${recruiterId}`);
            setMessage(res.data.message || 'Recruiter request rejected.');
            setPendingRecruiters(pendingRecruiters.filter(r => r._id !== recruiterId));
            fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Error rejecting recruiter');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Admin Control Portal</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage recruiter access, platform users, and recruitment analytics</p>
                </div>
                <button 
                    onClick={fetchData} 
                    className="self-start sm:self-auto px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg transition"
                >
                    🔄 Refresh Data
                </button>
            </div>

            {message && <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-lg text-sm flex items-center justify-between">{message} <button onClick={() => setMessage('')} className="text-emerald-600 font-bold ml-2">✕</button></div>}
            {error && <div className="bg-rose-50 border border-rose-300 text-rose-800 p-4 rounded-lg text-sm flex items-center justify-between">{error} <button onClick={() => setError('')} className="text-rose-600 font-bold ml-2">✕</button></div>}

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Total Registered Users</span>
                        <span className="text-2xl">👥</span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-primary-600 dark:text-primary-400">{stats.users.total || allUsers.length || 0}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Candidates</span>
                        <span className="text-2xl">🎓</span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.users.candidates || 0}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Approved Recruiters</span>
                        <span className="text-2xl">💼</span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.users.recruiters || 0}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-amber-300 dark:border-amber-700 bg-amber-50/20">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">Pending Approvals</span>
                        <span className="text-2xl">⏳</span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-amber-600 dark:text-amber-400">{pendingRecruiters.length}</p>
                </div>
            </div>

            {/* Pending Recruiter Approvals Section */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-800/80">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-lg text-amber-600 dark:text-amber-400 font-bold">
                            🛡️
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pending Recruiter Approvals</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Review and authorize new recruiter accounts before they can access the recruiter portal</p>
                        </div>
                    </div>
                    <span className="bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
                        {pendingRecruiters.length} Pending
                    </span>
                </div>

                <div className="p-6">
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Loading pending requests...</div>
                    ) : pendingRecruiters.length === 0 ? (
                        <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                            <span className="text-4xl block mb-2">🎉</span>
                            <p className="font-medium text-slate-700 dark:text-slate-300">No pending recruiter approval requests!</p>
                            <p className="text-xs text-slate-400 mt-1">When new recruiters register, their requests will appear here for your authorization.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-400">
                                        <th className="py-3 px-4">Recruiter Name</th>
                                        <th className="py-3 px-4">Email Address</th>
                                        <th className="py-3 px-4">Role</th>
                                        <th className="py-3 px-4">Request Date</th>
                                        <th className="py-3 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-sm">
                                    {pendingRecruiters.map((recruiter) => (
                                        <tr key={recruiter._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                                            <td className="py-4 px-4 font-semibold text-slate-900 dark:text-white">
                                                {recruiter.name}
                                            </td>
                                            <td className="py-4 px-4 text-slate-600 dark:text-slate-300">
                                                {recruiter.email}
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                    {recruiter.role}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-slate-500 text-xs">
                                                {new Date(recruiter.createdAt || Date.now()).toLocaleDateString()}
                                            </td>
                                            <td className="py-4 px-4 text-right space-x-2">
                                                <button
                                                    onClick={() => handleApprove(recruiter._id)}
                                                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-md shadow-sm transition"
                                                >
                                                    ✓ Approve Account
                                                </button>
                                                <button
                                                    onClick={() => handleReject(recruiter._id)}
                                                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-md shadow-sm transition"
                                                >
                                                    ✕ Reject
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* All Platform Users */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">All Users Directory</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-400 uppercase">
                                <th className="py-3 px-4">Name</th>
                                <th className="py-3 px-4">Email</th>
                                <th className="py-3 px-4">Role</th>
                                <th className="py-3 px-4">Approval Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {allUsers.map((u) => (
                                <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">{u.name}</td>
                                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{u.email}</td>
                                    <td className="py-3 px-4">
                                        <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                            u.role === 'Admin' ? 'bg-rose-100 text-rose-700' :
                                            u.role === 'Recruiter' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                            u.approvalStatus === 'Approved' || u.isApproved ? 'bg-emerald-100 text-emerald-800' :
                                            u.approvalStatus === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                                        }`}>
                                            {u.approvalStatus || (u.isApproved ? 'Approved' : 'Pending')}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
=======
import React from 'react';

const AdminDashboard = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Total Users</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">1,254</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Candidates</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">1,020</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Recruiters</h3>
                    <p className="mt-2 text-3xl font-bold text-primary-600">234</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">System Health</h3>
                    <p className="mt-2 text-3xl font-bold text-green-500">100%</p>
                </div>
            </div>
            
            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Platform Overview</h3>
                <p className="text-slate-600 dark:text-slate-400">Admin controls, user management, and AI service metrics will be implemented here.</p>
>>>>>>> origin/vedi
            </div>
        </div>
    );
};

export default AdminDashboard;
