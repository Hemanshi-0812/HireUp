/**
 * TaskGenerator - A rules-based engine for the Personalized Placement Calendar.
 * Generates tasks categorized by Today, This Week, and This Month based on user profile and upcoming drives.
 */

// Mock database of standard skills and their pre-requisites
const SKILL_GRAPH = {
    'React': ['HTML', 'CSS', 'JavaScript'],
    'Node.js': ['JavaScript'],
    'MongoDB': ['SQL Basics', 'Database Concepts'], // simplified for example
    'System Design': ['DSA', 'Web Architecture'],
    'MERN Stack': ['React', 'Node.js', 'MongoDB', 'Express']
};

export class TaskGenerator {
    constructor(userId) {
        this.userId = userId || 'default';
        this.storageKey = `hireup_tasks_${this.userId}`;
        this.state = this.loadState();
    }

    loadState() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (data) return JSON.parse(data);
        } catch (e) {
            console.error('Failed to load task state', e);
        }
        return {
            completedTasks: [], // Array of task IDs
            ignoredTasks: {},   // Map of taskId -> { count, lastIgnored }
            lastGeneratedAt: null,
            cachedPlan: null
        };
    }

    saveState() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.state));
        } catch (e) {
            console.error('Failed to save task state', e);
        }
    }

    markTaskComplete(taskId) {
        if (!this.state.completedTasks.includes(taskId)) {
            this.state.completedTasks.push(taskId);
            this.saveState();
        }
    }

    markTaskIgnored(taskId) {
        if (!this.state.ignoredTasks[taskId]) {
            this.state.ignoredTasks[taskId] = { count: 0, lastIgnored: Date.now() };
        }
        this.state.ignoredTasks[taskId].count += 1;
        this.state.ignoredTasks[taskId].lastIgnored = Date.now();
        this.saveState();
    }
    
    regeneratePlan() {
        this.state.cachedPlan = null;
        this.state.lastGeneratedAt = null;
        this.saveState();
    }

    // Main Engine
    generateTasks(profile, stats, drives) {
        // Return cached plan if generated recently (e.g., today) unless explicitly cleared
        if (this.state.cachedPlan && this.isToday(this.state.lastGeneratedAt)) {
            // But we should filter out newly completed tasks from the cached plan!
            return this.filterCompletedFromPlan(this.state.cachedPlan);
        }

        const plan = {
            today: [],
            thisWeek: [],
            thisMonth: []
        };

        const addIfUnique = (category, task) => {
            if (
                !this.state.completedTasks.includes(task.id) &&
                !plan[category].find(t => t.id === task.id)
            ) {
                // Adaptivity: If ignored multiple times, lower difficulty
                const ignoredData = this.state.ignoredTasks[task.id];
                if (ignoredData && ignoredData.count >= 2) {
                    if (task.id.startsWith('dsa_')) {
                        task.title = `Solve 1 easier DSA problem instead of 2`;
                    }
                }
                plan[category].push(task);
            }
        };

        // 1. RECENCY CHECKS
        // If resume hasn't been updated in 20+ days
        const lastResumeUpdate = profile?.resumeUpdatedAt ? new Date(profile.resumeUpdatedAt) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // mock old date if none
        const daysSinceUpdate = (Date.now() - lastResumeUpdate.getTime()) / (1000 * 60 * 60 * 24);
        if (daysSinceUpdate > 20) {
            addIfUnique('today', {
                id: 'recency_resume',
                title: 'Update your resume summary',
                type: 'profile',
                why: 'Your resume hasn\'t been updated in 20+ days. Keep it fresh for ATS systems.',
                difficulty: 'easy'
            });
        }

        // 2. VELOCITY CHECKS
        const appliedThisMonth = stats?.pending || 0; // Mocking with pending count for now
        const targetApplications = 5;
        if (appliedThisMonth < targetApplications) {
            addIfUnique('thisWeek', {
                id: 'velocity_apply',
                title: `Apply to ${targetApplications - appliedThisMonth} more roles`,
                type: 'application',
                why: `You've applied to ${appliedThisMonth} roles this month. Aim for ${targetApplications} to increase callback chances.`,
                difficulty: 'medium'
            });
        }

        // 3. SKILL GAPS & UPCOMING DRIVES
        const userSkills = new Set((profile?.skills || []).map(s => s.toLowerCase()));
        
        // Find nearest drives
        const sortedDrives = (drives || [])
            .map(d => ({ ...d, daysLeft: (new Date(d.deadline || d.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24) }))
            .filter(d => d.daysLeft >= 0)
            .sort((a, b) => a.daysLeft - b.daysLeft);

        if (sortedDrives.length > 0) {
            const nearestDrive = sortedDrives[0];
            
            // Generate task based on drive type
            if (nearestDrive.type === 'Online Test' || nearestDrive.type === 'Interview Round') {
                if (nearestDrive.daysLeft <= 3) {
                    addIfUnique('today', {
                        id: `drive_prep_urgent_${nearestDrive.id}`,
                        title: `Revise DSA / Aptitude for ${nearestDrive.company}`,
                        type: 'skill',
                        why: `${nearestDrive.company} drive is in ${Math.ceil(nearestDrive.daysLeft)} days.`,
                        difficulty: 'medium'
                    });
                } else if (nearestDrive.daysLeft <= 7) {
                    addIfUnique('thisWeek', {
                        id: `drive_prep_${nearestDrive.id}`,
                        title: `Take a mock test for ${nearestDrive.company}`,
                        type: 'skill',
                        why: `Prepare for the upcoming ${nearestDrive.type}.`,
                        difficulty: 'medium'
                    });
                }
            }
            
            // Check required skills (mocking some requirements based on roles)
            const requirements = nearestDrive.roles.join(' ').toLowerCase().includes('software engineer') ? ['dsa', 'system design'] : [];
            for (let req of requirements) {
                if (!userSkills.has(req)) {
                    if (nearestDrive.daysLeft <= 14) {
                        addIfUnique('thisWeek', {
                            id: `gap_${req.replace(' ','_')}`,
                            title: `Brush up on ${req.toUpperCase()}`,
                            type: 'skill',
                            why: `Required for the ${nearestDrive.company} role.`,
                            difficulty: 'hard'
                        });
                    }
                }
            }
        }

        // 4. SEQUENCING & DEFAULT TASKS
        // If they lack a fundamental skill like React but want a MERN project
        if (!userSkills.has('react') && profile?.careerPreferences?.desiredRoles?.join('').toLowerCase().includes('frontend')) {
            addIfUnique('thisMonth', {
                id: 'seq_react',
                title: 'Complete a React Basics course',
                type: 'skill',
                why: 'Prerequisite for Front-End roles you are targeting.',
                difficulty: 'hard'
            });
        }

        // Ensure we always have some baseline tasks if the arrays are empty
        if (plan.today.length === 0) {
            addIfUnique('today', {
                id: 'dsa_daily_1',
                title: 'Solve 2 DSA problems',
                type: 'skill',
                why: 'Daily consistency improves problem-solving speed.',
                difficulty: 'medium'
            });
        }

        if (plan.thisWeek.length === 0) {
            addIfUnique('thisWeek', {
                id: 'profile_linkedin',
                title: 'Optimize your LinkedIn profile',
                type: 'profile',
                why: 'A strong LinkedIn profile attracts recruiters actively sourcing candidates.',
                difficulty: 'medium'
            });
        }

        if (plan.thisMonth.length === 0) {
            addIfUnique('thisMonth', {
                id: 'proj_mern',
                title: 'Build and deploy a full-stack project',
                type: 'skill',
                why: 'Projects prove practical competence to hiring managers.',
                difficulty: 'hard'
            });
        }

        // 5. BALANCE
        // Ensure "Today" doesn't have 3 'skill' tasks and 0 'profile' tasks
        const todaySkills = plan.today.filter(t => t.type === 'skill').length;
        const todayProfile = plan.today.filter(t => t.type === 'profile' || t.type === 'application').length;
        
        if (todaySkills > 1 && todayProfile === 0) {
            addIfUnique('today', {
                id: 'network_daily',
                title: 'Connect with 1 alum on LinkedIn',
                type: 'profile',
                why: 'Networking is crucial for referrals.',
                difficulty: 'easy'
            });
        }

        // Save to cache
        this.state.cachedPlan = plan;
        this.state.lastGeneratedAt = Date.now();
        this.saveState();

        return this.filterCompletedFromPlan(plan);
    }

    filterCompletedFromPlan(plan) {
        return {
            today: plan.today.filter(t => !this.state.completedTasks.includes(t.id)),
            thisWeek: plan.thisWeek.filter(t => !this.state.completedTasks.includes(t.id)),
            thisMonth: plan.thisMonth.filter(t => !this.state.completedTasks.includes(t.id)),
        };
    }

    isToday(timestamp) {
        if (!timestamp) return false;
        const d = new Date(timestamp);
        const today = new Date();
        return d.getDate() === today.getDate() && 
               d.getMonth() === today.getMonth() && 
               d.getFullYear() === today.getFullYear();
    }
}

export default new TaskGenerator();
