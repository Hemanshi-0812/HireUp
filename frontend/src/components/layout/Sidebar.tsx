import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Briefcase, 
  Send, 
  FileText, 
  Bot, 
  Map, 
  Users, 
  Trophy, 
  Settings,
  BrainCircuit,
  User,
  Building,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

const candidateNavItems = [
  { name: 'Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard },
  { name: 'Profile', href: '/candidate/profile', icon: User },
  { name: 'Jobs', href: '/candidate/jobs', icon: Briefcase },
  { name: 'Placement Calendar', href: '/candidate/calendar', icon: Calendar },
  { name: 'Resume', href: '/candidate/resume', icon: FileText },
  { name: 'Skill Analytics', href: '/candidate/skills', icon: BrainCircuit },
  { name: 'Career Assistant', href: '/candidate/career-assistant', icon: Bot },
  { name: 'Interview Prep', href: '/candidate/interview-prep', icon: Users },
  { name: 'Settings', href: '/candidate/settings', icon: Settings },
];

const adminNavItems = [
  { name: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Companies', href: '/admin/companies', icon: Building },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

const recruiterNavItems = [
  { name: 'Dashboard', href: '/recruiter/dashboard', icon: LayoutDashboard },
  { name: 'Profile', href: '/recruiter/profile', icon: Building },
  { name: 'Jobs', href: '/recruiter/jobs', icon: Briefcase },
  { name: 'Settings', href: '/recruiter/settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();
  const isSidebarOpen = useSelector((state: RootState) => state.dashboard.isSidebarOpen);
  
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isRecruiterRoute = location.pathname.startsWith('/recruiter');
  
  const navItems = isAdminRoute ? adminNavItems : (isRecruiterRoute ? recruiterNavItems : candidateNavItems);

  return (
    <aside 
      className={cn(
        "bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed inset-y-0 left-0 z-20 transition-all duration-300",
        isSidebarOpen ? "w-[260px]" : "w-[80px]"
      )}
    >
      <div className="h-16 flex items-center px-4 border-b border-slate-200/50 dark:border-slate-800/50">
        <Link to="/" className={cn("flex items-center gap-3 hover:opacity-80 transition-opacity", !isSidebarOpen && "justify-center w-full")}>
          <div className="bg-indigo-600 p-2 rounded-xl flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white truncate">HireUp</span>}
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                isSidebarOpen ? "px-3 py-2.5" : "p-3 justify-center",
                isActive
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
              )}
              title={!isSidebarOpen ? item.name : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.5 : 2} />
              {isSidebarOpen && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
