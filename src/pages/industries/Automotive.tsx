import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { QuoteModal } from '@/components/QuoteModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Car, 
  Wrench, 
  Factory, 
  Truck,
  ArrowRight,
  Shield,
  Clock,
  Globe
} from 'lucide-react';

const AutomotiveContent = () => {
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  // Get page content from centralized translations
  const pageContent = t('pages.automotive') as any;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white">Automotive</Badge>
              <h1 className="text-5xl font-bold text-ocean">{pageContent.title}</h1>
              <p className="text-xl text-neutral">{pageContent.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{pageContent.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                      {t('common.getQuote')} <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Automotive Logistics"
                  title="Get Automotive Logistics Quote"
                />
                <Button size="lg" variant="outline" onClick={() => navigate('/case-studies/automotive')}>View Case Studies</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Automotive Logistics Services</h2>
              <p className="text-xl text-neutral">Comprehensive solutions for the automotive value chain</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {pageContent.services.map((service: any, index: number) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mb-4">
                      {index === 0 && <Factory className="w-7 h-7 text-ocean" />}
                      {index === 1 && <Wrench className="w-7 h-7 text-ocean" />}
                      {index === 2 && <Car className="w-7 h-7 text-ocean" />}
                    </div>
                    <CardTitle className="text-ocean">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => {
                      const serviceName = service.title.toLowerCase().replace(/ /g, '-');
                      navigate(`/industries/automotive/${serviceName}`);
                    }}>{t('common.learnMore')}</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Automotive Network</h2>
              <p className="text-xl text-neutral">Serving the entire automotive ecosystem</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pageContent.clients.map((client: any, index: number) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-3xl font-bold text-ocean">{client.count}</div>
                      <div className="font-semibold text-gray-900">{client.type}</div>
                      <div className="text-sm text-neutral">{client.description}</div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Specialized Capabilities</h2>
                <p className="text-xl text-neutral">Advanced logistics for automotive requirements</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {pageContent.capabilities.map((capability: string, index: number) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{capability}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-green-50 rounded-2xl p-8 text-center">
                <Car className="w-12 h-12 text-ocean mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-ocean mb-4">Automotive Industry Expertise</h3>
                <p className="text-neutral mb-6">
                  With over 15 years of experience in automotive logistics, we understand the unique challenges 
                  of just-in-time manufacturing, quality requirements, and complex supply chains. Our solutions 
                  are designed specifically for automotive industry needs.
                </p>
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                      {t('common.requestQuote')} <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  serviceType="Automotive Logistics" 
                  title="Request Automotive Logistics Quote"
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

const Automotive = () => {
  return (
    <AutomotiveContent />
  );
};

export default Automotive;