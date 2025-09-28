import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Ship, Globe, Clock, Shield, TrendingUp, MapPin, Phone, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const OceanFreight = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { language, setLanguage } = useLanguage();

  const features = [
    'Global port coverage',
    'FCL and LCL options',
    'Real-time tracking',
    'Customs clearance support',
    'Insurance coverage',
    'Flexible scheduling'
  ];

  const services = [
    {
      title: 'Full Container Load (FCL)',
      description: 'Dedicated containers for large shipments',
      price: 'From $1,200',
      transit: '15-30 days'
    },
    {
      title: 'Less than Container Load (LCL)',
      description: 'Shared containers for smaller shipments',
      price: 'From $300',
      transit: '20-35 days'
    },
    {
      title: 'Bulk Cargo',
      description: 'Specialized handling for bulk materials',
      price: 'Custom quote',
      transit: '25-40 days'
    }
  ];

  const routes = [
    { name: 'Asia-Pacific', ports: 45, coverage: '98%' },
    { name: 'Europe', ports: 38, coverage: '95%' },
    { name: 'Americas', ports: 32, coverage: '92%' },
    { name: 'Africa', ports: 28, coverage: '88%' }
  ];

  return (
    <>
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto hero-animated-group">
              <div className="flex justify-center mb-6">
                <Ship className="w-20 h-20 text-green-200" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Ocean Freight Solutions</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Reliable ocean freight services connecting global markets with cost-effective, 
                sustainable shipping solutions across all major trade routes.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-green-600 hover:bg-white/90">
                  Get Ocean Freight Quote <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/coverage-map')}>
                  View Global Routes
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Ocean Freight?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive ocean freight solutions with global reach and local expertise
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Ocean Freight Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Flexible container options to meet your shipping needs
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {service.title}
                      <Badge variant="secondary">{service.transit}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="text-2xl font-bold text-green-600 mb-4">{service.price}</div>
                    <Button className="w-full" onClick={() => navigate('/support/contact-us')}>
                      Get Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Global Coverage */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Global Port Coverage</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Extensive network covering major trade routes worldwide
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {routes.map((route, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">{route.name}</h3>
                    <div className="text-sm text-gray-600">
                      <div>{route.ports} ports</div>
                      <div>{route.coverage} coverage</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Ship by Ocean?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get competitive ocean freight quotes and start your global shipping journey today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/support/contact-us')}>
                Get Quote
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/support/track-trace')}>
                Track Shipment
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default OceanFreight;