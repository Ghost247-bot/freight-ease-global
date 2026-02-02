import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  ArrowLeft,
  Download,
  Search,
  Globe
} from 'lucide-react';

const CustomsRequirements = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const requirements = [
    {
      id: 1,
      country: "United States",
      documents: ["Commercial Invoice", "Packing List", "Bill of Lading", "Certificate of Origin"],
      restrictions: ["Food & Beverage", "Pharmaceuticals", "Electronics"],
      duties: "0-25%",
      processingTime: "1-3 business days",
      specialNotes: "FDA approval required for food and medical products"
    },
    {
      id: 2,
      country: "European Union",
      documents: ["Commercial Invoice", "Packing List", "Bill of Lading", "EUR1 Certificate"],
      restrictions: ["Chemicals", "Textiles", "Machinery"],
      duties: "0-17%",
      processingTime: "2-5 business days",
      specialNotes: "CE marking required for certain products"
    },
    {
      id: 3,
      country: "China",
      documents: ["Commercial Invoice", "Packing List", "Bill of Lading", "Certificate of Origin"],
      restrictions: ["Technology", "Agricultural Products", "Raw Materials"],
      duties: "0-50%",
      processingTime: "3-7 business days",
      specialNotes: "CCC certification required for electronics"
    },
    {
      id: 4,
      country: "Canada",
      documents: ["Commercial Invoice", "Packing List", "Bill of Lading", "Certificate of Origin"],
      restrictions: ["Food & Beverage", "Pharmaceuticals", "Textiles"],
      duties: "0-18%",
      processingTime: "1-2 business days",
      specialNotes: "Health Canada approval for medical products"
    }
  ];

  const documentTypes = [
    {
      name: "Commercial Invoice",
      description: "Detailed description of goods, quantities, and values",
      required: true,
      template: "/templates/commercial-invoice.pdf"
    },
    {
      name: "Packing List",
      description: "Itemized list of contents in each package",
      required: true,
      template: "/templates/packing-list.pdf"
    },
    {
      name: "Bill of Lading",
      description: "Transport document issued by carrier",
      required: true,
      template: "/templates/bill-of-lading.pdf"
    },
    {
      name: "Certificate of Origin",
      description: "Proof of where goods were manufactured",
      required: "Sometimes",
      template: "/templates/certificate-of-origin.pdf"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-ocean to-cyan text-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Customs Requirements Guide</h1>
              <p className="text-xl opacity-90 mb-8">
                Comprehensive guide to customs documentation and requirements for international shipments
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" onClick={() => navigate('/support/contact-us')}>
                  <Search className="w-4 h-4 mr-2" />
                  Check Requirements
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
                  <Download className="w-4 h-4 mr-2" />
                  Download Templates
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Country Requirements */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Country-Specific Requirements</h2>
              <p className="text-lg text-muted-foreground">Customs requirements vary by country. Select your destination to view specific details.</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {requirements.map((req) => (
                <Card key={req.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl text-ocean mb-2">{req.country}</CardTitle>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Globe className="w-4 h-4" />
                          <span>Processing: {req.processingTime}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Duties: {req.duties}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Required Documents</h4>
                      <div className="space-y-2">
                        {req.documents.map((doc, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-ocean">Restricted Items</h4>
                      <div className="flex flex-wrap gap-2">
                        {req.restrictions.map((item, index) => (
                          <Badge key={index} variant="destructive" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {req.specialNotes && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-ocean">Special Notes</h4>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                          <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
                          <span>{req.specialNotes}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <Search className="w-4 h-4 mr-2" />
                        Get Help
                      </Button>
                      <Button size="sm" className="flex-1" onClick={() => navigate('/support/contact-us')}>
                        <DollarSign className="w-4 h-4 mr-2" />
                        Calculate Duties
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Document Templates */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-ocean mb-4">Document Templates</h2>
              <p className="text-lg text-muted-foreground">Download our standardized templates to ensure compliance</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {documentTypes.map((doc, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <FileText className="w-12 h-12 text-ocean mx-auto mb-4" />
                    <h3 className="font-bold text-ocean mb-2">{doc.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{doc.description}</p>
                    <Badge variant={doc.required === true ? "default" : "outline"} className="mb-4">
                      {doc.required === true ? "Required" : doc.required}
                    </Badge>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => window.open(doc.template, '_blank')}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-ocean mb-6">Need Help with Customs?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our customs experts can help you navigate complex requirements and ensure smooth clearance 
                for your international shipments.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-ocean hover:bg-ocean/90" onClick={() => navigate('/support/contact-us')}>
                  <Search className="w-4 h-4 mr-2" />
                  Get Customs Support
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/demo')}>
                  <Clock className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default CustomsRequirements;
