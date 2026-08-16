<<<<<<< HEAD
import React, { useContext, useEffect, useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const DASHBOARD_ROUTE = {
    Recruiter: '/recruiter-dashboard',
    Candidate: '/candidate-dashboard',
    Admin: '/admin-dashboard',
};

const MainLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isDark, setIsDark] = useState(() => {
        const savedTheme = localStorage.getItem('hireup-theme');
        if (savedTheme) return savedTheme === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('hireup-theme', isDark ? 'dark' : 'light');
    }, [isDark]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
            <header className="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
                <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="text-xl font-extrabold text-primary-600 dark:text-primary-500">
                        <Link to="/">HireUp</Link>
                    </div>

                    <div className="hidden items-center gap-6 md:flex">
                        <Link to="/" className="text-sm font-medium text-slate-600 transition hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-500">
                            Home
                        </Link>
                        <Link to="/contact" className="text-sm font-medium text-slate-600 transition hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-500">
                            Contact
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setIsDark((prev) => !prev)}
                            aria-label="Toggle dark mode"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-primary-400 dark:hover:text-primary-400"
                        >
                            {isDark ? '☀️' : '🌙'}
                        </button>

                        {user ? (
                            <>
                                <span className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline">
                                    Welcome, <span className="font-semibold text-slate-700 dark:text-slate-200">{user.name}</span>
                                </span>
                                <Link
                                    to={DASHBOARD_ROUTE[user.role] || '/'}
                                    className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-medium text-slate-600 transition hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-sm font-medium text-slate-600 transition hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-500">
                                    Login
                                </Link>
                                <Link to="/register" className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700">
                                    Get Started
                                </Link>
                            </div>
                        )}
=======
import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="bg-white dark:bg-slate-900 shadow-sm">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl text-primary-600 dark:text-primary-500">
                        <Link to="/">HireUp</Link>
                    </div>
                    <div className="space-x-4">
                        <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-primary-600">Login</Link>
                        <Link to="/register" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">Get Started</Link>
>>>>>>> origin/vedi
                    </div>
                </nav>
            </header>
            <main className="flex-grow">
                <Outlet />
            </main>
<<<<<<< HEAD
            <footer className="bg-slate-900 py-8 text-white">
                <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-300">
=======
            <footer className="bg-slate-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
>>>>>>> origin/vedi
                    <p>&copy; {new Date().getFullYear()} HireUp. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

<<<<<<< HEAD
export default MainLayout;
=======
export default MainLayout;
>>>>>>> origin/vedi
