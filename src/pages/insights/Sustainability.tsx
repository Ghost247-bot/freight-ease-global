import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Leaf, 
  Recycle, 
  Target, 
  TrendingDown,
  ArrowRight,
  Globe,
  Award,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SustainabilityContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Sustainability",
      subtitle: "Building a greener future for global logistics",
      description: "We're committed to reducing our environmental impact and helping our customers achieve their sustainability goals. Through innovative solutions and responsible practices, we're working towards carbon-neutral logistics.",
      
      initiatives: [
        {
          icon: Leaf,
          title: "Carbon Neutral Operations",
          description: "Committed to achieving carbon neutrality across all operations by 2030.",
          features: ["Renewable energy", "Carbon offsetting", "Green facilities", "Electric vehicles"]
        },
        {
          icon: Recycle,
          title: "Circular Economy",
          description: "Promoting circular economy principles in logistics and packaging.",
          features: ["Packaging optimization", "Waste reduction", "Material recycling", "Reusable containers"]
        },
        {
          icon: TrendingDown,
          title: "Emission Reduction",
          description: "Actively reducing emissions through technology and optimization.",
          features: ["Route optimization", "Fuel efficiency", "Modal shift", "Digital documentation"]
        }
      ],
      
      goals: [
        { target: "2025", goal: "50% reduction in carbon emissions", progress: "35%" },
        { target: "2027", goal: "100% renewable energy in facilities", progress: "65%" },
        { target: "2030", goal: "Carbon neutral operations", progress: "25%" },
        { target: "2035", goal: "Net positive environmental impact", progress: "10%" }
      ],
      
      achievements: [
        "ISO 14001 Environmental Management certified",
        "30% reduction in emissions since 2020",
        "1M+ trees planted through offset programs",
        "Zero waste to landfill in 15 facilities",
        "100% sustainable packaging options available",
        "Green logistics partner certification"
      ],
      
      partnerships: [
        { name: "Clean Cargo Working Group", description: "Industry collaboration for sustainable shipping" },
        { name: "Global Logistics Emissions Council", description: "Setting industry emission standards" },
        { name: "Green Marine Certification", description: "Environmental certification for maritime transport" },
        { name: "Carbon Trust", description: "Carbon footprint verification and reduction" }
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
              <Badge className="bg-green-600 text-white">Sustainability</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
            </div>
          </div>
        </section>

        {/* Initiatives */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Sustainability Initiatives</h2>
              <p className="text-xl text-neutral">Comprehensive approach to environmental responsibility</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.initiatives.map((initiative, index) => (
                <Card key={index} className="hover:shadow-elegant transition-duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                      <initiative.icon className="w-7 h-7 text-green-600" />
                    </div>
                    <CardTitle className="text-ocean">{initiative.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-neutral">{initiative.description}</p>
                    <div className="space-y-2">
                      {initiative.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm text-neutral">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => navigate('/services')}>Learn More</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Goals & Progress */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Sustainability Goals</h2>
              <p className="text-xl text-neutral">Our commitment to environmental targets</p>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-6">
              {t.goals.map((goal, index) => (
                <Card key={index} className="border-0 shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-bold text-ocean text-lg">{goal.target}</div>
                        <div className="text-gray-900">{goal.goal}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{goal.progress}</div>
                        <div className="text-sm text-neutral">Complete</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-green-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: goal.progress }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Achievements</h2>
              <p className="text-xl text-neutral">Recognition for our environmental efforts</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {t.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                    <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-neutral font-medium">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partnerships */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Sustainability Partnerships</h2>
              <p className="text-xl text-neutral">Collaborating for greater environmental impact</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {t.partnerships.map((partnership, index) => (
                <Card key={index} className="border-0 shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Globe className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-ocean text-lg mb-2">{partnership.name}</h3>
                        <p className="text-neutral">{partnership.description}</p>
                      </div>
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
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Join Our Sustainability Journey</h2>
              <p className="text-xl text-neutral">
                Partner with us to make your supply chain more sustainable and environmentally responsible
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                  Green Logistics Solutions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  Download Sustainability Report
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

const Sustainability = () => {
  return (
    <LanguageProvider>
      <SustainabilityContent />
    </LanguageProvider>
  );
};

export default Sustainability;