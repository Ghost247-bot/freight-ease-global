import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, BarChart3, Globe, DollarSign, Calendar, Download, Eye, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const MarketAnalysis = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const reports = [
    {
      title: 'Global Trade Outlook 2024',
      description: 'Comprehensive analysis of international trade patterns and predictions',
      category: 'Trade Analysis',
      date: 'Jan 2024',
      pages: 45,
      downloads: 1247,
      price: 'Free'
    },
    {
      title: 'Supply Chain Disruption Report',
      description: 'Impact analysis of recent global supply chain challenges',
      category: 'Supply Chain',
      date: 'Dec 2023',
      pages: 32,
      downloads: 892,
      price: 'Premium'
    },
    {
      title: 'Emerging Markets Analysis',
      description: 'Growth opportunities in developing economies',
      category: 'Market Research',
      date: 'Nov 2023',
      pages: 38,
      downloads: 1567,
      price: 'Free'
    }
  ];

  const trends = [
    { name: 'Digital Transformation', growth: '+23%', trend: 'up' },
    { name: 'Sustainability Focus', growth: '+18%', trend: 'up' },
    { name: 'Regional Trade Blocs', growth: '+15%', trend: 'up' },
    { name: 'Supply Chain Resilience', growth: '+31%', trend: 'up' }
  ];

  const regions = [
    { name: 'Asia-Pacific', growth: '5.2%', trade: '$12.8T' },
    { name: 'Europe', growth: '2.1%', trade: '$8.9T' },
    { name: 'North America', growth: '3.8%', trade: '$7.2T' },
    { name: 'Latin America', growth: '4.5%', trade: '$3.1T' }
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
                <BarChart3 className="w-20 h-20 text-green-400" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Market Analysis & Insights</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Data-driven insights into global trade patterns, market trends, and supply chain dynamics 
                to inform your strategic decisions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Access Reports <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  Subscribe to Updates
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Trends */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Key Market Trends</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Stay ahead with insights into emerging market dynamics
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trends.map((trend, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">{trend.name}</h3>
                    <div className="text-2xl font-bold text-green-600">{trend.growth}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Analysis */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Regional Trade Analysis</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive breakdown of trade performance by region
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regions.map((region, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {region.name}
                      <Globe className="w-5 h-5 text-gray-400" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Growth Rate:</span>
                        <span className="font-semibold text-green-600">{region.growth}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Trade Volume:</span>
                        <span className="font-semibold">{region.trade}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Reports */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Market Reports</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Latest insights and analysis from our research team
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {reports.map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={report.price === 'Free' ? 'default' : 'secondary'}>
                        {report.price}
                      </Badge>
                      <span className="text-sm text-gray-500">{report.date}</span>
                    </div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-600">{report.pages} pages</span>
                      <span className="text-sm text-gray-600">{report.downloads} downloads</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <Button size="sm" className="flex-1">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed with Market Insights</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get access to exclusive market analysis, trend reports, and strategic insights 
              to drive your business decisions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700" onClick={() => navigate('/insights/industry-reports')}>
                View All Reports
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900" onClick={() => navigate('/newsletter/subscribe')}>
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

export default MarketAnalysis;