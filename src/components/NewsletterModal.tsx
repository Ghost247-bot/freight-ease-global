import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/components/LanguageProvider';
import { useToast } from '@/hooks/use-toast';
import { 
  Mail, 
  CheckCircle,
  BarChart3,
  FileText,
  TrendingUp,
  Globe
} from 'lucide-react';

interface NewsletterModalProps {
  trigger: React.ReactNode;
  title?: string;
}

export const NewsletterModal: React.FC<NewsletterModalProps> = ({ 
  trigger, 
  title = 'Subscribe to Newsletter'
}) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [company, setCompany] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const newsletterTypes = [
    {
      id: 'market-updates',
      label: 'Market Updates',
      description: 'Weekly freight rates and market analysis',
      icon: BarChart3
    },
    {
      id: 'industry-reports',
      label: 'Industry Reports',
      description: 'Monthly comprehensive industry insights',
      icon: FileText
    },
    {
      id: 'supply-chain-trends',
      label: 'Supply Chain Trends',
      description: 'Latest trends and innovations',
      icon: TrendingUp
    },
    {
      id: 'global-trade',
      label: 'Global Trade Insights',
      description: 'International trade intelligence',
      icon: Globe
    }
  ];

  const handleInterestChange = (interestId: string, checked: boolean) => {
    if (checked) {
      setInterests(prev => [...prev, interestId]);
    } else {
      setInterests(prev => prev.filter(id => id !== interestId));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Successfully Subscribed!",
        description: "Welcome to FreightEase insights. Check your email to confirm your subscription.",
      });
      
      setIsOpen(false);
      setEmail('');
      setFirstName('');
      setCompany('');
      setInterests([]);
    } catch (error) {
      toast({
        title: "Subscription Failed",
        description: "Please try again or contact support if the problem persists.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-ocean" />
            <span>{title}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Benefits */}
          <div className="bg-ocean/5 rounded-lg p-4 space-y-3">
            <h4 className="font-semibold text-ocean">What you'll get:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Weekly market analysis and freight rate updates</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Exclusive industry reports and whitepapers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Early access to new features and services</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Invitations to exclusive webinars and events</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-3">
              <Label>Select your interests:</Label>
              <div className="space-y-3">
                {newsletterTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <div key={type.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <Checkbox
                        id={type.id}
                        checked={interests.includes(type.id)}
                        onCheckedChange={(checked) => handleInterestChange(type.id, checked as boolean)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <IconComponent className="w-4 h-4 text-ocean" />
                          <label htmlFor={type.id} className="font-medium text-sm cursor-pointer">
                            {type.label}
                          </label>
                        </div>
                        <p className="text-xs text-neutral mt-1">{type.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="text-xs text-neutral">
              By subscribing, you agree to our privacy policy and to receive marketing communications. 
              You can unsubscribe at any time.
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-ocean hover:bg-ocean/90" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};