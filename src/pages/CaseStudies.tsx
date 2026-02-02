import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  ArrowRight, 
  TrendingUp, 
  DollarSign, 
  Clock,
  MapPin,
  Users
} from 'lucide-react';

const CaseStudies = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const caseStudies = [
    {
      id: 1,
      title: "Global Automotive Supply Chain Optimization",
      industry: "Automotive",
      company: "Global Motors Inc.",
      challenge: "Complex multi-tier supply chain with 500+ suppliers across 30 countries",
      solution: "Implemented end-to-end visibility platform with real-time tracking and predictive analytics",
      results: [
        "25% reduction in lead times",
        "30% improvement in on-time delivery",
        "$15M annual cost savings",
        "99.5% supply chain visibility"
      ],
      duration: "18 months",
      savings: "$15M annually"
    },
    {
      id: 2,
      title: "E-commerce Fulfillment Network Expansion",
      industry: "Retail & Fashion",
      company: "StyleHub",
      challenge: "Rapid growth requiring 3x fulfillment capacity across North America",
      solution: "Designed and implemented distributed fulfillment network with AI-powered inventory optimization",
      results: [
        "3x fulfillment capacity increase",
        "40% faster delivery times",
        "50% reduction in shipping costs",
        "99.9% order accuracy"
      ],
      duration: "12 months",
      savings: "$8M annually"
    },
    {
      id: 3,
      title: "Pharmaceutical Cold Chain Logistics",
      industry: "Healthcare",
      company: "MediCare Solutions",
      challenge: "Temperature-sensitive pharmaceutical distribution requiring 2-8°C maintenance",
      solution: "Specialized cold chain infrastructure with IoT monitoring and real-time alerts",
      results: [
        "100% temperature compliance",
        "Zero product losses",
        "60% faster regulatory approval",
        "24/7 monitoring capabilities"
      ],
      duration: "24 months",
      savings: "$12M annually"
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Success Stories</h1>
              <p className="text-xl opacity-90 mb-8">
                Real-world case studies showcasing how we've transformed logistics operations for leading companies
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                  <Users className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View All Studies
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8">
              {caseStudies.map((study) => (
                <Card key={study.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl text-ocean mb-2">{study.title}</CardTitle>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{study.company}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {study.industry}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Challenge</h4>
                      <p className="text-sm text-muted-foreground">{study.challenge}</p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Solution</h4>
                      <p className="text-sm text-muted-foreground">{study.solution}</p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Results</h4>
                      <ul className="space-y-2">
                        {study.results.map((result, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Clock className="w-5 h-5 text-ocean mx-auto mb-1" />
                        <div className="text-xs text-muted-foreground">Duration</div>
                        <div className="font-medium">{study.duration}</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <DollarSign className="w-5 h-5 text-green-600 mx-auto mb-1" />
                        <div className="text-xs text-muted-foreground">Annual Savings</div>
                        <div className="font-medium">{study.savings}</div>
                      </div>
                    </div>

                    <Button className="w-full bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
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
              <h2 className="text-3xl font-bold text-ocean mb-6">Ready to Transform Your Logistics?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how we can help optimize your supply chain and achieve similar results. 
                Our experts are ready to analyze your operations and propose tailored solutions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  <Users className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/solutions')}>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Explore Solutions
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

export default CaseStudies;
