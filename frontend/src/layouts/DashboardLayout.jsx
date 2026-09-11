import React, { useContext } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import NotificationBell from '../components/NotificationBell';
import { LogOut, Home, Building2, Briefcase, CalendarClock, Users, Globe, LayoutDashboard } from 'lucide-react';

const NAV_ITEMS = {
    Recruiter: [
        { to: '/recruiter-dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/recruiter/company', label: 'Company Profile', icon: Building2 },
        { to: '/recruiter/jobs', label: 'Jobs & Postings', icon: Briefcase },
        { to: '/recruiter/interviews', label: 'Interviews', icon: CalendarClock },
    ],
    Candidate: [
        { to: '/candidate-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
    Admin: [
        { to: '/admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
};

const DashboardLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = NAV_ITEMS[user?.role] || [];

    return (
        <div className="flex h-screen bg-slate-100 dark:bg-slate-900 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-800 shadow-md flex-shrink-0 flex flex-col justify-between">
                <div>
                    {/* Brand Header */}
                    <div className="h-16 flex items-center justify-between px-6 border-b dark:border-slate-700">
                        <Link to="/" className="font-extrabold text-2xl text-primary-600 dark:text-primary-400 tracking-tight flex items-center gap-2">
                            <span>HireUp</span>
                        </Link>
                        <span className="text-xs bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 font-semibold px-2 py-0.5 rounded-full">
                            {user?.role}
                        </span>
                    </div>

                    {/* Primary Navigation */}
                    <nav className="p-4 space-y-1">
                        <div className="text-xs font-semibold text-slate-400 uppercase px-3 mb-2 tracking-wider">
                            Management Portal
                        </div>
                        {navItems.map(({ to, label, icon: Icon }) => {
                            const active = location.pathname === to || (to !== '/recruiter-dashboard' && location.pathname.startsWith(to));
                            return (
                                <Link
                                    key={to}
                                    to={to}
                                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                        active
                                            ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 shadow-sm'
                                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    }`}
                                >
                                    <Icon size={19} />
                                    <span>{label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Sidebar Footer Link to Home */}
                <div className="p-4 border-t border-slate-150 dark:border-slate-700 space-y-2">
                    <Link
                        to="/"
                        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-600 transition"
                    >
                        <Globe size={18} className="text-primary-600" />
                        <span>Back to Home Page</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 z-10">
                    <div className="flex items-center gap-3">
                        <h2 className="text-slate-800 dark:text-white font-semibold text-base">
                            Welcome back, <span className="text-primary-600 dark:text-primary-400 font-bold">{user?.name}</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Go to Home Page Button */}
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 rounded-lg transition"
                        >
                            <Home size={15} />
                            <span>Home Page</span>
                        </Link>

                        <NotificationBell />

                        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition"
                        >
                            <LogOut size={16} />
                            <span>Logout</span>
                        </button>
                    </div>
                </header>

                {/* Body Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
