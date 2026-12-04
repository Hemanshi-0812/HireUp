import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import AnswerInput from '@/components/interview/AnswerInput';

const InterviewSession = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    const [sessionData, setSessionData] = useState<any>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answerData, setAnswerData] = useState<any>({ answer_text: '' });
    
    // Arrays to store grades for all 7 questions
    const [evaluations, setEvaluations] = useState<any[]>([]);
    
    const [summary, setSummary] = useState<any>(null);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(`interview_session_${id}`);
        if (stored) {
            setSessionData(JSON.parse(stored));
        } else {
            alert("Session not found. Please start a new interview.");
            navigate('/candidate/interview-prep');
        }
    }, [id, navigate]);

    const activeQuestion = sessionData?.questions?.[currentIndex];
    const currentEvaluation = evaluations[currentIndex];

    const submitAnswer = async () => {
        if (!activeQuestion) return;
        setSubmitting(true);
        try {
            const res = await fetch(`/api/interview/grade`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ 
                    sessionId: id, 
                    questionId: activeQuestion.id,
                    question: activeQuestion.text,
                    userAnswer: answerData.answer_text,
                    context: {
                        interviewType: sessionData?.interviewType,
                        seniority: sessionData?.seniority,
                        mode: sessionData?.mode,
                        companyType: sessionData?.companyType
                    }
                })
            });
            if (res.ok) {
                const data = await res.json();
                const newEvals = [...evaluations];
                newEvals[currentIndex] = data;
                setEvaluations(newEvals);
            } else {
                const errData = await res.json().catch(() => null);
                throw new Error(errData?.error || "Failed to grade");
            }
        } catch (err: any) {
            console.error(err);
            alert(err.message || "Failed to submit answer.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleNext = async () => {
        if (currentIndex < 6) {
            setCurrentIndex(prev => prev + 1);
            setAnswerData({ answer_text: '' });
        } else {
            // After 7 questions, fetch summary
            setLoading(true);
            try {
                const res = await fetch(`/api/interview/summary`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ sessionId: id })
                });
                if (res.ok) {
                    const data = await res.json();
                    setSummary(data);
                    setIsComplete(true);
                } else {
                    throw new Error("Failed to get summary");
                }
            } catch (err) {
                console.error(err);
                alert("Failed to fetch interview summary.");
            } finally {
                setLoading(false);
            }
        }
    };

    const handleBackToHome = () => {
        localStorage.removeItem(`interview_session_${id}`);
        navigate('/candidate/interview-prep');
    };

    if (!sessionData) {
        return <div className="p-8 text-center"><Loader2 className="animate-spin inline mr-2" /> Loading session...</div>;
    }

    if (isComplete && summary) {
        return (
            <div className="container mx-auto p-6 max-w-4xl flex flex-col items-center justify-center min-h-[60vh] text-center">
                <CheckCircle2 className="w-20 h-20 text-green-500 mb-6" />
                <h1 className="text-4xl font-bold mb-4">Interview Complete!</h1>
                <p className="text-xl text-muted-foreground mb-8">You've successfully finished this 7-question session.</p>
                
                <div className="mb-8 p-6 bg-muted rounded-xl w-full max-w-2xl text-left">
                    <p className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-2 text-center">Overall Score</p>
                    <p className={`text-6xl font-black text-center mb-6 ${summary.overallScore >= 80 ? 'text-green-600' : summary.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {summary.overallScore}/100
                    </p>
                    
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-bold text-lg mb-2 text-green-700">Strengths</h3>
                            <ul className="list-disc pl-5 space-y-1">
                                {summary.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2 text-red-700">Weaknesses</h3>
                            <ul className="list-disc pl-5 space-y-1">
                                {summary.weaknesses?.map((w: string, i: number) => <li key={i}>{w}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2 text-blue-700">Recommendations</h3>
                            <ul className="list-disc pl-5 space-y-1">
                                {summary.recommendations?.map((r: string, i: number) => <li key={i}>{r}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>

                <Button size="lg" onClick={handleBackToHome}>
                    Back to Interview Prep Home
                </Button>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <span className="ml-4 text-lg">Generating overall summary...</span>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-1">
                        Question {currentIndex + 1} of 7
                    </h2>
                </div>
            </div>

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle className="text-2xl leading-relaxed">
                        {activeQuestion?.text}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <AnswerInput 
                        category="Mixed"
                        answerData={answerData}
                        onChange={setAnswerData}
                        disabled={submitting || !!currentEvaluation}
                    />
                </CardContent>
                <CardFooter className="flex justify-between border-t p-6">
                    {!currentEvaluation ? (
                        <Button onClick={submitAnswer} disabled={submitting || answerData.answer_text.trim().length === 0} className="w-full sm:w-auto">
                            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                            Submit Answer
                        </Button>
                    ) : (
                        <Button onClick={handleNext} className="w-full sm:w-auto ml-auto">
                            {currentIndex === 6 ? 'Finish Interview' : 'Next Question'} <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </CardFooter>
            </Card>

            {currentEvaluation && (
                <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border">
                    <h3 className="text-xl font-bold mb-4">Feedback</h3>
                    <div className="flex items-center mb-6">
                        <div className="text-4xl font-black text-primary mr-4">{currentEvaluation.score}/100</div>
                        <p className="text-muted-foreground">AI Score</p>
                    </div>
                    
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <h4 className="font-semibold mb-2">Suggestions</h4>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                {currentEvaluation.suggestions?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">How to improve</h4>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                {currentEvaluation.improvedAnswerTips?.map((t: string, i: number) => <li key={i}>{t}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InterviewSession;
