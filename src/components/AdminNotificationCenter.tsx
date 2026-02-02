import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Bell, Megaphone, RefreshCcw, Send } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ProfileLite {
  id: string;
  email: string;
}

interface NotificationRow {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'shipment_update' | 'payment_reminder' | 'system_alert' | 'promotion' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  is_read: boolean;
  created_at: string;
}

export const AdminNotificationCenter: React.FC = () => {
  const [users, setUsers] = useState<ProfileLite[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('broadcast');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<NotificationRow['type']>('general');
  const [priority, setPriority] = useState<NotificationRow['priority']>('medium');
  const [sending, setSending] = useState(false);

  const [recent, setRecent] = useState<NotificationRow[]>([]);
  const [loadingRecent, setLoadingRecent] = useState(true);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id,email')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers((data as any) || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
      toast.error('Failed to load users');
    }
  };

  const fetchRecent = async () => {
    setLoadingRecent(true);
    try {
      const { data, error } = await supabase
        .from('notifications' as any)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setRecent((data as any) || []);
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        setRecent([]);
        return;
      }
      console.error('Error fetching notifications:', error);
      toast.error('Failed to load notifications');
    } finally {
      setLoadingRecent(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchRecent();
  }, []);

  const canSend = useMemo(() => {
    if (!title.trim() || !message.trim()) return false;
    if (selectedUserId === 'broadcast') return users.length > 0;
    return !!selectedUserId;
  }, [title, message, selectedUserId, users.length]);

  const sendNotification = async () => {
    if (!canSend) return;
    setSending(true);

    try {
      const targets = selectedUserId === 'broadcast' ? users : users.filter((u) => u.id === selectedUserId);

      const rows = targets.map((u) => ({
        user_id: u.id,
        title: title.trim(),
        message: message.trim(),
        type,
        priority,
        is_read: false,
      }));

      const { error } = await supabase.from('notifications' as any).insert(rows as any);
      if (error) throw error;

      toast.success(selectedUserId === 'broadcast' ? 'Broadcast sent' : 'Notification sent');
      setTitle('');
      setMessage('');
      setSelectedUserId('broadcast');
      await fetchRecent();
    } catch (error: any) {
      if (error?.code === 'PGRST205' || error?.status === 404) {
        toast.error('Notifications table not found. Run the Supabase migration to create it.');
        return;
      }
      console.error('Error sending notification:', error);
      toast.error('Failed to send notification');
    } finally {
      setSending(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notification Center
        </CardTitle>
        <CardDescription>Send notifications to a user or broadcast to all users</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="compose" className="w-full">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="compose">Compose</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
            </TabsList>

            <Button variant="outline" size="sm" onClick={fetchRecent}>
              <RefreshCcw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          <TabsContent value="compose" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label>Target</Label>
                    <select
                      value={selectedUserId}
                      onChange={(e) => setSelectedUserId(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    >
                      <option value="broadcast">Broadcast (All Users)</option>
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.email}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notification title" />
                  </div>

                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Notification message" rows={5} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value as any)}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="general">General</option>
                        <option value="shipment_update">Shipment Update</option>
                        <option value="payment_reminder">Payment Reminder</option>
                        <option value="system_alert">System Alert</option>
                        <option value="promotion">Promotion</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as any)}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={sendNotification} disabled={!canSend || sending}>
                      <Send className="w-4 h-4 mr-2" />
                      {sending ? 'Sending...' : 'Send'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Megaphone className="w-4 h-4" />
                    Tip: Use Broadcast to notify all users about system updates or promotions.
                  </div>
                  <div className="text-sm text-muted-foreground">
                    This tool inserts rows into the <code className="px-1">notifications</code> table.
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recent" className="mt-6">
            {loadingRecent ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : recent.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground">No notifications found</div>
            ) : (
              <div className="space-y-4">
                {recent.map((n) => (
                  <Card key={n.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-6">
                        <div className="min-w-0">
                          <div className="font-semibold">{n.title}</div>
                          <div className="text-sm text-muted-foreground mt-1">{n.message}</div>
                          <div className="text-xs text-muted-foreground mt-2">User: {n.user_id}</div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge variant="outline">{n.type}</Badge>
                          <Badge>{n.priority}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
