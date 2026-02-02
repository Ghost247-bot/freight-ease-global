import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Package, 
  MapPin, 
  Clock,
  ArrowRight,
  Truck,
  Ship,
  Plane
} from 'lucide-react';

const TrackTraceContent = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Track & Trace",
      subtitle: "Real-time visibility of your shipments worldwide",
      description: "Track your shipments in real-time with our advanced tracking system. Get instant updates, estimated delivery times, and complete visibility throughout your supply chain.",
      
      trackingOptions: [
        {
          icon: Package,
          title: "Container Tracking",
          description: "Track ocean freight containers with real-time vessel positions",
          placeholder: "Enter container number (e.g., GESU1234567)"
        },
        {
          icon: Plane,
          title: "Air Waybill Tracking",
          description: "Track air cargo shipments with flight details and status",
          placeholder: "Enter AWB number (e.g., 180-12345678)"
        },
        {
          icon: Truck,
          title: "Ground Shipment",
          description: "Track truck deliveries with GPS location updates",
          placeholder: "Enter tracking number (e.g., FE123456789)"
        }
      ],
      
      features: [
        {
          icon: MapPin,
          title: "Real-time Location",
          description: "GPS tracking with live map updates"
        },
        {
          icon: Clock,
          title: "Delivery Estimates",
          description: "Accurate ETA predictions based on real data"
        },
        {
          icon: Package,
          title: "Status Updates",
          description: "Automatic notifications for key milestones"
        }
      ],
      
      recentShipments: [
        { id: "FE001234567", destination: "Los Angeles, USA", status: "In Transit", eta: "2 days" },
        { id: "FE001234568", destination: "Hamburg, Germany", status: "Customs Clearance", eta: "1 day" },
        { id: "FE001234569", destination: "Singapore", status: "Delivered", eta: "Completed" },
        { id: "FE001234570", destination: "Tokyo, Japan", status: "Loading", eta: "5 days" }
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
              <Badge className="bg-ocean text-white">Track & Trace</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
            </div>
          </div>
        </section>

        {/* Quick Track Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="border-0 shadow-elegant">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-ocean">Quick Track</CardTitle>
                  <p className="text-neutral">Enter your tracking number for instant results</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-3">
                    <Input 
                      placeholder="Enter tracking number, container ID, or AWB number"
                      className="flex-1 h-12"
                    />
                    <Button className="bg-ocean hover:bg-ocean/90 h-12 px-8">
                      <Search className="w-5 h-5 mr-2" />
                      Track
                    </Button>
                  </div>
                  
                  <div className="text-center text-sm text-neutral">
                    You can track containers, air waybills, and ground shipments
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tracking Options */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Tracking Options</h2>
              <p className="text-xl text-neutral">Multiple ways to track your shipments</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.trackingOptions.map((option, index) => (
                <Card key={index} className="hover:shadow-card transition-duration-300">
                  <CardHeader className="text-center">
                    <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <option.icon className="w-7 h-7 text-ocean" />
                    </div>
                    <CardTitle className="text-ocean">{option.title}</CardTitle>
                    <p className="text-neutral">{option.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder={option.placeholder} />
                    <Button variant="outline" className="w-full">
                      Track This Shipment
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Tracking Features</h2>
              <p className="text-xl text-neutral">Advanced visibility and notifications</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.features.map((feature, index) => (
                <Card key={index} className="text-center border-0 shadow-card">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <feature.icon className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-4">{feature.title}</h3>
                    <p className="text-neutral">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Shipments */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-ocean mb-4">Recent Shipments</h2>
                <p className="text-xl text-neutral">Sample tracking results</p>
              </div>
              
              <Card className="border-0 shadow-card">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-gray-200">
                        <tr>
                          <th className="text-left p-4 font-semibold text-gray-900">Tracking ID</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Destination</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                          <th className="text-left p-4 font-semibold text-gray-900">ETA</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {t.recentShipments.map((shipment, index) => (
                          <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="p-4 font-mono text-ocean">{shipment.id}</td>
                            <td className="p-4 text-gray-900">{shipment.destination}</td>
                            <td className="p-4">
                              <Badge 
                                className={`${
                                  shipment.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                  shipment.status === 'In Transit' ? 'bg-green-100 text-green-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}
                              >
                                {shipment.status}
                              </Badge>
                            </td>
                            <td className="p-4 text-gray-900">{shipment.eta}</td>
                            <td className="p-4">
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Need Help with Tracking?</h2>
              <p className="text-xl text-neutral">Our customer support team is available 24/7 to assist you</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Contact Support
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  Download Mobile App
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

const TrackTrace = () => {
  return (
    <LanguageProvider>
      <TrackTraceContent />
    </LanguageProvider>
  );
};

export default TrackTrace;