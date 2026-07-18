import React from 'react';

const CandidateDashboard = () => {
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
                    <p className="mt-2 text-3xl font-bold text-primary-600">2</p>
                </div>
            </div>
            
            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recommended Jobs</h3>
                <p className="text-slate-600 dark:text-slate-400">AI job matching features will be implemented here.</p>
            </div>
        </div>
    );
};

export default CandidateDashboard;
