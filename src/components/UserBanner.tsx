import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  X, 
  AlertCircle, 
  CheckCircle, 
  Info, 
  AlertTriangle, 
  Gift,
  Calendar,
  Target,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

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
}

const bannerTypeIcons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertCircle,
  promotion: Gift
};

const bannerTypeColors = {
  info: 'bg-blue-50 border-blue-200 text-blue-900',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
  success: 'bg-green-50 border-green-200 text-green-900',
  error: 'bg-red-50 border-red-200 text-red-900',
  promotion: 'bg-purple-50 border-purple-200 text-purple-900'
};

const bannerTypeIconColors = {
  info: 'text-blue-600',
  warning: 'text-yellow-600',
  success: 'text-green-600',
  error: 'text-red-600',
  promotion: 'text-purple-600'
};

export function UserBanner() {
  const { user } = useAuth();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [dismissedBanners, setDismissedBanners] = useState<Set<string>>(new Set());
  const [collapsedBanners, setCollapsedBanners] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const fetchBanners = async () => {
    try {
      const { data, error } = await supabase
        .from('banners')
        .select('*')
        .eq('is_active', true)
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBanners(data || []);
    } catch (error: any) {
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();

    // Load collapsed banners from localStorage
    const collapsed = localStorage.getItem('collapsedBanners');
    if (collapsed) {
      try {
        setCollapsedBanners(new Set(JSON.parse(collapsed)));
      } catch (error) {
        console.error('Error parsing collapsed banners:', error);
      }
    }
  }, []);

  const isBannerActive = (banner: Banner) => {
    const now = new Date();
    const startDate = banner.start_date ? new Date(banner.start_date) : null;
    const endDate = banner.end_date ? new Date(banner.end_date) : null;
    
    return banner.is_active && 
           (!startDate || startDate <= now) && 
           (!endDate || endDate >= now);
  };

  const isBannerRelevant = (banner: Banner) => {
    if (banner.target_audience === 'all') return true;
    
    if (banner.target_audience === 'specific_users') {
      return banner.target_user_ids && user && banner.target_user_ids.includes(user.id);
    }
    
    // For now, we'll show all other banner types to all users
    // In a real implementation, you might want to check user registration date,
    // subscription status, etc. to determine if they're "new", "returning", or "premium"
    return true;
  };

  const toggleBannerCollapse = (bannerId: string) => {
    const newCollapsed = new Set(collapsedBanners);
    if (newCollapsed.has(bannerId)) {
      newCollapsed.delete(bannerId);
    } else {
      newCollapsed.add(bannerId);
    }
    setCollapsedBanners(newCollapsed);
    localStorage.setItem('collapsedBanners', JSON.stringify(Array.from(newCollapsed)));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const activeBanners = banners.filter(banner => 
    isBannerActive(banner) && 
    isBannerRelevant(banner)
  );

  if (loading) {
    return null;
  }

  if (activeBanners.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 mb-6">
      {activeBanners.map((banner) => {
        const IconComponent = bannerTypeIcons[banner.banner_type];
        const isUrgent = banner.banner_type === 'error' || banner.banner_type === 'warning';
        const isCollapsed = collapsedBanners.has(banner.id);
        
        return (
          <Card 
            key={banner.id} 
            className={`border-l-4 ${bannerTypeColors[banner.banner_type]} transition-all duration-300 cursor-pointer hover:shadow-md`}
            onClick={() => toggleBannerCollapse(banner.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${bannerTypeIconColors[banner.banner_type]}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm sm:text-base">{banner.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {banner.banner_type}
                    </Badge>
                  </div>
                  
                  {/* Collapsible content */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isCollapsed ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100'
                  }`}>
                    <p className="text-sm text-muted-foreground mb-2">
                      {banner.content}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {banner.start_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Starts {formatDate(banner.start_date)}</span>
                        </div>
                      )}
                      {banner.end_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Ends {formatDate(banner.end_date)}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>{banner.target_audience.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center">
                    {isCollapsed ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
