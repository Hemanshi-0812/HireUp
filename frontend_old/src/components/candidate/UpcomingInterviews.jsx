import React from 'react';
import { Calendar, Clock, Video, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';

const UpcomingInterviews = ({ interviews = [] }) => {
    if (!interviews.length) {
        return (
            <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-3 shadow-sm border border-border/50">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                </div>
                <h4 className="text-sm font-medium text-foreground">No upcoming interviews</h4>
                <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">Keep applying to land your next big interview opportunity!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {interviews.map((interview, index) => (
                <div key={index} className="p-4 rounded-xl border border-border bg-background/50 hover:border-primary/30 hover:bg-background transition-all group shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <h4 className="font-semibold text-foreground leading-none mb-1.5">{interview.title || 'Technical Interview'}</h4>
                            <p className="text-sm text-primary font-medium">{interview.company}</p>
                        </div>
                        <div className="px-2 py-1 rounded bg-accent/50 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1 border border-border/50">
                            {interview.link ? <Video size={10} /> : <MapPin size={10} />}
                            {interview.link ? 'Virtual' : 'On-site'}
                        </div>
                    </div>
                    
                    <div className="flex gap-4 text-xs text-muted-foreground mb-4 bg-accent/30 p-2 rounded-lg border border-border/50">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-foreground/70" />
                            {new Date(interview.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} className="text-foreground/70" />
                            {interview.time}
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {interview.link && (
                            <Button size="sm" variant="default" className="w-full text-xs h-8 shadow-sm" onClick={() => window.open(interview.link, '_blank')}>
                                Join <ExternalLink size={12} className="ml-1.5" />
                            </Button>
                        )}
                        <Button size="sm" variant="outline" className="w-full text-xs h-8 bg-background shadow-sm hover:bg-accent hover:text-foreground">
                            Prep Guide
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default UpcomingInterviews;
