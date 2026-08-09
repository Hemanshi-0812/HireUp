import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { motion } from 'framer-motion';

const IndustryReadinessChart = ({ data }) => {
    // Expected data format: [{ subject: 'Math', A: 120, fullMark: 150 }, ...]
    // If no data, provide a placeholder so the chart doesn't look empty
    const chartData = data && data.length > 0 ? data : [
        { subject: 'Languages', score: 0 },
        { subject: 'Frameworks', score: 0 },
        { subject: 'Databases', score: 0 },
        { subject: 'Cloud/DevOps', score: 0 },
        { subject: 'Experience', score: 0 },
        { subject: 'Projects', score: 0 }
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-[300px]"
        >
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#38bdf8' }}
                    />
                    <Radar
                        name="Readiness"
                        dataKey="score"
                        stroke="#38bdf8"
                        strokeWidth={2}
                        fill="#38bdf8"
                        fillOpacity={0.4}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

export default IndustryReadinessChart;
