import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, Users, Globe, Award, Target, Heart, Shield, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const OurStory = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const storyChapters = [
    {
      year: '1999',
      title: 'The Beginning',
      description: 'Founded in a small office in Singapore with just three employees and a vision to revolutionize logistics.',
      achievement: 'Company established'
    },
    {
      year: '2005',
      title: 'First Expansion',
      description: 'Opened our first international office in Hong Kong, marking the start of our global journey.',
      achievement: 'International presence'
    },
    {
      year: '2010',
      title: 'Technology Leap',
      description: 'Developed our first digital tracking platform, bringing real-time visibility to our customers.',
      achievement: 'Digital innovation'
    },
    {
      year: '2015',
      title: 'Global Network',
      description: 'Reached 50 countries and established partnerships with major shipping lines worldwide.',
      achievement: 'Global reach'
    },
    {
      year: '2020',
      title: 'Sustainability Mission',
      description: 'Launched our carbon-neutral initiative and committed to sustainable logistics practices.',
      achievement: 'Green commitment'
    },
    {
      year: '2024',
      title: 'AI Revolution',
      description: 'Integrated artificial intelligence across all operations, setting new industry standards.',
      achievement: 'Future ready'
    }
  ];

  const keyPeople = [
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      story: 'Started with a vision to make global trade accessible to businesses of all sizes.',
      year: '1999'
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO',
      story: 'Led our digital transformation and continues to drive technological innovation.',
      year: '2010'
    },
    {
      name: 'Emma Thompson',
      role: 'Head of Sustainability',
      story: 'Championed our environmental initiatives and green logistics programs.',
      year: '2018'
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
                <BookOpen className="w-20 h-20 text-green-200" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Our Story</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                From humble beginnings to global logistics leader - discover the journey that shaped 
                FreightEase into the company it is today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-green-600 hover:bg-white/90">
                  Read Our Story <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                  Watch Video
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">How It All Began</h2>
                <p className="text-lg text-gray-600 mb-6">
                  In 1999, Sarah Chen, a logistics professional with a passion for innovation, 
                  noticed that small businesses were struggling to access global markets due to 
                  complex logistics processes and high costs.
                </p>
                <p className="text-lg text-gray-600 mb-6">
                  With just $50,000 in savings and a small team of three, she founded FreightEase 
                  in a modest office in Singapore. The mission was simple: make global logistics 
                  accessible, affordable, and transparent for businesses of all sizes.
                </p>
                <p className="text-lg text-gray-600">
                  What started as a local freight forwarding service has grown into a global 
                  logistics powerhouse, serving over 10,000 customers across 150+ countries.
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-100 p-8 rounded-2xl">
                <Target className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-center mb-4">The Original Vision</h3>
                <p className="text-center text-gray-700">
                  "To democratize global trade by making world-class logistics solutions 
                  accessible to every business, regardless of size or location."
                </p>
                <p className="text-center text-sm text-gray-600 mt-4">- Sarah Chen, Founder</p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Timeline */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Journey Through Time</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Key milestones that shaped our company's evolution
              </p>
            </div>
            <div className="space-y-8">
              {storyChapters.map((chapter, index) => (
                <div key={index} className="flex items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {chapter.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-xl font-bold">{chapter.title}</h3>
                      <Badge variant="secondary">{chapter.achievement}</Badge>
                    </div>
                    <p className="text-gray-600">{chapter.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key People */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">The People Behind Our Success</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Meet the visionaries and leaders who shaped our company's destiny
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {keyPeople.map((person, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{person.name}</h3>
                    <p className="text-green-600 font-semibold mb-2">{person.role}</p>
                    <p className="text-gray-600 mb-4">{person.story}</p>
                    <Badge variant="outline">Since {person.year}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Culture */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Culture & Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that have guided us from day one
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Passion</h3>
                  <p className="text-sm text-gray-600">We love what we do and it shows in our work</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Trust</h3>
                  <p className="text-sm text-gray-600">Building lasting relationships through reliability</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Innovation</h3>
                  <p className="text-sm text-gray-600">Always pushing boundaries and embracing change</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Globe className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Global Mindset</h3>
                  <p className="text-sm text-gray-600">Thinking beyond borders and embracing diversity</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Be Part of Our Story</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join us in writing the next chapter of global logistics innovation and success.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/company/careers')}>
                Join Our Team
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/support/contact-us')}>
                Partner With Us
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default OurStory;