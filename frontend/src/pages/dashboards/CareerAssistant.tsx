import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function CareerAssistant() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi! I am your Career Assistant. How can I help you today with your career, interview prep, or resume?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Connect to the AI backend API (as requested)
      const token = localStorage.getItem('token');
      const response = await fetch('/api/advanced-ai/career-advice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify({ message: userMessage })
      });

      let aiResponseText = "Sorry, I couldn't process that. (AI API is likely down)";
      if (response.ok) {
        const data = await response.json();
        aiResponseText = data.reply || data.message || data.response || "Here's your career advice.";
      } else {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          aiResponseText = errorData.error || aiResponseText;
        }
        console.error("API error", response.status);
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponseText }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { role: 'ai', content: 'An error occurred while communicating with the AI service.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] text-foreground animate-in fade-in duration-500 pb-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight">Career Assistant</h1>
        <p className="text-muted-foreground mt-1 text-sm">Real-time AI chat for interview prep and career guidance.</p>
      </div>

      {/* Chat Window */}
      <div className="flex-1 bg-card rounded-2xl border border-border flex flex-col overflow-hidden shadow-sm">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={cn("flex gap-4", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0", msg.role === 'user' ? "bg-primary text-primary-foreground" : "bg-[#1E293B] text-primary")}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={cn("max-w-[80%] rounded-2xl px-5 py-3.5", msg.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 flex-row">
              <div className="w-8 h-8 rounded-full bg-[#1E293B] text-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-muted rounded-2xl px-5 py-3.5 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce [animation-delay:-.15s]" />
                <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce [animation-delay:-.3s]" />
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-background border-t border-border">
          <form onSubmit={sendMessage} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for interview prep, resume review, or career advice..."
              className="w-full bg-card border border-border rounded-xl pl-4 pr-12 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-colors"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 h-9 w-9 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
