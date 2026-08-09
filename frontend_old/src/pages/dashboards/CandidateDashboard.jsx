import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../services/api';
import ProfileForm from '../../components/candidate/ProfileForm';
import ResumeUpload from '../../components/candidate/ResumeUpload';
import AnalyticsDashboard from '../../components/candidate/AnalyticsDashboard';
import AIAssistant from '../../components/candidate/AIAssistant';
import IndustryReadinessChart from '../../components/candidate/IndustryReadinessChart';
import CareerPathRecommendations from '../../components/candidate/CareerPathRecommendations';
import RecentActivity from '../../components/candidate/RecentActivity';
import UpcomingInterviews from '../../components/candidate/UpcomingInterviews';
import PlacementCalendar from '../../components/candidate/PlacementCalendar';
import UpcomingDrives, { upcomingDrivesData } from '../../components/candidate/UpcomingDrives';
import PersonalizedTaskPlanner from '../../components/candidate/PersonalizedTaskPlanner';
import InteractiveStats from '../../components/candidate/InteractiveStats';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, LineChart, Bot, User, FileText, Briefcase, ChevronRight, Target, Award, Shield, CheckCircle2, Trophy, Clock, Search, Calendar, Settings } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

const CandidateDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [profile, setProfile] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [stats, setStats] = useState(null);
    const [timeline, setTimeline] = useState([]);
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const path = location.pathname.split('/').pop();
        switch (path) {
            case 'profile': setActiveTab('resumes'); break; // "My Resumes" links to /profile per our DashboardLayout, wait DashboardLayout links to /profile.
            case 'settings': setActiveTab('settings'); break;
            case 'jobs': setActiveTab('jobs'); break;
            case 'applications': setActiveTab('applications'); break;
            case 'roadmap': setActiveTab('roadmap'); break;
            case 'drives': setActiveTab('drives'); break;
            case 'messages': setActiveTab('messages'); break;
            case 'candidate-dashboard': setActiveTab('overview'); break;
            default: setActiveTab('overview');
        }
    }, [location.pathname]);

    const fetchDashboardData = async () => {
        try {
            const [profileRes, recRes, statsRes, timelineRes, interviewsRes] = await Promise.all([
                api.get('/candidates/profile'),
                api.get('/jobs/recommendations'),
                api.get('/candidates/dashboard-stats'),
                api.get('/candidates/timeline'),
                api.get('/candidates/upcoming-interviews')
            ]);
            setProfile(profileRes.data);
            setRecommendations(recRes.data);
            setStats(statsRes.data);
            setTimeline(timelineRes.data);
            setInterviews(interviewsRes.data);
        } catch (err) {
            console.error("Failed to fetch dashboard data", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground animate-pulse">Loading your premium dashboard...</p>
            </div>
        );
    }

    // Tabs are now handled by global navigation in DashboardLayout

    const readinessData = [
        { subject: 'Languages', score: profile?.detailedSkills?.programmingLanguages?.length * 15 || 30 },
        { subject: 'Frameworks', score: profile?.detailedSkills?.frameworks?.length * 15 || 40 },
        { subject: 'Cloud/DevOps', score: profile?.detailedSkills?.cloud?.length * 20 || 20 },
        { subject: 'Experience', score: profile?.experience?.length * 20 || 10 },
        { subject: 'Projects', score: profile?.projects?.length * 20 || 50 },
        { subject: 'Education', score: profile?.education?.length * 30 || 80 },
    ].map(item => ({ ...item, score: Math.min(item.score, 100) }));

    const mockCareerPaths = [
        { role: profile?.careerPreferences?.desiredRoles?.[0] || 'Software Engineer', matchScore: 88, growthTrajectory: 'High' },
        { role: 'Full Stack Developer', matchScore: 75, growthTrajectory: 'Very High' }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* KPI Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-all group flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                        <Award className="w-4 h-4 text-purple-500" /> Profile Completion
                                    </h3>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-foreground mb-1">{stats?.profileCompletionScore || 0}%</p>
                                    <div className="w-full bg-accent/50 rounded-full h-1.5 overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }} 
                                            animate={{ width: `${stats?.profileCompletionScore || 0}%` }} 
                                            transition={{ duration: 1, delay: 0.2 }}
                                            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-1.5 rounded-full"
                                        />
                                    </div>
                                    <p className="text-[10px] text-muted-foreground mt-2">Next up: Add 2 projects</p>
                                </div>
                            </div>
                            
                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-all group flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                        <Target className="w-4 h-4 text-emerald-500" /> ATS Score Avg
                                    </h3>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-emerald-400 mb-1">{stats?.atsScoreAverage || 0}%</p>
                                    <div className="w-full bg-accent/50 rounded-full h-1.5 overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }} 
                                            animate={{ width: `${stats?.atsScoreAverage || 0}%` }} 
                                            transition={{ duration: 1, delay: 0.3 }}
                                            className="bg-gradient-to-r from-emerald-500 to-green-400 h-1.5 rounded-full"
                                        />
                                    </div>
                                    <p className="text-[10px] text-muted-foreground mt-2">Highly competitive</p>
                                </div>
                            </div>

                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-all group flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-blue-500" /> Active Applications
                                    </h3>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-foreground mb-1">{stats?.pending || 0}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">{stats?.accepted || 0} Accepted</span>
                                        <span className="text-xs font-medium text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">{stats?.rejected || 0} Rejected</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-all group flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                        <Trophy className="w-4 h-4 text-orange-500" /> Leaderboard Rank
                                    </h3>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-orange-400 mb-1">#{stats?.leaderboardRank || '-'}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground font-medium">Lvl {stats?.level || 1} • {stats?.xp || 0} XP</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Stats Section */}
                        <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50">
                            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                                <LineChart className="w-5 h-5 text-primary" /> Placement Analytics & Trends
                            </h3>
                            <InteractiveStats />
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Main Content Column (Span 2) */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Personalized Task Planner */}
                                <PersonalizedTaskPlanner profile={profile} stats={stats} drives={upcomingDrivesData} />

                                {/* Career Path Recommendations */}
                                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50">
                                    <CareerPathRecommendations paths={mockCareerPaths} userSkills={profile?.skills || []} />
                                </div>

                                {/* Job Recommendations Grid */}
                                <div className="bg-card/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                                            <Briefcase className="w-5 h-5 text-primary" />
                                            AI Matched Jobs for You
                                        </h3>
                                        <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">
                                            View All <ChevronRight className="w-3 h-3 ml-1" />
                                        </Badge>
                                    </div>
                                    
                                    {recommendations.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {recommendations.slice(0, 4).map(job => (
                                                <div key={job._id} className="border border-border/50 bg-background/50 p-5 rounded-xl flex flex-col justify-between hover:border-primary/50 transition-all cursor-pointer shadow-sm hover:shadow">
                                                    <div>
                                                        <div className="flex justify-between items-start">
                                                            <h4 className="font-semibold text-foreground text-lg leading-tight line-clamp-1">{job.title}</h4>
                                                            <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20 whitespace-nowrap ml-2">92% Match</Badge>
                                                        </div>
                                                        <p className="text-muted-foreground text-sm mt-1">{job.company?.name} • {job.location}</p>
                                                    </div>
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {job.requirements?.slice(0, 3).map((req, i) => (
                                                            <Badge key={i} variant="secondary" className="font-normal text-[10px] bg-accent text-muted-foreground border border-border">{req}</Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border rounded-xl bg-background/30">
                                            <div className="bg-accent p-4 rounded-full mb-4">
                                                <Search className="w-8 h-8 text-muted-foreground" />
                                            </div>
                                            <h4 className="text-foreground font-medium mb-1">Discovering matches</h4>
                                            <p className="text-muted-foreground text-sm max-w-sm">We are analyzing your profile to find the best job matches.</p>
                                            <Button variant="outline" className="mt-4" onClick={() => setActiveTab('profile')}>Update Profile</Button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar Column (Span 1) */}
                            <div className="lg:col-span-1 space-y-6">
                                {/* Industry Readiness Radar */}
                                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 h-auto">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                            <Target className="w-4 h-4 text-primary" /> Skill Coverage
                                        </h3>
                                    </div>
                                    <div className="scale-90 origin-top">
                                        <IndustryReadinessChart data={readinessData} />
                                    </div>
                                </div>

                                {/* Upcoming Interviews */}
                                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50">
                                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-blue-500" /> Next up
                                    </h3>
                                    <UpcomingInterviews interviews={interviews} />
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50">
                                    <h3 className="text-sm font-semibold text-foreground mb-6 flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-orange-500" /> Timeline
                                    </h3>
                                    <RecentActivity activities={timeline} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            case 'settings':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="bg-card/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50">
                            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                                <Settings className="w-5 h-5 text-primary" /> Account Settings
                            </h3>
                            <ProfileForm user={profile} onSave={(updatedProfile) => {
                                setProfile(updatedProfile);
                                fetchDashboardData(); 
                            }} />
                        </div>
                    </motion.div>
                );
            case 'resumes':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="bg-card/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-border/50">
                            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-primary" /> Manage Resumes
                            </h3>
                            <ResumeUpload onUploadSuccess={fetchDashboardData} />
                        </div>
                    </motion.div>
                );
            case 'roadmap':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                         <PlacementCalendar />
                    </motion.div>
                );
            case 'drives':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                         <UpcomingDrives />
                    </motion.div>
                );
            case 'applications':
            case 'jobs':
            case 'messages':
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
        <div className="max-w-[1400px] mx-auto space-y-8 pb-12">
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
                    >
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                                Welcome back, <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">{profile?.name?.split(' ')[0] || 'Candidate'}</span>
                            </h1>
                            <p className="text-muted-foreground mt-2 text-sm md:text-base">Here's your career progress at a glance.</p>
                        </div>
                        
                        <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
                            <select className="bg-card border border-border text-muted-foreground text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 hover:bg-accent/50 cursor-pointer transition-colors shadow-sm outline-none">
                                <option value="">All Batch Years</option>
                                <option value="2024">2024</option>
                                <option value="2025">2025</option>
                                <option value="2026">2026</option>
                            </select>
                            <select className="bg-card border border-border text-muted-foreground text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 hover:bg-accent/50 cursor-pointer transition-colors shadow-sm outline-none">
                                <option value="">All Departments</option>
                                <option value="CSE">CSE</option>
                                <option value="IT">IT</option>
                                <option value="ECE">ECE</option>
                                <option value="MECH">MECH</option>
                            </select>
                            <select className="bg-card border border-border text-muted-foreground text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 hover:bg-accent/50 cursor-pointer transition-colors shadow-sm outline-none">
                                <option value="">All Domains</option>
                                <option value="Software">Software Dev</option>
                                <option value="Data">Data Science</option>
                                <option value="Cloud">Cloud & DevOps</option>
                                <option value="Product">Product Mgmt</option>
                            </select>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Content Area */}
            <AnimatePresence mode="wait">
                {renderContent()}
            </AnimatePresence>
        </div>
    );
};

export default CandidateDashboard;
