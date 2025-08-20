import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity,
  Globe,
  Zap,
  Shield,
  Leaf,
  Truck,
  Package,
  Users,
  ArrowRight,
  Calendar,
  BarChart3,
  Download
} from "lucide-react";

const SupplyChainTrendsContent = () => {
  const { language, setLanguage } = useLanguage();

  const trendingTopics = [
    {
      title: "Supply Chain Resilience",
      description: "Building robust networks that can withstand global disruptions and maintain operational continuity.",
      trend: "up",
      growth: "+47%",
      period: "2024",
      icon: Shield,
              color: "text-green-700"
    },
    {
      title: "Sustainable Logistics",
      description: "Green transportation, carbon-neutral shipping, and eco-friendly packaging solutions gaining momentum.",
      trend: "up",
      growth: "+62%",
      period: "2024",
      icon: Leaf,
      color: "text-green-500"
    },
    {
      title: "AI & Automation",
      description: "Artificial intelligence and robotics transforming warehouse operations and delivery networks.",
      trend: "up",
      growth: "+38%",
      period: "2024",
      icon: Zap,
      color: "text-purple-500"
    },
    {
      title: "Near-shore Manufacturing",
      description: "Companies moving production closer to end markets to reduce risk and improve agility.",
      trend: "up",
      growth: "+29%",
      period: "2024",
      icon: Globe,
      color: "text-orange-500"
    }
  ];

  const keyTrends = [
    {
      category: "Digital Transformation",
      trends: [
        "Real-time visibility platforms adoption increasing by 45%",
        "API-first integration strategies becoming standard",
        "Digital twin technology for supply chain modeling",
        "Predictive analytics reducing forecast errors by 30%"
      ],
      impact: "High",
      timeline: "1-2 years"
    },
    {
      category: "Sustainability",
      trends: [
        "Carbon footprint tracking mandatory for major shippers",
        "Electric vehicle adoption in last-mile delivery",
        "Circular economy principles in packaging design",
        "Renewable energy powering 60% of warehouses by 2025"
      ],
      impact: "High",
      timeline: "2-3 years"
    },
    {
      category: "Agility & Flexibility",
      trends: [
        "On-demand warehousing reducing fixed costs",
        "Micro-fulfillment centers spreading to suburbs",
        "Cross-docking facilities increasing by 25%",
        "Flexible transportation contracts becoming norm"
      ],
      impact: "Medium",
      timeline: "1-3 years"
    },
    {
      category: "Consumer Expectations",
      trends: [
        "Same-day delivery expanding beyond major cities",
        "Real-time shipment tracking expected as standard",
        "Contactless delivery options increasing post-pandemic",
        "Personalized delivery preferences driving complexity"
      ],
      impact: "High",
      timeline: "Immediate"
    }
  ];

  const emergingTechnologies = [
    {
      name: "Autonomous Vehicles",
      adoption: "15%",
      description: "Self-driving trucks and delivery vehicles for long-haul and last-mile operations.",
      maturity: "Pilot Phase",
      impact: "Revolutionary"
    },
    {
      name: "Drone Delivery",
      adoption: "8%",
      description: "Unmanned aerial vehicles for rapid delivery in urban and remote areas.",
      maturity: "Testing",
      impact: "High"
    },
    {
      name: "Hyperlocal Fulfillment",
      adoption: "32%",
      description: "Micro-warehouses and urban distribution centers for ultra-fast delivery.",
      maturity: "Scaling",
      impact: "High"
    },
    {
      name: "Blockchain Tracking",
      adoption: "22%",
      description: "Immutable supply chain records for transparency and authenticity verification.",
      maturity: "Early Adoption",
      impact: "Medium"
    }
  ];

  const regionalInsights = [
    {
      region: "North America",
      keyTrend: "E-commerce Consolidation",
      growth: "+12%",
      focus: "Last-mile optimization and warehouse automation"
    },
    {
      region: "Europe",
      keyTrend: "Green Logistics",
      growth: "+18%",
      focus: "Carbon reduction mandates and sustainable packaging"
    },
    {
      region: "Asia-Pacific",
      keyTrend: "Digital Infrastructure",
      growth: "+25%",
      focus: "Smart ports and AI-powered logistics platforms"
    },
    {
      region: "Latin America",
      keyTrend: "Cross-border Trade",
      growth: "+15%",
      focus: "Regional trade agreements and infrastructure development"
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
              <Badge variant="secondary" className="mb-4">Trend Analysis</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Supply Chain Trends 2024
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Discover the latest trends shaping the future of global supply chains, from digital 
                transformation to sustainability initiatives and emerging technologies.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download Trend Report
                </Button>
                <Button variant="outline" size="lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Trend Briefing
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Topics */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Trending Now</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The most impactful trends currently reshaping supply chain strategies and operations worldwide.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingTopics.map((topic, index) => {
                const IconComponent = topic.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <IconComponent className={`w-6 h-6 ${topic.color}`} />
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-semibold text-green-500">{topic.growth}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{topic.description}</p>
                      <div className="text-xs text-muted-foreground">{topic.period}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Key Trends by Category */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Key Trends by Category</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Detailed analysis of supply chain trends organized by impact area and implementation timeline.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {keyTrends.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{category.category}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant={category.impact === 'High' ? 'default' : 'secondary'}>
                          {category.impact} Impact
                        </Badge>
                        <Badge variant="outline">{category.timeline}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {category.trends.map((trend, trendIndex) => (
                        <li key={trendIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{trend}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emerging Technologies */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Emerging Technologies</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Revolutionary technologies that will define the next generation of supply chain operations.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {emergingTechnologies.map((tech, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{tech.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{tech.description}</p>
                      </div>
                      <Badge variant="outline">{tech.adoption} adoption</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4">
                        <div>
                          <span className="text-xs font-semibold">Maturity:</span>
                          <p className="text-xs text-muted-foreground">{tech.maturity}</p>
                        </div>
                        <div>
                          <span className="text-xs font-semibold">Impact:</span>
                          <p className="text-xs text-muted-foreground">{tech.impact}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Insights */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Regional Insights</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                How supply chain trends are developing differently across major global markets.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regionalInsights.map((region, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <Globe className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-bold text-lg mb-2">{region.region}</h3>
                    <div className="mb-3">
                      <span className="text-2xl font-bold text-primary">{region.growth}</span>
                      <p className="text-sm text-muted-foreground">YoY Growth</p>
                    </div>
                    <Badge variant="outline" className="mb-3">{region.keyTrend}</Badge>
                    <p className="text-xs text-muted-foreground">{region.focus}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trend Impact Assessment */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Trend Impact Assessment</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Understanding how current trends will shape supply chain operations over the next 3-5 years.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Activity className="w-12 h-12 text-green-700 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Operational Efficiency</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Automation and AI expected to improve efficiency by 40-60% by 2027
                  </p>
                  <Badge variant="secondary">High Impact</Badge>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Customer Experience</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Real-time tracking and personalization becoming customer expectations
                  </p>
                  <Badge variant="secondary">Critical</Badge>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Leaf className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Sustainability</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Environmental regulations driving 50% of logistics decisions by 2026
                  </p>
                  <Badge variant="secondary">Strategic</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Ahead of Supply Chain Trends</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Subscribe to our trend insights newsletter and get exclusive access to market research, 
              forecast reports, and strategic recommendations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <BarChart3 className="w-4 h-4 mr-2" />
                Subscribe to Insights
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Book Trend Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const SupplyChainTrends = () => {
  return (
    <LanguageProvider>
      <SupplyChainTrendsContent />
    </LanguageProvider>
  );
};

export default SupplyChainTrends;