import React, { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Home, User, Settings } from 'lucide-react';

const DashboardLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-slate-100 dark:bg-slate-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-800 shadow-md">
                <div className="h-16 flex items-center px-6 font-bold text-xl text-primary-600 border-b dark:border-slate-700">
                    HireUp
                </div>
                <nav className="p-4 space-y-2">
                    <Link to={`/${user?.role.toLowerCase()}-dashboard`} className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-md">
                        <Home size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-md cursor-pointer">
                        <User size={20} />
                        <span>Profile</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-md cursor-pointer">
                        <Settings size={20} />
                        <span>Settings</span>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white dark:bg-slate-800 shadow-sm flex items-center justify-between px-6">
                    <div className="text-slate-800 dark:text-white font-semibold">
                        Welcome, {user?.name} ({user?.role})
                    </div>
                    <button onClick={handleLogout} className="flex items-center space-x-1 text-slate-600 dark:text-slate-300 hover:text-red-500">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
