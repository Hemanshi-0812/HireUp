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
            </div>
        </div>
    );
};

export default RecruiterDashboard;
