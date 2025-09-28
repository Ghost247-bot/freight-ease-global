import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Mail, 
  ArrowLeft, 
  CheckCircle, 
  Bell, 
  FileText,
  TrendingUp,
  Globe
} from 'lucide-react';

const NewsletterSubscribe = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [frequency, setFrequency] = useState('weekly');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const newsletterTypes = [
    {
      id: 'industry-reports',
      title: 'Industry Reports',
      description: 'Quarterly industry analysis and market insights',
      icon: FileText
    },
    {
      id: 'market-trends',
      title: 'Market Trends',
      description: 'Weekly updates on logistics and supply chain trends',
      icon: TrendingUp
    },
    {
      id: 'global-news',
      title: 'Global News',
      description: 'Daily international logistics and trade updates',
      icon: Globe
    },
    {
      id: 'company-updates',
      title: 'Company Updates',
      description: 'Monthly updates on our services and network',
      icon: Bell
    }
  ];

  const frequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Subscribing:', { email, name, company, interests, frequency });
    setIsSubscribed(true);
  };

  const handleInterestChange = (interestId: string, checked: boolean) => {
    if (checked) {
      setInterests([...interests, interestId]);
    } else {
      setInterests(interests.filter(id => id !== interestId));
    }
  };

  if (isSubscribed) {
    return (
      <div className="min-h-screen bg-background">
        <Header currentLanguage={language} onLanguageChange={setLanguage} />
        
        <main className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold text-ocean mb-4">Successfully Subscribed!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Thank you for subscribing to our newsletter. You'll now receive updates based on your preferences.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button onClick={() => navigate('/')} className="bg-ocean hover:bg-ocean/90">
                  Return Home
                </Button>
                <Button variant="outline" onClick={() => setIsSubscribed(false)}>
                  Subscribe Another Email
                </Button>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-ocean to-cyan text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Stay Updated with Industry Insights</h1>
              <p className="text-xl opacity-90 mb-8">
                Subscribe to our newsletters and get the latest logistics trends, market analysis, and industry reports delivered to your inbox
              </p>
            </div>
          </div>
        </section>

        {/* Subscription Form */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Form */}
                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-2xl text-ocean">Subscribe to Our Newsletters</CardTitle>
                      <p className="text-muted-foreground">
                        Choose your preferences and stay informed about the latest in logistics and supply chain
                      </p>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubscribe} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="company">Company (Optional)</Label>
                          <Input
                            id="company"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Enter your company name"
                          />
                        </div>

                        <div className="space-y-4">
                          <Label>Newsletter Types</Label>
                          <div className="space-y-3">
                            {newsletterTypes.map((type) => {
                              const IconComponent = type.icon;
                              return (
                                <div key={type.id} className="flex items-start space-x-3">
                                  <Checkbox
                                    id={type.id}
                                    checked={interests.includes(type.id)}
                                    onCheckedChange={(checked) => 
                                      handleInterestChange(type.id, checked as boolean)
                                    }
                                  />
                                  <div className="flex-1">
                                    <Label htmlFor={type.id} className="font-medium cursor-pointer">
                                      <div className="flex items-center gap-2">
                                        <IconComponent className="w-4 h-4 text-ocean" />
                                        {type.title}
                                      </div>
                                    </Label>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {type.description}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Update Frequency</Label>
                          <div className="grid grid-cols-2 gap-3">
                            {frequencies.map((freq) => (
                              <div key={freq.value} className="flex items-center space-x-2">
                                <input
                                  type="radio"
                                  id={freq.value}
                                  name="frequency"
                                  value={freq.value}
                                  checked={frequency === freq.value}
                                  onChange={(e) => setFrequency(e.target.value)}
                                  className="text-ocean"
                                />
                                <Label htmlFor={freq.value} className="cursor-pointer">
                                  {freq.label}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button type="submit" className="w-full bg-ocean hover:bg-ocean/90" size="lg">
                          <Mail className="w-4 h-4 mr-2" />
                          Subscribe to Newsletters
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>

                {/* Benefits */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-ocean mb-4">Why Subscribe?</h2>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-ocean/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <CheckCircle className="w-4 h-4 text-ocean" />
                        </div>
                        <div>
                          <h3 className="font-medium">Industry Expertise</h3>
                          <p className="text-sm text-muted-foreground">
                            Get insights from logistics experts with decades of experience
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-ocean/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <CheckCircle className="w-4 h-4 text-ocean" />
                        </div>
                        <div>
                          <h3 className="font-medium">Market Intelligence</h3>
                          <p className="text-sm text-muted-foreground">
                            Stay ahead with early access to market trends and analysis
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-ocean/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <CheckCircle className="w-4 h-4 text-ocean" />
                        </div>
                        <div>
                          <h3 className="font-medium">Exclusive Content</h3>
                          <p className="text-sm text-muted-foreground">
                            Access to premium reports and research not available elsewhere
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Card className="bg-ocean/5 border-ocean/20">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-ocean mb-3">What You'll Receive</h3>
                      <ul className="space-y-2 text-sm">
                        <li>• Weekly market trend updates</li>
                        <li>• Monthly industry reports</li>
                        <li>• Quarterly supply chain analysis</li>
                        <li>• Exclusive case studies</li>
                        <li>• Early access to research</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewsletterSubscribe;
