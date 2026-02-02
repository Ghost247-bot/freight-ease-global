import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddWarehouseModal } from '@/components/AddWarehouseModal';
import { 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  User,
  Package,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  RefreshCcw
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: any;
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
  operating_hours: any;
  created_at: string;
  updated_at: string;
}

export const AdminWarehouseManagement: React.FC = () => {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const fetchWarehouses = async () => {
    try {
      const { data, error } = await supabase
        .from('warehouses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWarehouses(data || []);
    } catch (error) {
      const err = error as any;
      if (err?.code === 'PGRST205' || err?.status === 404) {
        toast.error('Warehouses table not found. Run the Supabase migration to create it.');
        setWarehouses([]);
        return;
      }
      console.error('Error fetching warehouses:', error);
      toast.error('Failed to load warehouses');
    } finally {
      setLoading(false);
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600 bg-red-100';
    if (utilization >= 75) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getUtilizationText = (utilization: number) => {
    if (utilization >= 90) return 'Critical';
    if (utilization >= 75) return 'High';
    if (utilization >= 50) return 'Medium';
    return 'Low';
  };

  const filteredWarehouses = warehouses.filter(warehouse => {
    const matchesSearch = warehouse.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         warehouse.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         warehouse.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'active' && warehouse.is_active) ||
                          (statusFilter === 'inactive' && !warehouse.is_active);
    return matchesSearch && matchesStatus;
  });

  const toggleWarehouseStatus = async (warehouseId: string, currentStatus: boolean) => {
    try {
      setWarehouses(prev => 
        prev.map(warehouse => 
          warehouse.id === warehouseId 
            ? { ...warehouse, is_active: !currentStatus }
            : warehouse
        )
      );
      toast.success(`Warehouse ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
    } catch (error) {
      console.error('Error updating warehouse status:', error);
      toast.error('Failed to update warehouse status');
    }
  };

  const deleteWarehouse = async (warehouseId: string) => {
    if (!confirm('Are you sure you want to delete this warehouse?')) return;
    
    try {
      setWarehouses(prev => prev.filter(warehouse => warehouse.id !== warehouseId));
      toast.success('Warehouse deleted successfully');
    } catch (error) {
      console.error('Error deleting warehouse:', error);
      toast.error('Failed to delete warehouse');
    }
  };

  const handleAddWarehouse = () => {
    setEditingWarehouse(null);
    setIsModalOpen(true);
  };

  const handleEditWarehouse = (warehouse: Warehouse) => {
    setEditingWarehouse(warehouse);
    setIsModalOpen(true);
  };

  const handleWarehouseSaved = () => {
    fetchWarehouses();
    setIsModalOpen(false);
    setEditingWarehouse(null);
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            Warehouse Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Warehouse Management
              </CardTitle>
              <CardDescription>
                Manage your global warehouse network and storage facilities
              </CardDescription>
            </div>
            <Button onClick={handleAddWarehouse}>
              <Plus className="w-4 h-4 mr-2" />
              Add Warehouse
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-between items-center">
              <TabsList>
                <TabsTrigger value="all">All ({warehouses.length})</TabsTrigger>
                <TabsTrigger value="active">Active ({warehouses.filter(w => w.is_active).length})</TabsTrigger>
                <TabsTrigger value="utilization">Utilization</TabsTrigger>
              </TabsList>
              
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search warehouses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <Button variant="outline" size="sm" onClick={fetchWarehouses}>
                  <RefreshCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="all" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredWarehouses.map((warehouse) => (
                  <Card key={warehouse.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Building className="w-5 h-5 text-muted-foreground" />
                            <h3 className="font-semibold text-lg">{warehouse.name}</h3>
                            <Badge variant={warehouse.is_active ? "default" : "secondary"}>
                              {warehouse.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Code: {warehouse.code}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditWarehouse(warehouse)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toggleWarehouseStatus(warehouse.id, warehouse.is_active)}
                          >
                            {warehouse.is_active ? 'Deactivate' : 'Activate'}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => deleteWarehouse(warehouse.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{warehouse.city}, {warehouse.country}</div>
                              <div className="text-muted-foreground">{warehouse.postal_code}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{warehouse.manager_name}</div>
                              <div className="text-muted-foreground">Manager</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span>{warehouse.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="truncate">{warehouse.email}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Capacity Utilization</span>
                            <Badge className={getUtilizationColor(warehouse.current_utilization)}>
                              {getUtilizationText(warehouse.current_utilization)}
                            </Badge>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${
                                warehouse.current_utilization >= 90 ? 'bg-red-500' :
                                warehouse.current_utilization >= 75 ? 'bg-yellow-500' :
                                'bg-green-500'
                              }`}
                              style={{ width: `${warehouse.current_utilization}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{warehouse.current_utilization.toFixed(1)}% used</span>
                            <span>{warehouse.capacity_sqft.toLocaleString()} sq ft total</span>
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-medium mb-2">Services</div>
                          <div className="flex flex-wrap gap-1">
                            {warehouse.services.map((service, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {service.replace('_', ' ')}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="active" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredWarehouses.filter(w => w.is_active).map((warehouse) => (
                  <Card key={warehouse.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Building className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-lg">{warehouse.name}</h3>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Location:</span>
                          <span>{warehouse.city}, {warehouse.country}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Manager:</span>
                          <span>{warehouse.manager_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Utilization:</span>
                          <span>{warehouse.current_utilization.toFixed(1)}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="utilization" className="mt-6">
              <div className="space-y-4">
                {warehouses
                  .sort((a, b) => b.current_utilization - a.current_utilization)
                  .map((warehouse) => (
                  <Card key={warehouse.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Building className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <h3 className="font-semibold">{warehouse.name}</h3>
                            <p className="text-sm text-muted-foreground">{warehouse.city}, {warehouse.country}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-2xl font-bold">{warehouse.current_utilization.toFixed(1)}%</div>
                            <div className="text-sm text-muted-foreground">
                              {warehouse.capacity_sqft.toLocaleString()} sq ft
                            </div>
                          </div>
                          <Badge className={getUtilizationColor(warehouse.current_utilization)}>
                            {getUtilizationText(warehouse.current_utilization)}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-300 ${
                            warehouse.current_utilization >= 90 ? 'bg-red-500' :
                            warehouse.current_utilization >= 75 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${warehouse.current_utilization}%` }}
                        ></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Add/Edit Warehouse Modal */}
      <AddWarehouseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onWarehouseAdded={handleWarehouseSaved}
        warehouse={editingWarehouse}
      />
    </>
  );
};
