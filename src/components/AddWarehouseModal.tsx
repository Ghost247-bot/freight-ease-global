import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Building, MapPin, Phone, Mail, User, Package, Save, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Warehouse {
  id?: string;
  name: string;
  code: string;
  address: {
    street: string;
    city: string;
    state?: string;
    district?: string;
  };
  city: string;
  country: string;
  postal_code: string;
  phone: string;
  email: string;
  manager_name: string;
  capacity_sqft: number;
  current_utilization: number;
  is_active: boolean;
  services: string[];
  operating_hours: {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
  };
}

interface AddWarehouseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWarehouseAdded?: () => void;
  warehouse?: Warehouse | null; // For editing existing warehouse
}

const AVAILABLE_SERVICES = [
  'storage',
  'cross_docking',
  'fulfillment',
  'customs_brokerage',
  'freight_forwarding',
  'international_freight',
  'customs_clearance',
  'temperature_controlled',
  'hazardous_materials',
  'packaging',
  'labeling',
  'quality_control'
];

const COUNTRIES = [
  'United States',
  'China',
  'United Kingdom',
  'Germany',
  'Japan',
  'Canada',
  'Australia',
  'France',
  'Netherlands',
  'Singapore',
  'India',
  'Brazil',
  'Mexico',
  'South Korea',
  'Italy',
  'Spain',
  'United Arab Emirates',
  'Hong Kong',
  'Belgium',
  'Switzerland'
];

