import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Shield, 
  Globe, 
  Clock,
  ArrowRight,
  CheckCircle,
  Users,
  Briefcase
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CustomsClearanceContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Customs Clearance Services",
      subtitle: "Expert customs brokerage and trade compliance",
      description: "Navigate complex international trade regulations with our experienced customs clearance team. We ensure your shipments clear customs quickly and compliantly, minimizing delays and reducing costs.",
      
      services: [
        {
          icon: FileText,
          title: "Import/Export Documentation",
          description: "Complete preparation and management of all required customs documentation.",
          features: ["Commercial invoices", "Bills of lading", "Import/export permits", "Certificates of origin"]
        },
        {
          icon: Shield,
          title: "Trade Compliance",
          description: "Ensure full compliance with international trade regulations and sanctions.",
          features: ["Regulatory compliance", "Restricted party screening", "Classification support", "Audit assistance"]
        },
        {
          icon: Users,
          title: "Customs Brokerage",
          description: "Licensed customs brokers handling your clearance requirements.",
          features: ["Licensed professionals", "Government liaison", "Duty optimization", "Clearance expediting"]
        }
      ],
      
      countries: [
        { region: "Americas", count: 35, specialties: ["USMCA", "CAFTA", "Mercosur"] },
        { region: "Europe", count: 45, specialties: ["EU customs", "Brexit", "EFTA"] },
        { region: "Asia Pacific", count: 25, specialties: ["ASEAN", "RCEP", "CPTPP"] },
        { region: "Middle East & Africa", count: 30, specialties: ["GCC", "COMESA", "SADC"] }
      ],
      
      features: [
        "24/7 customs support",
        "Automated clearance systems",
        "Duty and tax optimization",
        "Preferential trade agreements",
        "AEO (Authorized Economic Operator)",
        "Digital document management"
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
              <Badge className="bg-ocean text-white">Customs Clearance</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="outline" onClick={() => navigate('/customs-requirements')}>View Requirements</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Customs Services</h2>
              <p className="text-xl text-neutral">Complete trade facilitation solutions</p>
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
                          <CheckCircle className="w-4 h-4 text-secondary" />
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/customs-clearance')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Global Customs Coverage</h2>
              <p className="text-xl text-neutral">Expertise in major trade corridors worldwide</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.countries.map((country, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                        <Globe className="w-6 h-6 text-ocean" />
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-ocean text-lg">{country.region}</div>
                        <div className="text-sm text-neutral mb-3">{country.count} countries</div>
                        <div className="space-y-1">
                          {country.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs m-1">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Advanced Customs Capabilities</h2>
                <p className="text-xl text-neutral">Technology and expertise for seamless clearance</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-green-50 rounded-2xl p-8 text-center">
                <Briefcase className="w-12 h-12 text-ocean mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-ocean mb-4">Licensed Customs Brokers</h3>
                <p className="text-neutral mb-6">
                  Our team includes licensed customs brokers with decades of experience in international trade. 
                  We maintain active licenses in major markets and stay current with changing regulations.
                </p>
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Request Customs Clearance Quote <ArrowRight className="w-5 h-5 ml-2" />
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

const CustomsClearance = () => {
  return (
    <LanguageProvider>
      <CustomsClearanceContent />
    </LanguageProvider>
  );
};

export default CustomsClearance;