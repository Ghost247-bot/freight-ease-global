import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Car, 
  Cpu, 
  ShoppingBag,
  Heart,
  Coffee,
  Zap,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Globe,
  Users
} from 'lucide-react';

const Industries = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const industries = [
    {
      icon: Car,
      title: "Automotive",
      description: "Specialized logistics for automotive manufacturers and suppliers with just-in-time delivery.",
      specialties: ["Just-in-time delivery", "Parts logistics", "Assembly line support", "Global supplier network"],
      route: "/industries/automotive",
      badge: "JIT Specialist",
              color: "text-green-700"
    },
    {
      icon: Cpu,
      title: "Technology",
      description: "Secure and efficient logistics for electronics, components, and high-tech equipment.",
      specialties: ["Electronics handling", "Component sourcing", "Secure transport", "White glove service"],
      route: "/industries/technology",
      badge: "High-Tech",
      color: "text-purple-500"
    },
    {
      icon: ShoppingBag,
      title: "Retail & Fashion",
      description: "Fast and flexible supply chain solutions for retail and fashion brands.",
      specialties: ["Seasonal flexibility", "Fast fashion support", "Multi-channel fulfillment", "Returns management"],
      route: "/industries/retail-fashion",
      badge: "Flexible",
      color: "text-pink-500"
    },
    {
      icon: Heart,
      title: "Healthcare",
      description: "Compliant and temperature-controlled logistics for medical devices and pharmaceuticals.",
      specialties: ["FDA compliance", "Temperature control", "Medical device handling", "Pharmaceutical logistics"],
      route: "/industries/healthcare",
      badge: "Compliant",
      color: "text-red-500"
    },
    {
      icon: Coffee,
      title: "Food & Beverage",
      description: "Cold chain logistics and quality preservation for food and beverage companies.",
      specialties: ["Cold chain management", "HACCP compliance", "Perishable handling", "Quality preservation"],
      route: "/industries/food",
      badge: "Cold Chain",
      color: "text-green-500"
    },
    {
      icon: Zap,
      title: "Energy",
      description: "Heavy-lift and project cargo solutions for energy and industrial equipment.",
      specialties: ["Heavy lift", "Project cargo", "Oil & gas logistics", "Renewable energy support"],
      route: "/industries/energy",
      badge: "Heavy Lift",
      color: "text-yellow-500"
    }
  ];

  const stats = [
    { icon: TrendingUp, value: "25%", label: "Average Cost Reduction" },
    { icon: Globe, value: "130+", label: "Countries Covered" },
    { icon: CheckCircle, value: "99.8%", label: "On-time Delivery" },
    { icon: Users, value: "500+", label: "Industry Experts" }
  ];

  const capabilities = [
    "Industry-specific compliance expertise",
    "Specialized handling and packaging",
    "Temperature-controlled transportation",
    "Real-time tracking and monitoring",
    "Regulatory documentation support",
    "Risk management and insurance"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-ocean/5 via-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center hero-animated-group">
              <Badge className="bg-ocean text-white mb-4">Industry Expertise</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-ocean mb-6">
                Specialized Solutions by Industry
              </h1>
              <p className="text-xl text-neutral mb-8">
                Deep industry knowledge and tailored logistics solutions that understand your unique 
                business requirements and regulatory challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  Discuss Your Industry
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/services')}>
                  View All Services
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Industries We Serve</h2>
              <p className="text-xl text-neutral max-w-3xl mx-auto">
                Specialized expertise across key industry verticals with tailored solutions for each sector
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => {
                const IconComponent = industry.icon;
                return (
                  <Card key={index} className="hover:shadow-elegant transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className={`w-7 h-7 ${industry.color}`} />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {industry.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl text-ocean">{industry.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-neutral">{industry.description}</p>
                      <div className="space-y-2">
                        {industry.specialties.map((specialty, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-secondary" />
                            <span className="text-sm text-neutral">{specialty}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-ocean group-hover:text-white transition-colors duration-300"
                        onClick={() => navigate(industry.route)}
                      >
                        Explore Solutions
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-ocean mb-6">Industry-Specific Capabilities</h2>
                <p className="text-lg text-neutral mb-8">
                  Our deep industry expertise enables us to provide specialized solutions that go beyond 
                  standard logistics services.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {capabilities.map((capability, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                      <span className="text-neutral">{capability}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <Card key={index} className="text-center p-6">
                      <div className="w-12 h-12 bg-ocean/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-ocean" />
                      </div>
                      <div className="text-2xl font-bold text-ocean mb-1">{stat.value}</div>
                      <div className="text-sm text-neutral">{stat.label}</div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-ocean to-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Don't See Your Industry?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              We work with businesses across many industries. Contact us to discuss your specific requirements 
              and how we can tailor our services to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                Discuss Your Needs
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                View Case Studies
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Industries;