export const AddWarehouseModal: React.FC<AddWarehouseModalProps> = ({
  isOpen,
  onClose,
  onWarehouseAdded,
  warehouse
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Warehouse>({
    name: '',
    code: '',
    address: {
      street: '',
      city: '',
      state: '',
      district: ''
    },
    city: '',
    country: '',
    postal_code: '',
    phone: '',
    email: '',
    manager_name: '',
    capacity_sqft: 0,
    current_utilization: 0,
    is_active: true,
    services: [],
    operating_hours: {
      monday: '9AM-5PM',
      tuesday: '9AM-5PM',
      wednesday: '9AM-5PM',
      thursday: '9AM-5PM',
      friday: '9AM-5PM',
      saturday: 'Closed',
      sunday: 'Closed'
    }
  });

  const isEditing = !!warehouse?.id;

  useEffect(() => {
    if (warehouse) {
      setFormData(warehouse);
    } else {
      // Reset form for new warehouse
      setFormData({
        name: '',
        code: '',
        address: {
          street: '',
          city: '',
          state: '',
          district: ''
        },
        city: '',
        country: '',
        postal_code: '',
        phone: '',
        email: '',
        manager_name: '',
        capacity_sqft: 0,
        current_utilization: 0,
        is_active: true,
        services: [],
        operating_hours: {
          monday: '9AM-5PM',
          tuesday: '9AM-5PM',
          wednesday: '9AM-5PM',
          thursday: '9AM-5PM',
          friday: '9AM-5PM',
          saturday: 'Closed',
          sunday: 'Closed'
        }
      });
    }
  }, [warehouse, isOpen]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddressChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
    }));
  };

  const handleOperatingHoursChange = (day: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      operating_hours: {
        ...prev.operating_hours,
        [day]: value
      }
    }));
  };

  const handleServiceToggle = (service: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, service]
        : prev.services.filter(s => s !== service)
    }));
  };

  const generateWarehouseCode = (name: string, city: string) => {
    if (!name || !city) return '';
    const nameCode = name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 3);
    const cityCode = city.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 3);
    return `${nameCode}-${cityCode}-001`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.name || !formData.code || !formData.city || !formData.country) {
        toast.error('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const warehouseData = {
        ...formData,
        current_utilization: Math.min(formData.current_utilization, 100) // Ensure utilization doesn't exceed 100%
      };

      let result;
      if (isEditing) {
        // Update existing warehouse
        result = await supabase
          .from('warehouses')
          .update(warehouseData)
          .eq('id', warehouse.id);
      } else {
        // Create new warehouse
        result = await supabase
          .from('warehouses')
          .insert(warehouseData);
      }

      if (result.error) throw result.error;

      toast.success(`Warehouse ${isEditing ? 'updated' : 'added'} successfully!`);
      onWarehouseAdded?.();
      onClose();
    } catch (error) {
      console.error('Error saving warehouse:', error);
      toast.error(`Failed to ${isEditing ? 'update' : 'add'} warehouse`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            {isEditing ? 'Edit Warehouse' : 'Add New Warehouse'}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? 'Update warehouse information and settings'
              : 'Add a new warehouse to your logistics network'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Warehouse Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Los Angeles Distribution Center"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Warehouse Code *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => handleInputChange('code', e.target.value)}
                placeholder="e.g., LAX-001"
                required
              />
              <p className="text-xs text-muted-foreground">
                Unique identifier for this warehouse
              </p>
            </div>
          </div>

          {/* Address Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Address Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="street">Street Address *</Label>
                <Input
                  id="street"
                  value={formData.address.street}
                  onChange={(e) => handleAddressChange('street', e.target.value)}
                  placeholder="1234 Commerce Way"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.address.city}
                  onChange={(e) => handleAddressChange('city', e.target.value)}
                  placeholder="Los Angeles"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="state">State/Province</Label>
                <Input
                  id="state"
                  value={formData.address.state || ''}
                  onChange={(e) => handleAddressChange('state', e.target.value)}
                  placeholder="California"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Select
                  value={formData.country}
                  onValueChange={(value) => handleInputChange('country', value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="postal_code">Postal Code</Label>
                <Input
                  id="postal_code"
                  value={formData.postal_code}
                  onChange={(e) => handleInputChange('postal_code', e.target.value)}
                  placeholder="90001"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Contact Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="manager_name">Manager Name *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="manager_name"
                    value={formData.manager_name}
                    onChange={(e) => handleInputChange('manager_name', e.target.value)}
                    placeholder="John Smith"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+1-555-0123"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="manager@freightease.com"
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          {/* Capacity Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Package className="w-4 h-4" />
              Capacity Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity_sqft">Total Capacity (sq ft) *</Label>
                <Input
                  id="capacity_sqft"
                  type="number"
                  value={formData.capacity_sqft}
                  onChange={(e) => handleInputChange('capacity_sqft', parseFloat(e.target.value) || 0)}
                  placeholder="500000"
                  min="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="current_utilization">Current Utilization (%)</Label>
                <Input
                  id="current_utilization"
                  type="number"
                  value={formData.current_utilization}
                  onChange={(e) => handleInputChange('current_utilization', parseFloat(e.target.value) || 0)}
                  placeholder="75.5"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <p className="text-xs text-muted-foreground">
                  Current percentage of capacity being used
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => handleInputChange('is_active', checked)}
              />
              <Label htmlFor="is_active">Warehouse is active</Label>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Available Services</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {AVAILABLE_SERVICES.map(service => (
                <div key={service} className="flex items-center space-x-2">
                  <Checkbox
                    id={service}
                    checked={formData.services.includes(service)}
                    onCheckedChange={(checked) => handleServiceToggle(service, checked as boolean)}
                  />
                  <Label 
                    htmlFor={service} 
                    className="text-sm cursor-pointer"
                  >
                    {service.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Operating Hours</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(formData.operating_hours).map(([day, hours]) => (
                <div key={day} className="space-y-2">
                  <Label htmlFor={`hours-${day}`} className="capitalize">
                    {day}
                  </Label>
                  <Input
                    id={`hours-${day}`}
                    value={hours}
                    onChange={(e) => handleOperatingHoursChange(day, e.target.value)}
                    placeholder="9AM-5PM or 24/7 or Closed"
                  />
                </div>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : (isEditing ? 'Update Warehouse' : 'Add Warehouse')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
