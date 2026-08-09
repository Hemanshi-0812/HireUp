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
            </div>
        </div>
    );
};

export default AdminDashboard;
