import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Briefcase, Users, BrainCircuit, Plus, Sparkles, ChevronRight, Loader2 } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const RecruiterDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);
    const [jobs, setJobs] = useState([]);
    
    const [stats, setStats] = useState({
        activeJobs: 0,
        totalApplicants: 0,
        shortlisted: 0
    });
    const location = useLocation();

    useEffect(() => {
        const path = location.pathname.split('/').pop();
        switch (path) {
            case 'jobs': setActiveTab('jobs'); break;
            case 'ai': setActiveTab('ai-insights'); break;
            case 'profile': setActiveTab('profile'); break;
            case 'settings': setActiveTab('settings'); break;
            case 'recruiter-dashboard': setActiveTab('overview'); break;
            // default: setActiveTab('overview');
        }
    }, [location.pathname]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // In a real app we'd fetch profile + jobs
                const res = await api.get('/recruiters/jobs');
                const fetchedJobs = res.data || [];
                setJobs(fetchedJobs);
                
                // Calculate rough stats for demo purposes based on jobs
                let applicants = 0;
                let active = 0;
                fetchedJobs.forEach(job => {
                    if (job.status === 'Open') active++;
                    applicants += job.applicants?.length || 0;
                });
                
                setStats({
                    activeJobs: active,
                    totalApplicants: applicants,
                    shortlisted: Math.floor(applicants * 0.1) // Mock data for demo
                });
            } catch (err) {
                console.error("Failed to fetch recruiter data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'jobs', label: 'Active Jobs', icon: <Briefcase className="w-4 h-4" /> },
        { id: 'applicants', label: 'Applicants', icon: <Users className="w-4 h-4" /> },
        { id: 'ai-insights', label: 'AI Insights', icon: <BrainCircuit className="w-4 h-4" /> },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 transition hover:shadow-md hover:border-primary/30 group">
                                <h3 className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" /> Active Jobs
                                </h3>
                                <p className="mt-2 text-4xl font-bold text-foreground">{stats.activeJobs}</p>
                            </div>
                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 transition hover:shadow-md hover:border-primary/30 group">
                                <h3 className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                    <Users className="w-4 h-4" /> Total Applicants
                                </h3>
                                <p className="mt-2 text-4xl font-bold text-foreground">{stats.totalApplicants}</p>
                            </div>
                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 transition hover:shadow-md hover:border-primary/30 group">
                                <h3 className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-primary" /> AI Shortlisted
                                </h3>
                                <p className="mt-2 text-4xl font-bold text-foreground">{stats.shortlisted}</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-card/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50 h-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                                            Recent Job Postings
                                        </h3>
                                        <Button variant="ghost" size="sm" onClick={() => setActiveTab('jobs')} className="text-primary">
                                            View All <ChevronRight className="w-4 h-4 ml-1" />
                                        </Button>
                                    </div>
                                    
                                    {jobs.length > 0 ? (
                                        <div className="space-y-4">
                                            {jobs.slice(0, 3).map((job) => (
                                                <div key={job._id} className="p-4 bg-background/50 border border-border/50 rounded-xl flex items-center justify-between hover:border-primary/40 transition">
                                                    <div>
                                                        <h4 className="font-medium text-foreground">{job.title}</h4>
                                                        <p className="text-sm text-muted-foreground">{job.location} • {job.applicants?.length || 0} applicants</p>
                                                    </div>
                                                    <Badge variant={job.status === 'Open' ? 'default' : 'secondary'} className={job.status === 'Open' ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20 shadow-none border-none' : ''}>
                                                        {job.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <p className="text-muted-foreground mb-4">You haven't posted any jobs yet.</p>
                                            <Button onClick={() => setActiveTab('jobs')}>
                                                <Plus className="w-4 h-4 mr-2" /> Post a Job
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <div className="lg:col-span-1">
                                <Card className="bg-gradient-to-br from-primary/10 via-background to-background border-primary/20 shadow-lg h-full relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <BrainCircuit className="w-32 h-32 text-primary" />
                                    </div>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-primary">
                                            <BrainCircuit className="w-5 h-5" /> HireUp AI
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 relative z-10">
                                        <p className="text-sm text-muted-foreground">
                                            Let our AI analyze your applicants. We'll automatically score them against your job requirements and rank the best candidates.
                                        </p>
                                        <ul className="space-y-3 mt-4 text-sm font-medium">
                                            <li className="flex items-center gap-2 text-foreground/80">
                                                <Sparkles className="w-4 h-4 text-primary" /> Instant ATS Scoring
                                            </li>
                                            <li className="flex items-center gap-2 text-foreground/80">
                                                <Sparkles className="w-4 h-4 text-primary" /> Skill Gap Analysis
                                            </li>
                                            <li className="flex items-center gap-2 text-foreground/80">
                                                <Sparkles className="w-4 h-4 text-primary" /> Top Candidate Ranking
                                            </li>
                                        </ul>
                                        <Button className="w-full mt-6" variant="default" onClick={() => setActiveTab('ai-insights')}>
                                            View AI Insights
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </motion.div>
                );
            case 'jobs':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-foreground">Active Job Postings</h2>
                                <p className="text-muted-foreground">Manage your current job listings.</p>
                            </div>
                            <Button>
                                <Plus className="w-4 h-4 mr-2" /> Create Job
                            </Button>
                        </div>
                        
                        {/* Placeholder for Job List Component */}
                        <div className="bg-card/50 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50 text-center py-16">
                            <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-medium text-foreground">Job Management</h3>
                            <p className="text-muted-foreground max-w-md mx-auto mt-2">The full job management module will be loaded here.</p>
                        </div>
                    </motion.div>
                );
            case 'applicants':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-foreground">Applicant Tracking</h2>
                            <p className="text-muted-foreground">Review and manage candidates who have applied.</p>
                        </div>
                        <div className="bg-card/50 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50 text-center py-16">
                            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-medium text-foreground">Applicant Tracking System</h3>
                            <p className="text-muted-foreground max-w-md mx-auto mt-2">The ATS Kanban board and applicant lists will be displayed here.</p>
                        </div>
                    </motion.div>
                );
            case 'ai-insights':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-foreground">AI Recruiting Insights</h2>
                            <p className="text-muted-foreground">AI-powered analytics and candidate ranking.</p>
                        </div>
                        <div className="bg-card/50 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50 text-center py-16">
                            <BrainCircuit className="w-12 h-12 text-primary mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-foreground">HireUp AI Engine</h3>
                            <p className="text-muted-foreground max-w-md mx-auto mt-2">Advanced candidate matching, resume parsing results, and market insights will be available here.</p>
                        </div>
                    </motion.div>
                );
            case 'profile':
            case 'settings':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="bg-card/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50 text-center py-16">
                            <h3 className="text-xl font-semibold text-foreground mb-2 capitalize">{activeTab}</h3>
                            <p className="text-muted-foreground">This section is currently under construction. Check back soon!</p>
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                        Recruiter <span className="text-primary">Dashboard</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">Manage your job postings and find top talent faster.</p>
                </div>
            </motion.div>

            {/* Premium Tabs */}
            <div className="bg-card/30 p-1.5 rounded-2xl border border-border/50 backdrop-blur-sm inline-flex flex-wrap gap-1 md:gap-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 outline-none
                            ${activeTab === tab.id 
                                ? 'text-primary' 
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                            }
                        `}
                    >
                        {activeTab === tab.id && (
                            <motion.div 
                                layoutId="recruiter-active-tab"
                                className="absolute inset-0 bg-background shadow-sm rounded-xl border border-border/50"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                            {tab.icon} {tab.label}
                        </span>
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <AnimatePresence mode="wait">
                {renderContent()}
            </AnimatePresence>
        </div>
    );
};

export default RecruiterDashboard;
