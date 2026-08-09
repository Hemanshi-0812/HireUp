import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { BarChart3, CheckCircle2, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import ATSScoreMeter from './ATSScoreMeter';

const AnalyticsDashboard = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await api.get('/ai/reports/my');
                setReports(res.data);
            } catch (err) {
                console.error("Failed to fetch reports", err);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (reports.length === 0) {
        return (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 bg-card rounded-2xl border border-border shadow-sm"
            >
                <div className="bg-primary/10 p-5 rounded-full inline-flex mb-6">
                    <BarChart3 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">No AI Analytics Yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                    Apply for jobs to receive AI-powered feedback on your resume matching, skill gaps, and industry readiness.
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            {reports.map((report) => (
                <motion.div key={report._id} variants={itemVariants}>
                    <Card className="overflow-hidden border-primary/20 shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm">
                        <CardHeader className="bg-primary/5 border-b border-primary/10 pb-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-2xl font-bold flex items-center gap-2">
                                        {report.jobId?.title || 'Unknown Job'}
                                    </CardTitle>
                                    <p className="text-muted-foreground mt-1 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-primary" />
                                        at {report.jobId?.company?.name || 'Company'}
                                    </p>
                                </div>
                                <Badge variant="outline" className="bg-background">
                                    Analyzed {new Date(report.createdAt).toLocaleDateString()}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                                {/* ATS Score */}
                                <div className="flex flex-col items-center gap-3">
                                    <span className="text-sm font-medium text-muted-foreground w-full">ATS Compatibility</span>
                                    <div className="py-2">
                                        <ATSScoreMeter score={Math.round(report.atsScore)} size={110} strokeWidth={8} />
                                    </div>
                                    <p className="text-xs text-muted-foreground text-center">Format & Keyword match</p>
                                </div>

                                {/* Matching Score */}
                                <div className="flex flex-col gap-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-muted-foreground">Candidate Match</span>
                                        <span className={`text-lg font-bold ${report.candidateMatchingScore >= 75 ? 'text-primary' : report.candidateMatchingScore >= 50 ? 'text-yellow-500' : 'text-destructive'}`}>
                                            {Math.round(report.candidateMatchingScore)}%
                                        </span>
                                    </div>
                                    <Progress 
                                        value={report.candidateMatchingScore} 
                                        className="h-3"
                                        indicatorColor={report.candidateMatchingScore >= 75 ? 'bg-primary' : report.candidateMatchingScore >= 50 ? 'bg-yellow-500' : 'bg-destructive'}
                                    />
                                    <p className="text-xs text-muted-foreground">Alignment with job requirements</p>
                                </div>

                                {/* Industry Readiness Score */}
                                <div className="flex flex-col gap-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-muted-foreground">Industry Readiness</span>
                                        <span className={`text-lg font-bold ${report.industryReadinessScore >= 75 ? 'text-blue-500' : report.industryReadinessScore >= 50 ? 'text-yellow-500' : 'text-destructive'}`}>
                                            {Math.round(report.industryReadinessScore)}%
                                        </span>
                                    </div>
                                    <Progress 
                                        value={report.industryReadinessScore} 
                                        className="h-3"
                                        indicatorColor={report.industryReadinessScore >= 75 ? 'bg-blue-500' : report.industryReadinessScore >= 50 ? 'bg-yellow-500' : 'bg-destructive'}
                                    />
                                    <p className="text-xs text-muted-foreground">Overall strength of experience</p>
                                </div>
                            </div>

                            {/* Skill Gap Analysis */}
                            <div className="bg-background/50 rounded-xl p-6 border border-border">
                                <h4 className="text-lg font-semibold mb-5 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-primary" />
                                    Skill Gap Analysis
                                </h4>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-green-500/5 p-4 rounded-xl border border-green-500/20">
                                        <h5 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Matching Skills
                                        </h5>
                                        <div className="flex flex-wrap gap-2">
                                            {report.skillGapAnalysis?.matching_skills?.length > 0 ? (
                                                report.skillGapAnalysis.matching_skills.map((skill, i) => (
                                                    <Badge key={i} variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30">
                                                        {skill}
                                                    </Badge>
                                                ))
                                            ) : (
                                                <span className="text-muted-foreground text-sm italic">No matching skills found.</span>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div className="bg-destructive/5 p-4 rounded-xl border border-destructive/20">
                                        <h5 className="text-sm font-semibold text-destructive mb-3 flex items-center gap-2">
                                            <AlertCircle className="w-4 h-4" />
                                            Missing Skills to Learn
                                        </h5>
                                        <div className="flex flex-wrap gap-2">
                                            {report.skillGapAnalysis?.missing_skills?.length > 0 ? (
                                                report.skillGapAnalysis.missing_skills.map((skill, i) => (
                                                    <Badge key={i} variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">
                                                        {skill}
                                                    </Badge>
                                                ))
                                            ) : (
                                                <span className="text-muted-foreground text-sm italic">Perfect match! No missing skills.</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default AnalyticsDashboard;
