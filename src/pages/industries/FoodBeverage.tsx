import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Thermometer, 
  Truck, 
  Shield, 
  Clock,
  Leaf,
  Globe,
  Package,
  CheckCircle,
  ArrowRight,
  Phone
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const FoodBeverageContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      title: "Temperature-Controlled Transport",
      description: "Refrigerated and frozen cargo solutions maintaining optimal temperatures throughout the supply chain.",
      icon: Thermometer,
      features: ["Multi-temperature zones", "Real-time monitoring", "Backup cooling systems", "Temperature logging"]
    },
    {
      title: "Cold Chain Management",
      description: "End-to-end cold chain solutions from farm to shelf with complete visibility and control.",
      icon: Package,
      features: ["Cold storage facilities", "Insulated containers", "Quality assurance", "Compliance tracking"]
    },
    {
      title: "Express Delivery",
      description: "Time-sensitive delivery solutions for fresh produce and perishable goods.",
      icon: Clock,
      features: ["Same-day delivery", "Priority handling", "Express air freight", "Direct routing"]
    },
    {
      title: "Compliance & Safety",
      description: "Full regulatory compliance for food safety standards and international certifications.",
      icon: Shield,
      features: ["HACCP compliance", "FDA regulations", "EU food safety", "Traceability systems"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">Food & Beverage Logistics</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Fresh. Fast. Compliant.
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Specialized logistics solutions for the food and beverage industry with temperature-controlled 
                transport, cold chain management, and full regulatory compliance.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/case-studies/food-beverage')}>View Case Studies</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Specialized Food & Beverage Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive logistics solutions designed specifically for the unique requirements 
                of food and beverage supply chains.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <IconComponent className="w-8 h-8 text-primary" />
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline" className="w-full mt-4">
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Temperature Ranges */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Temperature-Controlled Solutions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Precise temperature control for all types of food and beverage products.
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Thermometer className="w-12 h-12 text-green-700 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Frozen</h3>
                  <p className="text-2xl font-bold text-primary mb-2">-25°C to -18°C</p>
                  <p className="text-sm text-muted-foreground">Frozen foods, ice cream, seafood</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Thermometer className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Chilled</h3>
                  <p className="text-2xl font-bold text-primary mb-2">0°C to 4°C</p>
                  <p className="text-sm text-muted-foreground">Fresh produce, dairy, meat</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Thermometer className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Cool</h3>
                  <p className="text-2xl font-bold text-primary mb-2">5°C to 15°C</p>
                  <p className="text-sm text-muted-foreground">Wine, chocolates, fruits</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Thermometer className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Ambient</h3>
                  <p className="text-2xl font-bold text-primary mb-2">15°C to 25°C</p>
                  <p className="text-sm text-muted-foreground">Dry goods, canned foods</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Choose Our Food & Beverage Logistics?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Food Safety Certified</h3>
                      <p className="text-muted-foreground">HACCP, ISO 22000, and FDA compliant facilities and processes.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Global Cold Chain Network</h3>
                      <p className="text-muted-foreground">Temperature-controlled facilities and transport across 50+ countries.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Real-Time Monitoring</h3>
                      <p className="text-muted-foreground">24/7 temperature and location tracking with instant alerts.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Sustainable Solutions</h3>
                      <p className="text-muted-foreground">Eco-friendly packaging and carbon-neutral shipping options.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:text-center">
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4">Ready to Ship?</h3>
                    <p className="mb-6 opacity-90">
                      Get instant quotes for your food and beverage shipments with our specialized cold chain solutions.
                    </p>
                    <Button variant="secondary" size="lg" className="w-full">
                      Get Instant Quote
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const FoodBeverage = () => {
  return (
    <LanguageProvider>
      <FoodBeverageContent />
    </LanguageProvider>
  );
};

export default FoodBeverage;