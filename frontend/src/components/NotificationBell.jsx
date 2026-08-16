import React, { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { getNotifications, markNotificationRead } from '../services/recruiterApi';

const timeAgo = (dateStr) => {
    const diffMs = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
};

const NotificationBell = () => {
    const [open, setOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);
    const ref = useRef(null);

    const load = async () => {
        setLoading(true);
        try {
            const res = await getNotifications();
            setNotifications(res.data);
        } catch (err) {
            console.error('Failed to load notifications', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
        const interval = setInterval(load, 60000); // poll every 60s
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const unreadCount = notifications.filter((n) => !n.read).length;

    const handleMarkRead = async (id) => {
        setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
        try {
            await markNotificationRead(id);
        } catch (err) {
            console.error('Failed to mark notification read', err);
        }
    };

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen((o) => !o)}
                className="relative text-slate-600 dark:text-slate-300 hover:text-primary-600 p-2 rounded-md"
                aria-label="Notifications"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] leading-none rounded-full h-4 w-4 flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-50 max-h-96 overflow-y-auto">
                    <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 font-semibold text-sm text-slate-900 dark:text-white">
                        Notifications
                    </div>
                    {loading && (
                        <div className="p-4 text-sm text-slate-500 dark:text-slate-400">Loading...</div>
                    )}
                    {!loading && notifications.length === 0 && (
                        <div className="p-4 text-sm text-slate-500 dark:text-slate-400">No notifications yet.</div>
                    )}
                    {!loading &&
                        notifications.map((n) => (
                            <button
                                key={n._id}
                                onClick={() => handleMarkRead(n._id)}
                                className={`w-full text-left px-4 py-3 border-b border-slate-100 dark:border-slate-700/60 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/40 ${
                                    n.read ? 'opacity-60' : ''
                                }`}
                            >
                                <div className="flex items-start gap-2">
                                    {!n.read && <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-500 shrink-0" />}
                                    <div className="flex-1">
                                        <p className="text-sm text-slate-700 dark:text-slate-200">{n.message}</p>
                                        <p className="text-xs text-slate-400 mt-1">{timeAgo(n.createdAt)}</p>
                                    </div>
                                </div>
                            </button>
                        ))}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
