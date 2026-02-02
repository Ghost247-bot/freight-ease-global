import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ShipmentDetailsModal } from '@/components/ShipmentDetailsModal';
import { AdminEditShipmentModal } from '@/components/AdminEditShipmentModal';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Package, 
  Search, 
  RefreshCcw,
  Eye,
  Edit,
  Ship,
  Plane,
  Truck,
  User,
  MapPin,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';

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

export function AdminShipmentOverview() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const fetchShipments = async () => {
    setLoading(true);
    try {
      // Get shipments first
      const { data: shipmentsData, error: shipmentsError } = await supabase
        .from('shipments')
        .select('*')
        .order('created_at', { ascending: false });

      if (shipmentsError) throw shipmentsError;

      // Get user profiles separately
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, email');

      if (profilesError) throw profilesError;

      // Combine the data
      const shipmentsWithUserInfo = shipmentsData?.map(shipment => {
        const userProfile = profilesData?.find(profile => profile.id === shipment.user_id);
        return {
          ...shipment,
          user_email: userProfile?.email || 'Unknown'
        };
      }) || [];

      setShipments(shipmentsWithUserInfo);
    } catch (error: any) {
      toast.error('Failed to fetch shipments');
      console.error('Error fetching shipments:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateShipmentStatus = async (shipmentId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('shipments')
        .update({ status: newStatus })
        .eq('id', shipmentId);

      if (error) throw error;

      // Add tracking update
      const { error: updateError } = await supabase
        .from('shipment_updates')
        .insert({
          shipment_id: shipmentId,
          status: newStatus,
          location: 'Admin Update',
          notes: `Status updated to ${newStatus} by admin`
        });

      if (updateError) console.error('Error adding tracking update:', updateError);

      toast.success(`Shipment status updated to ${newStatus}`);
      fetchShipments(); // Refresh the list
    } catch (error: any) {
      toast.error('Failed to update shipment status');
      console.error('Error updating shipment status:', error);
    }
  };

  useEffect(() => {
    fetchShipments();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('admin-shipments-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'shipments'
        },
        (payload) => {
          console.log('Admin shipment change:', payload);
          fetchShipments(); // Refresh data on any change
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Filter shipments
  const filteredShipments = shipments.filter(shipment => {
    const matchesSearch = shipment.tracking_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         shipment.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         shipment.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (shipment.user_email && shipment.user_email.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || shipment.status === statusFilter;
    const matchesService = serviceFilter === 'all' || shipment.service_type === serviceFilter;
    
    return matchesSearch && matchesStatus && matchesService;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'created': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'pending': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
              case 'in_transit': return 'bg-green-100 text-green-800 border-green-200';
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
              case 'ocean_freight': return <Ship className="h-4 w-4 text-green-800" />;
      case 'air_cargo': return <Plane className="h-4 w-4 text-sky-600" />;
      case 'ground_transport': return <Truck className="h-4 w-4 text-green-600" />;
      default: return <Package className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleViewDetails = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setIsDetailsModalOpen(true);
  };

  const handleEditShipment = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setIsEditModalOpen(true);
  };

  const closeDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedShipment(null);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedShipment(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            All Shipments Overview
          </CardTitle>
          <CardDescription>
            Monitor and manage all shipments across the platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by tracking, location, or user email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="created">Created</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="in_transit">In Transit</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="ocean_freight">Ocean Freight</SelectItem>
                <SelectItem value="air_cargo">Air Cargo</SelectItem>
                <SelectItem value="ground_transport">Ground Transport</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={fetchShipments} disabled={loading}>
              <RefreshCcw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {/* Shipments Table */}
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.length > 0 ? (
                    filteredShipments.map((shipment) => (
                      <TableRow key={shipment.id}>
                        <TableCell className="font-medium">
                          {shipment.tracking_number}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{shipment.user_email}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            <span>{shipment.origin}</span>
                            <span className="text-muted-foreground">→</span>
                            <span>{shipment.destination}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getServiceIcon(shipment.service_type)}
                            <span className="text-sm">
                              {shipment.service_type.replace('_', ' ')}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={shipment.status}
                            onValueChange={(newStatus) => 
                              updateShipmentStatus(shipment.id, newStatus)
                            }
                          >
                            <SelectTrigger className="w-32">
                              <Badge className={getStatusColor(shipment.status)} variant="outline">
                                {formatStatus(shipment.status)}
                              </Badge>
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
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {formatDate(shipment.created_at)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditShipment(shipment)}
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewDetails(shipment)}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        <Package className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-muted-foreground">
                          {searchQuery || statusFilter !== 'all' || serviceFilter !== 'all'
                            ? 'No shipments match your search criteria'
                            : 'No shipments found'
                          }
                        </p>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Stats */}
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Total: {filteredShipments.length} shipments</span>
            <div className="flex gap-4">
              <span>Created: {filteredShipments.filter(s => s.status === 'created').length}</span>
              <span>Pending: {filteredShipments.filter(s => s.status === 'pending').length}</span>
              <span>Processing: {filteredShipments.filter(s => s.status === 'processing').length}</span>
              <span>In Transit: {filteredShipments.filter(s => s.status === 'in_transit').length}</span>
              <span>Delivered: {filteredShipments.filter(s => s.status === 'delivered').length}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <ShipmentDetailsModal
        shipment={selectedShipment}
        isOpen={isDetailsModalOpen}
        onClose={closeDetailsModal}
      />

      <AdminEditShipmentModal
        shipment={selectedShipment}
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        onUpdate={fetchShipments}
      />
    </>
  );
}