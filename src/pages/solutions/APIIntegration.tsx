import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Zap, 
  Code, 
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Database,
  Webhook,
  Settings
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const APIIntegrationContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const apiCapabilities = [
    {
      title: "Booking & Rates API",
      description: "Integrate real-time rate quotes and automated booking directly into your systems.",
      icon: Globe,
      endpoints: ["GET /rates", "POST /bookings", "GET /services", "PUT /booking/{id}"]
    },
    {
      title: "Tracking API",
      description: "Real-time shipment tracking and status updates with webhook notifications.",
      icon: Database,
      endpoints: ["GET /tracking/{id}", "POST /webhooks", "GET /milestones", "GET /events"]
    },
    {
      title: "Documentation API",
      description: "Generate and manage shipping documents, customs forms, and compliance paperwork.",
      icon: Code,
      endpoints: ["POST /documents", "GET /bol/{id}", "POST /customs", "GET /templates"]
    },
    {
      title: "Analytics API",
      description: "Access comprehensive shipping analytics, reports, and performance metrics.",
      icon: Settings,
      endpoints: ["GET /analytics", "POST /reports", "GET /metrics", "GET /dashboard"]
    }
  ];

  const integrationTypes = [
    {
      type: "ERP Systems",
      description: "Connect with enterprise resource planning systems",
      examples: ["SAP", "Oracle ERP", "Microsoft Dynamics", "NetSuite"],
      benefits: ["Automated order processing", "Real-time inventory sync", "Financial integration"]
    },
    {
      type: "E-commerce Platforms",
      description: "Integrate with online stores and marketplaces",
      examples: ["Shopify", "Magento", "WooCommerce", "Amazon"],
      benefits: ["Shipping calculator", "Order fulfillment", "Tracking integration"]
    },
    {
      type: "WMS & TMS",
      description: "Warehouse and transportation management systems",
      examples: ["Manhattan WMS", "JDA", "Oracle WMS", "SAP TM"],
      benefits: ["Inventory management", "Route optimization", "Carrier integration"]
    },
    {
      type: "Custom Applications",
      description: "Bespoke business applications and workflows",
      examples: ["Internal tools", "Customer portals", "Mobile apps", "Dashboards"],
      benefits: ["Custom workflows", "Branded experience", "Specialized features"]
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
              <Badge variant="secondary" className="mb-4">API Integration</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Seamless System Connectivity
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Integrate our logistics services directly into your existing systems with powerful RESTful APIs. 
                Build custom solutions, automate workflows, and create seamless user experiences.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" onClick={() => window.open('/api-docs', '_blank')}>View API Documentation</Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/support/contact-us')}>Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>

        {/* API Capabilities */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">API Capabilities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive APIs covering all aspects of logistics operations from booking to delivery.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {apiCapabilities.map((api, index) => {
                const IconComponent = api.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <IconComponent className="w-8 h-8 text-primary" />
                        <CardTitle className="text-xl">{api.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground">{api.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Key Endpoints:</h4>
                        <div className="space-y-1">
                          {api.endpoints.map((endpoint, idx) => (
                            <code key={idx} className="block text-sm bg-muted p-2 rounded">
                              {endpoint}
                            </code>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        <Code className="w-4 h-4 mr-2" />
                        View Documentation
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Integration Types */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Integration Scenarios</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our APIs work with a wide range of systems and platforms to create seamless logistics workflows.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {integrationTypes.map((integration, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{integration.type}</CardTitle>
                    <p className="text-muted-foreground">{integration.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Popular Platforms:</h4>
                      <div className="flex flex-wrap gap-2">
                        {integration.examples.map((example, idx) => (
                          <Badge key={idx} variant="outline">{example}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Benefits:</h4>
                      <ul className="space-y-1">
                        {integration.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Technical Specifications</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Enterprise-grade APIs built for reliability, scalability, and security.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8">
                  <Zap className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">High Performance</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• 99.9% uptime SLA</li>
                    <li>• Sub-100ms response time</li>
                    <li>• 10,000 requests/minute</li>
                    <li>• Global CDN distribution</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Enterprise Security</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• OAuth 2.0 authentication</li>
                    <li>• TLS 1.3 encryption</li>
                    <li>• API key management</li>
                    <li>• Rate limiting & monitoring</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-8">
                  <Code className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Developer Friendly</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• RESTful design</li>
                    <li>• JSON request/response</li>
                    <li>• Comprehensive docs</li>
                    <li>• SDK libraries available</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Code Example */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Quick Start Example</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get started with our APIs in minutes. Here's a simple booking request example.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Create Booking Request
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-background p-4 rounded-lg overflow-x-auto text-sm">
{`POST /api/v1/bookings
Authorization: Bearer {your_api_token}
Content-Type: application/json

{
  "origin": {
    "city": "Los Angeles",
    "country": "US",
    "postal_code": "90210"
  },
  "destination": {
    "city": "Shanghai", 
    "country": "CN",
    "postal_code": "200000"
  },
  "cargo": {
    "weight": 1500,
    "dimensions": {
      "length": 120,
      "width": 80,
      "height": 100
    },
    "type": "general"
  },
  "service_type": "ocean_freight",
  "incoterms": "FOB"
}`}
                  </pre>
                  <div className="mt-4 flex gap-4">
                    <Button variant="outline" size="sm">
                      <Code className="w-4 h-4 mr-2" />
                      View Full Documentation
                    </Button>
                    <Button variant="outline" size="sm">
                      <Database className="w-4 h-4 mr-2" />
                      Try in Sandbox
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Webhook Support */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Real-Time Webhooks</h2>
                <p className="text-muted-foreground mb-6">
                  Stay updated with real-time notifications about shipment status changes, 
                  delivery updates, and exception alerts sent directly to your systems.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Webhook className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Event-Driven Updates</h3>
                      <p className="text-muted-foreground">Automatic notifications for status changes, delays, and deliveries.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Secure Delivery</h3>
                      <p className="text-muted-foreground">HMAC signature verification and retry logic for reliable delivery.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Settings className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Configurable Events</h3>
                      <p className="text-muted-foreground">Choose which events to receive and customize notification formats.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Webhook Events</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">booking.created</span>
                        <Badge variant="outline">Active</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">shipment.in_transit</span>
                        <Badge variant="outline">Active</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">shipment.delivered</span>
                        <Badge variant="outline">Active</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">shipment.exception</span>
                        <Badge variant="outline">Active</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">Ready to Integrate?</h3>
                    <p className="mb-4 opacity-90">
                      Get API access and start building your integration today.
                    </p>
                    <Button variant="secondary" className="w-full">
                      Request API Access
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Build Powerful Logistics Integrations</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join hundreds of developers using our APIs to create innovative logistics solutions. 
              Start building today with our comprehensive documentation and support.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <Code className="w-4 h-4 mr-2" />
                View Documentation
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Phone className="w-4 h-4 mr-2" />
                Contact Developer Support
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const APIIntegration = () => {
  return (
    <LanguageProvider>
      <APIIntegrationContent />
    </LanguageProvider>
  );
};

export default APIIntegration;