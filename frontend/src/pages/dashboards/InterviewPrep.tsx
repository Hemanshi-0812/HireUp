import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

const InterviewPrep = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        interviewType: 'Mixed',
        seniority: 'Fresher',
        companyType: 'Product-based',
        mode: 'practice',
        job_description_text: ''
    });

    const handleStartSession = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/interview/start', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(formData)
            });
            
            if (!response.ok) {
                const errData = await response.json().catch(() => null);
                alert("Error starting session: " + (errData?.error || response.statusText));
                return;
            }

            const data = await response.json();
            // Store session and questions locally so refresh works
            localStorage.setItem(`interview_session_${data.sessionId}`, JSON.stringify(data));
            
            navigate(`/candidate/interview-prep/session/${data.sessionId}`);
        } catch (error) {
            console.error("Error starting session:", error);
            alert("Failed to connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <h1 className="text-3xl font-bold tracking-tight mb-2">AI Interview Preparation</h1>
            <p className="text-muted-foreground mb-8">
                Practice tailored interview questions based on your actual resume and a target job description.
            </p>

            <Card>
                <CardHeader>
                    <CardTitle>Configure New Session</CardTitle>
                    <CardDescription>Select your preferences to generate personalized questions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>Interview Type</Label>
                            <Select 
                                value={formData.interviewType} 
                                onValueChange={(val) => setFormData({...formData, interviewType: val})}
                            >
                                <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Mixed">Mixed (All Topics)</SelectItem>
                                    <SelectItem value="Technical">Technical</SelectItem>
                                    <SelectItem value="HR">HR</SelectItem>
                                    <SelectItem value="Behavioral">Behavioral</SelectItem>
                                    <SelectItem value="Scenario">Scenario-based</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Seniority Level</Label>
                            <Select 
                                value={formData.seniority} 
                                onValueChange={(val) => setFormData({...formData, seniority: val})}
                            >
                                <SelectTrigger><SelectValue placeholder="Select Seniority" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Fresher">Fresher</SelectItem>
                                    <SelectItem value="1-3 yrs">1-3 Years</SelectItem>
                                    <SelectItem value="Senior">Senior</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Mode</Label>
                            <Select 
                                value={formData.mode} 
                                onValueChange={(val) => setFormData({...formData, mode: val})}
                            >
                                <SelectTrigger><SelectValue placeholder="Select Mode" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="practice">Practice (Untimed, Retry)</SelectItem>
                                    <SelectItem value="mock">Mock Interview (Timed, Strict)</SelectItem>
                                    <SelectItem value="drill">Topic Drill</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="space-y-2">
                            <Label>Company Type (Optional)</Label>
                            <Select 
                                value={formData.companyType} 
                                onValueChange={(val) => setFormData({...formData, companyType: val})}
                            >
                                <SelectTrigger><SelectValue placeholder="Select Company Type" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Product-based">Product-based</SelectItem>
                                    <SelectItem value="Service-based">Service-based</SelectItem>
                                    <SelectItem value="Startup">Startup</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Target Job Description (Optional)</Label>
                        <Textarea 
                            placeholder="Paste the job description here to ground the interview questions in actual requirements..." 
                            className="h-32"
                            value={formData.job_description_text}
                            onChange={(e) => setFormData({...formData, job_description_text: e.target.value})}
                        />
                        <p className="text-xs text-muted-foreground">
                            If left blank, questions will be generated solely based on your active resume profile.
                        </p>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end border-t p-6">
                    <Button onClick={handleStartSession} disabled={loading} size="lg">
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Start Interview
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default InterviewPrep;
