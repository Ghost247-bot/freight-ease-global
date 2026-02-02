import React from 'react';
import { Header } from '@/components/Header';
import { MaerskHeroSection } from '@/components/MaerskHeroSection';
import { GlobalShipAnimation } from '@/components/GlobalShipAnimation';
import { MaerskFunctionalSection } from '@/components/MaerskFunctionalSection';
import { MaerskServiceCards } from '@/components/MaerskServiceCards';
import { LatestNewsSection } from '@/components/LatestNewsSection';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const Index = () => {
  const { language, setLanguage } = useLanguage();
  const { user, userRole, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <GlobalShipAnimation />
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      {/* Auth Status Bar */}
      {user && (
        <div className="bg-muted/50 border-b px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="secondary">
                Logged in as {user.email}
              </Badge>
              <Badge variant={userRole === 'admin' ? 'default' : 'outline'}>
                {userRole === 'admin' ? 'Administrator' : 'User'}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to={userRole === 'admin' ? '/admin' : '/dashboard'}>
                  Go to Dashboard
                </Link>
              </Button>
              <Button onClick={signOut} variant="ghost" size="sm">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Login prompt for non-authenticated users */}
      {!user && (
        <div className="bg-primary/10 border-b px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Access your personalized logistics dashboard and track shipments
            </p>
            <Button asChild size="sm">
              <Link to="/login">
                Login / Sign Up
              </Link>
            </Button>
          </div>
        </div>
      )}
      
      <main>
        <MaerskHeroSection language={language} />
        <MaerskFunctionalSection language={language} />
        <MaerskServiceCards language={language} />
        <LatestNewsSection language={language} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
