import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, ChevronUp, RefreshCw, Info, Calendar, Target, Clock, Zap } from 'lucide-react';
import TaskGeneratorService from '../../services/TaskGenerator';
import { Button } from '../ui/button';

const PersonalizedTaskPlanner = ({ profile, stats, drives }) => {
    const [tasks, setTasks] = useState({ today: [], thisWeek: [], thisMonth: [] });
    const [loading, setLoading] = useState(true);
    const [animatingTask, setAnimatingTask] = useState(null);
    const [expanded, setExpanded] = useState({ today: true, thisWeek: false, thisMonth: false });

    const loadTasks = () => {
        setLoading(true);
        // Ensure the service has the current user ID
        if (profile?._id) {
            TaskGeneratorService.userId = profile._id;
            TaskGeneratorService.storageKey = `hireup_tasks_${profile._id}`;
            TaskGeneratorService.state = TaskGeneratorService.loadState();
        }
        
        const generatedTasks = TaskGeneratorService.generateTasks(profile, stats, drives);
        setTasks(generatedTasks);
        setLoading(false);
    };

    useEffect(() => {
        loadTasks();
    }, [profile, stats, drives]);

    const handleTaskComplete = (taskId, category) => {
        // Trigger local animation
        setAnimatingTask(taskId);
        
        setTimeout(() => {
            // Update service state
            TaskGeneratorService.markTaskComplete(taskId);
            
            // Re-render
            const newTasks = TaskGeneratorService.generateTasks(profile, stats, drives);
            setTasks(newTasks);
            setAnimatingTask(null);
        }, 600); // Wait for CSS animation
    };

    const handleRegenerate = () => {
        TaskGeneratorService.regeneratePlan();
        loadTasks();
    };

    const toggleSection = (section) => {
        setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const TaskItem = ({ task, category }) => {
        const isCompleting = animatingTask === task.id;
        
        return (
            <motion.div 
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                    opacity: isCompleting ? 0 : 1, 
                    x: isCompleting ? 50 : 0,
                    scale: isCompleting ? 0.95 : 1
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all mb-2
                    ${isCompleting ? 'bg-green-500/10 border-green-500/30' : 'bg-background hover:border-primary/40 border-border'}
                `}
            >
                <button 
                    onClick={() => handleTaskComplete(task.id, category)}
                    disabled={isCompleting}
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0
                        ${isCompleting ? 'bg-green-500 border-green-500 text-white' : 'border-muted-foreground/50 hover:border-primary hover:bg-primary/10 text-transparent hover:text-primary'}
                    `}
                >
                    <CheckCircle2 size={14} className={isCompleting ? "text-white" : ""} />
                </button>
                
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <p className={`text-sm font-medium transition-all ${isCompleting ? 'text-green-600 line-through' : 'text-foreground'}`}>
                            {task.title}
                        </p>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0
                            ${task.difficulty === 'hard' ? 'bg-red-500/10 text-red-500' : 
                              task.difficulty === 'medium' ? 'bg-orange-500/10 text-orange-500' : 
                              'bg-green-500/10 text-green-500'}
                        `}>
                            {task.difficulty}
                        </span>
                    </div>
                    
                    <div className="flex items-center gap-1.5 mt-1 group relative">
                        <Info size={12} className="text-muted-foreground" />
                        <p className="text-xs text-muted-foreground line-clamp-1 group-hover:line-clamp-none transition-all">
                            {task.why}
                        </p>
                    </div>
                </div>
            </motion.div>
        );
    };

    const Section = ({ title, category, icon, color }) => {
        const sectionTasks = tasks[category];
        const isExpanded = expanded[category];
        
        // Mock progress: assume total is current + 1 if they just completed something, 
        // or just calculate based on how many exist. For simplicity, we just show "X tasks remaining"
        
        return (
            <div className="mb-4 last:mb-0">
                <button 
                    onClick={() => toggleSection(category)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-accent/30 hover:bg-accent/50 transition-colors mb-2"
                >
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${color.bg} ${color.text}`}>
                            {icon}
                        </div>
                        <div className="text-left">
                            <h4 className="font-semibold text-foreground text-sm">{title}</h4>
                            <p className="text-xs text-muted-foreground font-medium">
                                {sectionTasks.length} {sectionTasks.length === 1 ? 'task' : 'tasks'} remaining
                            </p>
                        </div>
                    </div>
                    {isExpanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
                </button>
                
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden px-1"
                        >
                            <div className="pt-2 pb-1">
                                {sectionTasks.length > 0 ? (
                                    sectionTasks.map(task => (
                                        <TaskItem key={task.id} task={task} category={category} />
                                    ))
                                ) : (
                                    <div className="p-4 text-center border border-dashed border-border rounded-xl bg-background/50">
                                        <CheckCircle2 size={24} className="mx-auto text-green-500 mb-2 opacity-50" />
                                        <p className="text-sm text-muted-foreground">All caught up for {title.toLowerCase()}!</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    if (loading) return null;

    return (
        <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-border/50 relative overflow-hidden">
            {/* Subtle glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
            
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <Zap className="w-5 h-5 text-primary" /> Personalized Plan
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Adaptive tasks based on your profile gaps and upcoming drives.</p>
                </div>
                <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleRegenerate}
                    className="text-muted-foreground hover:text-primary gap-1.5 h-8 px-2.5 text-xs font-medium"
                >
                    <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
                    <span className="hidden sm:inline">Regenerate</span>
                </Button>
            </div>

            <div className="space-y-1">
                <Section 
                    title="Today's Focus" 
                    category="today" 
                    icon={<Target size={16} />} 
                    color={{ bg: 'bg-blue-500/10', text: 'text-blue-500' }} 
                />
                <Section 
                    title="This Week" 
                    category="thisWeek" 
                    icon={<Clock size={16} />} 
                    color={{ bg: 'bg-orange-500/10', text: 'text-orange-500' }} 
                />
                <Section 
                    title="This Month" 
                    category="thisMonth" 
                    icon={<Calendar size={16} />} 
                    color={{ bg: 'bg-purple-500/10', text: 'text-purple-500' }} 
                />
            </div>
        </div>
    );
};

export default PersonalizedTaskPlanner;
