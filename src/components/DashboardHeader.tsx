import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, LogOut, Package } from 'lucide-react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function DashboardHeader({ title = "My Dashboard", subtitle }: HeaderProps) {
  const { user, signOut, isAdmin } = useAuth();

  const displayName = user?.user_metadata?.full_name || user?.email || 'User';
  const defaultSubtitle = `Welcome back, ${displayName}`;

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
            <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg flex-shrink-0">
              <Package className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent truncate">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground truncate">
                {subtitle || defaultSubtitle}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <Badge 
              variant={isAdmin ? "default" : "secondary"} 
              className="hidden sm:flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              {isAdmin ? 'Admin Account' : 'User Account'}
            </Badge>
            <Button onClick={signOut} variant="outline" size="sm" className="hover:bg-destructive/10 hover:text-destructive text-xs sm:text-sm">
              <LogOut className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Sign Out</span>
              <span className="sm:hidden">Out</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}