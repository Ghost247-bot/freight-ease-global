import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { QuoteModal } from '@/components/QuoteModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  Target,
  Award,
  Heart,
  Globe,
  ArrowRight,
  Building,
  Calendar,
  MapPin
} from 'lucide-react';

const AboutUsContent = () => {
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  // Get page content from centralized translations
  const pageContent = t('pages.aboutUs') as any;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white">About Us</Badge>
              <h1 className="text-5xl font-bold text-ocean">{pageContent.title}</h1>
              <p className="text-xl text-neutral">{pageContent.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{pageContent.description}</p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="border-0 shadow-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-ocean/10 rounded-xl flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-ocean" />
                  </div>
                  <CardTitle className="text-2xl text-ocean">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral text-lg leading-relaxed">{pageContent.mission}</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl text-ocean">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral text-lg leading-relaxed">{pageContent.vision}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Values</h2>
              <p className="text-xl text-neutral">The principles that guide everything we do</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pageContent.values.map((value: any, index: number) => (
                <Card key={index} className="text-center border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      {index === 0 && <Heart className="w-8 h-8 text-ocean" />}
                      {index === 1 && <Award className="w-8 h-8 text-ocean" />}
                      {index === 2 && <Users className="w-8 h-8 text-ocean" />}
                      {index === 3 && <Globe className="w-8 h-8 text-ocean" />}
                    </div>
                    <h3 className="text-xl font-bold text-ocean mb-4">{value.title}</h3>
                    <p className="text-neutral">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">FreightEase by the Numbers</h2>
              <p className="text-xl text-neutral">Our growth reflects the trust of our customers</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pageContent.stats.map((stat: any, index: number) => (
                <div key={index} className="text-center space-y-4">
                  <div className="text-5xl font-bold text-ocean">{stat.number}</div>
                  <div className="text-xl font-semibold text-gray-900">{stat.label}</div>
                  <div className="text-neutral">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">Our Journey</h2>
              <p className="text-xl text-neutral">Key milestones in our growth story</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {pageContent.milestones.map((milestone: any, index: number) => (
                  <div key={index} className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-ocean rounded-full flex items-center justify-center text-white font-bold">
                        {milestone.year}
                      </div>
                    </div>
                    <div className="flex-grow pt-3">
                      <div className="bg-white rounded-lg p-6 shadow-card">
                        <p className="text-neutral font-medium">{milestone.event}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Ready to Work with Us?</h2>
              <p className="text-xl text-neutral">Join thousands of companies that trust FreightEase for their logistics needs</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <QuoteModal 
                  trigger={
                    <Button size="lg" className="bg-ocean hover:bg-ocean/90">
                      {t('common.getStarted')} Today
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                  title="Get Started with FreightEase"
                />
                <Button size="lg" variant="outline" onClick={() => navigate('/support/contact-us')}>
                  {t('common.contactUs')}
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

const AboutUs = () => {
  return (
    <AboutUsContent />
  );
};

export default AboutUs;