import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Calendar,
  Target,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Gift
} from 'lucide-react';
import { toast } from 'sonner';

interface Banner {
  id: string;
  title: string;
  content: string;
  banner_type: 'info' | 'warning' | 'success' | 'error' | 'promotion';
  is_active: boolean;
  start_date: string | null;
  end_date: string | null;
  target_audience: 'all' | 'new_users' | 'returning_users' | 'premium_users' | 'specific_users';
  target_user_ids: string[] | null;
  priority: number;
  created_at: string;
  updated_at: string;
  created_by: string | null;
}

interface BannerFormData {
  title: string;
  content: string;
  banner_type: 'info' | 'warning' | 'success' | 'error' | 'promotion';
  is_active: boolean;
  start_date: string;
  end_date: string;
  target_audience: 'all' | 'new_users' | 'returning_users' | 'premium_users' | 'specific_users';
  target_user_ids: string[];
  priority: number;
}

const bannerTypeIcons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertCircle,
  promotion: Gift
};

const bannerTypeColors = {
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  success: 'bg-green-100 text-green-800 border-green-200',
  error: 'bg-red-100 text-red-800 border-red-200',
  promotion: 'bg-purple-100 text-purple-800 border-purple-200'
};

interface User {
  id: string;
  email: string;
  full_name: string | null;
}

