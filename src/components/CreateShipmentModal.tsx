import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Plus, Package } from 'lucide-react';

interface CreateShipmentModalProps {
  onShipmentCreated: () => void;
}

export function CreateShipmentModal({ onShipmentCreated }: CreateShipmentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    service_type: '',
    description: '',
    weight: '',
    cost: '',
    estimated_delivery: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    // Validate required fields
    if (!formData.origin || !formData.destination || !formData.service_type) {
      toast.error('Please fill in all required fields (Origin, Destination, Service Type)');
      return;
    }
    
    setLoading(true);
    
    try {
      console.log('Creating shipment with data:', {
        user_id: user.id,
        origin: formData.origin,
        destination: formData.destination,
        service_type: formData.service_type,
        description: formData.description,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        cost: formData.cost ? parseFloat(formData.cost) : null,
        estimated_delivery: formData.estimated_delivery || null,
        status: 'created',
        tracking_number: ''
      });

      const { data, error } = await supabase
        .from('shipments')
        .insert({
          user_id: user.id,
          origin: formData.origin,
          destination: formData.destination,
          service_type: formData.service_type,
          description: formData.description,
          weight: formData.weight ? parseFloat(formData.weight) : null,
          cost: formData.cost ? parseFloat(formData.cost) : null,
          estimated_delivery: formData.estimated_delivery || null,
          status: 'created',
          tracking_number: ''
        })
        .select()
        .single();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      toast.success(`Shipment created successfully! Tracking: ${data.tracking_number}`);
      
      // Reset form
      setFormData({
        origin: '',
        destination: '',
        service_type: '',
        description: '',
        weight: '',
        cost: '',
        estimated_delivery: ''
      });
      
      setIsOpen(false);
      onShipmentCreated();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create shipment';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90">
          <Plus className="h-4 w-4 mr-2" />
          Create Shipment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Create New Shipment
          </DialogTitle>
          <DialogDescription>
            Fill in the details for your new shipment. A tracking number will be automatically generated.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="origin">Origin</Label>
              <Input
                id="origin"
                placeholder="e.g., Shanghai, China"
                value={formData.origin}
                onChange={(e) => handleInputChange('origin', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input
                id="destination"
                placeholder="e.g., Los Angeles, USA"
                value={formData.destination}
                onChange={(e) => handleInputChange('destination', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service_type">Service Type</Label>
            <Select 
              value={formData.service_type} 
              onValueChange={(value) => handleInputChange('service_type', value)}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ocean_freight">Ocean Freight</SelectItem>
                <SelectItem value="air_cargo">Air Cargo</SelectItem>
                <SelectItem value="ground_transport">Ground Transport</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Brief description of the shipment"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.weight}
                onChange={(e) => handleInputChange('weight', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">Cost ($)</Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.cost}
                onChange={(e) => handleInputChange('cost', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estimated_delivery">Estimated Delivery</Label>
            <Input
              id="estimated_delivery"
              type="date"
              value={formData.estimated_delivery}
              onChange={(e) => handleInputChange('estimated_delivery', e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Shipment'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}