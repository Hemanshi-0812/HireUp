import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopNavbar } from '@/components/layout/TopNavbar';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { cn } from '@/lib/utils';

export default function DashboardLayout() {
  const isSidebarOpen = useSelector((state: RootState) => state.dashboard.isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex text-slate-900 dark:text-slate-50 selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div 
        className={cn(
          "flex-1 flex flex-col min-h-screen transition-all duration-300",
          isSidebarOpen ? "ml-[260px]" : "ml-[80px]"
        )}
      >
        {/* Top Header */}
        <TopNavbar />

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50">
          <div className="max-w-[1400px] mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
