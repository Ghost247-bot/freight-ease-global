import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Shield, 
  Thermometer, 
  Clock,
  ArrowRight,
  Package,
  Truck,
  AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HealthcareContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Healthcare Logistics",
      subtitle: "Critical supply chain solutions for healthcare providers",
      description: "Ensuring life-saving medical supplies reach where they're needed most. Our healthcare logistics solutions provide temperature-controlled transport, regulatory compliance, and emergency delivery capabilities.",
      
      services: [
        {
          icon: Heart,
          title: "Medical Devices",
          description: "Specialized transport for medical equipment and devices.",
          features: ["FDA compliance", "Sterile handling", "Installation support", "Warranty protection"]
        },
        {
          icon: Thermometer,
          title: "Pharmaceuticals",
          description: "Temperature-controlled logistics for drugs and vaccines.",
          features: ["Cold chain management", "2-8°C transport", "GDP compliance", "Real-time monitoring"]
        },
        {
          icon: AlertTriangle,
          title: "Emergency Medical",
          description: "Urgent delivery for critical medical supplies.",
          features: ["24/7 availability", "Emergency transport", "Priority handling", "Direct delivery"]
        }
      ],
      
      compliance: [
        { standard: "GDP", description: "Good Distribution Practice", status: "Certified" },
        { standard: "FDA", description: "Food and Drug Administration", status: "Compliant" },
        { standard: "IATA", description: "Dangerous Goods Regulations", status: "Certified" },
        { standard: "ISO 13485", description: "Medical Devices Quality", status: "Certified" }
      ],
      
      features: [
        "Temperature monitoring and alerts",
        "Regulatory compliance documentation",
        "Sterile and clean room facilities",
        "Emergency response capabilities",
        "Track and trace with full audit trail",
        "Specialized medical packaging"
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
              <Badge className="bg-red-600 text-white">Healthcare</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="outline" onClick={() => navigate('/support/contact-us')}>Emergency Services</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Healthcare Logistics Services</h2>
              <p className="text-xl text-neutral">Critical solutions for healthcare supply chains</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.services.map((service, index) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
                      <service.icon className="w-7 h-7 text-red-600" />
                    </div>
                    <CardTitle className="text-ocean">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-red-600" />
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/healthcare')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Regulatory Compliance</h2>
              <p className="text-xl text-neutral">Meeting healthcare industry standards</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.compliance.map((item, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                        <Shield className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <div className="font-bold text-ocean text-lg">{item.standard}</div>
                        <div className="text-sm text-neutral mb-2">{item.description}</div>
                        <Badge className="bg-green-100 text-green-800">{item.status}</Badge>
                      </div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Healthcare-Specific Features</h2>
                <p className="text-xl text-neutral">Critical capabilities for medical logistics</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg">
                    <Heart className="w-5 h-5 text-red-600" />
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                  Request Healthcare Logistics Quote <ArrowRight className="w-5 h-5 ml-2" />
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

const Healthcare = () => {
  return (
    <LanguageProvider>
      <HealthcareContent />
    </LanguageProvider>
  );
};

export default Healthcare;