import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const CookiePolicyContent = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-8">Cookie Policy</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>What are Cookies?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Cookies are small text files that are placed on your computer or mobile device when you visit our website. 
                    They are widely used to make websites work more efficiently and provide information to website owners.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How We Use Cookies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Essential Cookies</h3>
                    <p className="text-muted-foreground mb-4">
                      These cookies are necessary for the website to function and cannot be disabled.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Authentication and security</li>
                      <li>Shopping cart functionality</li>
                      <li>Form data retention</li>
                      <li>Language preferences</li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-2">Analytics Cookies</h3>
                    <p className="text-muted-foreground mb-4">
                      These cookies help us understand how visitors interact with our website.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Google Analytics</li>
                      <li>Page view tracking</li>
                      <li>User behavior analysis</li>
                      <li>Performance monitoring</li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-2">Marketing Cookies</h3>
                    <p className="text-muted-foreground mb-4">
                      These cookies are used to track visitors and display relevant advertisements.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Targeted advertising</li>
                      <li>Social media integration</li>
                      <li>Conversion tracking</li>
                      <li>Remarketing campaigns</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Managing Your Cookie Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    You can control and manage cookies in various ways:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Use our cookie preference center (available at the bottom of our website)</li>
                    <li>Adjust your browser settings to block or delete cookies</li>
                    <li>Use private/incognito browsing mode</li>
                    <li>Install browser extensions that block tracking cookies</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Third-Party Cookies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    We may also use third-party services that set cookies on our website:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Google Analytics for website analytics</li>
                    <li>Social media platforms for sharing content</li>
                    <li>Customer support chat services</li>
                    <li>Payment processing services</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    If you have any questions about our Cookie Policy, please contact us at:
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="text-muted-foreground">Email: privacy@globallogistics.com</p>
                    <p className="text-muted-foreground">Phone: +1 (555) 123-4567</p>
                    <p className="text-muted-foreground">Address: 123 Logistics Ave, Port City, PC 12345</p>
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

const CookiePolicy = () => {
  return (
    <LanguageProvider>
      <CookiePolicyContent />
    </LanguageProvider>
  );
};

export default CookiePolicy;