import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { Building, TrendingUp, Users, DollarSign } from 'lucide-react';

const mockCompanyData = [
    { name: 'Amazon', placed: 45, avgPackage: 28 },
    { name: 'Microsoft', placed: 32, avgPackage: 25 },
    { name: 'Google', placed: 20, avgPackage: 30 },
    { name: 'Meta', placed: 15, avgPackage: 35 },
    { name: 'TCS', placed: 120, avgPackage: 7.5 },
];

const mockDomainData = [
    { name: 'Software Dev', value: 400 },
    { name: 'Data Science', value: 150 },
    { name: 'Cloud & DevOps', value: 100 },
    { name: 'Product Mgmt', value: 50 },
];

const mockTrendData = [
    { year: '2021', students: 500, avgLPA: 8 },
    { year: '2022', students: 600, avgLPA: 9 },
    { year: '2023', students: 750, avgLPA: 10.5 },
    { year: '2024', students: 820, avgLPA: 11.2 },
    { year: '2025', students: 950, avgLPA: 12 },
];

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-card border border-border p-3 rounded-lg shadow-xl backdrop-blur-xl">
                <p className="font-semibold text-foreground mb-1">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm flex items-center gap-2" style={{ color: entry.color }}>
                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: entry.color }}></span>
                        {entry.name}: <span className="font-medium text-foreground">{entry.value}</span>
                        {entry.name.includes('Package') || entry.name.includes('LPA') ? ' LPA' : ''}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const InteractiveStats = ({ filters }) => {
    const [selectedCompany, setSelectedCompany] = useState(null);

    // Normally, data would be filtered based on the `filters` prop here.
    
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div whileHover={{ y: -5 }} className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground font-medium">Total Placed</p>
                        <h4 className="text-2xl font-bold text-foreground">950+</h4>
                    </div>
                </motion.div>
                
                <motion.div whileHover={{ y: -5 }} className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-500/10 text-green-500 rounded-xl">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground font-medium">Avg Package</p>
                        <h4 className="text-2xl font-bold text-foreground">12.0 LPA</h4>
                    </div>
                </motion.div>

                <motion.div whileHover={{ y: -5 }} className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                        <Building size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground font-medium">Top Recruiter</p>
                        <h4 className="text-2xl font-bold text-foreground">Amazon</h4>
                    </div>
                </motion.div>

                <motion.div whileHover={{ y: -5 }} className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground font-medium">Placement Rate</p>
                        <h4 className="text-2xl font-bold text-foreground">92%</h4>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-semibold text-lg text-foreground">Company-wise Placements</h3>
                        {selectedCompany && (
                            <button 
                                onClick={() => setSelectedCompany(null)}
                                className="text-xs text-primary hover:underline"
                            >
                                Clear Filter
                            </button>
                        )}
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockCompanyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                                <XAxis dataKey="name" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'currentColor', opacity: 0.05 }} />
                                <Legend />
                                <Bar 
                                    yAxisId="left" 
                                    dataKey="placed" 
                                    name="Students Placed" 
                                    fill="#3b82f6" 
                                    radius={[4, 4, 0, 0]} 
                                    onClick={(data) => setSelectedCompany(data.name)}
                                    className="cursor-pointer hover:opacity-80 transition-opacity"
                                />
                                <Bar 
                                    yAxisId="right" 
                                    dataKey="avgPackage" 
                                    name="Avg Package (LPA)" 
                                    fill="#8b5cf6" 
                                    radius={[4, 4, 0, 0]} 
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <h3 className="font-semibold text-lg text-foreground mb-6">Domain-wise Demand</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={mockDomainData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    className="cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={(data) => console.log('Filtered by domain:', data.name)}
                                >
                                    {mockDomainData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="font-semibold text-lg text-foreground mb-6">Placement Trends (YOY)</h3>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockTrendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                            <XAxis dataKey="year" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="left" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="right" orientation="right" tick={{ fill: 'currentColor', opacity: 0.7 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Line yAxisId="left" type="monotone" dataKey="students" name="Total Placed" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line yAxisId="right" type="monotone" dataKey="avgLPA" name="Avg Package (LPA)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default InteractiveStats;
