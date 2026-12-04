import React from 'react';
import { Briefcase, Award, FileText, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const getIcon = (type) => {
    switch(type) {
        case 'Job': return <Briefcase className="w-4 h-4 text-blue-500" />;
        case 'Badge': return <Award className="w-4 h-4 text-purple-500" />;
        case 'Document': return <FileText className="w-4 h-4 text-orange-500" />;
        case 'Interview': return <Calendar className="w-4 h-4 text-green-500" />;
        default: return <CheckCircle2 className="w-4 h-4 text-primary" />;
    }
};

const RecentActivity = ({ activities = [] }) => {
    if (!activities.length) {
        return <div className="text-sm text-muted-foreground py-4 text-center">No recent activity</div>;
    }

    return (
        <div className="space-y-4 relative">
            {activities.map((activity, index) => (
                <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={index} 
                    className="flex gap-4 relative"
                >
                    {/* Timeline line */}
                    {index !== activities.length - 1 && (
                        <div className="absolute left-4 top-8 bottom-[-24px] w-[2px] bg-border"></div>
                    )}
                    
                    <div className="w-8 h-8 rounded-full bg-accent/80 flex items-center justify-center shrink-0 z-10 border border-border shadow-sm">
                        {getIcon(activity.type || 'Job')}
                    </div>
                    <div className="pt-1.5 pb-4">
                        <p className="text-sm font-medium text-foreground">{activity.title}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-xs text-muted-foreground">
                                {new Date(activity.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                            </span>
                            {activity.status && (
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                    activity.status === 'Accepted' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                                    activity.status === 'Rejected' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                                    'bg-accent text-muted-foreground border border-border'
                                }`}>
                                    {activity.status}
                                </span>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default RecentActivity;
