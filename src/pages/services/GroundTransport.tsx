import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Truck, 
  Clock, 
  MapPin, 
  Package,
  ArrowRight,
  Shield,
  Route,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GroundTransportContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Ground Transport Services",
      subtitle: "Reliable road freight solutions across continents",
      description: "Our ground transport services provide flexible, cost-effective shipping solutions for domestic and cross-border deliveries. From full truckload to last-mile delivery, we ensure your cargo reaches its destination safely and on time.",
      
      services: [
        {
          icon: Truck,
          title: "Full Truckload (FTL)",
          description: "Dedicated truck capacity for large shipments requiring exclusive transportation.",
          features: ["Exclusive truck use", "Faster transit times", "Enhanced security", "Flexible scheduling"]
        },
        {
          icon: Package,
          title: "Less Than Truckload (LTL)",
          description: "Cost-effective solution for smaller shipments by sharing truck space.",
          features: ["Competitive pricing", "Regular schedules", "Multiple pickup points", "Consolidated delivery"]
        },
        {
          icon: Zap,
          title: "Express Delivery",
          description: "Expedited ground transport for time-sensitive shipments.",
          features: ["Same-day delivery", "Priority handling", "Real-time tracking", "Direct routes"]
        }
      ],
      
      routes: [
        { corridor: "US-Canada", coverage: "48 states + 10 provinces", transit: "1-5 days" },
        { corridor: "Europe", coverage: "27 EU countries", transit: "1-7 days" },
        { corridor: "Asia Pacific", coverage: "15 countries", transit: "2-10 days" },
        { corridor: "Americas", coverage: "North & South America", transit: "1-14 days" }
      ],
      
      features: [
        "Real-time GPS tracking",
        "Temperature-controlled vehicles",
        "Hazardous materials transport",
        "Cross-border customs support",
        "Last-mile delivery options",
        "24/7 customer support"
      ]
    }
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white">Ground Transport</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="outline" onClick={() => navigate('/coverage-map')}>View Coverage</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Ground Transport Solutions</h2>
              <p className="text-xl text-neutral">Flexible options for every shipping need</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.services.map((service, index) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mb-4">
                      <service.icon className="w-7 h-7 text-ocean" />
                    </div>
                    <CardTitle className="text-ocean">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/ground-transport')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Regional Coverage</h2>
              <p className="text-xl text-neutral">Extensive ground transport network</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.routes.map((route, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <Route className="w-8 h-8 text-ocean mx-auto" />
                      <div className="font-semibold text-ocean text-lg">{route.corridor}</div>
                      <div className="text-sm text-neutral">{route.coverage}</div>
                      <div className="flex items-center justify-center space-x-1 text-sm text-neutral">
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

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-ocean mb-4">Why Choose Our Ground Transport?</h2>
                <p className="text-xl text-neutral">Reliable features for efficient delivery</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Request Ground Transport Quote <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const GroundTransport = () => {
  return (
    <LanguageProvider>
      <GroundTransportContent />
    </LanguageProvider>
  );
};

export default GroundTransport;