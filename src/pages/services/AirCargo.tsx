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
  Plane, 
  Package, 
  Clock, 
  Shield,
  ArrowRight,
  Zap,
  Globe,
  Truck
} from 'lucide-react';

const AirCargo = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Air Cargo Services",
      subtitle: "Fast, reliable air freight solutions for time-sensitive shipments",
      description: "Our air cargo services provide the speed and reliability you need for urgent deliveries, high-value goods, and time-critical shipments. With access to major airlines and airports worldwide, we ensure your cargo reaches its destination quickly and safely.",
      
      services: [
        {
          icon: Zap,
          title: "Express Air Freight",
          description: "Fastest delivery for urgent and time-critical shipments with priority handling.",
          features: ["Next-day delivery", "Priority handling", "Real-time tracking", "Dedicated account manager"]
        },
        {
          icon: Package,
          title: "Standard Air Freight",
          description: "Cost-effective air transport for regular shipments with reliable transit times.",
          features: ["2-5 day delivery", "Competitive rates", "Flexible scheduling", "Consolidated options"]
        },
        {
          icon: Shield,
          title: "Specialized Cargo",
          description: "Expert handling for dangerous goods, perishables, and high-value cargo.",
          features: ["Dangerous goods certified", "Temperature controlled", "High-value security", "Compliance documentation"]
        }
      ],
      
      routes: [
        { from: "Asia Pacific", to: "North America", transit: "1-2 days" },
        { from: "Europe", to: "Asia Pacific", transit: "1-3 days" },
        { from: "North America", to: "Europe", transit: "1-2 days" },
        { from: "Middle East", to: "Global", transit: "1-3 days" }
      ],
      
      features: [
        "24/7 real-time tracking",
        "Dangerous goods handling", 
        "Temperature-controlled transport",
        "Customs clearance support",
        "Door-to-door delivery",
        "Insurance coverage"
      ]
    }
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-light relative overflow-hidden">
          {/* Animated decorative planes */}
          <Plane className="hidden md:block absolute -left-6 top-10 w-10 h-10 text-ocean/30 animate-float" />
          <Plane className="hidden md:block absolute right-10 top-6 w-8 h-8 text-ocean/20 animate-float" style={{ transform: 'rotate(15deg)', animationDelay: '0.8s' }} />
          <Plane className="hidden md:block absolute left-1/3 -bottom-4 w-12 h-12 text-ocean/20 animate-float" style={{ transform: 'rotate(-10deg)', animationDelay: '1.6s' }} />

          {/* Animated background overlay */}
          <div className="absolute inset-0 pointer-events-none animate-gradient opacity-60" />

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white animate-glow">Air Cargo</Badge>
              <h1 className="text-5xl font-bold text-ocean animate-slide-up">{t.title}</h1>
              <p className="text-xl text-neutral animate-slide-up" style={{ animationDelay: '0.08s' }}>{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.16s' }}>{t.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-slide-up" style={{ animationDelay: '0.24s' }}>
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90 hover-scale">
                      Get Quote
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Air Cargo"
                  title="Get Air Cargo Quote"
                />
                <Button size="lg" variant="outline" className="hover-scale" onClick={() => navigate('/air-services')}>
                  View Services
                </Button>
              </div>

              {/* Animated route line under hero */}
              <div className="pt-8">
                <svg viewBox="0 0 600 60" className="w-full max-w-3xl mx-auto">
                  <defs>
                    <linearGradient id="route" x1="0" x2="1">
                      <stop offset="0%" stopColor="hsl(186 100% 42%)" />
                      <stop offset="100%" stopColor="hsl(120 40% 20%)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M10,50 C150,10 300,90 590,20"
                    fill="none"
                    stroke="url(#route)"
                    strokeWidth="3"
                    strokeDasharray="12 10"
                    className="animate-dash"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Air Cargo Services</h2>
              <p className="text-xl text-neutral">Tailored solutions for every air freight need</p>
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
                    <Button variant="outline" className="w-full" onClick={() => {
                      const serviceName = service.title.toLowerCase().replace(/ /g, '-');
                      navigate(`/services/air-cargo/${serviceName}`);
                    }}>Learn More</Button>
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
              <h2 className="text-4xl font-bold text-ocean mb-4">Global Air Network</h2>
              <p className="text-xl text-neutral">Fast connections to major destinations worldwide</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.routes.map((route, index) => (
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Why Choose Our Air Cargo?</h2>
                <p className="text-xl text-neutral">Premium features for peace of mind</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {t.features.map((feature, index) => (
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
                      Request Air Cargo Quote
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Air Cargo"
                  title="Request Air Cargo Quote"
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

export default AirCargo;