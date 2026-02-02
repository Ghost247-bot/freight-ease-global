import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Globe, DollarSign, Calendar, Download, Eye, BarChart3, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';

const TradeInsights = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const tradeLanes = [
    {
      route: 'Asia-Pacific → North America',
      volume: '$2.8T',
      growth: '+8.5%',
      trend: 'up',
      commodities: 'Electronics, Textiles, Machinery'
    },
    {
      route: 'Europe → Asia-Pacific',
      volume: '$1.9T',
      growth: '+6.2%',
      trend: 'up',
      commodities: 'Automotive, Chemicals, Pharmaceuticals'
    },
    {
      route: 'North America → Europe',
      volume: '$1.6T',
      growth: '+4.8%',
      trend: 'up',
      commodities: 'Aircraft, Software, Agricultural'
    },
    {
      route: 'Latin America → Asia',
      volume: '$0.9T',
      growth: '+12.3%',
      trend: 'up',
      commodities: 'Minerals, Agricultural, Energy'
    }
  ];

  const tradeAgreements = [
    {
      name: 'RCEP (Regional Comprehensive Economic Partnership)',
      countries: 15,
      impact: 'High',
      status: 'Active',
      description: 'Largest free trade agreement covering Asia-Pacific region'
    },
    {
      name: 'USMCA (United States-Mexico-Canada Agreement)',
      countries: 3,
      impact: 'High',
      status: 'Active',
      description: 'Modernized NAFTA agreement with digital trade provisions'
    },
    {
      name: 'EU-UK Trade and Cooperation Agreement',
      countries: 2,
      impact: 'Medium',
      status: 'Active',
      description: 'Post-Brexit trade relationship framework'
    }
  ];

  const emergingMarkets = [
    { name: 'Vietnam', growth: '7.2%', trade: '$545B', focus: 'Manufacturing' },
    { name: 'India', growth: '6.8%', trade: '$1.2T', focus: 'Services' },
    { name: 'Indonesia', growth: '5.1%', trade: '$478B', focus: 'Commodities' },
    { name: 'Mexico', growth: '4.9%', trade: '$1.1T', focus: 'Manufacturing' }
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
                <Globe className="w-20 h-20 text-green-200" />
              </div>
              <h1 className="text-5xl font-bold mb-6">Global Trade Insights</h1>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Comprehensive analysis of international trade patterns, emerging markets, 
                and trade agreement impacts on global supply chains.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-green-600 hover:bg-white/90">
                  Access Trade Data <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                  Download Report
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trade Lanes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Major Trade Lanes</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Analysis of key international trade routes and their performance
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {tradeLanes.map((lane, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="default">{lane.trend === 'up' ? 'Growing' : 'Declining'}</Badge>
                      <span className="text-sm text-gray-500">{lane.growth}</span>
                    </div>
                    <CardTitle className="text-xl">{lane.route}</CardTitle>
                    <p className="text-gray-600">Trade Volume: {lane.volume}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">
                        <strong>Key Commodities:</strong> {lane.commodities}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trade Agreements */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Trade Agreements Impact</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Analysis of major trade agreements and their effects on global commerce
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {tradeAgreements.map((agreement, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={agreement.impact === 'High' ? 'default' : 'secondary'}>
                        {agreement.impact} Impact
                      </Badge>
                      <Badge variant="outline">{agreement.status}</Badge>
                    </div>
                    <CardTitle className="text-lg">{agreement.name}</CardTitle>
                    <p className="text-sm text-gray-600">{agreement.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Countries:</span>
                      <span>{agreement.countries}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emerging Markets */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Emerging Markets</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                High-growth markets driving global trade expansion
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {emergingMarkets.map((market, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">{market.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Growth:</span>
                        <span className="font-semibold text-green-600">{market.growth}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Trade:</span>
                        <span className="font-semibold">{market.trade}</span>
                      </div>
                      <div className="text-center">
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {market.focus}
                        </span>
                      </div>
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
            <h2 className="text-3xl font-bold mb-4">Access Comprehensive Trade Intelligence</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get detailed trade analysis, market reports, and strategic insights 
              to navigate global trade opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-green-600 hover:bg-white/90" onClick={() => navigate('/insights/industry-reports')}>
                View Trade Reports
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" onClick={() => navigate('/support/contact-us')}>
                Request Custom Analysis
              </Button>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default TradeInsights;