import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Phone, 
  Mail,
  Users,
  Package,
  CheckCircle
} from 'lucide-react';

const Booking = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const meetingTypes = [
    { value: 'demo', label: 'Platform Demo', description: 'See our logistics platform in action' },
    { value: 'consultation', label: 'Strategy Consultation', description: 'Discuss your logistics strategy' },
    { value: 'quote', label: 'Custom Quote', description: 'Get a personalized quote for your needs' },
    { value: 'support', label: 'Technical Support', description: 'Get help with technical issues' }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Header currentLanguage={language} onLanguageChange={setLanguage} />
        
        <main className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold text-ocean mb-4">Meeting Scheduled!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Thank you for scheduling a meeting with us. We've sent a confirmation email with all the details. 
                Our team will reach out shortly to confirm the meeting and answer any questions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button onClick={() => navigate('/')} className="bg-ocean hover:bg-ocean/90">
                  Return Home
                </Button>
                <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                  Schedule Another Meeting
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
      
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-4xl font-bold text-ocean mb-4">Schedule a Meeting</h1>
              <p className="text-lg text-muted-foreground">
                Book a personalized session with our logistics experts. Choose from various meeting types 
                and find a time that works for you.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Booking Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl text-ocean">Meeting Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" required />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input id="email" type="email" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" type="tel" />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company *</Label>
                          <Input id="company" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="jobTitle">Job Title</Label>
                          <Input id="jobTitle" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="meetingType">Meeting Type *</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select meeting type" />
                          </SelectTrigger>
                          <SelectContent>
                            {meetingTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                <div>
                                  <div className="font-medium">{type.label}</div>
                                  <div className="text-sm text-muted-foreground">{type.description}</div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="date">Preferred Date *</Label>
                          <Input id="date" type="date" required min={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="time">Preferred Time *</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time}>
                                  {time}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="duration">Meeting Duration</Label>
                        <Select defaultValue="30">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="45">45 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="topics">Topics to Discuss</Label>
                        <Textarea 
                          id="topics" 
                          placeholder="Please describe what you'd like to discuss during the meeting..."
                          rows={4}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="additionalInfo">Additional Information</Label>
                        <Textarea 
                          id="additionalInfo" 
                          placeholder="Any other details or special requirements..."
                          rows={3}
                        />
                      </div>

                      <Button type="submit" disabled={isSubmitting} className="w-full bg-ocean hover:bg-ocean/90">
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Scheduling...
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Meeting
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate('/demo')}>
                        <Package className="w-4 h-4 mr-2" />
                        Watch Demo
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate('/chat')}>
                        <Users className="w-4 h-4 mr-2" />
                        Live Chat
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate('/support/contact-us')}>
                        <Mail className="w-4 h-4 mr-2" />
                        Contact Us
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4">Meeting Benefits</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Personalized solutions for your business</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Expert guidance from logistics specialists</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Custom pricing and service options</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Follow-up support and resources</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-ocean mb-4">What to Expect</h3>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>• Confirmation email within 1 hour</p>
                      <p>• Calendar invitation with meeting details</p>
                      <p>• Pre-meeting questionnaire (optional)</p>
                      <p>• Follow-up materials after the meeting</p>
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

export default Booking;
