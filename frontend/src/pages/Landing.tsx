import { Link } from 'react-router-dom';
import { Bot, GraduationCap, Building, Briefcase, ChevronRight, BarChart3, FileSearch, Sparkles, CheckCircle2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="rounded-full w-9 h-9 border border-slate-200 dark:border-slate-800"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">HireUp</span>
        </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {/* @ts-ignore */}
            <Button variant="ghost" asChild className="hidden md:inline-flex text-muted-foreground hover:text-foreground">
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative px-6 py-24 md:py-32 flex flex-col items-center text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            AI/ML powered recruitment
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl text-balance bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mb-6">
            Hire on real fit, not on keyword luck.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl text-balance mb-10">
            HireUp reads resumes the way a senior recruiter would — extracting skills, scoring candidates against every open role, and telling students exactly which skills stand between them and the job they want.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* @ts-ignore */}
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 text-base shadow-xl shadow-indigo-500/20" asChild>
              <Link to="/auth">Get started <ChevronRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
        </section>

        {/* Stats Row */}
        <section className="px-6 py-16 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
              <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">92%</div>
              <div className="text-slate-600 dark:text-slate-400 font-medium text-sm">Average top-match score on ranked shortlists</div>
            </div>
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">12+</div>
              <div className="text-slate-600 dark:text-slate-400 font-medium text-sm">Modules: Parsing, matching, gaps, readiness, interviews</div>
            </div>
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Zero</div>
              <div className="text-slate-600 dark:text-slate-400 font-medium text-sm">Manual screening. Applicants arrive pre-ranked with skill fit</div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-24 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Everything both sides of hiring need</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">One platform for candidates closing the industry-academia gap and recruiters drowning in resumes.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<FileSearch />}
              title="AI Resume Parser"
              description="Upload a PDF or paste text — skills, education, projects and certifications are extracted automatically."
            />
            <FeatureCard 
              icon={<BarChart3 />}
              title="Match Engine"
              description="Every candidate is scored against a job on skills, experience and depth, then ranked for the recruiter."
            />
            <FeatureCard 
              icon={<CheckCircle2 />}
              title="ATS & Readiness Scores"
              description="Real ATS scoring with an area-by-area breakdown, plus an Industry Readiness Score out of 100."
            />
            <FeatureCard 
              icon={<Sparkles />}
              title="Skill Gap Analysis"
              description="See exactly which required skills are missing for any role, with certifications to close them."
            />
            <FeatureCard 
              icon={<GraduationCap />}
              title="Career Paths & Demand"
              description="AI career-path recommendations and a live view of the skills the platform's jobs demand most."
            />
            <FeatureCard 
              icon={<Briefcase />}
              title="Recruiter Hub"
              description="Generate job descriptions, rank applicants, get interview questions and manage interviews."
            />
          </div>
        </section>

        {/* Teaser Cards */}
        <section className="px-6 py-24 bg-slate-900 dark:bg-slate-950 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:bg-slate-800/80 transition-colors group">
              <div className="bg-blue-500/20 text-blue-400 p-3 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Placement Calendar</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                Never miss a drive date; every company visit, deadline and result day in one shared calendar for your institute.
              </p>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:bg-slate-800/80 transition-colors group">
              <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <Building className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Upcoming Drives</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                A live feed of companies visiting next, roles on offer, eligibility criteria and apply-by dates.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-center flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4">
          <Bot className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">HireUp</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 mb-6">AI-powered placement & recruitment platform.</p>
        <Link to="/auth" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          Sign in to your account
        </Link>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 p-3 rounded-xl w-fit mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
