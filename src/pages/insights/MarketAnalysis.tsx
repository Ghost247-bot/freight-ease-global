import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Globe, 
  DollarSign,
  Package,
  Ship,
  Plane,
  Download,
  Calendar,
  Eye
} from "lucide-react";

const MarketAnalysisContent = () => {
  const { language, setLanguage } = useLanguage();

  const marketMetrics = [
    {
      title: "Global Freight Volume",
      value: "12.8B tons",
      change: "+5.3%",
      trend: "up",
      period: "YoY 2024"
    },
    {
      title: "Ocean Freight Rates",
      value: "$2,450/TEU",
      change: "-12.7%",
      trend: "down",
      period: "Q3 2024"
    },
    {
      title: "Air Cargo Rates",
      value: "$3.85/kg",
      change: "+8.2%",
      trend: "up",
      period: "Q3 2024"
    },
    {
      title: "E-commerce Growth",
      value: "23.4%",
      change: "+3.1%",
      trend: "up",
      period: "2024"
    }
  ];

  const reports = [
    {
      title: "Q3 2024 Global Logistics Market Report",
      description: "Comprehensive analysis of global shipping trends, capacity utilization, and rate forecasts.",
      date: "October 2024",
      type: "Quarterly Report",
      pages: 45,
      category: "Market Overview"
    },
    {
      title: "Asia-Pacific Trade Corridor Analysis",
      description: "Deep dive into APAC shipping routes, emerging markets, and infrastructure developments.",
      date: "September 2024",
      type: "Regional Analysis",
      pages: 32,
      category: "Regional"
    },
    {
      title: "E-commerce Logistics Impact Study",
      description: "How online retail growth is reshaping last-mile delivery and warehouse demand.",
      date: "August 2024",
      type: "Industry Study",
      pages: 28,
      category: "E-commerce"
    },
    {
      title: "Sustainability in Logistics 2024",
      description: "Environmental regulations, green shipping initiatives, and carbon reduction strategies.",
      date: "July 2024",
      type: "Sustainability Report",
      pages: 38,
      category: "Environment"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">Market Intelligence</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Market Analysis & Insights
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Stay ahead of market trends with our comprehensive analysis of global logistics, 
                shipping rates, capacity utilization, and industry forecasts.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download Latest Report
                </Button>
                <Button variant="outline" size="lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Briefing
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Market Metrics */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Key Market Indicators</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {marketMetrics.map((metric, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm text-muted-foreground">{metric.title}</h3>
                      {metric.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div className="text-2xl font-bold mb-1">{metric.value}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${
                        metric.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {metric.change}
                      </span>
                      <span className="text-sm text-muted-foreground">{metric.period}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Reports */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Analysis Reports</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Access our latest market research, trend analysis, and strategic insights 
                to make informed logistics decisions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {reports.map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{report.category}</Badge>
                      <span className="text-sm text-muted-foreground">{report.date}</span>
                    </div>
                    <CardTitle className="text-xl">{report.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{report.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{report.type}</span>
                        <span>{report.pages} pages</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Market Segments */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Market Segments Analysis</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Ship className="w-8 h-8 text-primary" />
                    <CardTitle>Ocean Freight</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Market Overview</h4>
                    <p className="text-sm text-muted-foreground">
                      Container shipping rates show stabilization after volatile period. 
                      New capacity additions expected to moderate pricing.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Key Trends</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Blank sailings reducing capacity</li>
                      <li>• Green fuel adoption accelerating</li>
                      <li>• Alliance restructuring continues</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Plane className="w-8 h-8 text-primary" />
                    <CardTitle>Air Cargo</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Market Overview</h4>
                    <p className="text-sm text-muted-foreground">
                      Strong demand for express services and e-commerce shipments 
                      driving rate increases across major trade lanes.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Key Trends</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• E-commerce growth sustaining demand</li>
                      <li>• Belly capacity recovery ongoing</li>
                      <li>• Digital transformation accelerating</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-primary" />
                    <CardTitle>Last Mile</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Market Overview</h4>
                    <p className="text-sm text-muted-foreground">
                      Rapid expansion in delivery networks and automation 
                      technologies to meet rising consumer expectations.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Key Trends</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Same-day delivery scaling up</li>
                      <li>• Autonomous vehicles testing</li>
                      <li>• Micro-fulfillment centers growing</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed with Market Intelligence</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Subscribe to our market analysis newsletter and get weekly insights, 
              trend reports, and strategic recommendations delivered to your inbox.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                Subscribe to Newsletter
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Request Custom Analysis
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const MarketAnalysis = () => {
  return (
    <LanguageProvider>
      <MarketAnalysisContent />
    </LanguageProvider>
  );
};

export default MarketAnalysis;