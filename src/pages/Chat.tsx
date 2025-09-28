import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Send, 
  MessageCircle, 
  Phone, 
  Calendar,
  Package,
  Truck,
  Users
} from 'lucide-react';

const Chat = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your FreightEase assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    {
      title: "Track Shipment",
      icon: Package,
      action: () => navigate('/support/track-trace')
    },
    {
      title: "Get Quote",
      icon: Truck,
      action: () => navigate('/support/contact-us')
    },
    {
      title: "Schedule Demo",
      icon: Calendar,
      action: () => navigate('/demo')
    },
    {
      title: "Talk to Sales",
      icon: Users,
      action: () => navigate('/support/contact-us')
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const generateBotResponse = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('track') || input.includes('shipment')) {
      return "I can help you track your shipment! Please visit our tracking page or provide your tracking number. You can also use the 'Track Shipment' quick action below.";
    } else if (input.includes('quote') || input.includes('price')) {
      return "Great! I'd be happy to help you get a quote. Please use the 'Get Quote' quick action below, or contact our sales team directly for personalized pricing.";
    } else if (input.includes('demo') || input.includes('show')) {
      return "Absolutely! I can help you schedule a demo of our platform. Use the 'Schedule Demo' quick action below to book a personalized session with our experts.";
    } else if (input.includes('contact') || input.includes('sales')) {
      return "I can connect you with our sales team! Use the 'Talk to Sales' quick action below, or I can help you schedule a call at your convenience.";
    } else if (input.includes('hello') || input.includes('hi')) {
      return "Hello! I'm here to help with all your logistics questions. How can I assist you today?";
    } else {
      return "Thank you for your message! I'd be happy to help. You can use the quick actions below for common requests, or let me know what specific assistance you need.";
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-4xl font-bold text-ocean mb-4">Live Chat Support</h1>
              <p className="text-lg text-muted-foreground">
                Get instant help from our logistics experts. We're here to answer your questions 24/7.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Chat Interface */}
              <div className="lg:col-span-2">
                <Card className="h-[600px] flex flex-col">
                  <CardContent className="flex-1 p-0 flex flex-col">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[80%] rounded-lg px-4 py-2 ${
                              message.sender === 'user'
                                ? 'bg-ocean text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-gray-100 text-gray-900 rounded-lg px-4 py-2">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t p-4">
                      <div className="flex gap-2">
                        <Input
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Type your message..."
                          className="flex-1"
                        />
                        <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isTyping}>
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4 flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Quick Actions
                    </h3>
                    <div className="space-y-3">
                      {quickActions.map((action, index) => {
                        const IconComponent = action.icon;
                        return (
                          <Button
                            key={index}
                            variant="outline"
                            onClick={action.action}
                            className="w-full justify-start"
                          >
                            <IconComponent className="w-4 h-4 mr-2" />
                            {action.title}
                          </Button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4">Chat Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Online</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Average response time: <span className="font-medium">2 minutes</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Available: <span className="font-medium">24/7</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4">Need More Help?</h3>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => navigate('/support/contact-us')}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call Support
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => navigate('/booking')}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Chat;
