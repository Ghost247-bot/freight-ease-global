import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AdminUserManagement } from '@/components/AdminUserManagement';
import { AdminShipmentOverview } from '@/components/AdminShipmentOverview';
import { AdminBannerManagement } from '@/components/AdminBannerManagement';
import { AdminWarehouseManagement } from '@/components/AdminWarehouseManagement';
import { AdminAnalytics } from '@/components/AdminAnalytics';
import { AdminNotificationCenter } from '@/components/AdminNotificationCenter';
import { AdminRoutesManagement } from '@/components/AdminRoutesManagement';
import { 
  Users, 
  Package, 
  TrendingUp, 
  DollarSign, 
  Shield, 
  Settings, 
  UserPlus,
  BarChart3,
  LogOut,
  AlertTriangle,
  Activity,
  RefreshCcw,
  Building,
  Bell,
  Map
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalShipments: 0,
    activeShipments: 0,
    monthlyRevenue: 0,
    adminUsers: 0,
    deliveredShipments: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  const fetchDashboardStats = async () => {
    setLoading(true);
    try {
      // Fetch user stats
      const { data: usersData, error: usersError } = await supabase
        .from('profiles')
        .select('id');
      
      // Fetch user roles
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('role');

      // Fetch shipment stats
      const { data: shipmentsData, error: shipmentsError } = await supabase
        .from('shipments')
        .select('status, cost, created_at');

      if (usersError || rolesError || shipmentsError) {
        throw usersError || rolesError || shipmentsError;
      }

      const totalUsers = usersData?.length || 0;
      const adminUsers = rolesData?.filter(role => role.role === 'admin').length || 0;
      const totalShipments = shipmentsData?.length || 0;
      const activeShipments = shipmentsData?.filter(s => 
        s.status === 'processing' || s.status === 'in_transit'
      ).length || 0;
      const deliveredShipments = shipmentsData?.filter(s => s.status === 'delivered').length || 0;
      const monthlyRevenue = shipmentsData?.reduce((sum, shipment) => 
        sum + (shipment.cost || 0), 0
      ) || 0;

      setStats({
        totalUsers,
        totalShipments,
        activeShipments,
        monthlyRevenue,
        adminUsers,
        deliveredShipments
      });

      // Fetch recent activity - get shipments and profiles separately
      const { data: recentShipmentsData } = await supabase
        .from('shipments')
        .select('tracking_number, status, created_at, user_id')
        .order('created_at', { ascending: false })
        .limit(5);

      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, email');

      const recentShipmentsWithUsers = recentShipmentsData?.map(shipment => {
        const userProfile = profilesData?.find(profile => profile.id === shipment.user_id);
        return {
          ...shipment,
          profiles: { email: userProfile?.email || 'Unknown' }
        };
      }) || [];

      setRecentActivity(recentShipmentsWithUsers);

    } catch (error: any) {
      toast.error('Failed to fetch dashboard statistics');
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('admin-dashboard-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'shipments'
        },
        () => {
          fetchDashboardStats(); // Refresh stats on any shipment change
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles'
        },
        () => {
          fetchDashboardStats(); // Refresh stats on user changes
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityIcon = (status: string) => {
    switch (status) {
      case 'processing': return <Package className="h-4 w-4 text-yellow-600" />;
              case 'in_transit': return <TrendingUp className="h-4 w-4 text-green-800" />;
      case 'delivered': return <BarChart3 className="h-4 w-4 text-green-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                System administration and management
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="default" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Administrator
              </Badge>
              <Button onClick={signOut} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-green-800" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : stats.totalUsers.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.adminUsers} admins, {stats.totalUsers - stats.adminUsers} users
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Shipments</CardTitle>
              <Package className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : stats.totalShipments.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.activeShipments} active, {stats.deliveredShipments} delivered
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : formatCurrency(stats.monthlyRevenue)}
              </div>
              <p className="text-xs text-muted-foreground">
                Total shipment value
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Now</CardTitle>
              <Activity className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? '...' : stats.activeShipments}
              </div>
              <p className="text-xs text-muted-foreground">
                Shipments in progress
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="shipments">Shipments</TabsTrigger>
            <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="routes">Routes</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="banners">Banners</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Recent Activity
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchDashboardStats}>
                      <RefreshCcw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Latest platform activities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.length > 0 ? (
                      recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                          {getActivityIcon(activity.status)}
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              Shipment {activity.tracking_number}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {activity.profiles?.email} • Status: {activity.status}
                            </p>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(activity.created_at)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No recent activity</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>
                    Common administrative tasks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Bulk User Management
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Package className="h-4 w-4 mr-2" />
                    Export Shipment Data
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Generate Reports
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    System Configuration
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <AdminUserManagement />
          </TabsContent>

          <TabsContent value="shipments">
            <AdminShipmentOverview />
          </TabsContent>

          <TabsContent value="warehouses">
            <AdminWarehouseManagement />
          </TabsContent>

          <TabsContent value="analytics">
            <AdminAnalytics />
          </TabsContent>

          <TabsContent value="routes">
            <AdminRoutesManagement />
          </TabsContent>

          <TabsContent value="notifications">
            <AdminNotificationCenter />
          </TabsContent>

          <TabsContent value="banners">
            <AdminBannerManagement />
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Settings
                </CardTitle>
                <CardDescription>
                  Configure system-wide settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">Settings Panel</h3>
                  <p>System configuration features coming soon!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}