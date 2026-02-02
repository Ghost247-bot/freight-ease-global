import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Award, Globe, Target, Heart, Shield, Zap, Linkedin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const Leadership = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const executives = [
    {
      name: 'Sarah Chen',
      role: 'Founder & Chief Executive Officer',
      bio: 'Visionary leader with 25+ years in logistics. Founded FreightEase in 1999 with a mission to democratize global trade.',
      experience: '25+ years',
      education: 'MBA, Harvard Business School',
      focus: 'Strategic Vision, Global Expansion',
      image: '/placeholder.svg'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Chief Technology Officer',
      bio: 'Technology innovator driving digital transformation. Led development of AI-powered logistics platforms.',
      experience: '20+ years',
      education: 'MS Computer Science, Stanford',
      focus: 'Digital Innovation, AI/ML',
      image: '/placeholder.svg'
    },
    {
      name: 'Emma Thompson',
      role: 'Chief Operations Officer',
      bio: 'Operations expert optimizing global supply chains. Ensures seamless service delivery across 150+ countries.',
      experience: '18+ years',
      education: 'MBA, INSEAD',
      focus: 'Operational Excellence, Process Optimization',
      image: '/placeholder.svg'
    },
    {
      name: 'David Kim',
      role: 'Chief Financial Officer',
      bio: 'Financial strategist managing global operations. Oversees financial planning and investor relations.',
      experience: '22+ years',
      education: 'CPA, MBA Finance',
      focus: 'Financial Strategy, Risk Management',
      image: '/placeholder.svg'
    }
  ];

  const boardMembers = [
    {
      name: 'Dr. James Wilson',
      role: 'Board Chairman',
      bio: 'Former CEO of Global Shipping Corp. Brings 30+ years of industry leadership and governance experience.',
      expertise: 'Corporate Governance, Industry Leadership'
    },
    {
      name: 'Lisa Chang',
      role: 'Independent Director',
      bio: 'Technology executive and angel investor. Advises on digital transformation and innovation strategy.',
      expertise: 'Technology Strategy, Innovation'
    },
    {
      name: 'Robert Martinez',
      role: 'Independent Director',
      bio: 'Sustainability expert and former UN advisor. Guides our environmental and social responsibility initiatives.',
      expertise: 'Sustainability, ESG'
    }
  ];

  const leadershipPrinciples = [
    {
      icon: Target,
      title: 'Visionary Thinking',
      description: 'We look beyond current challenges to anticipate future opportunities and industry trends.'
    },
    {
      icon: Heart,
      title: 'People First',
      description: 'Our team members are our greatest asset, and we invest in their growth and development.'
    },
    {
      icon: Shield,
      title: 'Integrity & Trust',
      description: 'We lead with honesty, transparency, and unwavering commitment to ethical business practices.'
    },
    {
      icon: Zap,
      title: 'Innovation & Agility',
      description: 'We embrace change, encourage creative thinking, and adapt quickly to market dynamics.'
    }
  ];

  return (
    <>
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <Users className="w-20 h-20 text-green-400" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Leadership Team</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Meet the visionary leaders and experienced executives driving FreightEase's 
                mission to transform global logistics.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Meet Our Team <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  Join Our Team
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Executive Team */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Executive Leadership</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our C-suite executives bring decades of combined experience in logistics, 
                technology, and global business operations.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {executives.map((executive, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-xl">{executive.name}</CardTitle>
                        <p className="text-green-600 font-semibold">{executive.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Linkedin className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-gray-600">{executive.bio}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Experience:</span>
                        <span className="font-semibold">{executive.experience}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Education:</span>
                        <span className="font-semibold">{executive.education}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Focus:</span>
                        <span className="font-semibold">{executive.focus}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Board of Directors */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Board of Directors</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Independent directors providing strategic guidance and governance oversight
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {boardMembers.map((member, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <p className="text-green-600 font-semibold mb-3">{member.role}</p>
                    <p className="text-gray-600 mb-4">{member.bio}</p>
                    <Badge variant="outline">{member.expertise}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Principles */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Leadership Principles</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The core values that guide our leadership approach and decision-making
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {leadershipPrinciples.map((principle, index) => {
                const IconComponent = principle.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-green-600" />
                      </div>
                      <h3 className="font-semibold mb-2">{principle.title}</h3>
                      <p className="text-sm text-gray-600">{principle.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Leadership Team</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              We're always looking for exceptional leaders to join our mission of 
              transforming global logistics and trade.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/company/careers')}>
                View Opportunities
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/support/contact-us')}>
                Contact Us
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Leadership;