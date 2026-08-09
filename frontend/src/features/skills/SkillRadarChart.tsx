import React, { useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SkillRadarChartProps {
  detailedSkills: any[];
}

export function SkillRadarChart({ detailedSkills }: SkillRadarChartProps) {
  // Aggregate confidence score per category
  const data = useMemo(() => {
    if (!detailedSkills || detailedSkills.length === 0) return [];

    const categories = ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI/ML', 'DevOps', 'Soft Skills', 'Other'];
    
    return categories.map(cat => {
      const skillsInCat = detailedSkills.filter(s => s.category === cat);
      if (skillsInCat.length === 0) {
        return { category: cat, score: 0 };
      }
      
      let numerator = 0;
      let denominator = 0;

      skillsInCat.forEach(skill => {
        const weight = skill.proficiency_score || 25; // fallback
        numerator += (skill.confidence * weight);
        denominator += weight;
      });

      const avgScore = denominator > 0 ? numerator / denominator : 0;
      return {
        category: cat,
        score: Math.round(avgScore)
      };
    }).filter(d => d.score > 0);
  }, [detailedSkills]);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Skill Proficiency Radar</CardTitle>
        </CardHeader>
        <CardContent className="h-80 flex items-center justify-center text-muted-foreground">
          No skills data available to chart.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill Proficiency Radar</CardTitle>
      </CardHeader>
      <CardContent className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#1E293B" strokeOpacity={0.8} />
            <PolarAngleAxis dataKey="category" tick={{ fill: '#94A3B8', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#141E2D', borderColor: '#1E293B', borderRadius: '8px', color: '#FFFFFF' }}
              itemStyle={{ color: '#00E599', fontWeight: 'bold' }}
            />
            <Radar name="Confidence Score" dataKey="score" stroke="#00E599" fill="#00E599" fillOpacity={0.3} />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
