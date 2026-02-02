import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/components/LanguageProvider';
import { useToast } from '@/hooks/use-toast';
import { 
  Download, 
  FileText,
  BarChart3,
  TrendingUp,
  Loader2,
  CheckCircle
} from 'lucide-react';

interface DownloadModalProps {
  trigger: React.ReactNode;
  title?: string;
  downloadType?: string;
  fileName?: string;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ 
  trigger, 
  title = 'Download Resource',
  downloadType = 'report',
  fileName = 'FreightEase-Report.pdf'
}) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [industry, setIndustry] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const industries = [
    'Automotive',
    'Technology',
    'Healthcare',
    'Retail & Fashion',
    'Food & Beverage',
    'Energy',
    'Manufacturing',
    'Aerospace',
    'Chemical',
    'Other'
  ];

  const getDownloadIcon = () => {
    switch (downloadType) {
      case 'report': return FileText;
      case 'analysis': return BarChart3;
      case 'trends': return TrendingUp;
      default: return Download;
    }
  };

  const IconComponent = getDownloadIcon();

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    
    try {
      // Simulate API call and file generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate file download
      const link = document.createElement('a');
      link.href = '#'; // In real app, this would be the actual file URL
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Download Started!",
        description: `${fileName} is being downloaded. Check your downloads folder.`,
      });
      
      setIsOpen(false);
      // Reset form
      setEmail('');
      setFirstName('');
      setCompany('');
      setJobTitle('');
      setIndustry('');
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Please try again or contact support if the problem persists.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <IconComponent className="w-5 h-5 text-ocean" />
            <span>{title}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Download Preview */}
          <div className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4">
            <div className="w-12 h-12 bg-ocean/10 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-ocean" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-ocean">{fileName}</h4>
              <p className="text-sm text-neutral">PDF • Free Download</p>
            </div>
            <Download className="w-5 h-5 text-neutral" />
          </div>

          {/* Benefits */}
          <div className="space-y-2">
            <h4 className="font-semibold text-ocean text-sm">What's included:</h4>
            <div className="space-y-1 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Industry insights and market analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Key trends and forecasts</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Actionable recommendations</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleDownload} className="space-y-4">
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
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Industry</Label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) => (
                    <SelectItem key={ind} value={ind.toLowerCase()}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="text-xs text-neutral">
              By downloading, you agree to receive occasional marketing communications from FreightEase. 
              We respect your privacy and won't spam you.
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-ocean hover:bg-ocean/90" 
              disabled={isDownloading}
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Preparing Download...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download Now
                </>
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};