import React, { useState, useRef, useEffect } from 'react';
import api from '../../services/api';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles, Loader2, Briefcase, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const AIAssistant = () => {
    const [messages, setMessages] = useState([
        { role: 'ai', content: "Hi there! I'm your AI Career Advisor. I can help you with resume reviews, interview preparation, career roadmaps, or general career advice. What would you like to focus on today?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setLoading(true);

        try {
            // First we need to get user profile to send context
            const profileRes = await api.get('/candidates/profile');
            const profile = profileRes.data;

            const payload = {
                query: userMsg,
                skills: profile?.skills || [],
                experience: profile?.experience?.map(e => e.description).join(' ') || '',
                education: profile?.education?.map(e => e.degree).join(', ') || ''
            };

            const res = await api.post('/advanced-ai/career-advice', payload);
            
            setMessages(prev => [...prev, { role: 'ai', content: res.data.advice }]);
        } catch (error) {
            console.error('Chat error', error);
            setMessages(prev => [...prev, { role: 'ai', content: "I'm sorry, I'm having trouble connecting to the AI service right now. Please try again later." }]);
        } finally {
            setLoading(false);
        }
    };

    const handleQuickAction = (text) => {
        setInput(text);
    };

    return (
        <div className="flex flex-col h-[600px] bg-card/60 backdrop-blur-md rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 border-b border-border/50 bg-accent/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                        <Bot className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-foreground">Career Advisor AI</h3>
                        <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse"></span>
                            Online
                        </p>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg, idx) => (
                    <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        {msg.role === 'ai' && (
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center border border-primary/30">
                                <Bot className="w-4 h-4 text-primary" />
                            </div>
                        )}
                        <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-accent/50 text-foreground rounded-tl-none border border-border/50'}`}>
                            {msg.role === 'user' ? (
                                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            ) : (
                                <div className="text-sm prose prose-sm prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-700">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            )}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center">
                                <User className="w-4 h-4 text-slate-300" />
                            </div>
                        )}
                    </motion.div>
                ))}
                
                {loading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center border border-primary/30">
                            <Bot className="w-4 h-4 text-primary" />
                        </div>
                        <div className="bg-accent/50 text-foreground rounded-2xl rounded-tl-none border border-border/50 p-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                            <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions & Input Area */}
            <div className="p-4 border-t border-border/50 bg-accent/10">
                <div className="flex flex-wrap gap-2 mb-3">
                    <button onClick={() => handleQuickAction("Review my resume for a Full Stack Developer role.")} className="text-xs bg-card hover:bg-primary/20 text-muted-foreground hover:text-primary border border-border/50 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5">
                        <FileText className="w-3 h-3" /> Resume Review
                    </button>
                    <button onClick={() => handleQuickAction("Give me a learning roadmap for React and Node.js.")} className="text-xs bg-card hover:bg-primary/20 text-muted-foreground hover:text-primary border border-border/50 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" /> Learning Roadmap
                    </button>
                    <button onClick={() => handleQuickAction("Ask me 3 technical interview questions.")} className="text-xs bg-card hover:bg-primary/20 text-muted-foreground hover:text-primary border border-border/50 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5">
                        <Briefcase className="w-3 h-3" /> Mock Interview
                    </button>
                </div>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask me anything about your career..."
                        className="flex-1 bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                    />
                    <button 
                        onClick={handleSend}
                        disabled={loading || !input.trim()}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-3 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;
