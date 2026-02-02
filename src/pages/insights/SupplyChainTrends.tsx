import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Network, Globe, Clock, Download, Eye, Share2, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const SupplyChainTrends = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const trends = [
    {
      title: 'Digital Transformation',
      description: 'AI and IoT integration in supply chain operations',
      impact: 'High',
      timeline: '2024-2025',
      adoption: '78%'
    },
    {
      title: 'Sustainability Focus',
      description: 'Green logistics and carbon footprint reduction',
      impact: 'High',
      timeline: '2024-2026',
      adoption: '65%'
    },
    {
      title: 'Resilience Building',
      description: 'Risk mitigation and supply chain diversification',
      impact: 'Critical',
      timeline: '2024-2025',
      adoption: '82%'
    },
    {
      title: 'Last-Mile Innovation',
      description: 'Drone delivery and autonomous vehicles',
      impact: 'Medium',
      timeline: '2025-2027',
      adoption: '45%'
    }
  ];

  const technologies = [
    { name: 'Blockchain', adoption: '34%', growth: '+18%' },
    { name: 'AI/ML', adoption: '67%', growth: '+25%' },
    { name: 'IoT Sensors', adoption: '52%', growth: '+22%' },
    { name: 'Robotics', adoption: '41%', growth: '+19%' },
    { name: 'Cloud Platforms', adoption: '89%', growth: '+12%' },
    { name: '5G Networks', adoption: '28%', growth: '+31%' }
  ];

  const challenges = [
    { name: 'Supply Chain Disruptions', severity: 'High', frequency: 'Increasing' },
    { name: 'Cost Pressures', severity: 'Medium', frequency: 'Stable' },
    { name: 'Talent Shortage', severity: 'High', frequency: 'Increasing' },
    { name: 'Regulatory Changes', severity: 'Medium', frequency: 'Variable' }
  ];

  return (
    <>
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <Network className="w-20 h-20 text-green-200" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Supply Chain Trends 2024</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Stay ahead of the curve with insights into emerging supply chain technologies, 
                strategies, and industry transformations shaping the future of logistics.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-green-600 hover:bg-white/90">
                  Download Report <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                  Watch Webinar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Trends */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Key Supply Chain Trends</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Transformative trends reshaping global supply chains
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {trends.map((trend, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={trend.impact === 'Critical' ? 'destructive' : trend.impact === 'High' ? 'default' : 'secondary'}>
                        {trend.impact} Impact
                      </Badge>
                      <span className="text-sm text-gray-500">{trend.timeline}</span>
                    </div>
                    <CardTitle className="text-xl">{trend.title}</CardTitle>
                    <p className="text-gray-600">{trend.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Adoption Rate:</span>
                      <span className="text-lg font-bold text-green-600">{trend.adoption}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Adoption */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Technology Adoption Trends</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Current and projected adoption rates of key technologies
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technologies.map((tech, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">{tech.name}</h3>
                      <BarChart3 className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption:</span>
                        <span className="font-semibold">{tech.adoption}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Growth:</span>
                        <span className="font-semibold text-green-600">{tech.growth}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Current Challenges</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Major challenges facing supply chain professionals today
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {challenges.map((challenge, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{challenge.name}</h3>
                      <Badge variant={challenge.severity === 'High' ? 'destructive' : 'secondary'}>
                        {challenge.severity}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Frequency:</span>
                      <span>{challenge.frequency}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated on Supply Chain Trends</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get exclusive insights, trend reports, and strategic recommendations 
              to optimize your supply chain operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/insights/industry-reports')}>
                Access Reports
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/newsletter/subscribe')}>
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default SupplyChainTrends;