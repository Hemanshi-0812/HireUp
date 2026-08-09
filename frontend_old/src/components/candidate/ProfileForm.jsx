import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, Code, Link as LinkIcon, Save, Loader2, Target } from 'lucide-react';
import { toast } from 'sonner';

const profileSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    bio: z.string().optional(),
    location: z.string().optional(),
    github: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    linkedin: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    portfolio: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    skills: z.string().optional(),
    desiredRoles: z.string().optional(),
    preferredLocations: z.string().optional(),
    jobTypes: z.string().optional(),
    expectedSalary: z.string().optional(),
});

const ProfileForm = ({ user, onSave }) => {
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('personal');

    const { register, handleSubmit, formState: { errors, isDirty } } = useForm({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: user?.name || '',
            bio: user?.bio || '',
            location: user?.location || '',
            github: user?.github || '',
            linkedin: user?.linkedin || '',
            portfolio: user?.portfolio || '',
            skills: user?.skills?.join(', ') || '',
            desiredRoles: user?.careerPreferences?.desiredRoles?.join(', ') || '',
            preferredLocations: user?.careerPreferences?.preferredLocations?.join(', ') || '',
            jobTypes: user?.careerPreferences?.jobTypes?.join(', ') || '',
            expectedSalary: user?.careerPreferences?.expectedSalary || '',
        },
    });

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            // Process array fields
            const processedData = {
                ...data,
                skills: data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
                careerPreferences: {
                    desiredRoles: data.desiredRoles ? data.desiredRoles.split(',').map(s => s.trim()).filter(Boolean) : [],
                    preferredLocations: data.preferredLocations ? data.preferredLocations.split(',').map(s => s.trim()).filter(Boolean) : [],
                    jobTypes: data.jobTypes ? data.jobTypes.split(',').map(s => s.trim()).filter(Boolean) : [],
                    expectedSalary: data.expectedSalary
                }
            };

            const res = await api.put('/candidates/profile', processedData);
            toast.success('Profile updated successfully!');
            if (onSave) onSave(res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'personal', label: 'Personal Info', icon: <User className="w-4 h-4" /> },
        { id: 'career', label: 'Career Preferences', icon: <Target className="w-4 h-4" /> },
        { id: 'skills', label: 'Skills & Expertise', icon: <Code className="w-4 h-4" /> },
        { id: 'social', label: 'Social Links', icon: <LinkIcon className="w-4 h-4" /> },
    ];

    const inputClasses = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
    const textareaClasses = "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
    const labelClasses = "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground mb-2 block";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="flex border-b border-border/50 pb-px gap-6 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-3 text-sm font-medium transition-colors flex items-center gap-2 relative whitespace-nowrap
                            ${activeTab === tab.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}
                        `}
                    >
                        {tab.icon} {tab.label}
                        {activeTab === tab.id && (
                            <motion.div 
                                layoutId="profile-tab-indicator"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full"
                            />
                        )}
                    </button>
                ))}
            </div>

            <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                    {activeTab === 'personal' && (
                        <motion.div key="personal" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className={labelClasses}>Full Name</label>
                                    <input {...register('name')} className={inputClasses} />
                                    {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Location</label>
                                    <input {...register('location')} placeholder="e.g. San Francisco, CA" className={inputClasses} />
                                </div>
                            </div>
                            <div>
                                <label className={labelClasses}>Bio</label>
                                <textarea {...register('bio')} rows={4} placeholder="Write a short professional bio..." className={textareaClasses} />
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'career' && (
                        <motion.div key="career" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className={labelClasses}>Desired Roles (Comma separated)</label>
                                    <input {...register('desiredRoles')} placeholder="e.g. Frontend Engineer, Product Manager" className={inputClasses} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Preferred Locations</label>
                                    <input {...register('preferredLocations')} placeholder="e.g. New York, Remote" className={inputClasses} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Job Types</label>
                                    <input {...register('jobTypes')} placeholder="e.g. Full-time, Remote, Hybrid" className={inputClasses} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Expected Salary</label>
                                    <input {...register('expectedSalary')} placeholder="e.g. $120,000" className={inputClasses} />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'skills' && (
                        <motion.div key="skills" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                            <div>
                                <label className={labelClasses}>All Skills (Comma separated)</label>
                                <textarea {...register('skills')} rows={4} placeholder="e.g. React, Node.js, Python, AWS, Agile..." className={textareaClasses} />
                                <p className="text-xs text-muted-foreground mt-2">
                                    Our AI automatically categorizes these into Languages, Frameworks, and Cloud technologies.
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'social' && (
                        <motion.div key="social" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className={labelClasses}>LinkedIn URL</label>
                                    <input {...register('linkedin')} placeholder="https://linkedin.com/in/..." className={inputClasses} />
                                    {errors.linkedin && <p className="mt-1 text-xs text-destructive">{errors.linkedin.message}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>GitHub URL</label>
                                    <input {...register('github')} placeholder="https://github.com/..." className={inputClasses} />
                                    {errors.github && <p className="mt-1 text-xs text-destructive">{errors.github.message}</p>}
                                </div>
                                <div>
                                    <label className={labelClasses}>Portfolio URL</label>
                                    <input {...register('portfolio')} placeholder="https://yourwebsite.com" className={inputClasses} />
                                    {errors.portfolio && <p className="mt-1 text-xs text-destructive">{errors.portfolio.message}</p>}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex justify-end pt-4 border-t border-border/50">
                <button
                    type="submit"
                    disabled={loading || !isDirty}
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                >
                    {loading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving Changes...</>
                    ) : (
                        <><Save className="mr-2 h-4 w-4" /> Save Profile</>
                    )}
                </button>
            </div>
        </form>
    );
};

export default ProfileForm;
