import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ATSScoreMeter = ({ score, size = 120, strokeWidth = 12 }) => {
    const [progress, setProgress] = useState(0);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    useEffect(() => {
        // Animate in
        const timer = setTimeout(() => {
            setProgress(score || 0);
        }, 300);
        return () => clearTimeout(timer);
    }, [score]);

    let color = '#ef4444'; // Red for < 50
    if (progress >= 80) color = '#22c55e'; // Green for >= 80
    else if (progress >= 50) color = '#eab308'; // Yellow for 50-79

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            {/* Background circle */}
            <svg width={size} height={size} className="transform -rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="currentColor"
                    className="text-border"
                    strokeWidth={strokeWidth}
                />
                {/* Progress circle */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground tracking-tighter">
                    {Math.round(progress)}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mt-1">
                    Score
                </span>
            </div>
        </div>
    );
};

export default ATSScoreMeter;
