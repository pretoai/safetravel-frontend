
import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
};

const HelpChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! How can I help you with your trip planning today?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I can help you find safer routes for your journey.",
        "Would you like some safety tips for your destination?",
        "Have you checked the weather forecast for your trip dates?",
        "I can recommend safety-focused accommodations in that area.",
        "Don't forget to set up your safety buddy before traveling!"
      ];
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={toggleChat}
        className="fixed right-4 bottom-20 z-50 rounded-full w-12 h-12 shadow-lg bg-primary hover:bg-primary/90 p-0 flex items-center justify-center"
        aria-label="Open help chat"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Panel */}
      <div 
        className={cn(
          "fixed right-4 bottom-24 z-50 w-80 transition-all duration-300 ease-in-out",
          isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 pointer-events-none"
        )}
      >
        <Card className="shadow-lg border-2 border-primary/20 overflow-hidden">
          {/* Chat Header */}
          <div className="bg-primary text-white p-3 flex justify-between items-center">
            <h3 className="font-medium">Travel Safety Assistant</h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleChat} 
              className="h-8 w-8 p-0 text-white hover:text-white hover:bg-primary-dark"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Chat Messages */}
          <ScrollArea className="h-80 p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={cn(
                    "max-w-[80%] p-3 rounded-lg",
                    msg.isUser 
                      ? "bg-primary text-primary-foreground ml-auto" 
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </ScrollArea>
          
          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="p-3 border-t">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1"
              />
              <Button type="submit">Send</Button>
            </div>
          </form>
        </Card>
      </div>
    </>
  );
};

export default HelpChatButton;
