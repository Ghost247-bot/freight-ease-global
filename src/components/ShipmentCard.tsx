import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  MapPin, 
  Calendar, 
  Weight, 
  DollarSign,
  Ship,
  Plane,
  Truck,
  ExternalLink,
  Clock
} from 'lucide-react';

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
  dimensions: {
    length: number;
    width: number;
    height: number;
    unit: string;
  };
  estimated_delivery: string;
  actual_delivery: string;
  created_at: string;
  updated_at: string;
}

interface ShipmentCardProps {
  shipment: Shipment;
  onClick?: () => void;
}

export function ShipmentCard({ shipment, onClick }: ShipmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
              case 'in_transit': return 'bg-green-100 text-green-800 border-green-200';
      case 'processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'ocean_freight': return <Ship className="h-3 w-3 sm:h-4 sm:w-4" />;
      case 'air_cargo': return <Plane className="h-3 w-3 sm:h-4 sm:w-4" />;
      case 'ground_transport': return <Truck className="h-3 w-3 sm:h-4 sm:w-4" />;
      default: return <Package className="h-3 w-3 sm:h-4 sm:w-4" />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'ocean_freight': return 'Ocean Freight';
      case 'air_cargo': return 'Air Cargo';
      case 'ground_transport': return 'Ground Transport';
      default: return serviceType;
    }
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden touch-target" onClick={onClick}>
      <CardHeader className="pb-2 sm:pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <CardTitle className="text-sm sm:text-base lg:text-lg font-semibold flex items-center gap-2 min-w-0">
            <Package className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-primary flex-shrink-0" />
            <span className="truncate">{shipment.tracking_number}</span>
          </CardTitle>
          <Badge className={`${getStatusColor(shipment.status)} text-xs w-fit flex-shrink-0`}>
            {formatStatus(shipment.status)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-2 sm:space-y-3 lg:space-y-4">
        {/* Route */}
        <div className="flex items-start gap-2 text-xs sm:text-sm">
          <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-1 min-w-0">
              <span className="font-medium truncate block text-xs sm:text-sm">{shipment.origin}</span>
            </div>
            <div className="flex items-center gap-1 min-w-0">
              <span className="text-muted-foreground text-xs">→</span>
              <span className="font-medium truncate block text-xs sm:text-sm">{shipment.destination}</span>
            </div>
          </div>
        </div>

        {/* Service Type */}
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          {getServiceIcon(shipment.service_type)}
          <span className="text-muted-foreground text-xs sm:text-sm">
            {getServiceName(shipment.service_type)}
          </span>
        </div>

        {/* Description */}
        {shipment.description && (
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
            {shipment.description}
          </p>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t">
          <div className="space-y-1 min-w-0">
            {shipment.weight && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
                <Weight className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{shipment.weight} kg</span>
              </div>
            )}
            {shipment.cost && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
                <DollarSign className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">${shipment.cost.toLocaleString()}</span>
              </div>
            )}
          </div>
          
          <div className="space-y-1 min-w-0">
            {shipment.estimated_delivery && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
                <Calendar className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">ETA: {formatDate(shipment.estimated_delivery)}</span>
              </div>
            )}
            <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
              <Clock className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">Created: {formatDate(shipment.created_at)}</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-xs sm:text-sm h-8 sm:h-9 touch-target"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
          >
            <ExternalLink className="h-3 w-3 mr-1 sm:mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}