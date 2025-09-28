import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Globe, Award, Target, Heart, Shield, Zap, MapPin, Clock, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const Careers = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const openPositions = [
    {
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'Singapore',
      type: 'Full-time',
      experience: '5+ years',
      description: 'Build scalable logistics platforms using modern technologies.'
    },
    {
      title: 'Global Sales Manager',
      department: 'Sales',
      location: 'London',
      type: 'Full-time',
      experience: '7+ years',
      description: 'Lead sales initiatives across European markets.'
    },
    {
      title: 'Supply Chain Analyst',
      department: 'Operations',
      location: 'New York',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Optimize supply chain operations and improve efficiency.'
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ years',
      description: 'Create intuitive user experiences for our digital platforms.'
    }
  ];

  const benefits = [
    {
      icon: Globe,
      title: 'Global Opportunities',
      description: 'Work with teams across 150+ countries'
    },
    {
      icon: Award,
      title: 'Career Growth',
      description: 'Clear progression paths and development programs'
    },
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health coverage and wellness programs'
    },
    {
      icon: DollarSign,
      title: 'Competitive Pay',
      description: 'Attractive compensation packages and bonuses'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'We encourage creative thinking and embrace new ideas'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Honest, transparent, and ethical in everything we do'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Teamwork and partnership drive our success'
    },
    {
      icon: Zap,
      title: 'Excellence',
      description: 'We strive for the highest quality in all our work'
    }
  ];

  return (
    <>
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <Users className="w-20 h-20 text-green-200" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Join Our Team</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Be part of a global team revolutionizing logistics and connecting the world 
                through innovative technology and exceptional service.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-green-600 hover:bg-white/90">
                  View Open Positions <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                  Learn About Culture
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Join FreightEase?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover what makes us an exceptional place to grow your career
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-green-600" />
                      </div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Values */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide our work and shape our culture
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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

        {/* Open Positions */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore opportunities to join our growing global team
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {openPositions.map((position, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <CardTitle className="text-xl">{position.title}</CardTitle>
                        <p className="text-green-600 font-semibold">{position.department}</p>
                      </div>
                      <Badge variant="secondary">{position.type}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {position.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {position.experience}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{position.description}</p>
                    <Button className="w-full" onClick={() => navigate('/support/contact-us')}>
                      Apply Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Application Process</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Simple steps to join our team
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  1
                </div>
                <h3 className="font-semibold mb-2">Apply</h3>
                <p className="text-sm text-gray-600">Submit your application and resume</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  2
                </div>
                <h3 className="font-semibold mb-2">Review</h3>
                <p className="text-sm text-gray-600">Our team reviews your application</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  3
                </div>
                <h3 className="font-semibold mb-2">Interview</h3>
                <p className="text-sm text-gray-600">Meet with our team members</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  4
                </div>
                <h3 className="font-semibold mb-2">Join</h3>
                <p className="text-sm text-gray-600">Welcome to the FreightEase family</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Join Our Mission?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Help us transform global logistics and build the future of international trade.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/support/contact-us')}>
                Apply Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/company/about-us')}>
                Learn More About Us
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Careers;