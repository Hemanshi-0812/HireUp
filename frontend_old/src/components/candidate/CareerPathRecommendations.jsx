import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, ChevronRight, BookOpen, Star, Loader2 } from 'lucide-react';
import api from '../../services/api';

const CareerPathRecommendations = ({ paths = [], userSkills = [] }) => {
    const [selectedPath, setSelectedPath] = useState(null);
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);

    const generateRoadmap = async (role) => {
        setLoading(true);
        setSelectedPath(role);
        try {
            const res = await api.post('/advanced-ai/career-roadmap', {
                skills: userSkills,
                desired_role: role
            });
            setRoadmap(res.data.roadmap);
        } catch (error) {
            console.error("Failed to generate roadmap", error);
            setRoadmap("Failed to generate roadmap. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!paths || paths.length === 0) {
        return (
            <div className="bg-card/40 border border-border/50 rounded-2xl p-6 text-center text-muted-foreground flex flex-col items-center justify-center min-h-[200px]">
                <Target className="w-10 h-10 mb-3 opacity-20" />
                <p>Complete your profile to get AI career recommendations.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" /> Recommended Career Paths
            </h3>
            
            <div className="grid grid-cols-1 gap-3">
                {paths.map((path, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-card/60 border border-border/50 rounded-xl p-4 hover:border-primary/50 transition-colors cursor-pointer group"
                        onClick={() => generateRoadmap(path.role)}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{path.role}</h4>
                                <p className="text-sm text-muted-foreground mt-1">Match: {path.matchScore}% • Growth: {path.growthTrajectory}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <ChevronRight className="w-4 h-4 text-primary" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedPath && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                    >
                        <div className="bg-accent/30 border border-border/50 rounded-xl p-5">
                            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-primary" /> Roadmap to {selectedPath}
                            </h4>
                            
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                                    <Loader2 className="w-8 h-8 animate-spin mb-3 text-primary" />
                                    <p className="text-sm">Generating personalized AI roadmap...</p>
                                </div>
                            ) : (
                                <div className="prose prose-sm prose-invert max-w-none text-slate-300">
                                    {/* Using a simple pre-wrap for markdown rendering. Ideally use react-markdown here */}
                                    <pre className="whitespace-pre-wrap font-sans text-sm bg-transparent p-0 m-0 text-slate-300">
                                        {roadmap}
                                    </pre>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CareerPathRecommendations;
