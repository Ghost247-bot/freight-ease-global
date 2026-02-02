import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { 
  User, 
  Mail, 
  Shield, 
  Settings, 
  Package, 
  Calendar,
  Edit2,
  Save,
  X,
  Loader2,
  Phone,
  MapPin
} from 'lucide-react';

interface ProfileData {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
  updated_at: string;
}

interface UserShipment {
  id: string;
  tracking_number: string;
  origin: string;
  destination: string;
  status: string;
  service_type: string;
  created_at: string;
  estimated_delivery: string;
}

const Profile = () => {
  const { language, setLanguage } = useLanguage();
  const { user, userRole, signOut } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [recentShipments, setRecentShipments] = useState<UserShipment[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    email: ''
  });

  useEffect(() => {
    if (user) {
      fetchProfileData();
      fetchRecentShipments();
    }
  }, [user]);

  const fetchProfileData = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
        return;
      }

      if (data) {
        setProfile(data);
        setEditForm({
          full_name: data.full_name || '',
          email: data.email || ''
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRecentShipments = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('shipments')
        .select('id, tracking_number, origin, destination, status, service_type, created_at, estimated_delivery')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (!error && data) {
        setRecentShipments(data);
      }
    } catch (error) {
      console.error('Error fetching shipments:', error);
    }
  };

  const handleSaveProfile = async () => {
    if (!user || !profile) return;

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: editForm.full_name,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) {
        toast.error('Failed to update profile');
        return;
      }

      setProfile({
        ...profile,
        full_name: editForm.full_name,
        updated_at: new Date().toISOString()
      });
      
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('An error occurred while updating your profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (profile) {
      setEditForm({
        full_name: profile.full_name || '',
        email: profile.email || ''
      });
    }
    setIsEditing(false);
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
      day: 'numeric'
    });
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header currentLanguage={language} onLanguageChange={setLanguage} />
        <div className="flex items-center justify-center min-h-[80vh]">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 mt-16">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1 min-w-0">
              <Avatar className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                <AvatarImage src="" alt={profile?.full_name || 'User'} />
                <AvatarFallback className="bg-gradient-ocean text-white text-sm sm:text-lg font-semibold">
                  {getInitials(profile?.full_name || 'User')}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-3xl font-bold text-foreground truncate">
                  {profile?.full_name || 'User Profile'}
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-2 break-all">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                  <span className="truncate">{profile?.email}</span>
                </p>
              </div>
            </div>
            <Badge variant={userRole === 'admin' ? 'default' : 'secondary'} className="flex items-center gap-1 text-xs flex-shrink-0">
              <Shield className="w-3 h-3" />
              {userRole === 'admin' ? 'Administrator' : 'User'}
            </Badge>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <User className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Profile</span>
                <span className="sm:hidden">Info</span>
              </TabsTrigger>
              <TabsTrigger value="shipments" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Package className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Recent Shipments</span>
                <span className="sm:hidden">Orders</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Personal Information</CardTitle>
                      <CardDescription>
                        Manage your account details and personal information
                      </CardDescription>
                    </div>
                    {!isEditing && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 gap-4 sm:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="full_name">Full Name</Label>
                      {isEditing ? (
                        <Input
                          id="full_name"
                          value={editForm.full_name}
                          onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                          placeholder="Enter your full name"
                          className="w-full"
                        />
                      ) : (
                        <div className="p-3 bg-muted rounded-md">
                          {profile?.full_name || 'Not set'}
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="p-3 bg-muted rounded-md text-muted-foreground">
                        <div className="break-all">{profile?.email}</div>
                        <span className="text-xs block mt-1">Email cannot be changed</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-2">
                      <Label>Account Created</Label>
                      <div className="p-3 bg-muted rounded-md flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm">{profile ? formatDate(profile.created_at) : 'Unknown'}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Last Updated</Label>
                      <div className="p-3 bg-muted rounded-md flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm">{profile ? formatDate(profile.updated_at) : 'Unknown'}</span>
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex items-center gap-2">
                      <Button 
                        onClick={handleSaveProfile} 
                        disabled={isSaving}
                        className="flex items-center gap-2"
                      >
                        {isSaving ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        Save Changes
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Shipments Tab */}
            <TabsContent value="shipments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Shipments</CardTitle>
                  <CardDescription>
                    View your latest shipment activities and tracking information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {recentShipments.length > 0 ? (
                    <div className="space-y-3 sm:space-y-4">
                      {recentShipments.map((shipment) => (
                        <div key={shipment.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border rounded-lg gap-3 sm:gap-4">
                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                              <span className="font-medium text-sm sm:text-base break-all">{shipment.tracking_number}</span>
                              <Badge variant={getStatusBadgeVariant(shipment.status)} className="text-xs w-fit">
                                {shipment.status.replace('_', ' ').toUpperCase()}
                              </Badge>
                            </div>
                            <div className="text-xs sm:text-sm text-muted-foreground">
                              <span className="capitalize">{shipment.origin}</span> → <span className="capitalize">{shipment.destination}</span>
                            </div>
                            <div className="text-xs sm:text-sm text-muted-foreground">
                              {shipment.service_type.replace('_', ' ').toUpperCase()} • Created {formatDate(shipment.created_at)}
                            </div>
                          </div>
                          <div className="text-left sm:text-right flex-shrink-0">
                            {shipment.estimated_delivery && (
                              <div className="text-xs sm:text-sm text-muted-foreground">
                                Est. Delivery: {formatDate(shipment.estimated_delivery)}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 sm:py-8 text-muted-foreground">
                      <Package className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 opacity-50" />
                      <p className="text-sm sm:text-base">No shipments found</p>
                      <p className="text-xs sm:text-sm">Your shipment history will appear here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>
                    Manage your account preferences and security settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">Language Preference</h4>
                        <p className="text-sm text-muted-foreground">Choose your preferred language</p>
                      </div>
                      <select 
                        value={language} 
                        onChange={(e) => setLanguage(e.target.value)}
                        className="px-3 py-2 border rounded-md bg-background"
                      >
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">Account Role</h4>
                        <p className="text-sm text-muted-foreground">Your current access level</p>
                      </div>
                      <Badge variant={userRole === 'admin' ? 'default' : 'secondary'}>
                        {userRole === 'admin' ? 'Administrator' : 'User'}
                      </Badge>
                    </div>

                    <Separator />

                    <div className="pt-4">
                      <h4 className="font-medium text-destructive mb-2">Danger Zone</h4>
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          onClick={signOut}
                          className="w-full justify-start text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          Sign Out
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;