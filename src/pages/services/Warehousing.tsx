import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Warehouse, 
  Package, 
  BarChart3, 
  Truck,
  ArrowRight,
  Shield,
  Zap,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WarehousingContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Warehousing Solutions",
      subtitle: "Strategic storage and distribution services worldwide",
      description: "Our state-of-the-art warehousing facilities provide secure storage, inventory management, and distribution services. With strategic locations worldwide, we help optimize your supply chain and reduce costs.",
      
      services: [
        {
          icon: Package,
          title: "Storage & Inventory",
          description: "Secure storage with advanced inventory management systems and real-time visibility.",
          features: ["Climate-controlled storage", "Inventory tracking", "Security systems", "Flexible terms"]
        },
        {
          icon: Truck,
          title: "Pick & Pack",
          description: "Efficient order fulfillment services with accuracy and speed.",
          features: ["Order processing", "Custom packaging", "Quality control", "Same-day fulfillment"]
        },
        {
          icon: BarChart3,
          title: "Distribution",
          description: "Comprehensive distribution services connecting your products to customers.",
          features: ["Multi-channel distribution", "Cross-docking", "Last-mile delivery", "Returns processing"]
        }
      ],
      
      locations: [
        { region: "North America", facilities: 45, sqft: "15M", cities: ["Los Angeles", "Chicago", "Atlanta"] },
        { region: "Europe", facilities: 32, sqft: "12M", cities: ["Amsterdam", "Hamburg", "Milan"] },
        { region: "Asia Pacific", facilities: 28, sqft: "10M", cities: ["Singapore", "Shanghai", "Tokyo"] },
        { region: "Middle East", facilities: 15, sqft: "6M", cities: ["Dubai", "Jeddah", "Kuwait"] }
      ],
      
      features: [
        "WMS (Warehouse Management System)",
        "24/7 security and monitoring",
        "Temperature-controlled zones",
        "Hazardous materials handling",
        "Customs bonded warehouses",
        "E-commerce fulfillment"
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
              <Badge className="bg-ocean text-white">Warehousing</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Find Warehouse <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/warehouse-locations')}>View Locations</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Warehousing Services</h2>
              <p className="text-xl text-neutral">Complete storage and fulfillment solutions</p>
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
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/warehousing')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Global Warehouse Network</h2>
              <p className="text-xl text-neutral">Strategic locations for optimal distribution</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.locations.map((location, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                        <Warehouse className="w-6 h-6 text-ocean" />
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-ocean text-lg">{location.region}</div>
                        <div className="text-sm text-neutral mb-2">{location.facilities} facilities</div>
                        <div className="text-sm text-neutral mb-3">{location.sqft} sq ft</div>
                        <div className="space-y-1">
                          {location.cities.map((city, idx) => (
                            <div key={idx} className="text-xs text-neutral">{city}</div>
                          ))}
                        </div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Advanced Warehouse Features</h2>
                <p className="text-xl text-neutral">Technology-driven warehouse management</p>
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
                  Request Warehousing Quote <ArrowRight className="w-5 h-5 ml-2" />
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

const Warehousing = () => {
  return (
    <LanguageProvider>
      <WarehousingContent />
    </LanguageProvider>
  );
};

export default Warehousing;