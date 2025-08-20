import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Building,
  ArrowRight,
  Mail,
  Phone,
  Linkedin
} from 'lucide-react';

const LeadershipContent = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Leadership Team",
      subtitle: "Meet the visionaries driving FreightEase forward",
      description: "Our leadership team brings together decades of experience in logistics, technology, and global business. United by a common vision to transform global trade, they guide FreightEase's mission worldwide.",
      
      executives: [
        {
          name: "Sarah Lim",
          title: "Chief Executive Officer",
          bio: "Sarah has over 20 years of experience in global logistics and supply chain management. She previously served as VP of Global Operations at a Fortune 500 shipping company before co-founding FreightEase.",
          achievements: ["Led $2B+ global operations", "Transformed supply chains for 100+ companies", "Named 'Logistics Leader of the Year' 2023"],
          location: "Singapore",
          email: "sarah.lim@freightease.com"
        },
        {
          name: "Michael Chen",
          title: "Chief Technology Officer",
          bio: "Michael is a technology visionary with 15+ years in software development and digital transformation. He leads FreightEase's technology strategy and product development initiatives.",
          achievements: ["Built platforms serving 10M+ users", "Led digital transformation at 3 logistics companies", "Holds 12 technology patents"],
          location: "San Francisco",
          email: "michael.chen@freightease.com"
        },
        {
          name: "David Rodriguez",
          title: "Chief Operating Officer",
          bio: "David brings extensive operational expertise from managing complex global supply chains. He oversees FreightEase's day-to-day operations and ensures service excellence.",
          achievements: ["Managed operations across 50+ countries", "Reduced operational costs by 30%", "Implemented ISO standards globally"],
          location: "Amsterdam",
          email: "david.rodriguez@freightease.com"
        },
        {
          name: "Emily Watson",
          title: "Chief Financial Officer", 
          bio: "Emily has 18 years of experience in finance and investment banking. She manages FreightEase's financial strategy and investor relations.",
          achievements: ["Closed $200M+ in funding rounds", "Former Goldman Sachs VP", "CPA and CFA certified"],
          location: "New York",
          email: "emily.watson@freightease.com"
        },
        {
          name: "James Thompson",
          title: "Chief Commercial Officer",
          bio: "James leads FreightEase's global sales and marketing efforts with 20+ years in B2B sales and business development in the logistics industry.",
          achievements: ["Generated $500M+ in revenue", "Expanded to 100+ new markets", "Built teams of 200+ professionals"],
          location: "London",
          email: "james.thompson@freightease.com"
        },
        {
          name: "Dr. Aisha Patel",
          title: "Chief People Officer",
          bio: "Dr. Patel oversees human resources, talent acquisition, and organizational development. She holds a PhD in Organizational Psychology.",
          achievements: ["Built teams across 40+ countries", "98% employee satisfaction rate", "Diversity & inclusion pioneer"],
          location: "Dubai",
          email: "aisha.patel@freightease.com"
        }
      ],
      
      advisors: [
        { name: "Robert Kim", title: "Former CEO, Global Shipping Corp", expertise: "Maritime Logistics" },
        { name: "Maria Santos", title: "Former VP, Tech Logistics Inc", expertise: "Digital Transformation" },
        { name: "John Anderson", title: "Former Partner, McKinsey & Co", expertise: "Strategy & Operations" }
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
              <Badge className="bg-ocean text-white">Leadership</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
            </div>
          </div>
        </section>

        {/* Executive Team */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Executive Team</h2>
              <p className="text-xl text-neutral">Leading FreightEase's global operations</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {t.executives.map((executive, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className="w-24 h-24 bg-ocean/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="w-12 h-12 text-ocean" />
                      </div>
                      <div className="flex-grow space-y-4">
                        <div>
                          <h3 className="text-2xl font-bold text-ocean">{executive.name}</h3>
                          <p className="text-secondary font-semibold">{executive.title}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <MapPin className="w-4 h-4 text-neutral" />
                            <span className="text-sm text-neutral">{executive.location}</span>
                          </div>
                        </div>
                        
                        <p className="text-neutral leading-relaxed">{executive.bio}</p>
                        
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900">Key Achievements:</h4>
                          {executive.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-ocean rounded-full mt-2"></div>
                              <span className="text-sm text-neutral">{achievement}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                          <Button variant="outline" size="sm">
                            <Mail className="w-4 h-4 mr-2" />
                            Contact
                          </Button>
                          <Button variant="outline" size="sm">
                            <Linkedin className="w-4 h-4 mr-2" />
                            LinkedIn
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Advisory Board */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Advisory Board</h2>
              <p className="text-xl text-neutral">Industry experts guiding our strategic direction</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {t.advisors.map((advisor, index) => (
                <Card key={index} className="text-center border-0 shadow-card">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Building className="w-10 h-10 text-ocean" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-2">{advisor.name}</h3>
                    <p className="text-secondary font-semibold mb-2">{advisor.title}</p>
                    <Badge variant="outline" className="text-xs">
                      {advisor.expertise}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Leadership */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Connect with Our Leadership</h2>
              <p className="text-xl text-neutral">
                Our leadership team is accessible and committed to building relationships with customers and partners
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Schedule Executive Meeting
                  <Calendar className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  Contact Leadership Team
                  <ArrowRight className="w-5 h-5 ml-2" />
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

const Leadership = () => {
  return (
    <LanguageProvider>
      <LeadershipContent />
    </LanguageProvider>
  );
};

export default Leadership;