export function AdminBannerManagement() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [formData, setFormData] = useState<BannerFormData>({
    title: '',
    content: '',
    banner_type: 'info',
    is_active: true,
    start_date: '',
    end_date: '',
    target_audience: 'all',
    target_user_ids: [],
    priority: 0
  });

  const fetchBanners = async () => {
    try {
      const { data, error } = await supabase
        .from('banners')
        .select('*')
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBanners(data || []);
    } catch (error: any) {
      toast.error('Failed to fetch banners');
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, email, full_name')
        .order('email', { ascending: true });

      if (error) throw error;
      setUsers(data || []);
    } catch (error: any) {
      toast.error('Failed to fetch users');
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchBanners();
    fetchUsers();
  }, []);

  const handleCreateBanner = async () => {
    // Validate required fields
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!formData.content.trim()) {
      toast.error('Content is required');
      return;
    }
    if (formData.target_audience === 'specific_users' && formData.target_user_ids.length === 0) {
      toast.error('Please select at least one user for specific user targeting');
      return;
    }

    try {
      const bannerData = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        banner_type: formData.banner_type,
        is_active: formData.is_active,
        start_date: formData.start_date ? new Date(formData.start_date).toISOString() : null,
        end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null,
        target_audience: formData.target_audience,
        target_user_ids: formData.target_audience === 'specific_users' && formData.target_user_ids.length > 0 
          ? formData.target_user_ids 
          : null,
        priority: formData.priority
      };

      console.log('Creating banner with data:', bannerData);

      const { data, error } = await supabase
        .from('banners')
        .insert([bannerData])
        .select();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log('Banner created successfully:', data);
      toast.success('Banner created successfully');
      setIsCreateModalOpen(false);
      resetForm();
      fetchBanners();
    } catch (error: any) {
      console.error('Error creating banner:', error);
      
      // Provide more specific error messages
      if (error.message?.includes('relation "banners" does not exist')) {
        toast.error('Banner table not found. Please run database migrations first.');
      } else if (error.message?.includes('permission denied')) {
        toast.error('Permission denied. Please check your admin role.');
      } else if (error.message?.includes('invalid input syntax')) {
        toast.error('Invalid data format. Please check your input.');
      } else {
        toast.error(`Failed to create banner: ${error.message || 'Unknown error'}`);
      }
    }
  };

  const handleUpdateBanner = async () => {
    if (!editingBanner) return;

    // Validate required fields
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!formData.content.trim()) {
      toast.error('Content is required');
      return;
    }
    if (formData.target_audience === 'specific_users' && formData.target_user_ids.length === 0) {
      toast.error('Please select at least one user for specific user targeting');
      return;
    }

    try {
      const bannerData = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        banner_type: formData.banner_type,
        is_active: formData.is_active,
        start_date: formData.start_date ? new Date(formData.start_date).toISOString() : null,
        end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null,
        target_audience: formData.target_audience,
        target_user_ids: formData.target_audience === 'specific_users' && formData.target_user_ids.length > 0 
          ? formData.target_user_ids 
          : null,
        priority: formData.priority
      };

      const { error } = await supabase
        .from('banners')
        .update(bannerData)
        .eq('id', editingBanner.id);

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }
      
      toast.success('Banner updated successfully');
      setIsEditModalOpen(false);
      setEditingBanner(null);
      resetForm();
      fetchBanners();
    } catch (error: any) {
      console.error('Error updating banner:', error);
      
      // Provide more specific error messages
      if (error.message?.includes('relation "banners" does not exist')) {
        toast.error('Banner table not found. Please run database migrations first.');
      } else if (error.message?.includes('permission denied')) {
        toast.error('Permission denied. Please check your admin role.');
      } else if (error.message?.includes('invalid input syntax')) {
        toast.error('Invalid data format. Please check your input.');
      } else {
        toast.error(`Failed to update banner: ${error.message || 'Unknown error'}`);
      }
    }
  };

  const handleDeleteBanner = async (bannerId: string) => {
    try {
      const { error } = await supabase
        .from('banners')
        .delete()
        .eq('id', bannerId);

      if (error) throw error;
      
      toast.success('Banner deleted successfully');
      fetchBanners();
    } catch (error: any) {
      toast.error('Failed to delete banner');
      console.error('Error deleting banner:', error);
    }
  };

  const handleToggleActive = async (banner: Banner) => {
    try {
      const { error } = await supabase
        .from('banners')
        .update({ is_active: !banner.is_active })
        .eq('id', banner.id);

      if (error) throw error;
      
      toast.success(`Banner ${!banner.is_active ? 'activated' : 'deactivated'}`);
      fetchBanners();
    } catch (error: any) {
      toast.error('Failed to update banner status');
      console.error('Error updating banner:', error);
    }
  };

  const openEditModal = (banner: Banner) => {
    setEditingBanner(banner);
    setFormData({
      title: banner.title,
      content: banner.content,
      banner_type: banner.banner_type,
      is_active: banner.is_active,
      start_date: banner.start_date ? new Date(banner.start_date).toISOString().split('T')[0] : '',
      end_date: banner.end_date ? new Date(banner.end_date).toISOString().split('T')[0] : '',
      target_audience: banner.target_audience,
      target_user_ids: banner.target_user_ids || [],
      priority: banner.priority
    });
    setIsEditModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      banner_type: 'info',
      is_active: true,
      start_date: '',
      end_date: '',
      target_audience: 'all',
      target_user_ids: [],
      priority: 0
    });
  };

  const handleUserToggle = (userId: string) => {
    const newUserIds = formData.target_user_ids.includes(userId)
      ? formData.target_user_ids.filter(id => id !== userId)
      : [...formData.target_user_ids, userId];
    
    setFormData({ ...formData, target_user_ids: newUserIds });
  };

  const getSelectedUserNames = () => {
    return formData.target_user_ids
      .map(userId => users.find(user => user.id === userId)?.email)
      .filter(Boolean)
      .join(', ');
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

  const isBannerActive = (banner: Banner) => {
    const now = new Date();
    const startDate = banner.start_date ? new Date(banner.start_date) : null;
    const endDate = banner.end_date ? new Date(banner.end_date) : null;
    
    return banner.is_active && 
           (!startDate || startDate <= now) && 
           (!endDate || endDate >= now);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Banner Management</h2>
          <p className="text-muted-foreground">
            Create and manage banners for user dashboards
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Create Banner
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Banner</DialogTitle>
              <DialogDescription>
                Create a new banner to display on user dashboards
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Banner title"
                  />
                </div>
                <div>
                  <Label htmlFor="banner_type">Type</Label>
                  <Select
                    value={formData.banner_type}
                    onValueChange={(value: any) => setFormData({ ...formData, banner_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="info">Info</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="success">Success</SelectItem>
                      <SelectItem value="error">Error</SelectItem>
                      <SelectItem value="promotion">Promotion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Banner content/message"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="target_audience">Target Audience</Label>
                  <Select
                    value={formData.target_audience}
                    onValueChange={(value: any) => setFormData({ ...formData, target_audience: value, target_user_ids: value === 'specific_users' ? formData.target_user_ids : [] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="new_users">New Users</SelectItem>
                      <SelectItem value="returning_users">Returning Users</SelectItem>
                      <SelectItem value="premium_users">Premium Users</SelectItem>
                      <SelectItem value="specific_users">Specific Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Input
                    id="priority"
                    type="number"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start_date">Start Date (Optional)</Label>
                  <Input
                    id="start_date"
                    type="datetime-local"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="end_date">End Date (Optional)</Label>
                  <Input
                    id="end_date"
                    type="datetime-local"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  />
                </div>
              </div>

              {/* User Selection for Specific Users */}
              {formData.target_audience === 'specific_users' && (
                <div>
                  <Label>Select Users</Label>
                  <div className="max-h-48 overflow-y-auto border rounded-md p-3 space-y-2">
                    {users.map((user) => (
                      <div key={user.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`user-${user.id}`}
                          checked={formData.target_user_ids.includes(user.id)}
                          onCheckedChange={() => handleUserToggle(user.id)}
                        />
                        <Label htmlFor={`user-${user.id}`} className="text-sm">
                          {user.full_name || user.email}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {formData.target_user_ids.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Selected: {getSelectedUserNames()}
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                />
                <Label htmlFor="is_active">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateBanner}>
                Create Banner
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Banners List */}
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : banners.length > 0 ? (
        <div className="grid gap-4">
          {banners.map((banner) => {
            const IconComponent = bannerTypeIcons[banner.banner_type];
            const isActive = isBannerActive(banner);
            
            return (
              <Card key={banner.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${bannerTypeColors[banner.banner_type]}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{banner.title}</CardTitle>
                        <CardDescription>
                          {banner.content}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={isActive ? "default" : "secondary"}>
                        {isActive ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant="outline">
                        {banner.banner_type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <Label className="text-xs text-muted-foreground">Target Audience</Label>
                      <p className="font-medium">
                        {banner.target_audience === 'specific_users' 
                          ? `Specific Users (${banner.target_user_ids?.length || 0})`
                          : banner.target_audience.replace('_', ' ')
                        }
                      </p>
                      {banner.target_audience === 'specific_users' && banner.target_user_ids && banner.target_user_ids.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {banner.target_user_ids
                            .map(userId => users.find(user => user.id === userId)?.email)
                            .filter(Boolean)
                            .slice(0, 3)
                            .join(', ')}
                          {banner.target_user_ids.length > 3 && ` +${banner.target_user_ids.length - 3} more`}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Priority</Label>
                      <p className="font-medium">{banner.priority}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Start Date</Label>
                      <p className="font-medium">
                        {banner.start_date ? formatDate(banner.start_date) : 'No start date'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">End Date</Label>
                      <p className="font-medium">
                        {banner.end_date ? formatDate(banner.end_date) : 'No end date'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleActive(banner)}
                      >
                        {banner.is_active ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                        {banner.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditModal(banner)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Banner</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this banner? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteBanner(banner.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="text-center py-8">
          <CardContent>
            <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No banners yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first banner to start displaying messages to users.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Banner</DialogTitle>
            <DialogDescription>
              Update the banner details
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Banner title"
                />
              </div>
              <div>
                <Label htmlFor="edit-banner_type">Type</Label>
                <Select
                  value={formData.banner_type}
                  onValueChange={(value: any) => setFormData({ ...formData, banner_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                    <SelectItem value="promotion">Promotion</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="edit-content">Content</Label>
              <Textarea
                id="edit-content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Banner content/message"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-target_audience">Target Audience</Label>
                  <Select
                    value={formData.target_audience}
                    onValueChange={(value: any) => setFormData({ ...formData, target_audience: value, target_user_ids: value === 'specific_users' ? formData.target_user_ids : [] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="new_users">New Users</SelectItem>
                      <SelectItem value="returning_users">Returning Users</SelectItem>
                      <SelectItem value="premium_users">Premium Users</SelectItem>
                      <SelectItem value="specific_users">Specific Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              <div>
                <Label htmlFor="edit-priority">Priority</Label>
                <Input
                  id="edit-priority"
                  type="number"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-start_date">Start Date (Optional)</Label>
                <Input
                  id="edit-start_date"
                  type="datetime-local"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-end_date">End Date (Optional)</Label>
                <Input
                  id="edit-end_date"
                  type="datetime-local"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                />
              </div>
            </div>

            {/* User Selection for Specific Users */}
            {formData.target_audience === 'specific_users' && (
              <div>
                <Label>Select Users</Label>
                <div className="max-h-48 overflow-y-auto border rounded-md p-3 space-y-2">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`edit-user-${user.id}`}
                        checked={formData.target_user_ids.includes(user.id)}
                        onCheckedChange={() => handleUserToggle(user.id)}
                      />
                      <Label htmlFor={`edit-user-${user.id}`} className="text-sm">
                        {user.full_name || user.email}
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.target_user_ids.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Selected: {getSelectedUserNames()}
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Switch
                id="edit-is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
              />
              <Label htmlFor="edit-is_active">Active</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateBanner}>
              Update Banner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
