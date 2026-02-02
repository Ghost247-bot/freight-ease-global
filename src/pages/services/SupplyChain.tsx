import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Network, 
  BarChart3, 
  Settings, 
  Target,
  ArrowRight,
  TrendingUp,
  Zap,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SupplyChainContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Supply Chain Solutions",
      subtitle: "End-to-end supply chain optimization and management",
      description: "Transform your supply chain with our comprehensive solutions. From strategic planning to execution, we help businesses optimize costs, improve efficiency, and enhance visibility across their entire supply chain network.",
      
      solutions: [
        {
          icon: BarChart3,
          title: "Supply Chain Analytics",
          description: "Data-driven insights to optimize your supply chain performance and decision-making.",
          features: ["Performance dashboards", "Predictive analytics", "Cost optimization", "Risk assessment"]
        },
        {
          icon: Network,
          title: "Network Design",
          description: "Strategic design and optimization of your global supply chain network.",
          features: ["Network modeling", "Facility optimization", "Route planning", "Capacity analysis"]
        },
        {
          icon: Settings,
          title: "Process Optimization",
          description: "Streamline operations and eliminate inefficiencies across your supply chain.",
          features: ["Process mapping", "Automation solutions", "Workflow optimization", "Quality improvement"]
        }
      ],
      
      industries: [
        { name: "Manufacturing", description: "Complex multi-tier supply chains", icon: Settings },
        { name: "Retail", description: "Fast-moving consumer goods", icon: Target },
        { name: "Healthcare", description: "Critical and regulated products", icon: Globe },
        { name: "Technology", description: "High-value electronics", icon: Zap }
      ],
      
      benefits: [
        "15-30% cost reduction",
        "50% improvement in visibility",
        "25% faster delivery times",
        "90% reduction in stockouts",
        "Real-time supply chain monitoring",
        "End-to-end traceability"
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
              <Badge className="bg-ocean text-white">Supply Chain</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Optimize Supply Chain <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/booking')}>Schedule Consultation</Button>
                <Button size="lg" onClick={() => navigate('/support/contact-us')}>Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Supply Chain Solutions</h2>
              <p className="text-xl text-neutral">Comprehensive optimization for every aspect</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.solutions.map((solution, index) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center mb-4">
                      <solution.icon className="w-7 h-7 text-ocean" />
                    </div>
                    <CardTitle className="text-ocean">{solution.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{solution.description}</p>
                    <div className="space-y-2">
                      {solution.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-secondary" />
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services/supply-chain')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Industry Expertise</h2>
              <p className="text-xl text-neutral">Specialized solutions for different industries</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.industries.map((industry, index) => (
                <Card key={index} className="text-center hover:shadow-card transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                        <industry.icon className="w-6 h-6 text-ocean" />
                      </div>
                      <div>
                        <div className="font-semibold text-ocean text-lg">{industry.name}</div>
                        <div className="text-sm text-neutral">{industry.description}</div>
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
                <h2 className="text-4xl font-bold text-ocean mb-4">Proven Results</h2>
                <p className="text-xl text-neutral">Measurable improvements across key metrics</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {t.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-3 h-3 bg-ocean rounded-full"></div>
                    <span className="text-neutral font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-ocean/5 to-secondary/5 rounded-2xl p-8 text-center">
                <Network className="w-12 h-12 text-ocean mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-ocean mb-4">Ready to Transform Your Supply Chain?</h3>
                <p className="text-neutral mb-6">
                  Our supply chain experts will analyze your current operations and design a customized solution 
                  that delivers measurable improvements in cost, efficiency, and customer satisfaction.
                </p>
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Start Supply Chain Assessment <ArrowRight className="w-5 h-5 ml-2" />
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

const SupplyChain = () => {
  return (
    <LanguageProvider>
      <SupplyChainContent />
    </LanguageProvider>
  );
};

export default SupplyChain;