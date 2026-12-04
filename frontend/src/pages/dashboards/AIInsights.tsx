import { useState, useEffect } from 'react';
import { Sparkles, Loader2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface AIInsightsData {
  industryReadinessScore: number;
  summary: string;
  strongestField: string;
  atsBreakdown: {
    structure: { score: number; explanation: string };
    keywords: { score: number; explanation: string };
    skills: { score: number; explanation: string };
    experience: { score: number; explanation: string };
  };
  strengths: string[];
  weaknesses: string[];
  nextSteps: string[];
}

export default function AIInsights() {
  const [data, setData] = useState<AIInsightsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchInsights = async (refresh = false) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);
    
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      const endpoint = refresh ? '/api/advanced-ai/insights/refresh' : '/api/advanced-ai/insights';
      const method = refresh ? 'POST' : 'GET';
      
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        }
      });

      if (response.status === 404) {
        setData(null);
        setError("no_resume");
        return;
      }

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error("Received non-JSON response from server. API might be down.");
      }

      const json = await response.json();
      setData(json);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] space-y-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-muted-foreground font-medium animate-pulse">Generating your AI insights...</p>
      </div>
    );
  }

  if (error === "no_resume") {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] max-w-md mx-auto text-center space-y-6">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          <FileText className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">No Resume Found</h2>
        <p className="text-muted-foreground">Upload your resume in Profile section to generate AI Insights.</p>
        {/* @ts-ignore */}
        <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link to="/candidate/resume">Go to Profile</Link>
        </Button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] text-center space-y-4">
        <p className="text-destructive font-medium">{error}</p>
        <Button onClick={() => fetchInsights()} variant="outline">Try Again</Button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6 text-foreground animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Insights</h1>
          <p className="text-muted-foreground mt-1 text-sm">Your Industry Readiness Score, ATS breakdown and the path to your next role.</p>
        </div>
        <Button 
          onClick={() => fetchInsights(true)}
          disabled={isRefreshing}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
        >
          {isRefreshing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
          {isRefreshing ? 'Re-analyzing...' : 'Re-run analysis'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Industry Readiness Gauge */}
        <div className="bg-card rounded-2xl border border-border p-8 shadow-sm flex flex-col items-center justify-center">
          <CircularGauge value={data.industryReadinessScore} label="INDUSTRY READINESS" color="#F59E0B" />
        </div>

        {/* Summary */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-8 shadow-sm flex flex-col justify-center">
          <h3 className="text-lg font-bold mb-4">Summary</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {data.summary}
          </p>
          <p className="text-sm font-medium">
            Strongest field: <span className="text-primary">{data.strongestField}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ATS Breakdown */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-6">ATS breakdown</h3>
          <div className="space-y-6">
            <ATSBar 
              label="structure" 
              percentage={data.atsBreakdown.structure.score} 
              desc={data.atsBreakdown.structure.explanation} 
            />
            <ATSBar 
              label="keywords" 
              percentage={data.atsBreakdown.keywords.score} 
              desc={data.atsBreakdown.keywords.explanation} 
            />
            <ATSBar 
              label="skills" 
              percentage={data.atsBreakdown.skills.score} 
              color="bg-[#F59E0B]"
              desc={data.atsBreakdown.skills.explanation} 
            />
            <ATSBar 
              label="experience" 
              percentage={data.atsBreakdown.experience.score} 
              color="bg-[#F59E0B]"
              desc={data.atsBreakdown.experience.explanation} 
            />
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold mb-4">Strengths</h3>
          <ul className="space-y-4 text-sm text-muted-foreground mb-8 flex-1">
            {data.strengths.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary">•</span> {item}
              </li>
            ))}
          </ul>

          <h3 className="text-lg font-bold mb-4">Weaknesses</h3>
          <ul className="space-y-4 text-sm text-muted-foreground">
            {data.weaknesses.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-destructive">•</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Do this next */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Do this next</h3>
          <ul className="space-y-4 text-sm text-muted-foreground">
            {data.nextSteps.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary">•</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CircularGauge({ value, label, color }: { value: number, label: string, color: string }) {
  const dashArray = `${value}, 100`;
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32 flex items-center justify-center mb-4">
        <svg viewBox="0 0 36 36" className="circular-chart w-full h-full -rotate-90 drop-shadow-md">
          <path className="circle-bg"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path className="circle"
            stroke={color}
            strokeDasharray={dashArray}
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-foreground" style={{ color }}>{value}</span>
          <span className="text-xs font-medium text-muted-foreground">/100</span>
        </div>
      </div>
      <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">{label}</span>
    </div>
  );
}

function ATSBar({ label, percentage, desc, color = "bg-primary" }: { label: string, percentage: number, desc: string, color?: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-medium mb-2">
        <span className="text-muted-foreground lowercase">{label}</span>
        <span className={color === "bg-primary" ? "text-primary" : "text-[#F59E0B]"}>{percentage}%</span>
      </div>
      <div className="h-1 bg-[#1E293B] rounded-full overflow-hidden mb-2">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
