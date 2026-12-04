import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, ChevronDown, ChevronUp, Download, Clock, BookOpen, Share2, Target, CalendarDays, ListTree } from 'lucide-react';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

const PreparationRoadmap = ({ roadmap }) => {
    const [viewMode, setViewMode] = useState('week'); // 'week' or 'day'
    const [completedTasks, setCompletedTasks] = useState(new Set());
    const [expandedWeeks, setExpandedWeeks] = useState(new Set([1]));

    // Calculate progress
    const totalTasks = roadmap?.weeks?.reduce((acc, week) => acc + week.days.length, 0) || 0;
    const progress = totalTasks > 0 ? Math.round((completedTasks.size / totalTasks) * 100) : 0;

    useEffect(() => {
        // Reset when roadmap changes
        setCompletedTasks(new Set());
        setExpandedWeeks(new Set([1]));
    }, [roadmap]);

    const toggleTaskCompletion = (dayId) => {
        setCompletedTasks(prev => {
            const next = new Set(prev);
            if (next.has(dayId)) next.delete(dayId);
            else next.add(dayId);
            return next;
        });
    };

    const toggleWeekExpansion = (weekId) => {
        setExpandedWeeks(prev => {
            const next = new Set(prev);
            if (next.has(weekId)) next.delete(weekId);
            else next.add(weekId);
            return next;
        });
    };

    const handleDownload = () => {
        // Mock download logic
        const content = `Preparation Roadmap: ${roadmap.title}\nTotal Weeks: ${roadmap.weeks.length}\nTotal Tasks: ${totalTasks}\n\n`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${roadmap.title.replace(/\s+/g, '_')}_Roadmap.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    if (!roadmap) return null;

    return (
        <div className="bg-card/60 backdrop-blur-md rounded-2xl border border-border/50 shadow-sm overflow-hidden mt-6">
            <div className="p-6 border-b border-border/50 bg-accent/20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                            <Target className="w-6 h-6 text-primary" />
                            {roadmap.title} Roadmap
                        </h3>
                        <p className="text-muted-foreground mt-1 text-sm">{roadmap.description}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleDownload} className="text-muted-foreground hover:text-foreground">
                            <Download className="w-4 h-4 mr-2" /> Export
                        </Button>
                        <Button variant="outline" size="sm" className="text-muted-foreground hover:text-foreground">
                            <Share2 className="w-4 h-4 mr-2" /> Share
                        </Button>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-background/50 p-4 rounded-xl border border-border">
                    <div className="w-full sm:w-1/2">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Overall Readiness</span>
                            <span className="text-sm font-bold text-primary">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2.5" indicatorColor={progress >= 80 ? 'bg-green-500' : progress >= 40 ? 'bg-blue-500' : 'bg-primary'} />
                    </div>
                    <div className="flex bg-accent rounded-lg p-1 w-full sm:w-auto">
                        <button 
                            onClick={() => setViewMode('week')}
                            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'week' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <ListTree className="w-4 h-4" /> Week View
                        </button>
                        <button 
                            onClick={() => setViewMode('day')}
                            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'day' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            <CalendarDays className="w-4 h-4" /> Day View
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-6">
                {roadmap.weeks.map((week) => (
                    <div key={week.week} className="mb-6 last:mb-0">
                        {viewMode === 'week' && (
                            <button 
                                onClick={() => toggleWeekExpansion(week.week)}
                                className="w-full flex items-center justify-between p-4 bg-accent/40 rounded-xl hover:bg-accent/60 transition-colors mb-4 border border-border/50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center font-bold">
                                        W{week.week}
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-foreground">{week.title}</h4>
                                        <p className="text-xs text-muted-foreground">{week.days.length} topics</p>
                                    </div>
                                </div>
                                {expandedWeeks.has(week.week) ? <ChevronUp className="text-muted-foreground" /> : <ChevronDown className="text-muted-foreground" />}
                            </button>
                        )}

                        <AnimatePresence>
                            {(viewMode === 'day' || expandedWeeks.has(week.week)) && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="space-y-3 relative before:absolute before:inset-y-0 before:left-6 before:w-px before:bg-border/50 ml-2"
                                >
                                    {week.days.map((day) => {
                                        const isCompleted = completedTasks.has(`w${week.week}-d${day.day}`);
                                        return (
                                            <div key={day.day} className="relative pl-12 pr-4 py-3 group">
                                                {/* Timeline node */}
                                                <div 
                                                    className={`absolute left-[20px] top-4 w-3.5 h-3.5 rounded-full border-2 bg-background z-10 transition-colors cursor-pointer
                                                        ${isCompleted ? 'border-green-500' : 'border-muted-foreground hover:border-primary'}
                                                    `}
                                                    onClick={() => toggleTaskCompletion(`w${week.week}-d${day.day}`)}
                                                >
                                                    {isCompleted && <div className="absolute inset-0 bg-green-500 rounded-full scale-[0.4]" />}
                                                </div>

                                                <div className={`p-4 rounded-xl border transition-all
                                                    ${isCompleted ? 'bg-green-500/5 border-green-500/20' : 'bg-card border-border hover:border-primary/30 shadow-sm'}
                                                `}>
                                                    <div className="flex justify-between items-start gap-4 mb-2">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <Badge variant="outline" className="text-[10px] bg-background">Day {day.day}</Badge>
                                                                <h5 className={`font-semibold text-base transition-colors ${isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                                                                    {day.topic}
                                                                </h5>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground">{day.description}</p>
                                                        </div>
                                                        <button 
                                                            onClick={() => toggleTaskCompletion(`w${week.week}-d${day.day}`)}
                                                            className={`shrink-0 p-1.5 rounded-full transition-colors ${isCompleted ? 'text-green-500 hover:bg-green-500/10' : 'text-muted-foreground hover:text-primary hover:bg-primary/10'}`}
                                                        >
                                                            {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                                                        </button>
                                                    </div>
                                                    
                                                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-border/50">
                                                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                            <Clock className="w-3.5 h-3.5" /> {day.estimatedTime}
                                                        </div>
                                                        <Badge variant="secondary" className={`text-[10px] font-normal ${
                                                            day.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500' :
                                                            day.difficulty === 'Medium' ? 'bg-orange-500/10 text-orange-500' :
                                                            'bg-red-500/10 text-red-500'
                                                        }`}>
                                                            {day.difficulty}
                                                        </Badge>
                                                        
                                                        {day.resources && day.resources.length > 0 && (
                                                            <div className="flex items-center gap-1.5 text-xs text-primary bg-primary/5 px-2 py-1 rounded-md border border-primary/10 ml-auto">
                                                                <BookOpen className="w-3.5 h-3.5" />
                                                                <span>Resources: {day.resources.join(', ')}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PreparationRoadmap;
