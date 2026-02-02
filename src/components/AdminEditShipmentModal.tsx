import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Save, X } from 'lucide-react';

interface Shipment {
  id: string;
  tracking_number: string;
  origin: string;
  destination: string;
  service_type: string;
  status: string;
  description: string;
  weight: number;
  cost: number;
  dimensions: any;
  estimated_delivery: string;
  actual_delivery: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  user_email?: string;
}

interface AdminEditShipmentModalProps {
  shipment: Shipment | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function AdminEditShipmentModal({ 
  shipment, 
  isOpen, 
  onClose, 
  onUpdate 
}: AdminEditShipmentModalProps) {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    service_type: '',
    status: '',
    description: '',
    weight: '',
    cost: '',
    estimated_delivery: '',
    actual_delivery: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (shipment) {
      setFormData({
        origin: shipment.origin || '',
        destination: shipment.destination || '',
        service_type: shipment.service_type || '',
        status: shipment.status || '',
        description: shipment.description || '',
        weight: shipment.weight?.toString() || '',
        cost: shipment.cost?.toString() || '',
        estimated_delivery: shipment.estimated_delivery || '',
        actual_delivery: shipment.actual_delivery || ''
      });
    }
  }, [shipment]);

  const handleSave = async () => {
    if (!shipment) return;
    
    setSaving(true);
    try {
      const updateData: any = {
        origin: formData.origin,
        destination: formData.destination,
        service_type: formData.service_type,
        status: formData.status,
        description: formData.description,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        cost: formData.cost ? parseFloat(formData.cost) : null,
        estimated_delivery: formData.estimated_delivery || null,
        actual_delivery: formData.actual_delivery || null
      };

      const { error } = await supabase
        .from('shipments')
        .update(updateData)
        .eq('id', shipment.id);

      if (error) throw error;

      // Add tracking update if status changed
      if (formData.status !== shipment.status) {
        const { error: updateError } = await supabase
          .from('shipment_updates')
          .insert({
            shipment_id: shipment.id,
            status: formData.status,
            location: 'Admin Update',
            notes: `Status updated to ${formData.status} by admin`
          });

        if (updateError) console.error('Error adding tracking update:', updateError);
      }

      toast.success('Shipment updated successfully');
      onUpdate();
      onClose();
    } catch (error: any) {
      toast.error('Failed to update shipment');
      console.error('Error updating shipment:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!shipment) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Shipment</DialogTitle>
          <DialogDescription>
            Update shipment details for {shipment.tracking_number}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="origin">Origin</Label>
            <Input
              id="origin"
              value={formData.origin}
              onChange={(e) => handleInputChange('origin', e.target.value)}
              placeholder="Origin location"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              value={formData.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              placeholder="Destination location"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="service_type">Service Type</Label>
            <Select value={formData.service_type} onValueChange={(value) => handleInputChange('service_type', value)}>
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
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created">Created</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="in_transit">In Transit</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={formData.weight}
              onChange={(e) => handleInputChange('weight', e.target.value)}
              placeholder="Weight in kg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cost">Cost ($)</Label>
            <Input
              id="cost"
              type="number"
              value={formData.cost}
              onChange={(e) => handleInputChange('cost', e.target.value)}
              placeholder="Cost in USD"
            />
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

          <div className="space-y-2">
            <Label htmlFor="actual_delivery">Actual Delivery</Label>
            <Input
              id="actual_delivery"
              type="date"
              value={formData.actual_delivery}
              onChange={(e) => handleInputChange('actual_delivery', e.target.value)}
            />
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Shipment description"
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onClose} disabled={saving}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}