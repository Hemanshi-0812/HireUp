import React, { useState, useEffect } from 'react';
import { Bell, Check, Clock, Briefcase, FileText, Bot, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';

const NotificationDropdown = () => {
    const [open, setOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data);
            setUnreadCount(res.data.filter(n => !n.read).length);
        } catch (error) {
            console.error("Failed to fetch notifications");
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 60000); // Poll every minute
        return () => clearInterval(interval);
    }, []);

    const markAsRead = async (id) => {
        try {
            await api.put(`/notifications/${id}/read`);
            setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error("Failed to mark notification as read");
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'Alert': return <Briefcase className="w-4 h-4 text-primary" />;
            case 'Success': return <Check className="w-4 h-4 text-green-500" />;
            case 'Warning': return <FileText className="w-4 h-4 text-yellow-500" />;
            default: return <Bot className="w-4 h-4 text-blue-500" />;
        }
    };

    return (
        <div className="relative">
            <button 
                onClick={() => setOpen(!open)}
                className="relative p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1.5 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                    </span>
                )}
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)}></div>
                        <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute right-0 mt-2 w-80 sm:w-96 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden z-50 backdrop-blur-xl"
                        >
                            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-accent/30">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-foreground">Notifications</h3>
                                    {unreadCount > 0 && (
                                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-medium">
                                            {unreadCount} new
                                        </span>
                                    )}
                                </div>
                                <button 
                                    onClick={() => setOpen(false)}
                                    className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                            
                            <div className="max-h-[400px] overflow-y-auto">
                                {notifications.length > 0 ? (
                                    <div className="divide-y divide-border/50">
                                        {notifications.map((notification) => (
                                            <div 
                                                key={notification._id} 
                                                className={`p-4 hover:bg-accent/50 transition-colors flex gap-3 cursor-pointer ${!notification.read ? 'bg-primary/5' : ''}`}
                                                onClick={() => !notification.read && markAsRead(notification._id)}
                                            >
                                                <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${!notification.read ? 'bg-background shadow-sm border border-border' : 'bg-transparent'}`}>
                                                    {getIcon(notification.type)}
                                                </div>
                                                <div className="flex-1">
                                                    <p className={`text-sm ${!notification.read ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                                                        {notification.message}
                                                    </p>
                                                    <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground opacity-70">
                                                        <Clock className="w-3 h-3" />
                                                        {new Date(notification.createdAt).toLocaleDateString()}
                                                    </div>
                                                </div>
                                                {!notification.read && (
                                                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-12 flex flex-col items-center justify-center text-center">
                                        <Bell className="w-10 h-10 text-muted-foreground opacity-20 mb-3" />
                                        <p className="text-muted-foreground text-sm">You're all caught up!</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationDropdown;
