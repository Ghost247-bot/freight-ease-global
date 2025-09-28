import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Monitor, 
  Smartphone, 
  Globe, 
  Zap,
  Shield,
  Clock,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Phone,
  Truck,
  Package
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const DigitalPlatformContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      title: "Real-Time Tracking",
      description: "Track your shipments in real-time with GPS location, status updates, and estimated delivery times.",
      icon: Globe,
      benefits: ["Live GPS tracking", "Status notifications", "Delivery alerts", "Route optimization"]
    },
    {
      title: "Online Booking",
      description: "Book shipments instantly with our intuitive online platform. Get quotes, compare options, and book in minutes.",
      icon: Monitor,
      benefits: ["Instant quotes", "Multiple carrier options", "Easy booking process", "Document upload"]
    },
    {
      title: "Mobile App",
      description: "Manage your logistics on-the-go with our mobile application available for iOS and Android.",
      icon: Smartphone,
      benefits: ["Mobile tracking", "Push notifications", "Photo documentation", "Offline access"]
    },
    {
      title: "Analytics Dashboard",
      description: "Comprehensive analytics and reporting to optimize your supply chain performance and costs.",
      icon: BarChart3,
      benefits: ["Performance metrics", "Cost analysis", "Trend reports", "Custom dashboards"]
    }
  ];

  const capabilities = [
    {
      category: "Booking & Quoting",
      features: [
        "Instant quote generation",
        "Multi-modal comparison",
        "Automated booking",
        "Rate optimization",
        "Service selection"
      ]
    },
    {
      category: "Tracking & Visibility",
      features: [
        "Real-time GPS tracking",
        "Milestone updates",
        "Exception management",
        "Delivery confirmation",
        "Historical tracking"
      ]
    },
    {
      category: "Documentation",
      features: [
        "Digital bill of lading",
        "Customs documents",
        "Insurance certificates",
        "Proof of delivery",
        "Invoice generation"
      ]
    },
    {
      category: "Reporting & Analytics",
      features: [
        "Shipment reports",
        "Cost analysis",
        "Performance KPIs",
        "Carrier scorecards",
        "Custom reporting"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center hero-animated-group">
              <Badge variant="secondary" className="mb-4">Digital Platform</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Your Digital Logistics Command Center
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Streamline your logistics operations with our comprehensive digital platform. 
                Book, track, manage, and optimize all your shipments from one unified interface.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" onClick={() => navigate('/demo')}>Start Free Trial</Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/support/contact-us')}>Schedule Demo</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Features */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Platform Features</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to manage your logistics operations efficiently in one integrated platform.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <IconComponent className="w-8 h-8 text-primary" />
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline" className="w-full mt-4">
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Explore Feature
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Platform Capabilities */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Comprehensive Capabilities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                End-to-end logistics management with powerful tools and intuitive interfaces.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((capability, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{capability.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {capability.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">
                          • {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Platform Benefits</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Save Time</h3>
                      <p className="text-muted-foreground">Reduce booking time by 80% with automated processes and instant quotes.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Increase Visibility</h3>
                      <p className="text-muted-foreground">Complete shipment visibility with real-time tracking and notifications.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Reduce Costs</h3>
                      <p className="text-muted-foreground">Optimize routes and compare rates to reduce logistics costs by up to 15%.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Improve Efficiency</h3>
                      <p className="text-muted-foreground">Streamline operations with automated workflows and digital documentation.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Truck className="w-8 h-8 text-primary" />
                      <h3 className="text-xl font-bold">Active Shipments</h3>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">45,000+</div>
                    <p className="text-muted-foreground">Managed through our platform monthly</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Package className="w-8 h-8 text-primary" />
                      <h3 className="text-xl font-bold">Cost Savings</h3>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">15%</div>
                    <p className="text-muted-foreground">Average logistics cost reduction</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Ready to Get Started?</h3>
                    <p className="mb-4 opacity-90">
                      Experience the power of digital logistics management.
                    </p>
                    <Button variant="secondary" className="w-full">
                      Start Your Free Trial
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Integration */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Seamless Integration</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Connect with your existing systems and workflows for a unified logistics experience.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8">
                  <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">ERP Integration</h3>
                  <p className="text-muted-foreground">
                    Connect with SAP, Oracle, Microsoft Dynamics, and other enterprise systems.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Zap className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">API Access</h3>
                  <p className="text-muted-foreground">
                    RESTful APIs for custom integrations and automated data exchange.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Secure Data</h3>
                  <p className="text-muted-foreground">
                    Enterprise-grade security with encryption and compliance standards.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Transform Your Logistics Operations</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of companies using our digital platform to streamline their logistics 
              operations and reduce costs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <Monitor className="w-4 h-4 mr-2" />
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Phone className="w-4 h-4 mr-2" />
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const DigitalPlatform = () => {
  return (
    <LanguageProvider>
      <DigitalPlatformContent />
    </LanguageProvider>
  );
};

export default DigitalPlatform;