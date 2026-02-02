import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Bell, 
  Check, 
  X, 
  AlertTriangle, 
  Info,
  Package,
  CreditCard,
  Settings,
  Megaphone,
  Search,
  Filter,
  Trash2
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'shipment_update' | 'payment_reminder' | 'system_alert' | 'promotion' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  is_read: boolean;
  action_url?: string;
  action_text?: string;
  metadata?: any;
  expires_at?: string;
  created_at: string;
}

interface UserNotificationsProps {
  language: string;
}

export const UserNotifications: React.FC<UserNotificationsProps> = ({ language }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) {
        setNotifications([]);
        return;
      }

      const { data, error } = await supabase
        .from('notifications' as any)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotifications((data as any) || []);
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        setNotifications([]);
        return;
      }
      console.error('Error fetching notifications:', error);
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'shipment_update': return <Package className="w-5 h-5" />;
      case 'payment_reminder': return <CreditCard className="w-5 h-5" />;
      case 'system_alert': return <AlertTriangle className="w-5 h-5" />;
      case 'promotion': return <Megaphone className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'shipment_update': return 'bg-green-100 text-green-800';
      case 'payment_reminder': return 'bg-purple-100 text-purple-800';
      case 'system_alert': return 'bg-red-100 text-red-800';
      case 'promotion': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const markAsRead = async (notificationId: string) => {
    try {
      const prev = notifications;
      setNotifications(prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n)));

      const { error } = await supabase
        .from('notifications' as any)
        .update({ is_read: true } as any)
        .eq('id', notificationId);

      if (error) throw error;
      toast.success('Notification marked as read');
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error marking notification as read:', error);
      toast.error('Failed to update notification');
      fetchNotifications();
    }
  };

  const markAllAsRead = async () => {
    try {
      const { data: userRes, error: userErr } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      const user = userRes.user;
      if (!user) return;

      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));

      const { error } = await supabase
        .from('notifications' as any)
        .update({ is_read: true } as any)
        .eq('user_id', user.id)
        .eq('is_read', false);

      if (error) throw error;
      toast.success('All notifications marked as read');
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error marking all notifications as read:', error);
      toast.error('Failed to update notifications');
      fetchNotifications();
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      const prev = notifications;
      setNotifications(prev.filter((n) => n.id !== notificationId));

      const { error } = await supabase
        .from('notifications' as any)
        .delete()
        .eq('id', notificationId);

      if (error) throw error;
      toast.success('Notification deleted');
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error deleting notification:', error);
      toast.error('Failed to delete notification');
      fetchNotifications();
    }
  };

  const filteredNotifications = notifications.filter(notif => {
    const matchesSearch = notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notif.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || notif.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const unreadCount = notifications.filter(n => !n.is_read).length;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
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
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="bg-red-100 text-red-800">
                  {unreadCount} unread
                </Badge>
              )}
            </CardTitle>
            <CardDescription>
              Stay updated with your shipments and account activity
            </CardDescription>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark All Read
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            </TabsList>
            
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="all">All Types</option>
                <option value="shipment_update">Shipment Updates</option>
                <option value="payment_reminder">Payment Reminders</option>
                <option value="system_alert">System Alerts</option>
                <option value="promotion">Promotions</option>
                <option value="general">General</option>
              </select>
            </div>
          </div>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {filteredNotifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`hover:shadow-md transition-shadow ${
                    !notification.is_read ? 'border-l-4 border-l-primary' : ''
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-2 rounded-lg ${
                          !notification.is_read ? 'bg-primary/10' : 'bg-muted'
                        }`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className={`font-semibold ${
                              !notification.is_read ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {notification.title}
                            </h3>
                            {!notification.is_read && (
                              <Badge className="bg-blue-100 text-blue-800">New</Badge>
                            )}
                            <Badge className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                            <Badge className={getTypeColor(notification.type)}>
                              {notification.type.replace('_', ' ')}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">{notification.message}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{formatTimeAgo(notification.created_at)}</span>
                            {notification.action_url && notification.action_text && (
                              <Button 
                                variant="link" 
                                size="sm" 
                                className="p-0 h-auto text-primary"
                                onClick={() => {
                                  // Handle navigation
                                  console.log('Navigate to:', notification.action_url);
                                }}
                              >
                                {notification.action_text}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {!notification.is_read && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="unread" className="mt-6">
            <div className="space-y-4">
              {filteredNotifications.filter(n => !n.is_read).map((notification) => (
                <Card 
                  key={notification.id} 
                  className="hover:shadow-md transition-shadow border-l-4 border-l-primary"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{notification.title}</h3>
                            <Badge className="bg-blue-100 text-blue-800">New</Badge>
                            <Badge className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">{notification.message}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{formatTimeAgo(notification.created_at)}</span>
                            {notification.action_url && notification.action_text && (
                              <Button 
                                variant="link" 
                                size="sm" 
                                className="p-0 h-auto text-primary"
                              >
                                {notification.action_text}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
