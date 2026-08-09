import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface SkillGraphProps {
  detailedSkills: any[];
}

export function SkillGraph({ detailedSkills }: SkillGraphProps) {
  const data = useMemo(() => {
    if (!detailedSkills) return [];

    const categories = ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI/ML', 'DevOps', 'Soft Skills', 'Other'];
    
    return detailedSkills.map(skill => {
      let size = 50;
      if (skill.experience_level === 'Intermediate') size = 150;
      if (skill.experience_level === 'Advanced') size = 250;
      if (skill.experience_level === 'Expert') size = 350;

      return {
        ...skill,
        categoryIndex: categories.indexOf(skill.category) !== -1 ? categories.indexOf(skill.category) : 8,
        size,
        yAxisValue: skill.proficiency_score || 50
      };
    });
  }, [detailedSkills]);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Skill Landscape</CardTitle>
          <CardDescription>Bubble chart representing confidence vs proficiency</CardDescription>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center text-muted-foreground">
          No skills data available to chart.
        </CardContent>
      </Card>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border p-3 rounded-lg shadow-lg">
          <p className="font-bold text-primary mb-1">{data.name}</p>
          <p className="text-sm">Category: <span className="font-medium text-foreground">{data.category}</span></p>
          <p className="text-sm">Confidence: <span className="font-medium text-foreground">{data.confidence}%</span></p>
          <p className="text-sm">Experience: <span className="font-medium text-foreground">{data.experience_level}</span></p>
          <p className="text-sm">Demand: <span className="font-medium text-emerald-500">{data.market_demand ?? 'Not available'}</span></p>
        </div>
      );
    }
    return null;
  };

  const categories = ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI/ML', 'DevOps', 'Soft Skills', 'Other'];
  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#6366f1', '#a855f7', '#ec4899', '#94a3b8'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill Landscape</CardTitle>
        <CardDescription>Bubble size represents experience level. X-axis is AI confidence, Y-axis is Proficiency.</CardDescription>
      </CardHeader>
      <CardContent className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <XAxis 
              type="number" 
              dataKey="confidence" 
              name="Confidence" 
              domain={[0, 100]} 
              tickFormatter={(v) => `${v}%`} 
              stroke="#94A3B8"
              tick={{ fill: '#94A3B8' }}
            />
            <YAxis 
              type="number" 
              dataKey="yAxisValue" 
              name="Proficiency" 
              domain={[0, 100]}
              tickFormatter={(v) => `${v}`}
              stroke="#94A3B8"
              tick={{ fill: '#94A3B8' }}
            />
            <ZAxis type="number" dataKey="size" range={[50, 400]} name="Experience" />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            
            <Scatter name="Skills" data={data}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.categoryIndex % COLORS.length]} fillOpacity={0.6} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
