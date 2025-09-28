import { useLanguage } from "@/components/LanguageProvider";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  FileText, 
  Lightbulb, 
  TrendingUp,
  Globe,
  Leaf,
  ArrowRight,
  Calendar,
  Download,
  Eye,
  Users,
  Zap
} from "lucide-react";

const Insights = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const insightCategories = [
    {
      title: "Market Analysis",
      description: "Real-time market data, trends, and forecasts for global logistics and shipping rates.",
      icon: BarChart3,
      route: "/insights/market-analysis",
      features: ["Global freight volume", "Rate forecasting", "Capacity analysis", "Regional insights"],
      badge: "Live Data",
              color: "text-green-700"
    },
    {
      title: "Industry Reports",
      description: "Comprehensive research reports covering market trends, technology, and industry developments.",
      icon: FileText,
      route: "/insights/industry-reports",
      features: ["Annual reports", "Trend analysis", "Market sizing", "Competitive landscape"],
      badge: "60+ Reports",
      color: "text-green-500"
    },
    {
      title: "Innovation Hub",
      description: "Cutting-edge technologies and innovations shaping the future of logistics.",
      icon: Lightbulb,
      route: "/insights/innovation-hub",
      features: ["AI & automation", "IoT solutions", "Blockchain tracking", "R&D projects"],
      badge: "Latest Tech",
      color: "text-purple-500"
    },
    {
      title: "Supply Chain Trends",
      description: "Latest trends transforming global supply chains and logistics operations.",
      icon: TrendingUp,
      route: "/insights/supply-chain-trends",
      features: ["Digital transformation", "Sustainability", "Agility trends", "Regional analysis"],
      badge: "2025 Trends",
      color: "text-orange-500"
    },
    {
      title: "Trade Insights",
      description: "Global trade intelligence, regulatory updates, and market disruption analysis.",
      icon: Globe,
      route: "/insights/trade-insights",
      features: ["Trade routes", "Regulatory updates", "Market alerts", "Economic indicators"],
      badge: "Real-time",
      color: "text-indigo-500"
    },
    {
      title: "Sustainability",
      description: "Environmental initiatives, carbon reduction strategies, and green logistics solutions.",
      icon: Leaf,
      route: "/insights/sustainability",
      features: ["Carbon tracking", "Green initiatives", "ESG reporting", "Sustainable practices"],
      badge: "ESG Focus",
      color: "text-green-600"
    }
  ];

  const featuredContent = [
    {
      type: "Market Report",
      title: "Q4 2025 Global Logistics Outlook",
      description: "Comprehensive analysis of market conditions, rate trends, and capacity forecasts for the coming quarter.",
      date: "December 2024",
      readTime: "12 min read",
      category: "Market Analysis"
    },
    {
      type: "Trend Report",
      title: "AI Revolution in Supply Chain Management",
      description: "How artificial intelligence is transforming logistics operations and creating new opportunities.",
      date: "November 2024",
      readTime: "8 min read",
      category: "Innovation"
    },
    {
      type: "Industry Study",
      title: "Sustainable Logistics: The Path to Net Zero",
      description: "Strategies and technologies enabling the logistics industry's transition to carbon neutrality.",
      date: "November 2024",
      readTime: "15 min read",
      category: "Sustainability"
    }
  ];

  const stats = [
    {
      label: "Research Reports",
      value: "150+",
      description: "Industry studies and market analysis"
    },
    {
      label: "Data Points",
      value: "50M+",
      description: "Real-time logistics data tracked"
    },
    {
      label: "Global Markets",
      value: "80+",
      description: "Countries and regions covered"
    },
    {
      label: "Weekly Readers",
      value: "25K+",
      description: "Logistics professionals stay informed"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center hero-animated-group">
              <Badge variant="secondary" className="mb-4">Industry Intelligence</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Logistics Insights & Intelligence
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Stay ahead of the curve with comprehensive market analysis, industry reports, 
                and strategic insights that drive informed decision-making in global logistics.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download Latest Report
                </Button>
                <Button variant="outline" size="lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  Subscribe to Updates
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="font-semibold mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Insights Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Explore Our Insights</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive intelligence across all areas of logistics and supply chain management.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {insightCategories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow group cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <IconComponent className={`w-8 h-8 ${category.color}`} />
                        <Badge variant="secondary">{category.badge}</Badge>
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {category.title}
                      </CardTitle>
                      <p className="text-muted-foreground">{category.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {category.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground">
                            • {feature}
                          </li>
                        ))}
                      </ul>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        onClick={() => navigate(category.route)}
                      >
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Explore {category.title}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Content */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Insights</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Latest reports, analysis, and research from our industry experts.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {featuredContent.map((content, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{content.type}</Badge>
                      <span className="text-sm text-muted-foreground">{content.readTime}</span>
                    </div>
                    <CardTitle className="text-lg leading-tight">{content.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{content.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        <span>{content.category}</span> • <span>{content.date}</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Read
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter & Resources */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Newsletter Signup */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-8 h-8" />
                    <h3 className="text-2xl font-bold">Weekly Insights Newsletter</h3>
                  </div>
                  <p className="mb-6 opacity-90">
                    Get the latest market analysis, industry reports, and strategic insights 
                    delivered to your inbox every week.
                  </p>
                  <div className="space-y-4">
                    <div className="text-sm opacity-90">
                      <strong>What you'll get:</strong>
                    </div>
                    <ul className="text-sm opacity-90 space-y-1">
                      <li>• Weekly market updates and rate trends</li>
                      <li>• Exclusive industry research and reports</li>
                      <li>• Technology and innovation spotlights</li>
                      <li>• Regulatory updates and trade insights</li>
                    </ul>
                    <Button variant="secondary" size="lg" className="w-full">
                      Subscribe Now
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Additional Resources</h3>
                  <p className="text-muted-foreground mb-6">
                    Access our comprehensive library of logistics resources and tools.
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="w-6 h-6 text-primary" />
                      <h4 className="font-semibold">Research Library</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Access our complete collection of industry reports and market studies.
                    </p>
                    <Button variant="outline" size="sm">
                      <ArrowRight className="w-4 h-4 mr-1" />
                      Browse Library
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <BarChart3 className="w-6 h-6 text-primary" />
                      <h4 className="font-semibold">Market Data Dashboard</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Real-time logistics data, rates, and market indicators.
                    </p>
                    <Button variant="outline" size="sm">
                      <ArrowRight className="w-4 h-4 mr-1" />
                      View Dashboard
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="w-6 h-6 text-primary" />
                      <h4 className="font-semibold">Expert Consultation</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Schedule one-on-one sessions with our industry experts.
                    </p>
                    <Button variant="outline" size="sm">
                      <ArrowRight className="w-4 h-4 mr-1" />
                      Book Session
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Ahead with Industry Intelligence</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of logistics professionals who rely on our insights to make 
              strategic decisions and drive their business forward.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <Zap className="w-4 h-4 mr-2" />
                Get Premium Access
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Users className="w-4 h-4 mr-2" />
                Contact Our Experts
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Insights;