import React, { useContext, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, User, Settings, Briefcase, Calendar, Bell, Moon, Sun, Menu, X, FileText, ChevronDown } from 'lucide-react';
import NotificationDropdown from '../components/ui/NotificationDropdown';
import GlobalSearch from '../components/ui/GlobalSearch';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isRecruiter = user?.role === 'Recruiter';
    const basePath = isRecruiter ? '/recruiter-dashboard' : '/candidate-dashboard';

    // The new top navigation structure
    const navItems = isRecruiter ? [
        { name: 'Dashboard', path: basePath },
        { name: 'Jobs', path: `${basePath}/jobs` },
        { name: 'Applicants', path: `${basePath}/applicants` },
        { name: 'Messages', path: `${basePath}/messages` }
    ] : [
        { name: 'Dashboard', path: basePath },
        { name: 'Jobs', path: `${basePath}/jobs` },
        { name: 'Applications', path: `${basePath}/applications` },
        { name: 'Preparation Roadmap', path: `${basePath}/roadmap` },
        { name: 'Upcoming Drives', path: `${basePath}/drives` },
        { name: 'Messages', path: `${basePath}/messages` }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 transition-colors duration-300">
            {/* Top Navbar */}
            <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-card/80 border-b border-border/50 shadow-sm">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                    
                    {/* Left: Logo & Desktop Nav */}
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                <span className="font-bold text-primary text-xl tracking-tight">H</span>
                            </div>
                            <span className="font-bold text-xl text-foreground tracking-tight group-hover:text-primary transition-colors hidden sm:block">
                                HireUp
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.path || (item.path !== basePath && location.pathname.startsWith(item.path));
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors
                                            ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}
                                        `}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="navbar-active"
                                                className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <div className="hidden sm:block">
                            <GlobalSearch />
                        </div>
                        
                        <button 
                            onClick={toggleTheme}
                            className="w-9 h-9 rounded-full bg-accent/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <NotificationDropdown />

                        {/* Profile Dropdown */}
                        <div className="relative hidden md:block">
                            <button 
                                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-border/50 hover:bg-accent/50 transition-colors focus:outline-none"
                            >
                                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <span className="text-sm font-medium hidden lg:block max-w-[100px] truncate">{user?.name}</span>
                                <ChevronDown size={14} className="text-muted-foreground" />
                            </button>

                            <AnimatePresence>
                                {profileDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)}></div>
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute right-0 mt-2 w-56 bg-card border border-border shadow-xl rounded-xl overflow-hidden z-50 py-1"
                                        >
                                            <div className="px-4 py-3 border-b border-border/50 bg-accent/20">
                                                <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                                                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                                            </div>
                                            
                                            <div className="py-1">
                                                {!isRecruiter && (
                                                    <Link 
                                                        to={`${basePath}/profile`}
                                                        onClick={() => setProfileDropdownOpen(false)}
                                                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                                    >
                                                        <FileText size={16} /> My Resumes
                                                    </Link>
                                                )}
                                                <Link 
                                                    to={`${basePath}/settings`}
                                                    onClick={() => setProfileDropdownOpen(false)}
                                                    className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                                >
                                                    <Settings size={16} /> Account Settings
                                                </Link>
                                            </div>
                                            
                                            <div className="border-t border-border/50 py-1">
                                                <button 
                                                    onClick={handleLogout} 
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                                                >
                                                    <LogOut size={16} /> Sign out
                                                </button>
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button 
                            className="md:hidden w-9 h-9 rounded-lg bg-accent/50 flex items-center justify-center text-foreground hover:bg-accent transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-border/50 bg-card overflow-hidden"
                        >
                            <nav className="flex flex-col p-4 space-y-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 text-sm font-medium rounded-lg hover:bg-accent/50 transition-colors text-foreground"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                                <div className="border-t border-border/50 my-2 pt-2">
                                    {!isRecruiter && (
                                        <Link 
                                            to={`${basePath}/profile`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="px-4 py-3 flex items-center gap-2 text-sm font-medium rounded-lg hover:bg-accent/50 transition-colors text-muted-foreground"
                                        >
                                            <FileText size={16} /> My Resumes
                                        </Link>
                                    )}
                                    <Link 
                                        to={`${basePath}/settings`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 flex items-center gap-2 text-sm font-medium rounded-lg hover:bg-accent/50 transition-colors text-muted-foreground"
                                    >
                                        <Settings size={16} /> Account Settings
                                    </Link>
                                    <button 
                                        onClick={handleLogout} 
                                        className="w-full text-left px-4 py-3 flex items-center gap-2 text-sm font-medium rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                                    >
                                        <LogOut size={16} /> Sign out
                                    </button>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 relative overflow-x-hidden">
                {/* Glowing Orbs in background */}
                <div className="absolute top-0 left-[-10%] w-[40%] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10"></div>
                <div className="absolute bottom-0 right-[-10%] w-[30%] h-[300px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10"></div>
                
                <div className="max-w-[1400px] mx-auto p-4 md:p-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Outlet />
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
