import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Filter, Search, ChevronDown, ChevronUp, Building, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import EventDetailModal from './EventDetailModal';

// We'll define the mock data here directly so it's self-contained.
export const upcomingDrivesData = [
    {
        id: 1,
        company: 'Google',
        type: 'Online Test',
        date: 'Aug 15, 2026',
        time: '10:00 AM - 12:00 PM',
        deadline: 'Aug 12, 2026',
        eligibility: 'CGPA > 8.0, CSE/IT',
        roles: ['Software Engineer'],
        mode: 'Online',
        hrContact: 'Alice Johnson',
        ctc: '30 LPA',
        description: 'Initial screening round consisting of algorithmic programming questions.'
    },
    {
        id: 2,
        company: 'Microsoft',
        type: 'Pre-Placement Talk',
        date: 'Aug 18, 2026',
        time: '2:00 PM - 4:00 PM',
        deadline: 'Aug 17, 2026',
        eligibility: 'All Branches, 0 Active Backlogs',
        roles: ['SDE', 'Product Manager'],
        mode: 'Offline (Auditorium)',
        hrContact: 'Bob Smith',
        ctc: '25 LPA',
        description: 'Join us to learn about Microsoft culture, open roles, and our hiring process.'
    },
    {
        id: 3,
        company: 'Amazon',
        type: 'Interview Round',
        date: 'Aug 22, 2026',
        time: '9:00 AM Onwards',
        deadline: 'Aug 20, 2026',
        eligibility: 'Shortlisted candidates only',
        roles: ['SDE-1'],
        mode: 'Online (Chime)',
        hrContact: 'Charlie Davis',
        ctc: '28 LPA + RSUs',
        description: 'Technical interviews focused on Data Structures, Algorithms, and System Design.'
    },
    {
        id: 4,
        company: 'TCS',
        type: 'Group Discussion',
        date: 'Sep 05, 2026',
        time: '11:00 AM - 1:00 PM',
        deadline: 'Sep 01, 2026',
        eligibility: 'CGPA > 7.0',
        roles: ['System Engineer'],
        mode: 'Offline (Block B)',
        hrContact: 'Diana Prince',
        ctc: '7.5 LPA',
        description: 'Topic-based group discussion for communication and leadership evaluation.'
    }
];

const pastEvents = [
    {
        id: 101,
        company: 'Meta',
        type: 'Results',
        date: 'Jul 20, 2026',
        time: '-',
        deadline: '-',
        eligibility: '-',
        roles: ['Frontend Engineer'],
        mode: 'Online',
        hrContact: 'Eve',
        ctc: '35 LPA',
        description: 'Final results declared. Check your email for offer letters.'
    }
];

const UpcomingDrives = () => {
    const [filterCompany, setFilterCompany] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [showPastDrives, setShowPastDrives] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const eventTypeColors = {
        'Pre-Placement Talk': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        'Online Test': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
        'Group Discussion': 'bg-orange-500/10 text-orange-500 border-orange-500/20',
        'Interview Round': 'bg-red-500/10 text-red-500 border-red-500/20',
        'Results': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    };

    const generateICS = (event) => {
        const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${event.company} - ${event.type}\nDESCRIPTION:${event.description}\nLOCATION:${event.mode}\nEND:VEVENT\nEND:VCALENDAR`;
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.setAttribute('download', `${event.company}_${event.type.replace(/\s+/g, '_')}.ics`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const filteredUpcoming = upcomingDrivesData.filter(e => 
        e.company.toLowerCase().includes(filterCompany.toLowerCase()) && 
        (filterType === 'All' || e.type === filterType)
    );

    const EventCard = ({ event, isPast }) => (
        <div 
            className={`p-5 rounded-2xl border transition-all cursor-pointer shadow-sm hover:shadow-md
                ${isPast ? 'bg-background/40 border-border/50 opacity-70 grayscale-[30%]' : 'bg-card border-border hover:border-primary/40'}
            `}
            onClick={() => setSelectedEvent(event)}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-xl font-bold text-foreground border border-border/50 shadow-sm">
                        {event.company.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg text-foreground">{event.company}</h4>
                        <Badge variant="outline" className={`mt-1 font-medium ${eventTypeColors[event.type] || 'bg-accent text-foreground'}`}>
                            {event.type}
                        </Badge>
                    </div>
                </div>
                {!isPast && (
                    <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{event.date}</p>
                        <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                )}
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building className="w-4 h-4" />
                    <span>Eligibility: {event.eligibility}</span>
                </div>
                {!isPast && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-orange-400" />
                        <span>Deadline: <strong className="text-foreground">{event.deadline}</strong></span>
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-border/50">
                <div className="flex gap-2">
                    {!isPast && (
                        <Button 
                            variant="default" 
                            size="sm" 
                            onClick={(e) => { e.stopPropagation(); /* Add register logic here */ }}
                        >
                            Register
                        </Button>
                    )}
                </div>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    title="Add to Calendar"
                    onClick={(e) => { e.stopPropagation(); generateICS(event); }}
                    className="text-muted-foreground hover:text-primary hover:bg-primary/10"
                >
                    <CalendarIcon className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-foreground">Upcoming Drives</h2>
                    <p className="text-muted-foreground mt-1">Track and register for upcoming campus placement drives.</p>
                </div>
                
                {/* Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input 
                            type="text" 
                            placeholder="Search companies..." 
                            value={filterCompany}
                            onChange={(e) => setFilterCompany(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full sm:w-64"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <select 
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="pl-9 pr-8 py-2 bg-background border border-border rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 w-full sm:w-auto"
                        >
                            <option value="All">All Events</option>
                            <option value="Pre-Placement Talk">Pre-Placement Talk</option>
                            <option value="Online Test">Online Test</option>
                            <option value="Group Discussion">Group Discussion</option>
                            <option value="Interview Round">Interview Round</option>
                            <option value="Results">Results</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Upcoming Events Grid */}
            <div>
                {filteredUpcoming.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {filteredUpcoming.map(event => (
                            <EventCard key={event.id} event={event} isPast={false} />
                        ))}
                    </div>
                ) : (
                    <div className="py-12 text-center bg-card rounded-2xl border border-dashed border-border">
                        <CalendarIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                        <p className="text-muted-foreground">No upcoming events found matching your criteria.</p>
                    </div>
                )}
            </div>

            {/* Past Drives (Collapsible) */}
            <div className="border-t border-border pt-8">
                <button 
                    onClick={() => setShowPastDrives(!showPastDrives)}
                    className="flex items-center justify-between w-full p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors"
                >
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-muted-foreground" /> Past Drives Archive
                    </h3>
                    {showPastDrives ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                </button>
                
                <AnimatePresence>
                    {showPastDrives && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
                                {pastEvents.map(event => (
                                    <EventCard key={event.id} event={event} isPast={true} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <EventDetailModal 
                isOpen={!!selectedEvent} 
                onClose={() => setSelectedEvent(null)} 
                event={selectedEvent} 
            />
        </div>
    );
};

export default UpcomingDrives;
