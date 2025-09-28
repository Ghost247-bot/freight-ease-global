import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Globe, Award, Target, Heart, Shield, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const AboutUs = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do, ensuring exceptional service and support.'
    },
    {
      icon: Shield,
      title: 'Reliability',
      description: 'Trusted partner delivering consistent, dependable logistics solutions worldwide.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Continuously evolving with cutting-edge technology and creative solutions.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Connecting markets and businesses across continents with local expertise.'
    }
  ];

  const stats = [
    { number: '25+', label: 'Years Experience' },
    { number: '150+', label: 'Countries Served' },
    { number: '10,000+', label: 'Happy Customers' },
    { number: '99.8%', label: 'On-Time Delivery' }
  ];

  const milestones = [
    { year: '1999', title: 'Company Founded', description: 'Started as a small logistics provider in Asia' },
    { year: '2005', title: 'Global Expansion', description: 'Expanded operations to Europe and Americas' },
    { year: '2012', title: 'Digital Transformation', description: 'Launched first digital logistics platform' },
    { year: '2018', title: 'Sustainability Focus', description: 'Committed to carbon-neutral operations' },
    { year: '2024', title: 'AI Integration', description: 'Advanced AI-powered logistics solutions' }
  ];

  return (
    <>
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto hero-animated-group">
              <div className="flex justify-center mb-6">
                <Users className="w-20 h-20 text-green-400" />
              </div>
              <h1 className="text-5xl font-bold mb-6">About FreightEase</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Pioneering the future of global logistics with innovative solutions, 
                sustainable practices, and unwavering commitment to customer success.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Our Story <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  Meet Our Team
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-6">
                  To simplify global trade by providing innovative, sustainable, and reliable logistics solutions 
                  that connect businesses worldwide and drive economic growth.
                </p>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-lg text-gray-600">
                  To be the world's most trusted logistics partner, leading the industry in sustainability, 
                  technology innovation, and customer experience.
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-100 p-8 rounded-2xl">
                <Target className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-center mb-4">Core Purpose</h3>
                <p className="text-center text-gray-700">
                  Empowering global commerce through seamless logistics solutions that make the world smaller 
                  and business opportunities bigger.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Values */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide our decisions and shape our company culture
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-green-600" />
                      </div>
                      <h3 className="font-semibold mb-2">{value.title}</h3>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Stats */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">By The Numbers</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our impact and reach in numbers
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-green-600 mb-2">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Key milestones in our company's growth and evolution
              </p>
            </div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Success Story</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Partner with us to experience world-class logistics solutions and be part of our 
              mission to transform global trade.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/support/contact-us')}>
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/company/careers')}>
                Join Our Team
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default AboutUs;