import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Book, 
  Users, 
  Calendar,
  ArrowRight,
  Award,
  Heart,
  TrendingUp
} from 'lucide-react';

const OurStory = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Our Story",
      subtitle: "From startup to global logistics leader",
      description: "Founded in 2010 with a vision to simplify global trade, FreightEase has grown from a small team in Singapore to a worldwide logistics powerhouse serving thousands of customers across 130+ countries.",
      
      timeline: [
        {
          year: "2010",
          title: "The Beginning",
          description: "FreightEase founded in Singapore by three logistics professionals with a vision to digitize global trade.",
          achievement: "First 10 customers"
        },
        {
          year: "2012",
          title: "Regional Expansion",
          description: "Expanded operations to Malaysia, Thailand, and Indonesia, establishing our ASEAN presence.",
          achievement: "1,000+ shipments"
        },
        {
          year: "2015",
          title: "Digital Innovation",
          description: "Launched our first digital platform, revolutionizing how customers book and track shipments.",
          achievement: "100+ enterprise clients"
        },
        {
          year: "2018",
          title: "Global Reach",
          description: "Opened offices in Europe and Americas, becoming a truly global logistics provider.",
          achievement: "50 countries served"
        },
        {
          year: "2020",
          title: "Pandemic Response",
          description: "Adapted quickly to pandemic challenges, supporting essential supply chains worldwide.",
          achievement: "99.9% uptime maintained"
        },
        {
          year: "2025",
          title: "Industry Leader",
          description: "Recognized as a top-tier logistics provider serving 10,000+ customers globally.",
          achievement: "130+ countries, 50M+ TEU"
        }
      ],
      
      values: [
        {
          icon: Heart,
          title: "Customer First",
          description: "Every decision we make starts with our customers' success in mind."
        },
        {
          icon: Award,
          title: "Excellence",
          description: "We strive for operational excellence in every shipment and interaction."
        },
        {
          icon: Users,
          title: "Team Spirit",
          description: "Our diverse global team works together to achieve common goals."
        },
        {
          icon: TrendingUp,
          title: "Innovation",
          description: "We continuously innovate to improve logistics for our customers."
        }
      ],
      
      founders: [
        {
          name: "Sarah Lim",
          title: "CEO & Co-Founder",
          description: "20+ years in logistics, former VP at global shipping company",
          quote: "Our mission is to make global trade accessible to every business."
        },
        {
          name: "Michael Chen",
          title: "CTO & Co-Founder", 
          description: "Technology veteran, former lead engineer at major tech company",
          quote: "Technology should simplify logistics, not complicate it."
        },
        {
          name: "David Rodriguez",
          title: "COO & Co-Founder",
          description: "Operations expert with deep experience in supply chain management",
          quote: "Excellence in execution is what sets us apart."
        }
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
              <Badge className="bg-ocean text-white">Our Story</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Journey</h2>
              <p className="text-xl text-neutral">Key milestones in our growth story</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="space-y-12">
                {t.timeline.map((milestone, index) => (
                  <div key={index} className="relative">
                    {index < t.timeline.length - 1 && (
                      <div className="absolute left-8 top-20 w-0.5 h-24 bg-gray-300"></div>
                    )}
                    <div className="flex items-start space-x-8">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-ocean rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {milestone.year.slice(-2)}
                        </div>
                      </div>
                      <Card className="flex-grow border-0 shadow-card">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <div className="text-lg font-bold text-ocean mb-1">{milestone.year}</div>
                              <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {milestone.achievement}
                            </Badge>
                          </div>
                          <p className="text-neutral">{milestone.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Core Values</h2>
              <p className="text-xl text-neutral">The principles that guide everything we do</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.values.map((value, index) => (
                <Card key={index} className="text-center border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-4">{value.title}</h3>
                    <p className="text-neutral">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Founders */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Meet Our Founders</h2>
              <p className="text-xl text-neutral">The visionaries who started FreightEase</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.founders.map((founder, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="w-24 h-24 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                      <Users className="w-12 h-12 text-ocean" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-ocean">{founder.name}</h3>
                      <p className="text-secondary font-semibold">{founder.title}</p>
                      <p className="text-sm text-neutral mt-2">{founder.description}</p>
                    </div>
                    <blockquote className="text-neutral italic border-l-4 border-ocean pl-4 text-left">
                      "{founder.quote}"
                    </blockquote>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Join Our Story</h2>
              <p className="text-xl text-neutral">
                We're always looking for talented individuals to join our mission of transforming global logistics
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  View Career Opportunities
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  Learn About Our Culture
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

export default OurStory;