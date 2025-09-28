import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Ship, 
  Plane, 
  Truck, 
  Warehouse,
  FileText,
  Network,
  ArrowRight,
  CheckCircle,
  Globe,
  Clock,
  Shield
} from 'lucide-react';

const Services = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      icon: Ship,
      title: "Ocean Freight",
      description: "Reliable container shipping solutions across all major trade routes with FCL and LCL options.",
      features: ["Full Container Load (FCL)", "Less Container Load (LCL)", "Break Bulk Cargo", "Door-to-door delivery"],
      route: "/services/ocean-freight",
      badge: "Most Popular"
    },
    {
      icon: Plane,
      title: "Air Cargo",
      description: "Fast and secure air freight services for time-critical shipments worldwide.",
      features: ["Express delivery", "Standard air freight", "Charter services", "Temperature controlled"],
      route: "/services/air-cargo",
      badge: "Fastest"
    },
    {
      icon: Truck,
      title: "Ground Transport",
      description: "Comprehensive road freight and last-mile delivery solutions.",
      features: ["Full truckload (FTL)", "Less than truckload (LTL)", "Last-mile delivery", "Cross-docking"],
      route: "/services/ground-transport",
      badge: "Flexible"
    },
    {
      icon: Warehouse,
      title: "Warehousing",
      description: "Modern storage and distribution facilities with advanced inventory management.",
      features: ["Climate-controlled storage", "Pick & pack services", "Inventory management", "Cross-docking"],
      route: "/services/warehousing",
      badge: "Secure"
    },
    {
      icon: FileText,
      title: "Customs Clearance",
      description: "Expert customs brokerage and documentation services for smooth international trade.",
      features: ["Import/export clearance", "Documentation support", "Duty optimization", "Compliance management"],
      route: "/services/customs-clearance",
      badge: "Expert"
    },
    {
      icon: Network,
      title: "Supply Chain Solutions",
      description: "End-to-end supply chain optimization and management services.",
      features: ["Supply chain design", "Vendor management", "Risk mitigation", "Performance analytics"],
      route: "/services/supply-chain",
      badge: "Complete"
    }
  ];

  const stats = [
    { icon: Globe, value: "130+", label: "Countries Served" },
    { icon: Clock, value: "99.8%", label: "On-time Delivery" },
    { icon: Shield, value: "24/7", label: "Customer Support" },
    { icon: CheckCircle, value: "10K+", label: "Happy Customers" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-ocean/5 via-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center hero-animated-group">
              <Badge className="bg-ocean text-white mb-4">Our Services</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-ocean mb-6">
                Comprehensive Logistics Solutions
              </h1>
              <p className="text-xl text-neutral mb-8">
                From ocean freight to last-mile delivery, we provide end-to-end logistics services 
                that keep your business moving forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  Get Custom Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/company/about-us')}>
                  Learn About Us
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Our Core Services</h2>
              <p className="text-xl text-neutral max-w-3xl mx-auto">
                Specialized logistics solutions designed to meet your unique business requirements
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card key={index} className="hover:shadow-elegant transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center group-hover:bg-ocean group-hover:text-white transition-colors duration-300">
                          <IconComponent className="w-7 h-7 text-ocean group-hover:text-white" />
                        </div>
                        <Badge variant="secondary">{service.badge}</Badge>
                      </div>
                      <CardTitle className="text-xl text-ocean">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-neutral">{service.description}</p>
                      <div className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-secondary" />
                            <span className="text-sm text-neutral">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-ocean group-hover:text-white transition-colors duration-300"
                        onClick={() => navigate(service.route)}
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ocean mb-4">Why Choose Our Services</h2>
              <p className="text-xl text-neutral">Proven results across all service areas</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-ocean" />
                    </div>
                    <div className="text-3xl font-bold text-ocean mb-2">{stat.value}</div>
                    <div className="text-neutral">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-ocean to-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Logistics?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Get started with a personalized consultation and discover how our services can transform your supply chain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                Get Free Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                View All Industries
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;