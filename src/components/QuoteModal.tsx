import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/components/LanguageProvider';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  Package, 
  MapPin, 
  Calendar,
  Truck,
  Ship,
  Plane,
  CheckCircle
} from 'lucide-react';

interface QuoteModalProps {
  trigger: React.ReactNode;
  serviceType?: string;
  title?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ 
  trigger, 
  serviceType = 'general',
  title = 'Get Free Quote'
}) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Contact Info
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    
    // Shipment Details
    service: serviceType !== 'general' ? serviceType : '',
    origin: '',
    destination: '',
    shipmentDate: '',
    cargoType: '',
    weight: '',
    dimensions: '',
    value: '',
    
    // Requirements
    requirements: '',
    urgency: 'standard'
  });

  const services = [
    { value: 'ocean-freight', label: 'Ocean Freight', icon: Ship },
    { value: 'air-cargo', label: 'Air Cargo', icon: Plane },
    { value: 'ground-transport', label: 'Ground Transport', icon: Truck },
    { value: 'warehousing', label: 'Warehousing', icon: Package },
    { value: 'customs-clearance', label: 'Customs Clearance', icon: CheckCircle },
    { value: 'supply-chain', label: 'Supply Chain Solutions', icon: Package }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) {
        toast({
          title: 'Error',
          description: 'You must be signed in to request a quote.',
          variant: 'destructive',
        });
        return;
      }

      const serviceTypeMap: Record<string, 'ocean_freight' | 'air_cargo' | 'ground_transport'> = {
        'ocean-freight': 'ocean_freight',
        'air-cargo': 'air_cargo',
        'ground-transport': 'ground_transport',
      };

      const mappedServiceType = serviceTypeMap[formData.service];
      if (!mappedServiceType) {
        toast({
          title: 'Error',
          description: 'Please select a valid service type (Ocean, Air, or Ground).',
          variant: 'destructive',
        });
        return;
      }

      const validUntil = new Date();
      validUntil.setDate(validUntil.getDate() + 7);

      const shipmentDetails = {
        companyName: formData.companyName,
        contactName: formData.contactName,
        email: formData.email,
        phone: formData.phone,
        shipmentDate: formData.shipmentDate,
        cargoType: formData.cargoType,
        weight: formData.weight,
        dimensions: formData.dimensions,
        value: formData.value,
        requirements: formData.requirements,
        urgency: formData.urgency,
      };

      const { error } = await supabase.from('quotes' as any).insert({
        user_id: user.id,
        origin: formData.origin,
        destination: formData.destination,
        service_type: mappedServiceType,
        estimated_cost: 0,
        estimated_transit_days: null,
        valid_until: validUntil.toISOString(),
        status: 'pending',
        shipment_details: shipmentDetails,
      } as any);

      if (error) throw error;

      toast({
        title: 'Quote Request Submitted!',
        description: "We'll get back to you within 2 hours with a detailed quote.",
      });

      setIsOpen(false);
      setStep(1);
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        service: serviceType !== 'general' ? serviceType : '',
        origin: '',
        destination: '',
        shipmentDate: '',
        cargoType: '',
        weight: '',
        dimensions: '',
        value: '',
        requirements: '',
        urgency: 'standard'
      });
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast({
          title: 'Error',
          description: 'Quotes table not found. Run the Supabase migration to create it.',
          variant: 'destructive',
        });
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit quote request. Please try again.",
        variant: "destructive",
      });
    }
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-ocean mb-2">Contact Information</h3>
        <p className="text-sm text-neutral">Tell us about your company</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name *</Label>
          <Input
            id="companyName"
            value={formData.companyName}
            onChange={(e) => handleInputChange('companyName', e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactName">Contact Name *</Label>
          <Input
            id="contactName"
            value={formData.contactName}
            onChange={(e) => handleInputChange('contactName', e.target.value)}
            required
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-ocean mb-2">Shipment Details</h3>
        <p className="text-sm text-neutral">Provide information about your cargo</p>
      </div>
      
      <div className="space-y-2">
        <Label>Service Type *</Label>
        <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select service type" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <SelectItem key={service.value} value={service.value}>
                  <div className="flex items-center space-x-2">
                    <IconComponent className="w-4 h-4" />
                    <span>{service.label}</span>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="origin">Origin *</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="origin"
              className="pl-10"
              placeholder="City, Country"
              value={formData.origin}
              onChange={(e) => handleInputChange('origin', e.target.value)}
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="destination">Destination *</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="destination"
              className="pl-10"
              placeholder="City, Country"
              value={formData.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              required
            />
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="shipmentDate">Preferred Ship Date</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="shipmentDate"
              type="date"
              className="pl-10"
              value={formData.shipmentDate}
              onChange={(e) => handleInputChange('shipmentDate', e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="cargoType">Cargo Type *</Label>
          <Input
            id="cargoType"
            placeholder="e.g., Electronics, Machinery"
            value={formData.cargoType}
            onChange={(e) => handleInputChange('cargoType', e.target.value)}
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-ocean mb-2">Additional Details</h3>
        <p className="text-sm text-neutral">Help us provide an accurate quote</p>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input
            id="weight"
            type="number"
            placeholder="1000"
            value={formData.weight}
            onChange={(e) => handleInputChange('weight', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dimensions">Dimensions (cm)</Label>
          <Input
            id="dimensions"
            placeholder="L x W x H"
            value={formData.dimensions}
            onChange={(e) => handleInputChange('dimensions', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="value">Cargo Value (USD)</Label>
          <Input
            id="value"
            type="number"
            placeholder="10000"
            value={formData.value}
            onChange={(e) => handleInputChange('value', e.target.value)}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label>Urgency Level</Label>
        <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="standard">Standard (5-7 days)</SelectItem>
            <SelectItem value="express">Express (2-3 days)</SelectItem>
            <SelectItem value="urgent">Urgent (Next day)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="requirements">Special Requirements</Label>
        <Textarea
          id="requirements"
          placeholder="Any special handling, packaging, or delivery requirements..."
          value={formData.requirements}
          onChange={(e) => handleInputChange('requirements', e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{title}</span>
            <Badge variant="secondary">Step {step} of 3</Badge>
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          
          <div className="flex justify-between pt-4">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={handlePrevious}>
                Previous
              </Button>
            )}
            <div className="ml-auto space-x-2">
              {step < 3 ? (
                <Button type="button" onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button type="submit" className="bg-ocean hover:bg-ocean/90">
                  Submit Quote Request
                </Button>
              )}
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};