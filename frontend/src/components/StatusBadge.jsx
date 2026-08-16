import React from 'react';

const STATUS_STYLES = {
    // Application / ATS statuses
    Applied: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
    Reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    Shortlisted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    Interviewing: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    Offered: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    // Job statuses
    Open: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    Closed: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    Draft: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
    // Interview statuses
    Scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    Completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    Rescheduled: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    'No-Show': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

const StatusBadge = ({ status }) => {
    const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200';
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
