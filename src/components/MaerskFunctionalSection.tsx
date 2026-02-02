import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Package, Calendar, MapPin, Search as SearchIcon, Truck, CheckCircle, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface MaerskFunctionalSectionProps {
  language: string;
}

const content = {
  en: {
    tracking: {
      title: "Tracking",
      placeholder: "B/L, container number or parcel",
      button: "Track",
      required: "This is a required field."
    },
    schedules: {
      title: "Schedules", 
      from: "From",
      to: "To",
      fromError: "Origin is incorrect",
      toError: "Destination is incorrect",
      button: "Search"
    },
    offices: {
      title: "Offices",
      placeholder: "Search for an office",
      button: "Find",
      required: "This is a required field"
    }
  },
  es: {
    tracking: {
      title: "Seguimiento",
      placeholder: "B/L, número de contenedor o paquete",
      button: "Rastrear",
      required: "Este es un campo obligatorio."
    },
    schedules: {
      title: "Horarios",
      from: "Desde",
      to: "Hasta", 
      fromError: "El origen es incorrecto",
      toError: "El destino es incorrecto",
      button: "Buscar"
    },
    offices: {
      title: "Oficinas",
      placeholder: "Buscar una oficina",
      button: "Encontrar",
      required: "Este es un campo obligatorio"
    }
  }
};

