import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Truck, 
  Ship, 
  Plane, 
  Train,
  ArrowLeft,
  Globe,
  Search,
  Filter
} from 'lucide-react';

const CoverageMap = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const regions = [
    {
      id: 1,
      name: "North America",
      countries: ["USA", "Canada", "Mexico"],
      services: ["Ground Transport", "Air Cargo", "Ocean Freight", "Warehousing"],
      coverage: "98%",
      hubs: ["Chicago", "Los Angeles", "New York", "Toronto", "Mexico City"],
      transportModes: ["Truck", "Rail", "Air", "Ocean"]
    },
    {
      id: 2,
      name: "Europe",
      countries: ["Germany", "France", "UK", "Netherlands", "Italy", "Spain"],
      services: ["Ground Transport", "Air Cargo", "Ocean Freight", "Warehousing", "Customs"],
      coverage: "95%",
      hubs: ["Rotterdam", "Hamburg", "Antwerp", "London", "Paris"],
      transportModes: ["Truck", "Rail", "Air", "Ocean", "Barge"]
    },
    {
      id: 3,
      name: "Asia Pacific",
      countries: ["China", "Japan", "South Korea", "Singapore", "Thailand", "Vietnam"],
      services: ["Ground Transport", "Air Cargo", "Ocean Freight", "Warehousing", "Customs"],
      coverage: "92%",
      hubs: ["Shanghai", "Singapore", "Tokyo", "Bangkok", "Ho Chi Minh City"],
      transportModes: ["Truck", "Rail", "Air", "Ocean"]
    },
    {
      id: 4,
      name: "Latin America",
      countries: ["Brazil", "Argentina", "Chile", "Colombia", "Peru"],
      services: ["Ground Transport", "Air Cargo", "Ocean Freight", "Warehousing"],
      coverage: "85%",
      hubs: ["São Paulo", "Buenos Aires", "Santiago", "Bogotá", "Lima"],
      transportModes: ["Truck", "Rail", "Air", "Ocean"]
    },
    {
      id: 5,
      name: "Middle East & Africa",
      countries: ["UAE", "Saudi Arabia", "South Africa", "Egypt", "Nigeria"],
      services: ["Ground Transport", "Air Cargo", "Ocean Freight", "Warehousing"],
      coverage: "78%",
      hubs: ["Dubai", "Jeddah", "Johannesburg", "Cairo", "Lagos"],
      transportModes: ["Truck", "Rail", "Air", "Ocean"]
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Global Coverage Network</h1>
              <p className="text-xl opacity-90 mb-8">
                Comprehensive logistics coverage across 150+ countries with multi-modal transportation solutions
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/warehouse-locations')}>
                  <MapPin className="w-4 h-4 mr-2" />
                  View Locations
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                  <Search className="w-4 h-4 mr-2" />
                  Check Coverage
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Coverage Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Global Network Statistics</h2>
              <p className="text-lg text-muted-foreground">Our extensive coverage ensures your shipments reach anywhere in the world</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6 mb-16">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Globe className="w-12 h-12 text-ocean mx-auto mb-4" />
                  <div className="text-3xl font-bold text-ocean mb-2">150+</div>
                  <div className="text-muted-foreground">Countries Served</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <MapPin className="w-12 h-12 text-ocean mx-auto mb-4" />
                  <div className="text-3xl font-bold text-ocean mb-2">500+</div>
                  <div className="text-muted-foreground">Cities Covered</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Truck className="w-12 h-12 text-ocean mx-auto mb-4" />
                  <div className="text-3xl font-bold text-ocean mb-2">24/7</div>
                  <div className="text-muted-foreground">Service Availability</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Ship className="w-12 h-12 text-ocean mx-auto mb-4" />
                  <div className="text-3xl font-bold text-ocean mb-2">99.5%</div>
                  <div className="text-muted-foreground">On-Time Delivery</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Regional Coverage */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Regional Coverage Details</h2>
              <p className="text-lg text-muted-foreground">Detailed breakdown of our services and coverage by region</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {regions.map((region) => (
                <Card key={region.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl text-ocean mb-2">{region.name}</CardTitle>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Globe className="w-4 h-4" />
                          <span>{region.coverage} Coverage</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {region.countries.length} Countries
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Countries</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.countries.map((country, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {country}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Services</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.services.map((service, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Major Hubs</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.hubs.map((hub, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {hub}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Transport Modes</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.transportModes.map((mode, index) => {
                          const IconComponent = mode === "Truck" ? Truck : mode === "Ship" ? Ship : mode === "Plane" ? Plane : Train;
                          return (
                            <Badge key={index} variant="outline" className="text-xs flex items-center gap-1">
                              <IconComponent className="w-3 h-3" />
                              {mode}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <MapPin className="w-4 h-4 mr-2" />
                        Check Coverage
                      </Button>
                      <Button size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <Truck className="w-4 h-4 mr-2" />
                        Get Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-ocean mb-6">Need Coverage in a Specific Area?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our network is constantly expanding. Contact us to check coverage for your specific routes 
                or to discuss custom solutions for underserved areas.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  <Search className="w-4 h-4 mr-2" />
                  Check Route Coverage
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/demo')}>
                  <Globe className="w-4 h-4 mr-2" />
                  Schedule Network Review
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

export default CoverageMap;
