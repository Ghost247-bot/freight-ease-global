import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import {
  Package,
  MapPin,
  Calendar,
  Weight,
  DollarSign,
  Ship,
  Plane,
  Truck,
  Clock,
  User,
  FileText,
  CheckCircle,
  AlertCircle,
  Copy,
  ExternalLink,
  Navigation,
  Activity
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

interface ShipmentUpdate {
  id: string;
  status: string;
  location: string;
  notes: string;
  created_at: string;
}

interface ShipmentDetailsModalProps {
  shipment: Shipment | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ShipmentDetailsModal({ shipment, isOpen, onClose }: ShipmentDetailsModalProps) {
  const [updates, setUpdates] = useState<ShipmentUpdate[]>([]);
  const [loading, setLoading] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    if (shipment && isOpen) {
      fetchShipmentUpdates();
    }
  }, [shipment, isOpen]);

  const fetchShipmentUpdates = async () => {
    if (!shipment) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('shipment_updates')
        .select('*')
        .eq('shipment_id', shipment.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUpdates(data || []);
    } catch (error: unknown) {
      console.error('Error fetching shipment updates:', error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  if (!shipment) return null;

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
              case 'ocean_freight': return <Ship className="h-5 w-5 text-green-800" />;
      case 'air_cargo': return <Plane className="h-5 w-5 text-sky-600" />;
      case 'ground_transport': return <Truck className="h-5 w-5 text-green-600" />;
      default: return <Package className="h-5 w-5 text-gray-600" />;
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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDateShort = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const copyTrackingNumber = () => {
    navigator.clipboard.writeText(shipment.tracking_number);
    toast.success('Tracking number copied to clipboard');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-4 w-4 text-green-600" />;
              case 'in_transit': return <Navigation className="h-4 w-4 text-green-800" />;
      case 'processing': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled': return <AlertCircle className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <Package className="h-6 w-6 text-primary" />
            Shipment Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 max-h-[70vh] overflow-y-auto">
          <div id="shipment-details-content">
            {/* Shipment Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="text-lg font-semibold truncate">{shipment.tracking_number}</span>
                      <Button
                        variant="ghost"
                        size="sm" 
                        onClick={copyTrackingNumber}
                        className="h-6 w-6 p-0 flex-shrink-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(shipment.status)} flex-shrink-0`}>
                    {formatStatus(shipment.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  {getServiceIcon(shipment.service_type)}
                  <span>{getServiceName(shipment.service_type)}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Route Information */}
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Route
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div className="min-w-0">
                        <span className="text-sm text-muted-foreground">From:</span>
                        <p className="font-medium break-words">{shipment.origin}</p>
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm text-muted-foreground">To:</span>
                        <p className="font-medium break-words">{shipment.destination}</p>
                      </div>
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Timeline
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div>
                        <span className="text-sm text-muted-foreground">Created:</span>
                        <p className="font-medium">{formatDateShort(shipment.created_at)}</p>
                      </div>
                      {shipment.estimated_delivery && (
                        <div>
                          <span className="text-sm text-muted-foreground">Est. Delivery:</span>
                          <p className="font-medium">{formatDateShort(shipment.estimated_delivery)}</p>
                        </div>
                      )}
                      {shipment.actual_delivery && (
                        <div>
                          <span className="text-sm text-muted-foreground">Delivered:</span>
                          <p className="font-medium text-green-600">{formatDateShort(shipment.actual_delivery)}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Shipment Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Shipment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {shipment.description && (
                    <div>
                      <span className="text-sm text-muted-foreground">Description:</span>
                      <p className="font-medium">{shipment.description}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    {shipment.weight && (
                      <div className="flex items-center gap-2">
                        <Weight className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-sm text-muted-foreground">Weight:</span>
                          <p className="font-medium">{shipment.weight} kg</p>
                        </div>
                      </div>
                    )}
                    
                    {shipment.cost && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-sm text-muted-foreground">Cost:</span>
                          <p className="font-medium">${shipment.cost}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {shipment.dimensions && (
                    <div>
                      <span className="text-sm text-muted-foreground">Dimensions:</span>
                      <p className="font-medium">
                        {typeof shipment.dimensions === 'object' 
                          ? `${shipment.dimensions.length || '-'} × ${shipment.dimensions.width || '-'} × ${shipment.dimensions.height || '-'} cm`
                          : shipment.dimensions
                        }
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Tracking History */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Tracking History
                    </div>
                    {loading && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {updates.length > 0 ? (
                    <div className="space-y-4">
                      {updates.map((update, index) => (
                        <div key={update.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            {getStatusIcon(update.status)}
                            {index !== updates.length - 1 && (
                              <div className="w-px h-6 bg-border mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs">
                                {formatStatus(update.status)}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(update.created_at)}
                              </span>
                            </div>
                            {update.location && (
                              <p className="text-sm font-medium mt-1">{update.location}</p>
                            )}
                            {update.notes && (
                              <p className="text-sm text-muted-foreground mt-1">{update.notes}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No tracking updates available</p>
                      <p className="text-xs">Updates will appear as the shipment progresses</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Last updated: {formatDate(shipment.updated_at)}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Button 
                  variant="default"
                  onClick={() => {
                    // Print the shipment details
                    const printContent = document.getElementById('shipment-details-content');
                    if (printContent) {
                      const printWindow = window.open('', '_blank');
                      if (printWindow) {
                        printWindow.document.write(`
                          <html>
                            <head>
                              <title>Shipment Details - ${shipment.tracking_number}</title>
                              <style>
                                body { font-family: Arial, sans-serif; margin: 20px; }
                                .header { text-align: center; margin-bottom: 30px; }
                                .section { margin-bottom: 20px; }
                                .label { font-weight: bold; color: #666; }
                                .value { margin-bottom: 10px; }
                                table { width: 100%; border-collapse: collapse; }
                                th, td { padding: 8px; text-align: left; border-bottom: 1px solid #ddd; }
                                th { background-color: #f5f5f5; }
                              </style>
                            </head>
                            <body>
                              <div class="header">
                                <h1>Shipment Details</h1>
                                <p>Tracking Number: ${shipment.tracking_number}</p>
                              </div>
                              <div class="section">
                                <h2>Shipment Information</h2>
                                <p><span class="label">Status:</span> <span class="value">${shipment.status}</span></p>
                                <p><span class="label">Origin:</span> <span class="value">${shipment.origin}</span></p>
                                <p><span class="label">Destination:</span> <span class="value">${shipment.destination}</span></p>
                                <p><span class="label">Service Type:</span> <span class="value">${shipment.service_type}</span></p>
                                ${shipment.weight ? `<p><span class="label">Weight:</span> <span class="value">${shipment.weight} kg</span></p>` : ''}
                                ${shipment.cost ? `<p><span class="label">Cost:</span> <span class="value">$${shipment.cost}</span></p>` : ''}
                              </div>
                              <div class="section">
                                <h2>Tracking History</h2>
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Date</th>
                                      <th>Status</th>
                                      <th>Location</th>
                                      <th>Notes</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    ${updates.map(update => `
                                      <tr>
                                        <td>${formatDate(update.created_at)}</td>
                                        <td>${update.status}</td>
                                        <td>${update.location || '-'}</td>
                                        <td>${update.notes || '-'}</td>
                                      </tr>
                                    `).join('')}
                                  </tbody>
                                </table>
                              </div>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                        printWindow.print();
                      }
                    }
                  }}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Print Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}