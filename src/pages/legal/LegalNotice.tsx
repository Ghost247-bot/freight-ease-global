import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const LegalNoticeContent = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-8">Legal Notice</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Legal information and company details
            </p>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Company Information
                    <Badge variant="secondary">Legal Entity</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Registered Company</h3>
                      <p className="text-muted-foreground">Global Logistics Solutions Inc.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Registration Number</h3>
                      <p className="text-muted-foreground">REG-2025-GLS-001</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">VAT Number</h3>
                      <p className="text-muted-foreground">VAT-US-123456789</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Tax ID</h3>
                      <p className="text-muted-foreground">TAX-ID-987654321</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Registered Office</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Corporate Address</h3>
                    <div className="text-muted-foreground">
                      <p>Global Logistics Solutions Inc.</p>
                      <p>123 Logistics Avenue</p>
                      <p>Port City, PC 12345</p>
                      <p>United States</p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-semibold mb-2">Contact Information</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Phone: +1 (555) 123-4567</p>
                      <p>Email: legal@globallogistics.com</p>
                      <p>Fax: +1 (555) 123-4568</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Board of Directors</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Chief Executive Officer</h3>
                      <p className="text-muted-foreground">Michael Chen</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Chief Financial Officer</h3>
                      <p className="text-muted-foreground">Sarah Johnson</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Chief Operating Officer</h3>
                      <p className="text-muted-foreground">David Rodriguez</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">General Counsel</h3>
                      <p className="text-muted-foreground">Lisa Wang</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regulatory Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Industry Licenses</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Federal Maritime Commission (FMC) License: FMC-2025-001</li>
                      <li>Transportation Security Administration (TSA) Certification</li>
                      <li>Customs-Trade Partnership Against Terrorism (C-TPAT) Certified</li>
                      <li>International Air Transport Association (IATA) Member</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Insurance Coverage</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>General Liability: $10,000,000 USD</li>
                      <li>Cargo Insurance: $5,000,000 USD</li>
                      <li>Professional Indemnity: $2,000,000 USD</li>
                      <li>Cyber Liability: $1,000,000 USD</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Intellectual Property</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    All content on this website, including but not limited to text, graphics, logos, images, 
                    and software, is the property of Global Logistics Solutions Inc. or its content suppliers 
                    and is protected by international copyright laws.
                  </p>
                  <div>
                    <h3 className="font-semibold mb-2">Trademarks</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Global Logistics Solutions® - Registered Trademark</li>
                      <li>GLS® - Registered Trademark</li>
                      <li>LogiFlow® - Registered Trademark</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dispute Resolution</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Any disputes arising from the use of our services shall be governed by the laws of the 
                    State of Delaware, United States, and shall be subject to the exclusive jurisdiction of 
                    the courts of Delaware.
                  </p>
                  <div>
                    <h3 className="font-semibold mb-2">Alternative Dispute Resolution</h3>
                    <p className="text-muted-foreground">
                      We encourage resolution of disputes through mediation or arbitration before pursuing 
                      litigation. We are members of the American Arbitration Association (AAA).
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
  );
};

const LegalNotice = () => {
  return (
    <LanguageProvider>
      <LegalNoticeContent />
    </LanguageProvider>
  );
};

export default LegalNotice;