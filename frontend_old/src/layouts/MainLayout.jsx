import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const BrandLogo = () => (
    <div className="flex items-center gap-3">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-lg ring-1 ring-white/20">
            <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="4" opacity="0.15" />
                <path d="M18 42C18 37.5817 21.5817 34 26 34H38C42.4183 34 46 37.5817 46 42" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M24 26C24 22.6863 26.6863 20 30 20C33.3137 20 36 22.6863 36 26" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M34 20L46 20L46 32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M42 26L50 26" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
        </div>
        <div>
            <Link to="/" className="font-semibold text-xl text-slate-900 dark:text-white tracking-tight">HireUp</Link>
            <p className="text-xs text-slate-500 dark:text-slate-400">Find Talent. Build Future.</p>
        </div>
    </div>
);

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <header className="bg-white/90 backdrop-blur-sm dark:bg-slate-950/95 shadow-sm border-b border-slate-200/70 dark:border-slate-800">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <BrandLogo />
                    <div className="hidden md:flex items-center gap-4">
                        <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition">Login</Link>
                        <Link to="/register" className="inline-flex items-center rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-500/20 transition hover:bg-primary-700">Get Started</Link>
                    </div>
                </nav>
            </header>
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-slate-950 text-slate-400 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p>&copy; {new Date().getFullYear()} HireUp. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
