import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { usePlan, useGeneratePlan, useUpdateEntry, useRegeneratePlan } from '@/features/calendar/calendarApi';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Calendar as CalendarIcon, RotateCcw, AlertTriangle } from 'lucide-react';

const PlacementCalendar = () => {
    const { data: planData, isLoading, refetch } = usePlan('current');
    const { mutate: generatePlan, isPending: isGenerating } = useGeneratePlan();
    const { mutate: updateEntry } = useUpdateEntry();
    const { mutate: regeneratePlan, isPending: isRegenerating } = useRegeneratePlan();

    const [showOnboarding, setShowOnboarding] = useState(false);
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [totalDays, setTotalDays] = useState('30');
    const [dailyCapacity, setDailyCapacity] = useState('part_time');
    const [planVariant, setPlanVariant] = useState('standard');

    const handleGenerate = () => {
        const tDays = parseInt(totalDays);
        if (!tDays || tDays < 7) {
            alert("Please enter at least 7 days");
            return;
        }
        
        let aptitudeDays = Math.round(tDays * 0.3);
        let codingDays = tDays - aptitudeDays;
        
        generatePlan({
            startDate,
            totalDays: tDays,
            aptitudeDays,
            codingDays,
            dailyCapacity,
            planVariant
        }, {
            onSuccess: () => {
                setShowOnboarding(false);
                refetch();
            }
        });
    };

    const handleRegenerate = () => {
        if (!planData?.plan?._id) return;
        if (confirm('Regenerate will reschedule all pending tasks starting from today. Completed tasks are preserved. Continue?')) {
            regeneratePlan({
                planId: planData.plan._id,
                data: { startDate: new Date().toISOString().split('T')[0], totalDays: planData.plan.totalDays }
            }, {
                onSuccess: () => refetch()
            });
        }
    };

    if (isLoading) return <div className="p-8">Loading calendar...</div>;

    if (!planData?.plan || showOnboarding) {
        const isCrash = parseInt(totalDays) < 14;
        return (
            <div className="p-8 max-w-2xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Placement Calendar</h1>
                    <p className="text-muted-foreground mt-2">Generate a personalized, time-boxed preparation roadmap for aptitude and coding.</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Plan Settings</CardTitle>
                        <CardDescription>Configure your available time to build the perfect roadmap.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Start Date</label>
                            <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Total Duration (Days)</label>
                            <Input type="number" min="7" max="180" value={totalDays} onChange={e => setTotalDays(e.target.value)} />
                            {isCrash && (
                                <p className="text-xs text-amber-500 flex items-center mt-1">
                                    <AlertTriangle className="w-4 h-4 mr-1" />
                                    Less than 14 days selected. We recommend using the "Crash Plan" variant.
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Daily Capacity</label>
                            <Select value={dailyCapacity} onValueChange={setDailyCapacity}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="part_time">Part-time (1–2 hrs/day)</SelectItem>
                                    <SelectItem value="full_time">Full-time (4+ hrs/day)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Plan Variant</label>
                            <Select value={planVariant} onValueChange={setPlanVariant}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="standard">Standard (Full Syllabus, 150 LeetCode)</SelectItem>
                                    <SelectItem value="fast_track">Fast Track (Top 75 LeetCode)</SelectItem>
                                    <SelectItem value="crash">Crash Plan (Highest Priority Only)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        {planData?.plan && <Button variant="ghost" onClick={() => setShowOnboarding(false)}>Cancel</Button>}
                        <Button onClick={handleGenerate} disabled={isGenerating}>
                            {isGenerating ? 'Generating...' : 'Generate Roadmap'}
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    const { plan, entries } = planData;
    
    // Group entries by date
    const groupedEntries = entries.reduce((acc: any, entry: any) => {
        const dateKey = new Date(entry.scheduledDate).toISOString().split('T')[0];
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(entry);
        return acc;
    }, {});

    const sortedDates = Object.keys(groupedEntries).sort();
    
    // Compute progress
    const totalEntries = entries.length;
    const completedEntries = entries.filter((e: any) => e.status === 'done').length;
    const progressPercent = totalEntries === 0 ? 0 : Math.round((completedEntries / totalEntries) * 100);

    const getDifficultyColor = (diff: string) => {
        if (diff?.includes('Easy')) return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300';
        if (diff?.includes('Hard')) return 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300';
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300';
    };

    return (
        <div className="p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Placement Calendar</h1>
                    <p className="text-muted-foreground mt-2">
                        {plan.totalDays} Days • {plan.planVariant.replace('_', ' ').toUpperCase()} • {completedEntries}/{totalEntries} Completed
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowOnboarding(true)}>
                        <CalendarIcon className="w-4 h-4 mr-2" /> Settings
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleRegenerate} disabled={isRegenerating}>
                        <RotateCcw className="w-4 h-4 mr-2" /> {isRegenerating ? 'Working...' : 'Regenerate'}
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-6">
                    <div className="flex justify-between mb-2 text-sm">
                        <span>Overall Progress</span>
                        <span className="font-medium">{progressPercent}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-3" />
                </CardContent>
            </Card>

            <Tabs defaultValue="aptitude">
                <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
                    <TabsTrigger value="aptitude">Phase 1: Aptitude</TabsTrigger>
                    <TabsTrigger value="coding">Phase 2: Coding</TabsTrigger>
                </TabsList>
                
                {['aptitude', 'coding'].map(phase => (
                    <TabsContent key={phase} value={phase} className="mt-6 space-y-6">
                        {sortedDates.map((dateStr) => {
                            const dayEntries = groupedEntries[dateStr].filter((e: any) => e.phase === phase);
                            if (dayEntries.length === 0) return null;
                            
                            const dayCompleted = dayEntries.filter((e: any) => e.status === 'done').length;
                            const isDayDone = dayCompleted === dayEntries.length;

                            return (
                                <Card key={dateStr} className={isDayDone ? 'opacity-70 bg-muted/30' : ''}>
                                    <CardHeader className="py-4 border-b">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg flex items-center">
                                                {new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                                            </CardTitle>
                                            <span className="text-sm text-muted-foreground">{dayCompleted}/{dayEntries.length}</span>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="p-0">
                                        <div className="divide-y">
                                            {dayEntries.map((entry: any) => {
                                                const topic = entry.refId;
                                                const isDone = entry.status === 'done';
                                                return (
                                                    <div key={entry._id} className="p-4 flex items-start gap-4 hover:bg-muted/50 transition-colors">
                                                        <Checkbox 
                                                            checked={isDone}
                                                            onCheckedChange={(checked) => updateEntry({ entryId: entry._id, status: checked ? 'done' : 'pending' })}
                                                            className="mt-1"
                                                        />
                                                        <div className="flex-1 space-y-1">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className={`font-medium ${isDone ? 'line-through text-muted-foreground' : ''}`}>
                                                                    {topic.name}
                                                                </span>
                                                                <Badge variant="secondary" className={getDifficultyColor(topic.difficulty)}>
                                                                    {topic.difficulty}
                                                                </Badge>
                                                                {topic.category && (
                                                                    <Badge variant="outline">{topic.category}</Badge>
                                                                )}
                                                            </div>
                                                            <div className="flex gap-4 text-sm mt-2">
                                                                {(topic.learnUrl || topic.leetcodeUrl) && (
                                                                    <a href={topic.learnUrl || topic.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                                                                        Learn <ExternalLink className="w-3 h-3" />
                                                                    </a>
                                                                )}
                                                                {topic.practiceUrl && (
                                                                    <a href={topic.practiceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                                                                        Practice <ExternalLink className="w-3 h-3" />
                                                                    </a>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
};

export default PlacementCalendar;
