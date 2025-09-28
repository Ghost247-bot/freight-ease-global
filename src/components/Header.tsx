import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/useAuth';
import { 
  Package, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Settings, 
  BarChart3,
  Ship,
  Plane,
  Truck,
  Building,
  TrendingUp,
  Phone,
  Globe
} from 'lucide-react';

interface HeaderProps {
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
}

export function Header({ currentLanguage, onLanguageChange }: HeaderProps) {
  const { user, userRole, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const displayName = user?.user_metadata?.full_name || user?.email || 'User';

  const navigationItems = [
    {
      label: 'Services',
      icon: Ship,
      items: [
        { label: 'Ocean Freight', href: '/services/ocean-freight', icon: Ship },
        { label: 'Air Cargo', href: '/services/air-cargo', icon: Plane },
        { label: 'Ground Transport', href: '/services/ground-transport', icon: Truck },
        { label: 'Warehousing', href: '/services/warehousing', icon: Building },
      ]
    },
    {
      label: 'Industries',
      icon: Building,
      items: [
        { label: 'Automotive', href: '/industries/automotive' },
        { label: 'Healthcare', href: '/industries/healthcare' },
        { label: 'Technology', href: '/industries/technology' },
        { label: 'Retail & Fashion', href: '/industries/retail-fashion' },
      ]
    },
    {
      label: 'Insights',
      icon: TrendingUp,
      items: [
        { label: 'Market Analysis', href: '/insights/market-analysis' },
        { label: 'Supply Chain Trends', href: '/insights/supply-chain-trends' },
        { label: 'Trade Insights', href: '/insights/trade-insights' },
        { label: 'Sustainability', href: '/insights/sustainability' },
      ]
    },
    {
      label: 'Support',
      icon: Phone,
      items: [
        { label: 'Contact Us', href: '/support/contact-us' },
        { label: 'Track & Trace', href: '/support/track-trace' },
      ]
    }
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity touch-target">
            <div className="p-1.5 sm:p-2 bg-primary/10 rounded-xl">
              <Package className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-primary" />
            </div>
            <div className="hidden xs:block">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                FreightEase
              </h1>
              <p className="text-xs text-muted-foreground hidden md:block">Global Logistics Solutions</p>
            </div>
            <h1 className="text-base font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent xs:hidden">
              FreightEase
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <div key={item.label} className="relative group">
                <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-2">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.href}
                        to={subItem.href}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-colors"
                      >
                        {subItem.icon && <subItem.icon className="h-4 w-4" />}
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-4">
            {/* Language Selector */}
            <div className="relative">
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="relative z-[60] px-2 sm:px-3 py-1.5 sm:py-2 border border-input bg-white rounded-md text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm hover:shadow-md transition-shadow cursor-pointer touch-target"
                style={{ 
                  backgroundColor: 'white',
                  position: 'relative',
                  zIndex: 60
                }}
              >
                <option value="en">🇺🇸 EN</option>
                <option value="es">🇪🇸 ES</option>
                <option value="fr">🇫🇷 FR</option>
                <option value="de">🇩🇪 DE</option>
                <option value="zh">🇨🇳 中文</option>
                <option value="ja">🇯🇵 日本語</option>
              </select>
            </div>

            {/* User Authentication */}
            {user && (
              <div className="hidden sm:flex items-center gap-3">
                <Badge variant={isAdmin ? 'default' : 'secondary'} className="text-xs">
                  <User className="h-3 w-3 mr-1" />
                  {isAdmin ? 'Admin' : 'User'}
                </Badge>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    <BarChart3 className="h-3 w-3 mr-1" />
                    Dashboard
                  </Button>
                  <Button onClick={signOut} variant="ghost" size="sm" className="text-xs">
                    <LogOut className="h-3 w-3 mr-1" />
                    Sign Out
                  </Button>
                </div>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden p-2 touch-target">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 sm:w-96">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    FreightEase
                  </SheetTitle>
                </SheetHeader>
                
                <div className="mt-6 space-y-6">
                  {/* User Info Mobile */}
                  {user && (
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{displayName}</p>
                          <Badge variant={isAdmin ? 'default' : 'secondary'} className="text-xs">
                            {isAdmin ? 'Admin Account' : 'User Account'}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => {
                            navigate(isAdmin ? '/admin' : '/dashboard');
                            setIsMenuOpen(false);
                          }}
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                        >
                          Dashboard
                        </Button>
                        <Button onClick={signOut} variant="ghost" size="sm" className="text-xs">
                          <LogOut className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Navigation Items Mobile */}
                  <nav className="space-y-4">
                    {navigationItems.map((item) => (
                      <div key={item.label} className="space-y-2">
                        <div className="flex items-center gap-2 font-medium text-foreground">
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </div>
                        <div className="ml-6 space-y-1">
                          {item.items.map((subItem) => (
                            <Link
                              key={subItem.href}
                              to={subItem.href}
                              onClick={() => setIsMenuOpen(false)}
                              className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </nav>

                  {/* Auth Buttons Mobile - Removed */}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}