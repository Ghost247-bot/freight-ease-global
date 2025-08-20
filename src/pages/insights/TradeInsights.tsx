import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Globe,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Ship,
  Plane,
  FileText,
  Shield,
  DollarSign,
  Clock,
  AlertTriangle,
  CheckCircle,
  Download,
  Calendar,
  Eye
} from "lucide-react";

const TradeInsightsContent = () => {
  const { language, setLanguage } = useLanguage();

  const tradeRoutes = [
    {
      route: "Asia - North America",
      volume: "42.8M TEU",
      change: "+8.5%",
      trend: "up",
      avgRate: "$2,850/TEU",
      transitTime: "14-18 days",
      status: "Strong demand"
    },
    {
      route: "Europe - Asia",
      volume: "28.3M TEU",
      change: "+5.2%",
      trend: "up",
      avgRate: "$1,950/TEU",
      transitTime: "28-35 days",
      status: "Steady growth"
    },
    {
      route: "North America - Europe",
      volume: "15.7M TEU",
      change: "-2.1%",
      trend: "down",
      avgRate: "$1,420/TEU",
      transitTime: "10-14 days",
      status: "Rate pressure"
    },
    {
      route: "Intra-Asia",
      volume: "67.2M TEU",
      change: "+12.3%",
      trend: "up",
      avgRate: "$385/TEU",
      transitTime: "3-7 days",
      status: "Regional growth"
    }
  ];

  const commodityTrends = [
    {
      commodity: "Electronics",
      volume: "15.2%",
      growth: "+18.7%",
      primaryRoutes: ["Asia-North America", "Asia-Europe"],
      peakSeason: "Q4",
      insights: "Strong e-commerce demand driving continued growth"
    },
    {
      commodity: "Automotive",
      volume: "12.8%",
      growth: "+5.4%",
      primaryRoutes: ["Europe-North America", "Asia-Europe"],
      peakSeason: "Q2-Q3",
      insights: "EV component shipments accelerating significantly"
    },
    {
      commodity: "Textiles",
      volume: "18.5%",
      growth: "+2.1%",
      primaryRoutes: ["Asia-North America", "Asia-Europe"],
      peakSeason: "Q1-Q2",
      insights: "Fast fashion driving shorter lead times"
    },
    {
      commodity: "Machinery",
      volume: "9.3%",
      growth: "+7.8%",
      primaryRoutes: ["Europe-Asia", "North America-Asia"],
      peakSeason: "Q3",
      insights: "Industrial automation equipment in high demand"
    }
  ];

  const regulatoryUpdates = [
    {
      region: "European Union",
      update: "Carbon Border Adjustment Mechanism (CBAM)",
      effectiveDate: "October 2023",
      impact: "High",
      description: "New carbon pricing on imports affecting steel, cement, and aluminum shipments.",
      status: "Active"
    },
    {
      region: "United States",
      update: "Uyghur Forced Labor Prevention Act",
      effectiveDate: "June 2022",
      impact: "High",
      description: "Enhanced screening for goods from Xinjiang region, causing shipment delays.",
      status: "Enforced"
    },
    {
      region: "Asia-Pacific",
      update: "RCEP Trade Agreement Expansion",
      effectiveDate: "January 2024",
      impact: "Medium",
      description: "Reduced tariffs and simplified customs procedures between member countries.",
      status: "Implemented"
    },
    {
      region: "Global",
      update: "IMO 2030 Emission Targets",
      effectiveDate: "January 2024",
      impact: "Medium",
      description: "Stricter emissions standards for shipping industry affecting fuel costs.",
      status: "In Effect"
    }
  ];

  const marketAlerts = [
    {
      type: "Port Congestion",
      location: "Los Angeles/Long Beach",
      severity: "Medium",
      impact: "3-5 day delays",
      description: "Increased cargo volumes causing terminal congestion",
      updated: "2 hours ago"
    },
    {
      type: "Weather Disruption",
      location: "Panama Canal",
      severity: "High",
      impact: "Reduced capacity",
      description: "Low water levels limiting vessel transits",
      updated: "4 hours ago"
    },
    {
      type: "Labor Strike",
      location: "Hamburg Port",
      severity: "High",
      impact: "Operations suspended",
      description: "Docker strike affecting container handling",
      updated: "6 hours ago"
    },
    {
      type: "Fuel Surcharge",
      location: "Global",
      severity: "Medium",
      impact: "Rate increases",
      description: "Rising bunker fuel prices affecting shipping costs",
      updated: "1 day ago"
    }
  ];

  const economicIndicators = [
    {
      indicator: "Global Trade Volume",
      current: "12.8B tons",
      change: "+4.2%",
      trend: "up",
      forecast: "Moderate growth expected"
    },
    {
      indicator: "Container Throughput",
      current: "842M TEU",
      change: "+6.1%",
      trend: "up",
      forecast: "Continued expansion"
    },
    {
      indicator: "Air Cargo Volume",
      current: "63.2M tons",
      change: "+8.7%",
      trend: "up",
      forecast: "Strong e-commerce driven growth"
    },
    {
      indicator: "Freight Rate Index",
      current: "2,245 points",
      change: "-12.3%",
      trend: "down",
      forecast: "Stabilization expected Q2"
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
              <Badge variant="secondary" className="mb-4">Global Trade Intelligence</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Trade Insights & Analytics
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Stay informed with real-time trade data, market analysis, regulatory updates, 
                and strategic insights to optimize your global shipping operations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Live Dashboard
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download Trade Report
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Economic Indicators */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Global Trade Indicators</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {economicIndicators.map((indicator, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm text-muted-foreground">{indicator.indicator}</h3>
                      {indicator.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div className="text-2xl font-bold mb-1">{indicator.current}</div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-sm font-medium ${
                        indicator.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {indicator.change}
                      </span>
                      <span className="text-sm text-muted-foreground">YoY</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{indicator.forecast}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Major Trade Routes */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Major Trade Routes Performance</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Real-time analysis of global shipping routes including volume, rates, and transit times.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {tradeRoutes.map((route, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{route.route}</CardTitle>
                      <div className="flex items-center gap-2">
                        {route.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500" />
                        )}
                        <span className={`text-sm font-semibold ${
                          route.trend === 'up' ? 'text-green-500' : 'text-red-500'
                        }`}>
                          {route.change}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <span className="text-sm font-semibold">Volume:</span>
                        <p className="text-lg font-bold text-primary">{route.volume}</p>
                      </div>
                      <div>
                        <span className="text-sm font-semibold">Avg Rate:</span>
                        <p className="text-lg font-bold text-primary">{route.avgRate}</p>
                      </div>
                      <div>
                        <span className="text-sm font-semibold">Transit Time:</span>
                        <p className="text-sm text-muted-foreground">{route.transitTime}</p>
                      </div>
                      <div>
                        <span className="text-sm font-semibold">Status:</span>
                        <Badge variant="outline" className="text-xs">{route.status}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Market Alerts */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Market Alerts & Disruptions</h2>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View All Alerts
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {marketAlerts.map((alert, index) => (
                <Card key={index} className={`border-l-4 ${
                  alert.severity === 'High' ? 'border-l-red-500' : 
                  alert.severity === 'Medium' ? 'border-l-yellow-500' : 'border-l-green-500'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`w-5 h-5 ${
                          alert.severity === 'High' ? 'text-red-500' : 
                          alert.severity === 'Medium' ? 'text-yellow-500' : 'text-green-500'
                        }`} />
                        <h3 className="font-semibold">{alert.type}</h3>
                      </div>
                      <Badge variant={alert.severity === 'High' ? 'destructive' : 'secondary'}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{alert.location}</p>
                    <p className="text-sm mb-2">{alert.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Impact: {alert.impact}</span>
                      <span>Updated: {alert.updated}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Commodity Trends */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Commodity Trade Trends</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Analysis of key commodity movements, seasonal patterns, and market dynamics.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {commodityTrends.map((commodity, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{commodity.commodity}</CardTitle>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{commodity.volume}</div>
                        <div className="text-sm text-muted-foreground">of global trade</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="font-semibold text-green-500">{commodity.growth}</span>
                      <span className="text-sm text-muted-foreground">YoY growth</span>
                    </div>
                    <div>
                      <span className="text-sm font-semibold">Primary Routes:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {commodity.primaryRoutes.map((route, routeIndex) => (
                          <Badge key={routeIndex} variant="outline" className="text-xs">
                            {route}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-semibold">Peak Season:</span>
                      <span className="text-sm text-muted-foreground ml-2">{commodity.peakSeason}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{commodity.insights}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Regulatory Updates */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Regulatory Updates</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Stay compliant with the latest trade regulations, policy changes, and documentation requirements.
              </p>
            </div>
            
            <div className="space-y-6">
              {regulatoryUpdates.map((update, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Globe className="w-5 h-5 text-primary" />
                          <h3 className="font-bold text-lg">{update.update}</h3>
                        </div>
                        <p className="text-muted-foreground">{update.region}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={update.impact === 'High' ? 'destructive' : 'secondary'} className="mb-2">
                          {update.impact} Impact
                        </Badge>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-500">{update.status}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-3">{update.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Effective: {update.effectiveDate}
                      </div>
                      <Button variant="ghost" size="sm">
                        <FileText className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Get Real-Time Trade Intelligence</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Access our comprehensive trade intelligence platform for real-time market data, 
              alerts, and strategic insights to optimize your global operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <BarChart3 className="w-4 h-4 mr-2" />
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Request Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const TradeInsights = () => {
  return (
    <LanguageProvider>
      <TradeInsightsContent />
    </LanguageProvider>
  );
};

export default TradeInsights;