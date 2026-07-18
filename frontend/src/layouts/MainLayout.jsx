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
                    </div>
                </nav>
            </header>
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-slate-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p>&copy; {new Date().getFullYear()} HireUp. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
