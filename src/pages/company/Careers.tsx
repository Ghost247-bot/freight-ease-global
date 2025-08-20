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
  MapPin, 
  Users, 
  TrendingUp,
  ArrowRight,
  Building,
  Globe,
  Heart
} from 'lucide-react';

const CareersContent = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Careers at FreightEase",
      subtitle: "Join our mission to transform global logistics",
      description: "Be part of a dynamic team that's revolutionizing how the world moves goods. We offer exciting opportunities, competitive benefits, and the chance to make a real impact on global trade.",
      
      openPositions: [
        {
          title: "Senior Software Engineer",
          location: "Singapore / Remote",
          department: "Engineering",
          type: "Full-time",
          description: "Build scalable logistics platforms used by thousands of customers worldwide."
        },
        {
          title: "Logistics Operations Manager",
          location: "Amsterdam",
          department: "Operations",
          type: "Full-time", 
          description: "Lead operational excellence across European logistics networks."
        },
        {
          title: "Sales Director - Americas",
          location: "New York",
          department: "Sales",
          type: "Full-time",
          description: "Drive revenue growth and expand our customer base across North America."
        },
        {
          title: "Product Manager - Digital Platform",
          location: "San Francisco",
          department: "Product",
          type: "Full-time",
          description: "Shape the future of logistics technology and user experience."
        },
        {
          title: "Customer Success Manager",
          location: "Dubai / Remote",
          department: "Customer Success",
          type: "Full-time",
          description: "Ensure customer satisfaction and drive adoption of our solutions."
        },
        {
          title: "Data Scientist",
          location: "Tokyo / Remote",
          department: "Analytics",
          type: "Full-time",
          description: "Leverage data to optimize logistics operations and drive insights."
        }
      ],
      
      benefits: [
        {
          icon: Globe,
          title: "Global Opportunities",
          description: "Work across 40+ countries with international teams and projects."
        },
        {
          icon: TrendingUp,
          title: "Career Growth",
          description: "Fast-track career development with mentorship and learning programs."
        },
        {
          icon: Heart,
          title: "Work-Life Balance",
          description: "Flexible working arrangements and comprehensive wellness programs."
        },
        {
          icon: Users,
          title: "Inclusive Culture",
          description: "Diverse, collaborative environment where everyone's voice matters."
        }
      ],
      
      departments: [
        { name: "Engineering", openings: 15, description: "Building next-gen logistics tech" },
        { name: "Operations", openings: 12, description: "Managing global logistics networks" },
        { name: "Sales & Marketing", openings: 8, description: "Growing our global customer base" },
        { name: "Product", openings: 6, description: "Defining the future of logistics" },
        { name: "Customer Success", openings: 10, description: "Ensuring customer satisfaction" },
        { name: "Finance & Legal", openings: 4, description: "Supporting business operations" }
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
              <Badge className="bg-ocean text-white">Careers</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
              
              <div className="flex gap-3 max-w-lg mx-auto pt-6">
                <Input placeholder="Search jobs..." className="flex-1" />
                <Button className="bg-ocean hover:bg-ocean/90">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Open Positions</h2>
              <p className="text-xl text-neutral">Find your next career opportunity</p>
            </div>
            
            <div className="grid gap-6">
              {t.openPositions.map((position, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center space-x-4 mb-4">
                          <h3 className="text-2xl font-bold text-ocean">{position.title}</h3>
                          <Badge variant="outline">{position.type}</Badge>
                          <Badge className="bg-secondary text-white">{position.department}</Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 mb-4 text-neutral">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{position.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Building className="w-4 h-4" />
                            <span>{position.department}</span>
                          </div>
                        </div>
                        
                        <p className="text-neutral mb-6">{position.description}</p>
                      </div>
                      
                      <div className="ml-8">
                        <Button className="bg-ocean hover:bg-ocean/90">
                          Apply Now
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Why Work at FreightEase?</h2>
              <p className="text-xl text-neutral">Benefits and culture that support your success</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.benefits.map((benefit, index) => (
                <Card key={index} className="text-center border-0 shadow-card">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <benefit.icon className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-4">{benefit.title}</h3>
                    <p className="text-neutral">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Teams & Departments</h2>
              <p className="text-xl text-neutral">Explore opportunities across different functions</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.departments.map((dept, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Building className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-2">{dept.name}</h3>
                    <p className="text-neutral mb-4">{dept.description}</p>
                    <div className="text-3xl font-bold text-secondary mb-2">{dept.openings}</div>
                    <div className="text-sm text-neutral mb-4">Open Positions</div>
                    <Button variant="outline" className="w-full">
                      View Jobs
                    </Button>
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
              <h2 className="text-4xl font-bold text-ocean">Ready to Join Our Team?</h2>
              <p className="text-xl text-neutral">
                Don't see the perfect role? Send us your resume and we'll keep you in mind for future opportunities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                  Submit General Application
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

const Careers = () => {
  return (
    <LanguageProvider>
      <CareersContent />
    </LanguageProvider>
  );
};

export default Careers;