export const MaerskFunctionalSection: React.FC<MaerskFunctionalSectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [trackingValue, setTrackingValue] = useState('');
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [officeValue, setOfficeValue] = useState('');
  const [shipmentData, setShipmentData] = useState<any>(null);
  const [trackingUpdates, setTrackingUpdates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrackShipment = async () => {
    if (!trackingValue.trim()) {
      setError('Please enter a tracking number');
      return;
    }

    setIsLoading(true);
    setError('');
    setShipmentData(null);
    setTrackingUpdates([]);

    try {
      // Use secure function for anonymous tracking lookup
      const { data: shipment, error: shipmentError } = await supabase
        .rpc('get_shipment_by_tracking', { tracking_num: trackingValue.trim() });

      if (shipmentError || !shipment || shipment.length === 0) {
        setError('Tracking number not found. Please check and try again.');
        return;
      }

      // The function returns an array, so get the first item
      const shipmentData = Array.isArray(shipment) ? shipment[0] : shipment;
      setShipmentData(shipmentData);

      // Fetch tracking updates using the shipment ID
      const { data: updates, error: updatesError } = await supabase
        .from('shipment_updates')
        .select('*')
        .eq('shipment_id', shipmentData.id)
        .order('created_at', { ascending: false });

      if (!updatesError && updates) {
        setTrackingUpdates(updates);
      }

      toast.success('Shipment found successfully!');
    } catch (error) {
      console.error('Error tracking shipment:', error);
      setError('An error occurred while tracking your shipment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in_transit':
        return <Truck className="w-5 h-5 text-green-700" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      default:
        return <Package className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'default';
      case 'in_transit':
        return 'secondary';
      case 'processing':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section 
      ref={elementRef}
      className={`relative -mt-16 z-20 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <Card className="bg-card shadow-elegant rounded-t-2xl overflow-hidden border-0 animate-scale-pulse">
          <CardContent className="p-0">
            <Tabs defaultValue="tracking" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-muted rounded-none h-14 border-b border-border">
                <TabsTrigger 
                  value="tracking" 
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm border-0"
                >
                  <Package className="w-4 h-4" />
                  {t.tracking.title}
                </TabsTrigger>
                <TabsTrigger 
                  value="schedules"
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm border-0"
                >
                  <Calendar className="w-4 h-4" />
                  {t.schedules.title}
                </TabsTrigger>
                <TabsTrigger 
                  value="offices"
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm border-0"
                >
                  <MapPin className="w-4 h-4" />
                  {t.offices.title}
                </TabsTrigger>
              </TabsList>

              {/* Tracking Tab */}
              <TabsContent value="tracking" className="p-6 space-y-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">
                    {t.tracking.placeholder}
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Input
                        placeholder={t.tracking.placeholder}
                        value={trackingValue}
                        onChange={(e) => setTrackingValue(e.target.value)}
                        className="h-12 text-base border-input focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <Button 
                      onClick={handleTrackShipment}
                      disabled={isLoading}
                      className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 h-12 font-medium"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Tracking...
                        </>
                      ) : (
                        t.tracking.button
                      )}
                    </Button>
                  </div>
                  {error && (
                    <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                      <AlertCircle className="w-4 h-4 text-destructive" />
                      <span className="text-sm text-destructive">{error}</span>
                    </div>
                  )}
                </div>

                {/* Tracking Results */}
                {shipmentData && (
                  <div className="mt-8 space-y-6 animate-fade-in">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl blur-xl" />
                      <div className="relative">
                        {/* Modern Status Banner */}
                        <div className="bg-gradient-to-r from-background to-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 mb-6 shadow-elegant">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="p-3 bg-gradient-primary rounded-xl shadow-glow">
                                <Package className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-foreground">Shipment Found</h3>
                                <p className="text-muted-foreground">Tracking: {shipmentData.tracking_number}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge 
                                variant={getStatusBadgeVariant(shipmentData.status)}
                                className="px-4 py-2 text-sm font-semibold animate-pulse shadow-sm"
                              >
                                {getStatusIcon(shipmentData.status)}
                                <span className="ml-2 capitalize">{shipmentData.status.replace('_', ' ')}</span>
                              </Badge>
                            </div>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full bg-muted rounded-full h-2 mb-4">
                            <div 
                              className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                                shipmentData.status === 'delivered' ? 'w-full bg-green-500' :
                                shipmentData.status === 'in_transit' ? 'w-3/4 bg-green-700' :
                                shipmentData.status === 'processing' ? 'w-1/2 bg-yellow-500' :
                                'w-1/4 bg-orange-500'
                              }`}
                            />
                          </div>

                          {/* Route Visualization */}
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                              <span className="font-medium capitalize">{shipmentData.origin}</span>
                            </div>
                            <div className="flex-1 flex items-center justify-center">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-8 h-px bg-border" />
                                <Truck className="w-4 h-4 animate-bounce" />
                                <div className="w-8 h-px bg-border" />
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium capitalize">{shipmentData.destination}</span>
                              <div className="w-3 h-3 bg-secondary rounded-full" />
                            </div>
                          </div>
                        </div>

                        {/* Enhanced Shipment Details */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Shipment Information Card */}
                          <Card className="bg-background/80 backdrop-blur-sm border-border/50 shadow-elegant hover:shadow-glow transition-all duration-300 hover-scale">
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-3 text-lg">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  <Package className="w-5 h-5 text-primary" />
                                </div>
                                Shipment Details
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                  <div className="p-3 bg-muted/50 rounded-lg">
                                    <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Service Type</div>
                                    <div className="font-semibold capitalize">{shipmentData.service_type.replace('_', ' ')}</div>
                                  </div>
                                  
                                  {shipmentData.weight && (
                                    <div className="p-3 bg-muted/50 rounded-lg">
                                      <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Weight</div>
                                      <div className="font-semibold">{shipmentData.weight} kg</div>
                                    </div>
                                  )}
                                </div>
                                
                                <div className="space-y-3">
                                  {shipmentData.estimated_delivery && (
                                    <div className="p-3 bg-muted/50 rounded-lg">
                                      <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Est. Delivery</div>
                                      <div className="font-semibold">{formatDate(shipmentData.estimated_delivery)}</div>
                                    </div>
                                  )}
                                  
                                  {shipmentData.cost && (
                                    <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200/20">
                                      <div className="text-xs text-green-700 dark:text-green-300 uppercase tracking-wide mb-1">Total Cost</div>
                                      <div className="font-bold text-lg text-green-800 dark:text-green-200">${shipmentData.cost}</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              {shipmentData.actual_delivery && (
                                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200/20">
                                  <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                                    <CheckCircle className="w-5 h-5" />
                                    <span className="font-semibold">Delivered on {formatDate(shipmentData.actual_delivery)}</span>
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>

                          {/* Enhanced Tracking Timeline */}
                          {trackingUpdates.length > 0 && (
                            <Card className="bg-background/80 backdrop-blur-sm border-border/50 shadow-elegant">
                              <CardHeader className="pb-4">
                                <CardTitle className="flex items-center gap-3 text-lg">
                                          <div className="p-2 bg-green-700/10 rounded-lg">
          <Clock className="w-5 h-5 text-green-700" />
                                  </div>
                                  Tracking Timeline
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-4">
                                  {trackingUpdates.map((update, index) => (
                                    <div key={update.id} className="flex gap-4 animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                                      <div className="flex flex-col items-center">
                                        <div className="p-2 rounded-full bg-background border-2 border-primary shadow-sm">
                                          {getStatusIcon(update.status)}
                                        </div>
                                        {index < trackingUpdates.length - 1 && (
                                          <div className="w-px h-12 bg-gradient-to-b from-primary to-border mt-2" />
                                        )}
                                      </div>
                                      <div className="flex-1 pb-4">
                                        <div className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                                          <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold capitalize text-foreground">
                                              {update.status.replace('_', ' ')}
                                            </span>
                                            <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded-full">
                                              {formatDate(update.created_at)}
                                            </span>
                                          </div>
                                          {update.location && (
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                              <MapPin className="w-4 h-4 text-primary" />
                                              <span className="font-medium">{update.location}</span>
                                            </div>
                                          )}
                                          {update.notes && (
                                            <p className="text-sm text-muted-foreground bg-background/50 p-2 rounded border-l-2 border-primary/20">
                                              {update.notes}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Schedules Tab */}
              <TabsContent value="schedules" className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-muted-foreground">
                      {t.schedules.from}
                    </label>
                    <Input
                      placeholder={t.schedules.from}
                      value={fromValue}
                      onChange={(e) => setFromValue(e.target.value)}
                      className="h-12 text-base border-input focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-muted-foreground">
                      {t.schedules.to}
                    </label>
                    <Input
                      placeholder={t.schedules.to}
                      value={toValue}
                      onChange={(e) => setToValue(e.target.value)}
                      className="h-12 text-base border-input focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button 
                    className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 h-12 font-medium"
                  >
                    <SearchIcon className="w-4 h-4 mr-2" />
                    {t.schedules.button}
                  </Button>
                </div>
              </TabsContent>

              {/* Offices Tab */}
              <TabsContent value="offices" className="p-6 space-y-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">
                    {t.offices.placeholder}
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Input
                        placeholder={t.offices.placeholder}
                        value={officeValue}
                        onChange={(e) => setOfficeValue(e.target.value)}
                        className="h-12 text-base border-input focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <Button 
                      className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 h-12 font-medium"
                    >
                      {t.offices.button}
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};