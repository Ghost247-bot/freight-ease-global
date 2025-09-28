import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  Shield,
  Globe,
  Package,
  Zap
} from 'lucide-react';

const AirServices = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      title: "Express Air Freight",
      description: "Same-day and next-day delivery for time-critical shipments",
      features: ["24/7 availability", "Real-time tracking", "Priority handling", "Customs clearance"],
      transitTime: "1-3 days",
      icon: Zap
    },
    {
      title: "Standard Air Cargo",
      description: "Reliable air freight services with competitive pricing",
      features: ["Scheduled flights", "Cost-effective", "Flexible options", "Global coverage"],
      transitTime: "3-7 days",
      icon: Plane
    },
    {
      title: "Charter Services",
      description: "Dedicated aircraft for large or specialized shipments",
      features: ["Custom scheduling", "Full aircraft control", "Specialized equipment", "Direct routing"],
      transitTime: "As needed",
      icon: Globe
    }
  ];

  const routes = [
    { from: "New York", to: "London", transit: "6-8 hours" },
    { from: "Los Angeles", to: "Tokyo", transit: "10-12 hours" },
    { from: "Chicago", to: "Frankfurt", transit: "8-10 hours" },
    { from: "Miami", to: "São Paulo", transit: "8-9 hours" }
  ];

  const features = [
    "24/7 Operations",
    "Real-time Tracking",
    "Customs Clearance",
    "Temperature Control",
    "Hazmat Handling",
    "Insurance Coverage"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-ocean to-cyan text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Air Cargo Services</h1>
              <p className="text-xl opacity-90 mb-8">
                Fast, reliable air freight solutions connecting you to destinations worldwide. 
                From express delivery to charter services, we ensure your cargo reaches its destination on time.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" onClick={() => navigate('/support/track-trace')}>Track Shipment</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Our Air Freight Services</h2>
              <p className="text-lg text-muted-foreground">Comprehensive air cargo solutions tailored to your specific needs</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mb-4">
                        <IconComponent className="w-7 h-7 text-ocean" />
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
                      <div className="flex items-center justify-between pt-4">
                        <Badge variant="outline" className="text-xs">
                          Transit: {service.transitTime}
                        </Badge>
                        <Button variant="outline" size="sm" onClick={() => navigate('/support/contact-us')}>
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trade Routes */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Global Air Network</h2>
              <p className="text-lg text-muted-foreground">Fast connections to major destinations worldwide</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {routes.map((route, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-center">
                        <Plane className="w-6 h-6 text-ocean" />
                      </div>
                      <div className="font-semibold text-ocean">{route.from}</div>
                      <div className="flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-neutral" />
                      </div>
                      <div className="font-semibold text-ocean">{route.to}</div>
                      <div className="text-sm text-muted-foreground flex items-center justify-center space-x-1">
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
                <h2 className="text-3xl font-bold text-ocean mb-4">Why Choose Our Air Cargo?</h2>
                <p className="text-lg text-muted-foreground">Premium features for peace of mind</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  Request Air Cargo Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-ocean text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Ship by Air?</h2>
              <p className="text-xl opacity-90 mb-8">
                Get started with our air cargo services today. Our experts are ready to help you 
                choose the right solution for your shipping needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-ocean hover:bg-white/90" onClick={() => navigate('/support/contact-us')}>
                  <Package className="w-4 h-4 mr-2" />
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean" onClick={() => navigate('/services')}>
                  <Globe className="w-4 h-4 mr-2" />
                  View All Services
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

export default AirServices;
