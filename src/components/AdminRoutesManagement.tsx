import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plane, Plus, RefreshCcw, Search, Ship, Trash2, Truck, Edit } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type ServiceType = 'ocean_freight' | 'air_cargo' | 'ground_transport';

interface Route {
  id: string;
  origin_port: string;
  destination_port: string;
  route_code: string;
  service_type: ServiceType;
  distance_km: number | null;
  estimated_duration_days: number | null;
  carrier: string;
  vessel_name: string | null;
  flight_number: string | null;
  schedule: any;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const getServiceIcon = (serviceType: ServiceType) => {
  switch (serviceType) {
    case 'ocean_freight':
      return <Ship className="h-4 w-4 text-blue-600" />;
    case 'air_cargo':
      return <Plane className="h-4 w-4 text-sky-600" />;
    case 'ground_transport':
      return <Truck className="h-4 w-4 text-green-600" />;
    default:
      return null;
  }
};

export const AdminRoutesManagement: React.FC = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Route | null>(null);

  const [form, setForm] = useState({
    origin_port: '',
    destination_port: '',
    route_code: '',
    service_type: 'ocean_freight' as ServiceType,
    carrier: '',
    distance_km: '',
    estimated_duration_days: '',
    vessel_name: '',
    flight_number: '',
    is_active: true,
  });

