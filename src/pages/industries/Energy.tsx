import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Wind, 
  Sun, 
  Fuel,
  Truck,
  Ship,
  Shield,
  Globe,
  CheckCircle,
  ArrowRight,
  Phone,
  Leaf
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const EnergyContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const sectors = [
    {
      title: "Oil & Gas",
      description: "Specialized transport for crude oil, refined products, chemicals, and drilling equipment.",
      icon: Fuel,
      services: ["Hazmat transportation", "Pipeline equipment", "Offshore logistics", "Refinery supply"]
    },
    {
      title: "Renewable Energy",
      description: "Logistics solutions for wind turbines, solar panels, and clean energy infrastructure.",
      icon: Wind,
      services: ["Wind turbine components", "Solar panel shipping", "Battery systems", "Grid equipment"]
    },
    {
      title: "Power Generation",
      description: "Heavy lift and project cargo for power plants and electrical infrastructure.",
      icon: Zap,
      services: ["Power plant components", "Transformers", "Generators", "Grid infrastructure"]
    },
    {
      title: "Mining & Resources",
      description: "Bulk cargo and equipment transport for mining operations and resource extraction.",
      icon: Globe,
      services: ["Mining equipment", "Bulk materials", "Exploration gear", "Processing machinery"]
    }
  ];

  const capabilities = [
    {
      title: "Heavy Lift & Project Cargo",
      items: ["Oversize transformers", "Wind turbine blades", "Drilling equipment", "Power plant modules"]
    },
    {
      title: "Hazardous Materials",
      items: ["Chemical transport", "Radioactive materials", "Flammable liquids", "Compressed gases"]
    },
    {
      title: "Specialized Equipment",
      items: ["Offshore containers", "Temperature control", "Vibration isolation", "Custom packaging"]
    },
    {
      title: "Project Management",
      items: ["Route planning", "Permit coordination", "Installation support", "24/7 monitoring"]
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
              <Badge variant="secondary" className="mb-4">Energy Logistics</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Powering Global Energy Infrastructure
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Specialized logistics solutions for oil & gas, renewable energy, and power generation projects. 
                From heavy lift cargo to hazardous materials, we power your energy operations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Project Quote</Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/booking')}>
                  <Phone className="w-4 h-4 mr-2" />
                  Project Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Energy Sectors */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Energy Sector Expertise</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive logistics solutions across all energy sectors with specialized equipment 
                and expert project management.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {sectors.map((sector, index) => {
                const IconComponent = sector.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <IconComponent className="w-8 h-8 text-primary" />
                        <CardTitle className="text-xl">{sector.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground">{sector.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {sector.services.map((service, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm">{service}</span>
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline" className="w-full mt-4" onClick={() => navigate('/services')}>
                        <ArrowRight className="w-4 h-4 mr-2" />
                        View Solutions
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Specialized Capabilities */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Specialized Capabilities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Advanced logistics capabilities designed for the complex requirements of energy projects.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((capability, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {capability.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Transportation Modes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Multi-Modal Transportation</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Flexible transportation solutions combining multiple modes for optimal efficiency and cost.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8">
                  <Ship className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Ocean Freight</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Heavy lift vessels</li>
                    <li>• Project cargo ships</li>
                    <li>• Offshore supply vessels</li>
                    <li>• Break bulk carriers</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Truck className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Road Transport</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Heavy haul trailers</li>
                    <li>• Oversized cargo trucks</li>
                    <li>• Hazmat certified vehicles</li>
                    <li>• Specialized equipment</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Project Logistics</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• End-to-end management</li>
                    <li>• Route surveys</li>
                    <li>• Permit coordination</li>
                    <li>• Installation support</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Safety & Compliance */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Safety & Compliance Excellence</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Hazmat Certified</h3>
                      <p className="text-muted-foreground">DOT, IATA, and IMDG compliant handling of dangerous goods.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">ISO Certified Operations</h3>
                      <p className="text-muted-foreground">ISO 9001, 14001, and 45001 certified quality and safety management.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Global Permits</h3>
                      <p className="text-muted-foreground">Worldwide permit coordination and regulatory compliance expertise.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Environmental Responsibility</h3>
                      <p className="text-muted-foreground">Carbon-neutral shipping options and sustainable logistics practices.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Project Success Rate</h3>
                    <div className="text-4xl font-bold text-primary mb-2">99.8%</div>
                    <p className="text-muted-foreground">On-time delivery for energy projects</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Safety Record</h3>
                    <div className="text-4xl font-bold text-primary mb-2">0.02%</div>
                    <p className="text-muted-foreground">Incident rate - industry leading safety</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Ready for Your Energy Project?</h3>
                    <p className="mb-4 opacity-90">
                      Get expert consultation for your energy logistics requirements.
                    </p>
                    <Button variant="secondary" className="w-full">
                      Start Project Discussion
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

const Energy = () => {
  return (
    <LanguageProvider>
      <EnergyContent />
    </LanguageProvider>
  );
};

export default Energy;