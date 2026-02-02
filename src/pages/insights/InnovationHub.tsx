import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Lightbulb, 
  Rocket, 
  Zap, 
  Bot,
  Cpu,
  Eye,
  Truck,
  Package,
  Wifi,
  Shield,
  ArrowRight,
  Play,
  Calendar,
  Users
} from "lucide-react";

const InnovationHubContent = () => {
  const { language, setLanguage } = useLanguage();

  const innovations = [
    {
      title: "AI-Powered Route Optimization",
      description: "Machine learning algorithms that analyze traffic patterns, weather conditions, and delivery windows to optimize routes in real-time.",
      category: "Artificial Intelligence",
      status: "In Development",
      impact: "30% reduction in delivery time",
      icon: Bot,
              color: "text-green-700"
    },
    {
      title: "Autonomous Warehouse Robots",
      description: "Fully automated picking and packing systems that increase warehouse efficiency and reduce human error.",
      category: "Robotics",
      status: "Pilot Testing",
      impact: "50% increase in throughput",
      icon: Package,
      color: "text-green-500"
    },
    {
      title: "IoT Container Tracking",
      description: "Smart sensors providing real-time location, temperature, humidity, and security monitoring for cargo containers.",
      category: "Internet of Things",
      status: "Live",
      impact: "95% tracking accuracy",
      icon: Wifi,
      color: "text-purple-500"
    },
    {
      title: "Blockchain Documentation",
      description: "Immutable digital records for shipping documents, customs clearance, and supply chain transparency.",
      category: "Blockchain",
      status: "Beta",
      impact: "60% faster documentation",
      icon: Shield,
      color: "text-orange-500"
    }
  ];

  const labProjects = [
    {
      title: "Drone Delivery Network",
      description: "Developing last-mile delivery solutions using autonomous drones for urban and remote areas.",
      stage: "Research Phase",
      team: "12 engineers",
      timeline: "Q2 2025",
      investment: "$2.5M"
    },
    {
      title: "Predictive Maintenance AI",
      description: "AI system that predicts vehicle and equipment failures before they occur, reducing downtime.",
      stage: "Prototype Testing",
      team: "8 data scientists",
      timeline: "Q1 2025",
      investment: "$1.8M"
    },
    {
      title: "Carbon Footprint Tracker",
      description: "Real-time carbon emission tracking and optimization for sustainable logistics operations.",
      stage: "Alpha Testing",
      team: "6 sustainability experts",
      timeline: "Q4 2024",
      investment: "$1.2M"
    }
  ];

  const partnerships = [
    {
      name: "TechCorp AI Labs",
      focus: "Machine Learning & Optimization",
      duration: "3 years",
      projects: 5
    },
    {
      name: "RoboLogistics Institute",
      focus: "Warehouse Automation",
      duration: "2 years",
      projects: 3
    },
    {
      name: "GreenTech Solutions",
      focus: "Sustainable Technologies",
      duration: "5 years",
      projects: 7
    },
    {
      name: "Blockchain Consortium",
      focus: "Supply Chain Transparency",
      duration: "2 years",
      projects: 4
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
              <Badge variant="secondary" className="mb-4">Future of Logistics</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Innovation Hub
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Pioneering the future of logistics through cutting-edge technology, research partnerships, 
                and breakthrough innovations that transform global supply chains.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <Rocket className="w-4 h-4 mr-2" />
                  Explore Innovations
                </Button>
                <Button variant="outline" size="lg">
                  <Users className="w-4 h-4 mr-2" />
                  Partner With Us
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Current Innovations */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Current Innovations</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover the latest technologies we're developing to revolutionize logistics operations 
                and create more efficient, sustainable supply chains.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {innovations.map((innovation, index) => {
                const IconComponent = innovation.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <IconComponent className={`w-8 h-8 ${innovation.color}`} />
                          <Badge variant="outline">{innovation.category}</Badge>
                        </div>
                        <Badge 
                          variant={innovation.status === 'Live' ? 'default' : 'secondary'}
                          className={innovation.status === 'Live' ? 'bg-green-500' : ''}
                        >
                          {innovation.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{innovation.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{innovation.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-semibold text-primary">Impact: </span>
                          <span className="text-muted-foreground">{innovation.impact}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* R&D Lab Projects */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">R&D Lab Projects</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get an exclusive look into our research and development initiatives that are 
                shaping the next generation of logistics solutions.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {labProjects.map((project, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{project.stage}</Badge>
                      <Lightbulb className="w-5 h-5 text-yellow-500" />
                    </div>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Team Size:</span>
                        <p className="text-muted-foreground">{project.team}</p>
                      </div>
                      <div>
                        <span className="font-semibold">Timeline:</span>
                        <p className="text-muted-foreground">{project.timeline}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="font-semibold">Investment:</span>
                        <p className="text-muted-foreground">{project.investment}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      <Play className="w-4 h-4 mr-1" />
                      Watch Demo
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Focus Areas */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Technology Focus Areas</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Bot className="w-12 h-12 text-green-700 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Artificial Intelligence</h3>
                  <p className="text-sm text-muted-foreground">
                    Machine learning, predictive analytics, and intelligent automation
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Wifi className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">IoT & Sensors</h3>
                  <p className="text-sm text-muted-foreground">
                    Smart tracking, environmental monitoring, and real-time data
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Package className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Robotics</h3>
                  <p className="text-sm text-muted-foreground">
                    Warehouse automation, sorting systems, and autonomous vehicles
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Shield className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Blockchain</h3>
                  <p className="text-sm text-muted-foreground">
                    Supply chain transparency, secure documentation, and trust
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Research Partnerships */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Research Partnerships</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Collaborating with leading institutions and technology companies to accelerate 
                innovation in logistics and supply chain management.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {partnerships.map((partner, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{partner.name}</h3>
                        <p className="text-muted-foreground">{partner.focus}</p>
                      </div>
                      <Badge variant="outline">{partner.projects} projects</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Duration: {partner.duration}</span>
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

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Innovation Journey</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Partner with us to shape the future of logistics. Whether you're a technology company, 
              research institution, or startup, let's innovate together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <Rocket className="w-4 h-4 mr-2" />
                Submit Innovation Proposal
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Innovation Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const InnovationHub = () => {
  return (
    <LanguageProvider>
      <InnovationHubContent />
    </LanguageProvider>
  );
};

export default InnovationHub;