import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WeakPhrase {
    original_snippet: string;
    issue: string;
    suggested_rewrite: string;
}

interface FeedbackViewProps {
    evaluation: {
        overall_score: number;
        scores?: {
            relevance?: number;
            clarity?: number;
            structure?: number;
            depth?: number;
            correctness?: number;
        };
        strengths: string[];
        weak_phrases: WeakPhrase[];
        missing_points: string[];
        red_flags: string[];
    };
    idealPoints: string[];
}

const FeedbackView: React.FC<FeedbackViewProps> = ({ evaluation, idealPoints }) => {
    if (!evaluation) return null;

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-600";
        if (score >= 60) return "text-yellow-600";
        return "text-red-600";
    };

    return (
        <div className="space-y-6 mt-8 border-t pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">AI Feedback</h3>
                <div className="text-right">
                    <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Overall Score</span>
                    <div className={`text-4xl font-black ${getScoreColor(evaluation.overall_score)}`}>
                        {evaluation.overall_score}/100
                    </div>
                </div>
            </div>

            {/* Sub-scores if available */}
            {evaluation.scores && (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {Object.entries(evaluation.scores).map(([key, val]) => (
                        <div key={key} className="bg-muted rounded-lg p-3 text-center">
                            <div className="text-xs uppercase text-muted-foreground font-semibold mb-1">{key}</div>
                            <div className={`text-xl font-bold ${getScoreColor(val as number)}`}>{val}</div>
                        </div>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-green-700 dark:text-green-400 text-lg">Strengths</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                            {evaluation.strengths.length > 0 ? (
                                evaluation.strengths.map((s, i) => <li key={i}>{s}</li>)
                            ) : (
                                <li className="text-muted-foreground italic">No specific strengths highlighted.</li>
                            )}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="border-orange-200 bg-orange-50/30 dark:bg-orange-900/10">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-orange-700 dark:text-orange-400 text-lg">Missing Points</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                            {evaluation.missing_points.length > 0 ? (
                                evaluation.missing_points.map((m, i) => <li key={i}>{m}</li>)
                            ) : (
                                <li className="text-muted-foreground italic">You covered all key points!</li>
                            )}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {evaluation.red_flags && evaluation.red_flags.length > 0 && (
                <Card className="border-red-200 bg-red-50/30 dark:bg-red-900/10">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-red-700 dark:text-red-400 text-lg">Red Flags / Critical Feedback</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                            {evaluation.red_flags.map((r, i) => <li key={i} className="text-red-800 dark:text-red-300">{r}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            )}

            {evaluation.weak_phrases && evaluation.weak_phrases.length > 0 && (
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold border-b pb-2">Phrase Suggestions</h4>
                    <div className="space-y-3">
                        {evaluation.weak_phrases.map((wp, i) => (
                            <div key={i} className="bg-muted/50 p-4 rounded-lg text-sm border border-border">
                                <div className="mb-2">
                                    <span className="font-semibold text-red-500 line-through">"{wp.original_snippet}"</span>
                                    <p className="text-muted-foreground mt-1">{wp.issue}</p>
                                </div>
                                <div className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded text-green-700 dark:text-green-400">
                                    <span className="font-semibold block mb-1">Suggested Rewrite:</span>
                                    "{wp.suggested_rewrite}"
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="space-y-4">
                <h4 className="text-lg font-semibold border-b pb-2">Ideal Answer Points</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                    {idealPoints.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
            </div>
        </div>
    );
};

export default FeedbackView;
