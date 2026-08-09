import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { Button } from '../ui/button';
import PreparationRoadmap from './PreparationRoadmap';
import roadmapsData from '../../data/preparationRoadmaps.json';

const PlacementCalendar = () => {
    // Smart Roadmap State
    const [roadmapSearch, setRoadmapSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [activeRoadmap, setActiveRoadmap] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const availableDomains = Object.keys(roadmapsData);

    const handleGenerateRoadmap = (domain) => {
        setIsGenerating(true);
        setTimeout(() => {
            if (roadmapsData[domain]) {
                setActiveRoadmap(roadmapsData[domain]);
            } else {
                // Mock AI Fallback Generation
                setActiveRoadmap({
                    title: domain || "Custom Role",
                    description: "AI Generated Roadmap for your specific domain.",
                    weeks: [
                        {
                            week: 1,
                            title: "Core Fundamentals",
                            days: [
                                {
                                    day: 1,
                                    topic: "Introduction & Basics",
                                    description: `Understand the core principles of ${domain}.`,
                                    resources: ["Google", "YouTube"],
                                    difficulty: "Easy",
                                    estimatedTime: "3h"
                                },
                                {
                                    day: 2,
                                    topic: "Data Structures & Algorithms",
                                    description: "Practice problems specific to your domain.",
                                    resources: ["LeetCode"],
                                    difficulty: "Medium",
                                    estimatedTime: "4h"
                                }
                            ]
                        }
                    ]
                });
            }
            setIsGenerating(false);
        }, 1000);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-foreground">Preparation Roadmap</h2>
                    <p className="text-muted-foreground mt-1">Generate a smart roadmap for your placement preparation.</p>
                </div>
            </div>

            {/* Smart Placement Calendar (Roadmap) */}
            <div className="bg-card/40 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="max-w-2xl mx-auto text-center mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Smart Preparation Roadmap</h3>
                    <p className="text-muted-foreground text-sm">Enter your target role (e.g., Full Stack Developer, Data Analyst) to generate a personalized day-by-day preparation schedule.</p>
                </div>

                <div className="max-w-lg mx-auto relative">
                    <div className="relative flex items-center">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input 
                            type="text" 
                            placeholder="Type a role like 'Full Stack Developer'..." 
                            value={roadmapSearch}
                            onChange={(e) => {
                                setRoadmapSearch(e.target.value);
                                setShowSuggestions(true);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                            className="w-full pl-12 pr-32 py-3 bg-background border border-primary/30 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && roadmapSearch.trim()) {
                                    handleGenerateRoadmap(roadmapSearch.trim());
                                    setShowSuggestions(false);
                                }
                            }}
                        />
                        <Button 
                            className="absolute right-1.5 top-1.5 bottom-1.5 rounded-lg"
                            disabled={!roadmapSearch.trim() || isGenerating}
                            onClick={() => {
                                handleGenerateRoadmap(roadmapSearch.trim());
                                setShowSuggestions(false);
                            }}
                        >
                            {isGenerating ? 'Generating...' : 'Generate'}
                        </Button>
                    </div>

                    <AnimatePresence>
                        {showSuggestions && roadmapSearch && (
                            <motion.div 
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="absolute left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                            >
                                {availableDomains.filter(d => d.toLowerCase().includes(roadmapSearch.toLowerCase())).map((domain) => (
                                    <div 
                                        key={domain}
                                        className="px-4 py-3 hover:bg-accent cursor-pointer transition-colors text-foreground"
                                        onClick={() => {
                                            setRoadmapSearch(domain);
                                            handleGenerateRoadmap(domain);
                                            setShowSuggestions(false);
                                        }}
                                    >
                                        {domain} <span className="text-xs text-muted-foreground ml-2">(Pre-defined Template)</span>
                                    </div>
                                ))}
                                {!availableDomains.some(d => d.toLowerCase().includes(roadmapSearch.toLowerCase())) && (
                                    <div 
                                        className="px-4 py-3 hover:bg-primary/5 cursor-pointer transition-colors text-primary flex items-center justify-between"
                                        onClick={() => {
                                            handleGenerateRoadmap(roadmapSearch);
                                            setShowSuggestions(false);
                                        }}
                                    >
                                        <span>Use AI to generate "{roadmapSearch}" roadmap</span>
                                        <Search className="w-4 h-4" />
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {isGenerating && (
                    <div className="flex flex-col items-center justify-center py-12 mt-6">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mb-4"></div>
                        <p className="text-muted-foreground text-sm animate-pulse">AI is crafting your personalized roadmap...</p>
                    </div>
                )}

                {!isGenerating && activeRoadmap && (
                    <PreparationRoadmap roadmap={activeRoadmap} />
                )}
            </div>
        </div>
    );
};

export default PlacementCalendar;
