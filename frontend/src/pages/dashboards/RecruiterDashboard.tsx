import { Users, FileText, CheckCircle, Calendar, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RecruiterDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Recruiter Hub</h1>
          <p className="text-sm font-medium text-primary mt-1 mb-1">Recruiter</p>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your drives, review AI-ranked candidates, and schedule interviews.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl">
          <Plus className="w-4 h-4 mr-2" />
          Post a new drive
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<FileText className="w-5 h-5 text-blue-600" />} label="Active Postings" value="3" bg="bg-blue-50 dark:bg-blue-900/20" />
        <StatCard icon={<Users className="w-5 h-5 text-indigo-600" />} label="Total Applicants" value="1,248" bg="bg-indigo-50 dark:bg-indigo-900/20" />
        <StatCard icon={<CheckCircle className="w-5 h-5 text-green-600" />} label="Shortlisted" value="142" bg="bg-green-50 dark:bg-green-900/20" />
        <StatCard icon={<Calendar className="w-5 h-5 text-orange-600" />} label="Interviews this week" value="12" bg="bg-orange-50 dark:bg-orange-900/20" />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Active Pipelines</h2>
        
        <div className="space-y-6">
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-bold text-lg">Software Engineer (L3)</h3>
                <p className="text-sm text-slate-500">Google • On-Campus • Drive: Oct 20</p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl">View Ranked List</Button>
            </div>
            
            {/* Kanban preview */}
            <div className="grid grid-cols-5 gap-4">
              <KanbanColumn title="Applied" count={840} />
              <KanbanColumn title="AI Screened" count={420} active />
              <KanbanColumn title="Shortlisted" count={85} />
              <KanbanColumn title="Interview" count={12} />
              <KanbanColumn title="Offered" count={0} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, bg }: { icon: React.ReactNode, label: string, value: string, bg: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className={`${bg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
    </div>
  );
}

function KanbanColumn({ title, count, active }: { title: string, count: number, active?: boolean }) {
  return (
    <div className={`p-4 rounded-xl border ${active ? 'bg-indigo-50 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800' : 'bg-slate-50 border-slate-200 dark:bg-slate-800/50 dark:border-slate-800'}`}>
      <p className={`text-sm font-semibold mb-1 ${active ? 'text-indigo-900 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300'}`}>{title}</p>
      <p className={`text-2xl font-bold ${active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white'}`}>{count}</p>
    </div>
  );
}
