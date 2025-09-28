import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Cookie, 
  Shield, 
  Settings,
  ArrowRight,
  CheckCircle,
  Info,
  AlertTriangle
} from 'lucide-react';

const TermsOfServiceContent = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Terms of Service",
      subtitle: "FreightEase service terms and conditions",
      lastUpdated: "Last updated: January 1, 2025",
      
      sections: [
        {
          title: "Acceptance of Terms",
          icon: CheckCircle,
          content: [
            "By accessing and using FreightEase services, you accept and agree to be bound by these Terms of Service",
            "These terms constitute a legally binding agreement between you and FreightEase",
            "If you do not agree to these terms, you may not use our services",
            "We may modify these terms at any time with notice to users",
            "Continued use of services after changes constitutes acceptance of modified terms"
          ]
        },
        {
          title: "Service Description",
          icon: FileText,
          content: [
            "FreightEase provides logistics and shipping services including ocean freight, air cargo, and ground transport",
            "We act as a freight forwarder and logistics coordinator connecting customers with transportation providers",
            "Services include booking, tracking, documentation, and customs clearance support",
            "We reserve the right to modify or discontinue services with reasonable notice",
            "Service availability may vary by location and is subject to capacity constraints"
          ]
        },
        {
          title: "User Responsibilities",
          icon: Shield,
          content: [
            "You must provide accurate and complete information when using our services",
            "You are responsible for ensuring compliance with all applicable laws and regulations",
            "Prohibited items and dangerous goods must be declared according to international regulations",
            "You must maintain the confidentiality of your account credentials",
            "Any fraudulent or illegal activity will result in immediate account termination"
          ]
        },
        {
          title: "Payment Terms",
          icon: Settings,
          content: [
            "Payment terms are specified in individual service agreements and invoices",
            "Standard payment terms are net 30 days unless otherwise agreed",
            "Late payments may incur interest charges as permitted by law",
            "All fees are non-refundable except as required by law or specified in service agreements",
            "Currency exchange rates and fuel surcharges may apply to international shipments"
          ]
        },
        {
          title: "Limitation of Liability",
          icon: AlertTriangle,
          content: [
            "Our liability is limited to the terms specified in our standard trading conditions",
            "Maximum liability for any claim is limited to the value of services provided",
            "We are not liable for consequential, indirect, or punitive damages",
            "Claims must be made in writing within specified time limits",
            "Force majeure events release us from performance obligations"
          ]
        }
      ],
      
      contact: {
        title: "Questions About Terms",
        description: "If you have questions about these Terms of Service, please contact us:",
        methods: [
          { label: "Email", value: "legal@FreightEase.com" },
          { label: "Phone", value: "+1 (800) 123-4567" },
          { label: "Mail", value: "FreightEase Legal Department, 123 Marina Bay Street, Singapore 018936" }
        ]
      }
    }
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        <section className="py-20 bg-gradient-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-ocean text-white">Legal</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-sm text-neutral">{t.lastUpdated}</p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {t.sections.map((section, index) => (
                <Card key={index} className="border-0 shadow-card">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-ocean/10 rounded-lg flex items-center justify-center">
                        <section.icon className="w-6 h-6 text-ocean" />
                      </div>
                      <CardTitle className="text-2xl text-ocean">{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {section.content.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-ocean rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-neutral">{item}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-0 shadow-card">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-ocean">{t.contact.title}</CardTitle>
                  <p className="text-neutral">{t.contact.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    {t.contact.methods.map((method, index) => (
                      <div key={index} className="text-center space-y-2">
                        <div className="font-semibold text-ocean">{method.label}</div>
                        <div className="text-neutral">{method.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-center pt-6 border-t border-gray-200">
                    <Button className="bg-ocean hover:bg-ocean/90">
                      Contact Legal Team
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-12 bg-green-50 border-t border-green-200">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start space-x-4">
                <Info className="w-6 h-6 text-green-700 mt-1 flex-shrink-0" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-green-800">Important Notice</h3>
                  <p className="text-green-700">
                    These Terms of Service are governed by the laws of Singapore. Any disputes arising from these terms 
                    will be subject to the exclusive jurisdiction of Singapore courts. For specific service terms, 
                    please refer to your individual service agreements and our Standard Trading Conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const TermsOfService = () => {
  return (
    <LanguageProvider>
      <TermsOfServiceContent />
    </LanguageProvider>
  );
};

export default TermsOfService;