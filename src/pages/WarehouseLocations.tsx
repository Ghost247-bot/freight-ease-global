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
  Phone, 
  Mail, 
  Clock, 
  Truck, 
  Package,
  ArrowLeft,
  Globe,
  Building2
} from 'lucide-react';

const WarehouseLocations = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const warehouses = [
    {
      id: 1,
      name: "North America Hub",
      location: "Chicago, IL, USA",
      address: "1234 Logistics Way, Chicago, IL 60601",
      phone: "+1 (312) 555-0123",
      email: "chicago@freightease.com",
      hours: "24/7",
      services: ["FCL", "LCL", "Cross-docking", "Value-added"],
      capacity: "50,000 sq ft",
      specializations: ["Automotive", "Electronics", "Pharmaceuticals"]
    },
    {
      id: 2,
      name: "Europe Distribution Center",
      location: "Rotterdam, Netherlands",
      address: "Havenstraat 567, 3000 AB Rotterdam",
      phone: "+31 10 555 0123",
      email: "rotterdam@freightease.com",
      hours: "24/7",
      services: ["FCL", "LCL", "Cold Storage", "Hazmat"],
      capacity: "75,000 sq ft",
      specializations: ["Food & Beverage", "Chemicals", "Textiles"]
    },
    {
      id: 3,
      name: "Asia Pacific Gateway",
      location: "Singapore",
      address: "15 Jurong Port Road, Singapore 619101",
      phone: "+65 6555 0123",
      email: "singapore@freightease.com",
      hours: "24/7",
      services: ["FCL", "LCL", "Bonded", "Transit"],
      capacity: "60,000 sq ft",
      specializations: ["Technology", "Fashion", "Machinery"]
    },
    {
      id: 4,
      name: "Latin America Hub",
      location: "São Paulo, Brazil",
      address: "Av. das Nações Unidas 15001, São Paulo",
      phone: "+55 11 5555 0123",
      email: "saopaulo@freightease.com",
      hours: "6:00 AM - 10:00 PM",
      services: ["FCL", "LCL", "Cross-docking"],
      capacity: "40,000 sq ft",
      specializations: ["Agriculture", "Mining", "Manufacturing"]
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Global Warehouse Network</h1>
              <p className="text-xl opacity-90 mb-8">
                Strategic locations worldwide providing comprehensive warehousing and distribution solutions
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Nearest Location
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                  <Globe className="w-4 h-4 mr-2" />
                  View Coverage Map
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Warehouse Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {warehouses.map((warehouse) => (
                <Card key={warehouse.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl text-ocean mb-2">{warehouse.name}</CardTitle>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{warehouse.location}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {warehouse.capacity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Address:</span>
                        <span className="text-muted-foreground">{warehouse.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Phone:</span>
                        <span className="text-muted-foreground">{warehouse.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Email:</span>
                        <span className="text-muted-foreground">{warehouse.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Hours:</span>
                        <span className="text-muted-foreground">{warehouse.hours}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Services</h4>
                      <div className="flex flex-wrap gap-2">
                        {warehouse.services.map((service, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Specializations</h4>
                      <div className="flex flex-wrap gap-2">
                        {warehouse.specializations.map((spec, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <Phone className="w-4 h-4 mr-2" />
                        Contact
                      </Button>
                      <Button size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <Package className="w-4 h-4 mr-2" />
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
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-ocean mb-6">Need a Custom Solution?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our global network can be customized to meet your specific requirements. 
                Contact us to discuss your warehousing and distribution needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  <Truck className="w-4 h-4 mr-2" />
                  Request Custom Solution
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/demo')}>
                  <Package className="w-4 h-4 mr-2" />
                  Schedule Consultation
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

export default WarehouseLocations;
