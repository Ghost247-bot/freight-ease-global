import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Monitor, 
  Smartphone, 
  Zap, 
  Shield,
  ArrowRight,
  Package,
  Clock,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TechnologyContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Technology Logistics",
      subtitle: "Secure transportation for high-value electronics and components",
      description: "Specialized logistics solutions for the technology industry, handling everything from semiconductors to consumer electronics. We ensure secure, temperature-controlled transport with anti-static protection and real-time tracking.",
      
      services: [
        {
          icon: Monitor,
          title: "Electronics Manufacturing",
          description: "Supply chain support for electronics manufacturers with precision timing and quality.",
          features: ["Component sourcing", "JIT delivery", "Clean room handling", "ESD protection"]
        },
        {
          icon: Smartphone,
          title: "Consumer Electronics",
          description: "Distribution and fulfillment for consumer technology products and accessories.",
          features: ["Product launches", "Retail distribution", "E-commerce fulfillment", "Returns processing"]
        },
        {
          icon: Zap,
          title: "Semiconductors",
          description: "Specialized handling of sensitive semiconductor components and wafers.",
          features: ["Clean transport", "Temperature control", "Vibration protection", "Inventory tracking"]
        }
      ],
      
      segments: [
        { name: "Consumer Electronics", value: "40%", description: "Smartphones, tablets, wearables" },
        { name: "Computer Hardware", value: "25%", description: "Laptops, desktops, peripherals" },
        { name: "Semiconductors", value: "20%", description: "Chips, processors, memory" },
        { name: "Industrial Tech", value: "15%", description: "IoT devices, sensors, equipment" }
      ],
      
      features: [
        "ESD-safe handling procedures",
        "Temperature-controlled transport",
        "High-security facilities",
        "Real-time inventory tracking",
        "Product lifecycle management",
        "Compliance with tech standards"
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
              <Badge className="bg-ocean text-white">Technology</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="outline" onClick={() => navigate('/solutions')}>View Solutions</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Technology Logistics Services</h2>
              <p className="text-xl text-neutral">Specialized solutions for high-tech industries</p>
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
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/technology')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Technology Segments</h2>
              <p className="text-xl text-neutral">Comprehensive coverage across tech industries</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.segments.map((segment, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-3xl font-bold text-ocean">{segment.value}</div>
                      <div className="font-semibold text-gray-900">{segment.name}</div>
                      <div className="text-sm text-neutral">{segment.description}</div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Specialized Capabilities</h2>
                <p className="text-xl text-neutral">Advanced handling for sensitive technology products</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <Shield className="w-5 h-5 text-ocean" />
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Request Technology Logistics Quote <ArrowRight className="w-5 h-5 ml-2" />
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

const Technology = () => {
  return (
    <LanguageProvider>
      <TechnologyContent />
    </LanguageProvider>
  );
};

export default Technology;