  const resetForm = () => {
    setForm({
      origin_port: '',
      destination_port: '',
      route_code: '',
      service_type: 'ocean_freight',
      carrier: '',
      distance_km: '',
      estimated_duration_days: '',
      vessel_name: '',
      flight_number: '',
      is_active: true,
    });
  };

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('routes' as any)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRoutes((data as any) || []);
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Routes table not found. Run the Supabase migration to create it.');
        setRoutes([]);
        return;
      }
      console.error('Error fetching routes:', error);
      toast.error('Failed to load routes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const filteredRoutes = useMemo(() => {
    return routes.filter((r) => {
      const matchesSearch =
        r.route_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.origin_port.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.destination_port.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.carrier.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesActive =
        activeFilter === 'all' ? true : activeFilter === 'active' ? r.is_active : !r.is_active;

      return matchesSearch && matchesActive;
    });
  }, [routes, searchTerm, activeFilter]);

  const openAdd = () => {
    setEditing(null);
    resetForm();
    setIsModalOpen(true);
  };

  const openEdit = (route: Route) => {
    setEditing(route);
    setForm({
      origin_port: route.origin_port,
      destination_port: route.destination_port,
      route_code: route.route_code,
      service_type: route.service_type,
      carrier: route.carrier,
      distance_km: route.distance_km == null ? '' : String(route.distance_km),
      estimated_duration_days: route.estimated_duration_days == null ? '' : String(route.estimated_duration_days),
      vessel_name: route.vessel_name || '',
      flight_number: route.flight_number || '',
      is_active: route.is_active,
    });
    setIsModalOpen(true);
  };

  const saveRoute = async () => {
    if (!form.origin_port.trim() || !form.destination_port.trim() || !form.route_code.trim() || !form.carrier.trim()) {
      toast.error('Please fill in Origin, Destination, Route Code and Carrier');
      return;
    }

    const payload: any = {
      origin_port: form.origin_port.trim(),
      destination_port: form.destination_port.trim(),
      route_code: form.route_code.trim(),
      service_type: form.service_type,
      carrier: form.carrier.trim(),
      distance_km: form.distance_km ? Number(form.distance_km) : null,
      estimated_duration_days: form.estimated_duration_days ? Number(form.estimated_duration_days) : null,
      vessel_name: form.vessel_name ? form.vessel_name.trim() : null,
      flight_number: form.flight_number ? form.flight_number.trim() : null,
      is_active: form.is_active,
    };

    try {
      if (editing) {
        const { error } = await supabase
          .from('routes' as any)
          .update(payload)
          .eq('id', editing.id);
        if (error) throw error;
        toast.success('Route updated');
      } else {
        const { error } = await supabase.from('routes' as any).insert(payload);
        if (error) throw error;
        toast.success('Route created');
      }

      setIsModalOpen(false);
      setEditing(null);
      resetForm();
      await fetchRoutes();
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Routes table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error saving route:', error);
      toast.error('Failed to save route');
    }
  };

  const deleteRoute = async (route: Route) => {
    if (!confirm(`Delete route ${route.route_code}?`)) return;

    try {
      const { error } = await supabase.from('routes' as any).delete().eq('id', route.id);
      if (error) throw error;
      toast.success('Route deleted');
      setRoutes((prev) => prev.filter((r) => r.id !== route.id));
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Routes table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error deleting route:', error);
      toast.error('Failed to delete route');
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Ship className="h-5 w-5" />
                Routes Management
              </CardTitle>
              <CardDescription>Manage shipping routes (Ocean, Air, Ground)</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={fetchRoutes}>
                <RefreshCcw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" onClick={openAdd}>
                <Plus className="h-4 w-4 mr-2" />
                Add Route
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-between items-center">
              <TabsList>
                <TabsTrigger value="all" onClick={() => setActiveFilter('all')}>
                  All ({routes.length})
                </TabsTrigger>
                <TabsTrigger value="active" onClick={() => setActiveFilter('active')}>
                  Active ({routes.filter((r) => r.is_active).length})
                </TabsTrigger>
                <TabsTrigger value="inactive" onClick={() => setActiveFilter('inactive')}>
                  Inactive ({routes.filter((r) => !r.is_active).length})
                </TabsTrigger>
              </TabsList>

              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search routes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>

            <TabsContent value="all" className="mt-6">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : filteredRoutes.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">No routes found</div>
              ) : (
                <div className="space-y-4">
                  {filteredRoutes.map((r) => (
                    <Card key={r.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-6">
                          <div className="min-w-0">
                            <div className="flex items-center gap-3 flex-wrap">
                              <div className="font-semibold">{r.route_code}</div>
                              <Badge variant={r.is_active ? 'default' : 'secondary'}>
                                {r.is_active ? 'Active' : 'Inactive'}
                              </Badge>
                              <Badge variant="outline" className="flex items-center gap-2">
                                {getServiceIcon(r.service_type)}
                                {r.service_type.replace('_', ' ')}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground mt-2">
                              {r.origin_port} → {r.destination_port}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">Carrier: {r.carrier}</div>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => openEdit(r)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteRoute(r)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="active" className="mt-6" />
            <TabsContent value="inactive" className="mt-6" />
          </Tabs>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Route' : 'Add Route'}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Origin Port *</Label>
                <Input value={form.origin_port} onChange={(e) => setForm((p) => ({ ...p, origin_port: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Destination Port *</Label>
                <Input
                  value={form.destination_port}
                  onChange={(e) => setForm((p) => ({ ...p, destination_port: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Route Code *</Label>
                <Input value={form.route_code} onChange={(e) => setForm((p) => ({ ...p, route_code: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Service Type *</Label>
                <select
                  value={form.service_type}
                  onChange={(e) => setForm((p) => ({ ...p, service_type: e.target.value as ServiceType }))}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="ocean_freight">Ocean Freight</option>
                  <option value="air_cargo">Air Cargo</option>
                  <option value="ground_transport">Ground Transport</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Carrier *</Label>
                <Input value={form.carrier} onChange={(e) => setForm((p) => ({ ...p, carrier: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <select
                  value={form.is_active ? 'active' : 'inactive'}
                  onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.value === 'active' }))}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Distance (km)</Label>
                <Input
                  type="number"
                  value={form.distance_km}
                  onChange={(e) => setForm((p) => ({ ...p, distance_km: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Duration (days)</Label>
                <Input
                  type="number"
                  value={form.estimated_duration_days}
                  onChange={(e) => setForm((p) => ({ ...p, estimated_duration_days: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vessel Name</Label>
                <Input value={form.vessel_name} onChange={(e) => setForm((p) => ({ ...p, vessel_name: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Flight Number</Label>
                <Input
                  value={form.flight_number}
                  onChange={(e) => setForm((p) => ({ ...p, flight_number: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveRoute}>Save</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
