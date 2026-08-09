import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Users, DollarSign, Clock, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

const EventDetailModal = ({ isOpen, onClose, event }) => {
    if (!event) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div 
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50" 
                        onClick={onClose}
                    />
                    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-card w-full max-w-lg rounded-2xl border border-border shadow-2xl overflow-hidden pointer-events-auto"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-accent/30">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center shadow-sm text-lg font-bold text-primary">
                                        {event.company?.charAt(0) || 'C'}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-foreground leading-tight">{event.company}</h2>
                                        <p className="text-sm text-muted-foreground">{event.type}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={onClose}
                                    className="p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-6">
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                                        {event.roles.join(', ')}
                                    </Badge>
                                    <Badge variant="secondary" className="bg-accent">
                                        Eligibility: {event.eligibility}
                                    </Badge>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-blue-500"><Calendar size={18} /></div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</p>
                                            <p className="text-sm font-medium text-foreground">{event.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-orange-500"><Clock size={18} /></div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Time</p>
                                            <p className="text-sm font-medium text-foreground">{event.time}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-emerald-500"><MapPin size={18} /></div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Venue/Mode</p>
                                            <div className="text-sm font-medium text-foreground flex items-center gap-1">
                                                {event.mode}
                                                {event.mode === 'Online' && <ExternalLink size={12} className="text-muted-foreground cursor-pointer" />}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-purple-500"><DollarSign size={18} /></div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Package (CTC)</p>
                                            <p className="text-sm font-medium text-foreground">{event.ctc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 col-span-2">
                                        <div className="mt-0.5 text-indigo-500"><Users size={18} /></div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">HR Contact</p>
                                            <p className="text-sm font-medium text-foreground">{event.hrContact}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                {event.description && (
                                    <div className="border-t border-border pt-4">
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {event.description}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-6 py-4 border-t border-border bg-accent/10 flex justify-between items-center">
                                <p className="text-xs text-muted-foreground">Deadline: <span className="font-medium text-foreground">{event.deadline}</span></p>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={onClose}>Close</Button>
                                    <Button>Register Now</Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default EventDetailModal;
