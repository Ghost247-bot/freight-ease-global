import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield,
  Lock,
  FileText,
  Eye,
  UserCheck,
  Database,
  ArrowRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

const PrivacyPolicyContent = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Privacy Policy",
      subtitle: "How we collect, use, and protect your information",
      lastUpdated: "Last updated: January 1, 2025",
      
      sections: [
        {
          title: "Information We Collect",
          icon: Database,
          content: [
            "Personal information you provide when creating an account or using our services",
            "Shipping and cargo details necessary to process your logistics requests",
            "Contact information including email addresses, phone numbers, and business addresses",
            "Payment and billing information for processing transactions",
            "Usage data and analytics to improve our platform and services",
            "Location data when using our tracking and logistics services"
          ]
        },
        {
          title: "How We Use Your Information",
          icon: UserCheck,
          content: [
            "Provide and maintain our logistics and shipping services",
            "Process transactions and send related information including confirmations and invoices",
            "Send technical notices, updates, security alerts, and support messages",
            "Respond to comments, questions, and provide customer service",
            "Monitor and analyze trends, usage, and activities in connection with our services",
            "Personalize and improve our services and provide content tailored to your interests"
          ]
        },
        {
          title: "Information Sharing and Disclosure",
          icon: Eye,
          content: [
            "We do not sell, trade, or rent your personal information to third parties",
            "Information may be shared with trusted partners who assist in operating our services",
            "Legal compliance: We may disclose information when required by law or legal process",
            "Business transfers: Information may be transferred in connection with mergers or acquisitions",
            "With your consent: We may share information with your explicit permission",
            "Aggregate data may be shared that cannot identify individual users"
          ]
        },
        {
          title: "Data Security",
          icon: Lock,
          content: [
            "We implement industry-standard security measures to protect your information",
            "Data encryption in transit and at rest using advanced cryptographic standards",
            "Regular security audits and penetration testing of our systems",
            "Access controls and authentication measures for our staff and systems",
            "Secure data centers with physical and electronic safeguards",
            "Incident response procedures in case of any security breaches"
          ]
        },
        {
          title: "Your Rights and Choices",
          icon: Shield,
          content: [
            "Access: You can request access to the personal information we hold about you",
            "Correction: You can request correction of any inaccurate personal information",
            "Deletion: You can request deletion of your personal information, subject to legal requirements",
            "Portability: You can request a copy of your personal information in a structured format",
            "Opt-out: You can opt out of marketing communications at any time",
            "Account settings: You can update your preferences and information through your account"
          ]
        }
      ],
      
      contact: {
        title: "Contact Us About Privacy",
        description: "If you have questions about this Privacy Policy or our data practices, please contact us:",
        methods: [
          { label: "Email", value: "privacy@FreightEase.com" },
          { label: "Phone", value: "+1 (800) 123-4567" },
          { label: "Mail", value: "FreightEase Privacy Office, 123 Marina Bay Street, Singapore 018936" }
        ]
      },
      
      compliance: [
        { standard: "GDPR", description: "General Data Protection Regulation (EU)", status: "Compliant" },
        { standard: "CCPA", description: "California Consumer Privacy Act (US)", status: "Compliant" },
        { standard: "PIPEDA", description: "Personal Information Protection and Electronic Documents Act (Canada)", status: "Compliant" },
        { standard: "ISO 27001", description: "Information Security Management", status: "Certified" }
      ]
    }
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      <main className="pt-20">
        {/* Hero Section */}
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

        {/* Privacy Sections */}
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
                        <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                        <p className="text-neutral">{item}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance Standards */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-ocean mb-4">Compliance Standards</h2>
                <p className="text-xl text-neutral">We adhere to international privacy and security standards</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {t.compliance.map((standard, index) => (
                  <Card key={index} className="border-0 shadow-card">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="font-bold text-ocean text-lg">{standard.standard}</div>
                          <div className="text-neutral">{standard.description}</div>
                        </div>
                        <Badge 
                          className={`${
                            standard.status === 'Compliant' ? 'bg-green-100 text-green-800' : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {standard.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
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
                      Contact Privacy Team
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="py-12 bg-yellow-50 border-t border-yellow-200">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start space-x-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-yellow-800">Important Notice</h3>
                  <p className="text-yellow-700">
                    This Privacy Policy may be updated periodically to reflect changes in our practices or legal requirements. 
                    We will notify you of any material changes by posting the new Privacy Policy on this page and updating 
                    the "last updated" date. Your continued use of our services after such modifications constitutes acceptance 
                    of the updated Privacy Policy.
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

const PrivacyPolicy = () => {
  return (
    <LanguageProvider>
      <PrivacyPolicyContent />
    </LanguageProvider>
  );
};

export default PrivacyPolicy;