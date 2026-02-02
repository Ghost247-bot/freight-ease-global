import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Monitor, 
  Code, 
  Leaf,
  Shield,
  CreditCard,
  Users,
  ArrowRight,
  CheckCircle,
  Zap,
  BarChart3,
  Globe,
  Clock
} from 'lucide-react';

const Solutions = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const solutions = [
    {
      icon: Monitor,
      title: "Digital Platform",
      description: "Comprehensive digital logistics platform with real-time tracking, booking, and management capabilities.",
      features: ["Online booking system", "Real-time tracking", "Document management", "Analytics dashboard"],
      route: "/solutions/platform",
      badge: "Most Popular",
              color: "text-green-700"
    },
    {
      icon: Code,
      title: "API Integration",
      description: "Seamless integration with your existing systems through our robust API and development tools.",
      features: ["RESTful APIs", "SDK support", "Webhook notifications", "Developer documentation"],
      route: "/solutions/api",
      badge: "Developer Friendly",
      color: "text-green-500"
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Green logistics solutions to reduce your carbon footprint and meet ESG goals.",
      features: ["Carbon footprint tracking", "Green transport options", "ESG reporting", "Offset programs"],
      route: "/insights/sustainability",
      badge: "Eco-Friendly",
      color: "text-green-600"
    },
    {
      icon: Shield,
      title: "Insurance & Protection",
      description: "Comprehensive cargo insurance and risk management solutions for your shipments.",
      features: ["Cargo insurance", "Risk assessment", "Claims support", "Coverage options"],
      route: "/solutions/insurance",
      badge: "Protected",
      color: "text-red-500"
    },
    {
      icon: CreditCard,
      title: "Trade Finance",
      description: "Flexible financing solutions to support your international trade operations.",
      features: ["Letters of credit", "Trade financing", "Payment terms", "Credit facilities"],
      route: "/solutions/financing",
      badge: "Flexible",
      color: "text-purple-500"
    },
    {
      icon: Users,
      title: "Consulting Services",
      description: "Expert logistics consulting to optimize your supply chain and reduce costs.",
      features: ["Supply chain audit", "Process optimization", "Cost analysis", "Strategic planning"],
      route: "/solutions/consulting",
      badge: "Expert",
      color: "text-orange-500"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Increased Efficiency",
      description: "Streamline operations and reduce manual processes"
    },
    {
      icon: BarChart3,
      title: "Better Visibility",
      description: "Real-time insights into your supply chain performance"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Scale your operations across international markets"
    },
    {
      icon: Clock,
      title: "Time Savings",
      description: "Automate routine tasks and focus on growth"
    }
  ];

  const stats = [
    { value: "50%", label: "Faster Processing" },
    { value: "30%", label: "Cost Reduction" },
    { value: "99.9%", label: "System Uptime" },
    { value: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-ocean/5 via-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-ocean text-white mb-4">Solutions & Technology</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-ocean mb-6">
                Advanced Logistics Solutions
              </h1>
              <p className="text-xl text-neutral mb-8">
                Leverage cutting-edge technology and expert consulting to transform your logistics operations 
                and gain competitive advantage in the global marketplace.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/solutions/platform')}>
                  Try Our Platform
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/solutions/api')}>
                  Explore API
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Our Technology Solutions</h2>
              <p className="text-xl text-neutral max-w-3xl mx-auto">
                Comprehensive technology stack designed to digitize and optimize your logistics operations
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon;
                return (
                  <Card key={index} className="hover:shadow-elegant transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className={`w-7 h-7 ${solution.color}`} />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {solution.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl text-ocean">{solution.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-neutral">{solution.description}</p>
                      <div className="space-y-2">
                        {solution.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-secondary" />
                            <span className="text-sm text-neutral">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-ocean group-hover:text-white transition-colors duration-300"
                        onClick={() => navigate(solution.route)}
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ocean mb-4">Why Choose Our Solutions</h2>
              <p className="text-xl text-neutral">Transform your logistics with proven technology and expertise</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-lg font-semibold text-ocean mb-2">{benefit.title}</h3>
                    <p className="text-neutral text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-ocean to-primary rounded-3xl p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-8">Proven Results</h2>
              <div className="grid md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-white/90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-ocean mb-4">Ready to Transform Your Logistics?</h2>
            <p className="text-xl text-neutral mb-8 max-w-2xl mx-auto">
              Start your digital transformation journey with our comprehensive logistics solutions and expert support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                Schedule Demo
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/solutions/platform')}>
                Try Free Trial
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Solutions;