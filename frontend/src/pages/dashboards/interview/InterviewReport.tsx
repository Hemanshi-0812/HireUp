import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, BarChart } from 'lucide-react';

const InterviewReport = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [report, setReport] = useState<any>(null);

    useEffect(() => {
        // Mock fetch report
        // In real app: fetch(`/api/interview/sessions/${id}/report`)
        setTimeout(() => {
            setReport({
                overall_score: 78,
                category_scores: { Technical: 85, Behavioral: 70 },
                strengths: [
                    "Strong understanding of Node.js event loop.",
                    "Used STAR method effectively for the conflict resolution question."
                ],
                weak_areas: [
                    "System design answers lacked depth on database scaling.",
                    "Failed to provide concrete metrics in behavioral outcomes."
                ],
                suggested_next_steps: [
                    "Review database indexing and sharding concepts.",
                    "Practice quantifying results in STAR stories."
                ],
                total_questions: 5,
                answered: 4,
                skipped: 1
            });
        }, 500);
    }, [id]);

    const handleExportPdf = () => {
        alert("PDF Download Triggered (Stubbed)");
    };

    const handleRetryWeak = () => {
        navigate('/candidate/interview-prep/session/retry-session-id');
    };

    if (!report) {
        return <div className="p-8 text-center">Loading your report...</div>;
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-600";
        if (score >= 60) return "text-yellow-600";
        return "text-red-600";
    };

    return (
        <div className="container mx-auto p-6 max-w-5xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Interview Report</h1>
                    <p className="text-muted-foreground">Session summary and actionable feedback.</p>
                </div>
                <div className="space-x-4">
                    <Button variant="outline" onClick={handleExportPdf}>
                        <Download className="mr-2 h-4 w-4" /> Export PDF
                    </Button>
                    <Button onClick={() => navigate('/candidate/interview-prep/analytics')}>
                        <BarChart className="mr-2 h-4 w-4" /> View Trends
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="col-span-1 flex flex-col justify-center items-center p-6 text-center">
                    <span className="text-sm uppercase tracking-wider font-semibold text-muted-foreground mb-2">Overall Score</span>
                    <div className={`text-6xl font-black ${getScoreColor(report.overall_score)}`}>
                        {report.overall_score}
                    </div>
                </Card>
                
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Performance by Category</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {Object.entries(report.category_scores).map(([cat, score]) => (
                            <div key={cat} className="flex items-center justify-between">
                                <span className="font-medium">{cat}</span>
                                <div className="flex-1 mx-4 bg-muted h-4 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${score as number >= 80 ? 'bg-green-500' : score as number >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                        style={{ width: `${score}%` }}
                                    />
                                </div>
                                <span className="font-bold w-8 text-right">{score as React.ReactNode}%</span>
                            </div>
                        ))}
                        <div className="pt-4 mt-4 border-t text-sm text-muted-foreground">
                            Attempted {report.answered} of {report.total_questions} questions ({report.skipped} skipped).
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card className="border-green-200">
                    <CardHeader>
                        <CardTitle className="text-green-700">Key Strengths</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                            {report.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="border-orange-200">
                    <CardHeader>
                        <CardTitle className="text-orange-700">Areas for Improvement</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                            {report.weak_areas.map((w: string, i: number) => <li key={i}>{w}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle>Suggested Next Steps</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-2 mb-6">
                        {report.suggested_next_steps.map((step: string, i: number) => <li key={i} className="font-medium">{step}</li>)}
                    </ul>
                    <Button onClick={handleRetryWeak} variant="default">
                        <RefreshCw className="mr-2 h-4 w-4" /> Retry Weak Questions Now
                    </Button>
                </CardContent>
            </Card>

        </div>
    );
};

export default InterviewReport;
