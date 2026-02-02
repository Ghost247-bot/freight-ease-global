import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Download, 
  Calendar,
  Clock,
  Search,
  Filter,
  BookOpen,
  TrendingUp,
  Users,
  Globe,
  Building,
  Zap
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const IndustryReportsContent = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const featuredReports = [
    {
      title: "Global Logistics Market Outlook 2025",
      description: "Comprehensive analysis of market size, growth projections, and key opportunities across all logistics segments.",
      category: "Market Analysis",
      date: "November 2024",
      pages: 128,
      downloads: "2.3K",
      type: "Annual Report",
      featured: true,
      id: "report-1"
    },
    {
      title: "Digital Transformation in Supply Chain",
      description: "How technology adoption is reshaping logistics operations and creating competitive advantages.",
      category: "Technology",
      date: "October 2024",
      pages: 85,
      downloads: "1.8K",
      type: "Industry Study",
      featured: true,
      id: "report-2"
    },
    {
      title: "Sustainability Metrics & ESG in Logistics",
      description: "Environmental impact assessment and best practices for sustainable logistics operations.",
      category: "Sustainability",
      date: "September 2024",
      pages: 67,
      downloads: "1.5K",
      type: "ESG Report",
      featured: true,
      id: "report-3"
    }
  ];

  const allReports = [
    {
      title: "E-commerce Fulfillment Trends 2024",
      category: "E-commerce",
      date: "October 2024",
      pages: 42,
      type: "Trend Report",
      id: "report-4"
    },
    {
      title: "Cold Chain Logistics Market Analysis",
      category: "Specialized",
      date: "September 2024",
      pages: 35,
      type: "Market Report",
      id: "report-5"
    },
    {
      title: "Cross-border Trade Regulations Update",
      category: "Regulatory",
      date: "August 2024",
      pages: 28,
      type: "Regulatory Guide",
      id: "report-6"
    },
    {
      title: "Warehouse Automation ROI Study",
      category: "Technology",
      date: "August 2024",
      pages: 51,
      type: "ROI Analysis",
      id: "report-7"
    },
    {
      title: "Last-Mile Delivery Innovation Report",
      category: "Innovation",
      date: "July 2024",
      pages: 39,
      type: "Innovation Study",
      id: "report-8"
    },
    {
      title: "Freight Rate Forecast Q4 2024",
      category: "Pricing",
      date: "July 2024",
      pages: 24,
      type: "Forecast",
      id: "report-9"
    }
  ];

  const categories = [
    { name: "Market Analysis", icon: TrendingUp, count: 15 },
    { name: "Technology", icon: Zap, count: 12 },
    { name: "Sustainability", icon: Globe, count: 8 },
    { name: "E-commerce", icon: Building, count: 10 },
    { name: "Regulatory", icon: FileText, count: 6 },
    { name: "Innovation", icon: BookOpen, count: 9 }
  ];

  const handleDownloadReport = (reportId: string) => {
    console.log(`Downloading report with ID: ${reportId}`);
    // Implement actual download logic here
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">Industry Intelligence</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Industry Reports & Research
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Access comprehensive industry reports, market research, and strategic insights 
                to drive informed decision-making in your logistics operations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download Catalog
                </Button>
                <Button variant="outline" size="lg">
                  <Users className="w-4 h-4 mr-2" />
                  Request Custom Research
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search reports by title, category, or keyword..." 
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Date Range
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <IconComponent className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                      <p className="text-xs text-muted-foreground">{category.count} reports</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Reports */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Reports</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our most comprehensive and popular industry reports, featuring the latest 
                market insights and strategic recommendations.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {featuredReports.map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-primary">{report.category}</Badge>
                      <Badge variant="outline">Featured</Badge>
                    </div>
                    <CardTitle className="text-xl leading-tight">{report.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{report.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {report.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {report.pages} pages
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{report.downloads} downloads</span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => window.open(`/reports/${report.id}/preview`, '_blank')}>Preview</Button>
                        <Button size="sm" onClick={() => handleDownloadReport(report.id)}>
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

        {/* All Reports */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">All Reports</h2>
              <Button variant="outline" onClick={() => navigate('/insights/industry-reports/all')}>
                View All (60+ Reports)
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allReports.map((report, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{report.category}</Badge>
                      <span className="text-xs text-muted-foreground">{report.type}</span>
                    </div>
                    <CardTitle className="text-lg leading-tight">{report.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {report.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {report.pages}p
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => handleDownloadReport(report.id)}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated with Latest Reports</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get notified when new industry reports are published. Subscribe to our research 
              newsletter for exclusive insights and early access to premium content.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg" onClick={() => navigate('/newsletter/subscribe')}>
                <Clock className="w-4 h-4 mr-2" />
                Subscribe to Updates
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={() => navigate('/support/contact-us')}>
                <Users className="w-4 h-4 mr-2" />
                Partner with Our Research Team
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const IndustryReports = () => {
  return (
    <LanguageProvider>
      <IndustryReportsContent />
    </LanguageProvider>
  );
};

export default IndustryReports;