import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingBag, 
  Truck, 
  Clock, 
  TrendingUp,
  ArrowRight,
  Package,
  Store,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RetailFashionContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Retail & Fashion Logistics",
      subtitle: "Fast-fashion and retail supply chain solutions",
      description: "Navigate the dynamic retail and fashion industry with our specialized logistics solutions. From seasonal collections to fast-fashion cycles, we ensure your products reach customers quickly and efficiently.",
      
      services: [
        {
          icon: ShoppingBag,
          title: "Fashion Distribution",
          description: "End-to-end logistics for fashion brands and retailers.",
          features: ["Seasonal planning", "Trend-based logistics", "Global distribution", "Pop-up store support"]
        },
        {
          icon: Store,
          title: "Retail Fulfillment",
          description: "Multi-channel fulfillment for retail operations.",
          features: ["E-commerce integration", "Store replenishment", "Inventory management", "Returns processing"]
        },
        {
          icon: Package,
          title: "Omnichannel Logistics",
          description: "Seamless integration across all retail channels.",
          features: ["Click & collect", "Ship from store", "Cross-docking", "Last-mile delivery"]
        }
      ],
      
      clients: [
        { type: "Fashion Brands", count: "200+", description: "International fashion labels" },
        { type: "Retail Chains", count: "150+", description: "Multi-store operations" },
        { type: "E-commerce", count: "300+", description: "Online fashion retailers" },
        { type: "Luxury Brands", count: "50+", description: "High-end fashion houses" }
      ],
      
      features: [
        "Seasonal demand planning",
        "Fashion-specific packaging",
        "Quality control and inspection",
        "Garment-on-hanger systems",
        "Size and color sorting",
        "Sustainable packaging options"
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
              <Badge className="bg-ocean text-white">Retail & Fashion</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="outline" onClick={() => navigate('/case-studies/retail-fashion')}>View Case Studies</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Fashion Logistics Services</h2>
              <p className="text-xl text-neutral">Specialized solutions for retail and fashion</p>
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
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/retail-fashion')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Fashion Network</h2>
              <p className="text-xl text-neutral">Serving the global fashion ecosystem</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.clients.map((client, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-3xl font-bold text-ocean">{client.count}</div>
                      <div className="font-semibold text-gray-900">{client.type}</div>
                      <div className="text-sm text-neutral">{client.description}</div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Fashion-Specific Features</h2>
                <p className="text-xl text-neutral">Specialized capabilities for fashion logistics</p>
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
                  Request Fashion Logistics Quote <ArrowRight className="w-5 h-5 ml-2" />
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

const RetailFashion = () => {
  return (
    <LanguageProvider>
      <RetailFashionContent />
    </LanguageProvider>
  );
};

export default RetailFashion;