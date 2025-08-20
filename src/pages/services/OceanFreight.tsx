import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { QuoteModal } from '@/components/QuoteModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Ship, 
  Package, 
  Clock, 
  Globe,
  ArrowRight,
  Anchor,
  Container,
  Truck
} from 'lucide-react';

const OceanFreight = () => {
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  // Always ensure we have valid content structure
  const getPageContent = () => {
    try {
      const translatedContent = t('pages.oceanFreight') as any;
      
      // Check if we got a valid object with the required arrays
      if (translatedContent && 
          typeof translatedContent === 'object' && 
          Array.isArray(translatedContent.services) &&
          Array.isArray(translatedContent.routes) &&
          Array.isArray(translatedContent.features)) {
        return translatedContent;
      }
    } catch (error) {
      console.error('Translation error:', error);
    }

    // Always return a complete fallback structure
    return {
      title: "Ocean Freight Services",
      subtitle: "Reliable container shipping solutions across all major trade routes",
      description: "Our ocean freight services provide cost-effective and dependable shipping solutions for businesses of all sizes. With access to major shipping lines and ports worldwide, we ensure your cargo reaches its destination safely and on time.",
      services: [
        {
          title: "Full Container Load (FCL)",
          description: "Dedicated containers for your exclusive use with maximum security and faster transit times.",
          features: ["20ft & 40ft containers", "Exclusive use", "Direct loading", "Enhanced security"]
        },
        {
          title: "Less Container Load (LCL)",
          description: "Cost-effective solution for smaller shipments by sharing container space with other cargo.",
          features: ["Flexible volumes", "Cost-effective", "Weekly departures", "Consolidated shipping"]
        },
        {
          title: "Break Bulk & Project Cargo",
          description: "Specialized handling for oversized, heavy, or uniquely shaped cargo that cannot fit in standard containers.",
          features: ["Heavy lift capability", "Project coordination", "Special equipment", "Door-to-door service"]
        }
      ],
      routes: [
        { from: "Asia Pacific", to: "North America", transit: "12-16 days" },
        { from: "Europe", to: "Asia Pacific", transit: "18-25 days" },
        { from: "North America", to: "Europe", transit: "8-12 days" },
        { from: "Asia Pacific", to: "Europe", transit: "20-28 days" }
      ],
      features: [
        "Real-time tracking and visibility",
        "Customs clearance support", 
        "Door-to-door delivery options",
        "Temperature-controlled containers",
        "Cargo insurance coverage",
        "24/7 customer support"
      ]
    };
  };

  const content = getPageContent();

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white">Ocean Freight</Badge>
              <h1 className="text-5xl font-bold text-ocean">{content.title}</h1>
              <p className="text-xl text-neutral">{content.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{content.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                      {t('common.getQuote') || 'Get Quote'}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Ocean Freight"
                  title="Get Ocean Freight Quote"
                />
                <Button size="lg" variant="outline" onClick={() => navigate('/ocean-routes')}>
                  View Routes
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Ocean Freight Services</h2>
              <p className="text-xl text-neutral">Comprehensive shipping solutions for every need</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {content.services.map((service: any, index: number) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mb-4">
                      {index === 0 && <Container className="w-7 h-7 text-ocean" />}
                      {index === 1 && <Package className="w-7 h-7 text-ocean" />}
                      {index === 2 && <Ship className="w-7 h-7 text-ocean" />}
                    </div>
                    <CardTitle className="text-ocean">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{service.description}</p>
                    <div className="space-y-2">
                      {(service.features || []).map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => {
                      const routeName = service.title.toLowerCase().replace(/ /g, '-');
                      navigate(`/services/ocean-freight/${routeName}`);
                    }}>{t('common.learnMore') || 'Learn More'}</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trade Routes */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Major Trade Routes</h2>
              <p className="text-xl text-neutral">Global coverage with regular sailing schedules</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.routes.map((route: any, index: number) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-center">
                        <Anchor className="w-6 h-6 text-ocean" />
                      </div>
                      <div className="font-semibold text-ocean">{route.from}</div>
                      <div className="flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-neutral" />
                      </div>
                      <div className="font-semibold text-ocean">{route.to}</div>
                      <div className="text-sm text-neutral flex items-center justify-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{route.transit}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features List */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-ocean mb-4">Why Choose Our Ocean Freight?</h2>
                <p className="text-xl text-neutral">Comprehensive service features for peace of mind</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {content.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                      {t('common.requestQuote') || 'Request Quote'} Ocean Freight
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Ocean Freight"
                  title="Request Ocean Freight Quote"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default OceanFreight;