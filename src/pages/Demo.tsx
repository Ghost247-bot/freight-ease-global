import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  ArrowLeft, 
  Calendar, 
  Phone, 
  Users,
  Clock,
  CheckCircle,
  Monitor
} from 'lucide-react';

const Demo = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const demoFeatures = [
    {
      title: "Real-time Tracking",
      description: "Live shipment visibility across all transport modes",
      icon: Monitor
    },
    {
      title: "Smart Analytics",
      description: "AI-powered insights for route optimization",
      icon: CheckCircle
    },
    {
      title: "Automated Workflows",
      description: "Streamlined processes for maximum efficiency",
      icon: Clock
    }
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">See FreightEase in Action</h1>
              <p className="text-xl opacity-90 mb-8">
                Experience how our platform transforms logistics operations with real-time visibility, 
                intelligent automation, and seamless collaboration
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/booking')}>Schedule Demo</Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" onClick={() => navigate('/support/contact-us')}>Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-ocean mb-8">Platform Overview</h2>
              <div className="bg-gray-100 rounded-lg p-8 mb-12">
                <div className="w-24 h-24 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Play className="w-12 h-12 text-ocean" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Interactive Demo Video</h3>
                <p className="text-muted-foreground mb-6">
                  Watch our comprehensive platform walkthrough showcasing key features and capabilities
                </p>
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  <Play className="w-4 h-4 mr-2" />
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Key Platform Features</h2>
              <p className="text-lg text-muted-foreground">Discover what makes FreightEase the leading logistics platform</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {demoFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-8 h-8 text-ocean" />
                      </div>
                      <h3 className="text-xl font-semibold text-ocean mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Demo Options */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-ocean mb-4">Choose Your Demo Experience</h2>
                <p className="text-lg text-muted-foreground">Select the type of demonstration that best fits your needs</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl text-ocean">Live Platform Demo</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      Interactive walkthrough of our platform with a logistics expert. 
                      Perfect for understanding the full scope of capabilities.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li>• 45-minute personalized session</li>
                      <li>• Live Q&A with experts</li>
                      <li>• Custom use case scenarios</li>
                      <li>• Follow-up consultation</li>
                    </ul>
                    <Button className="w-full bg-ocean hover:bg-ocean/90" onClick={() => navigate('/booking')}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Live Demo
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl text-ocean">Self-Guided Tour</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      Explore our platform at your own pace with guided tours and interactive tutorials. 
                      Available 24/7 for your convenience.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li>• Interactive tutorials</li>
                      <li>• Feature walkthroughs</li>
                      <li>• Sample data scenarios</li>
                      <li>• Resource library access</li>
                    </ul>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/demo')}>
                      <Play className="w-4 h-4 mr-2" />
                      Start Self-Guided Tour
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-ocean text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Logistics?</h2>
              <p className="text-xl opacity-90 mb-8">
                Join thousands of companies already using FreightEase to optimize their supply chains 
                and reduce operational costs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-ocean hover:bg-white/90" onClick={() => navigate('/booking')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Your Demo
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean" onClick={() => navigate('/support/contact-us')}>
                  <Phone className="w-4 h-4 mr-2" />
                  Talk to Sales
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

export default Demo;
