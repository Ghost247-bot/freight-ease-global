import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Heart, 
  Users,
  Globe,
  ArrowRight,
  Award,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';

const About = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make starts with our customers' success in mind. We build lasting partnerships through exceptional service."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for operational excellence in every shipment and interaction, maintaining the highest industry standards."
    },
    {
      icon: Users,
      title: "Team Spirit",
      description: "Our diverse global team works together to achieve common goals and deliver outstanding results for our customers."
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "We continuously innovate to improve logistics processes and provide cutting-edge solutions for our customers."
    }
  ];

  const achievements = [
    {
      icon: Globe,
      value: "130+",
      label: "Countries Served",
      description: "Global network coverage"
    },
    {
      icon: Users,
      value: "10,000+",
      label: "Happy Customers",
      description: "Trusted worldwide"
    },
    {
      icon: Shield,
      value: "99.8%",
      label: "On-time Delivery",
      description: "Reliable service"
    },
    {
      icon: Zap,
      value: "24/7",
      label: "Customer Support",
      description: "Always available"
    }
  ];

  const links = [
    {
      title: "Our Story",
      description: "Learn about our journey from startup to global logistics leader",
      route: "/company/our-story",
      icon: Target
    },
    {
      title: "Leadership Team",
      description: "Meet the experienced professionals leading FreightEase",
      route: "/company/leadership",
      icon: Users
    },
    {
      title: "Careers",
      description: "Join our team and help shape the future of logistics",
      route: "/company/careers",
      icon: Heart
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-ocean/5 via-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-ocean text-white mb-4">About FreightEase</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-ocean mb-6">
                Connecting Global Commerce
              </h1>
              <p className="text-xl text-neutral mb-8">
                Since 2010, we've been transforming global logistics with innovative solutions, 
                exceptional service, and unwavering commitment to our customers' success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/company/our-story')}>
                  Read Our Story
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/support/contact-us')}>
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              <Card className="border-0 shadow-elegant">
                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-ocean" />
                  </div>
                  <CardTitle className="text-2xl text-ocean">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg text-neutral leading-relaxed">
                    To simplify global trade by providing innovative, reliable, and sustainable logistics 
                    solutions that empower businesses to reach new markets and achieve their goals.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-elegant">
                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl text-ocean">Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg text-neutral leading-relaxed">
                    To be the world's most trusted logistics partner, enabling seamless global commerce 
                    through technology, expertise, and exceptional customer service.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Our Core Values</h2>
              <p className="text-xl text-neutral max-w-2xl mx-auto">
                The principles that guide our decisions and define our culture
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card key={index} className="text-center border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <IconComponent className="w-8 h-8 text-ocean" />
                      </div>
                      <h3 className="text-xl font-bold text-ocean mb-4">{value.title}</h3>
                      <p className="text-neutral leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Our Achievements</h2>
              <p className="text-xl text-neutral">Proven track record of excellence and growth</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-ocean to-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-ocean mb-2">{achievement.value}</div>
                    <div className="text-lg font-semibold text-navy mb-1">{achievement.label}</div>
                    <div className="text-sm text-neutral">{achievement.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ocean mb-4">Learn More About Us</h2>
              <p className="text-xl text-neutral">Explore different aspects of our company</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {links.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <Card key={index} className="hover:shadow-elegant transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-8 text-center" onClick={() => navigate(link.route)}>
                      <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-ocean group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-ocean mb-4 group-hover:text-ocean">{link.title}</h3>
                      <p className="text-neutral mb-6">{link.description}</p>
                      <Button variant="outline" className="group-hover:bg-ocean group-hover:text-white">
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

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-ocean to-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Partner with Us?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of companies who trust FreightEase with their global logistics needs. 
              Let's discuss how we can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                Contact Our Team
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                View Our Services
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;