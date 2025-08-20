import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";

const AccessibilityContent = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-8">Accessibility Statement</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              We are committed to ensuring digital accessibility for people with disabilities.
            </p>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Our Commitment
                    <Badge variant="secondary">WCAG 2.1 AA</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Global Logistics Solutions is committed to providing a website that is accessible to the 
                    widest possible audience, regardless of technology or ability. We strive to adhere to the 
                    Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
                  </p>
                  <div>
                    <h3 className="font-semibold mb-2">Accessibility Features</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Keyboard navigation support</li>
                      <li>Screen reader compatibility</li>
                      <li>High contrast color schemes</li>
                      <li>Scalable text up to 200%</li>
                      <li>Alternative text for images</li>
                      <li>Descriptive link text</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Accessibility Standards</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">WCAG 2.1 Guidelines</h3>
                    <p className="text-muted-foreground mb-4">
                      Our website follows the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Perceivable</h4>
                        <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                          <li>Text alternatives for images</li>
                          <li>Captions for videos</li>
                          <li>Sufficient color contrast</li>
                          <li>Resizable text</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Operable</h4>
                        <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                          <li>Keyboard accessible</li>
                          <li>No seizure-inducing content</li>
                          <li>Adequate time limits</li>
                          <li>Clear navigation</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Understandable</h4>
                        <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                          <li>Readable text</li>
                          <li>Predictable functionality</li>
                          <li>Input assistance</li>
                          <li>Error identification</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Robust</h4>
                        <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                          <li>Compatible with assistive technologies</li>
                          <li>Valid HTML markup</li>
                          <li>Future-proof design</li>
                          <li>Cross-platform support</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Assistive Technologies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Our website is designed to work with the following assistive technologies:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Screen Readers</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>JAWS (Windows)</li>
                        <li>NVDA (Windows)</li>
                        <li>VoiceOver (macOS/iOS)</li>
                        <li>TalkBack (Android)</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Browser Support</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Chrome (latest 2 versions)</li>
                        <li>Firefox (latest 2 versions)</li>
                        <li>Safari (latest 2 versions)</li>
                        <li>Edge (latest 2 versions)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Accessibility Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Navigation</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Skip to main content links</li>
                        <li>Logical tab order</li>
                        <li>Breadcrumb navigation</li>
                        <li>Site map available</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Content</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Descriptive headings</li>
                        <li>Alternative text for images</li>
                        <li>Captions for multimedia</li>
                        <li>Clear language and structure</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Forms</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Labeled form controls</li>
                        <li>Error message descriptions</li>
                        <li>Required field indicators</li>
                        <li>Keyboard accessible</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Visual Design</h3>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>High contrast ratios</li>
                        <li>Scalable fonts</li>
                        <li>Focus indicators</li>
                        <li>Color-blind friendly palette</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Known Issues & Limitations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    We are continually working to improve accessibility. Currently known limitations include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Some legacy PDF documents may not be fully accessible (we are working to update these)</li>
                    <li>Third-party embedded content may not meet our accessibility standards</li>
                    <li>Some complex interactive elements are being enhanced for better screen reader support</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feedback & Support</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">
                    We welcome your feedback on the accessibility of our website. Please let us know if you 
                    encounter accessibility barriers or have suggestions for improvement.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <Mail className="h-5 w-5" />
                      <div className="text-center">
                        <div className="font-medium">Email Us</div>
                        <div className="text-sm text-muted-foreground">accessibility@globallogistics.com</div>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <Phone className="h-5 w-5" />
                      <div className="text-center">
                        <div className="font-medium">Call Us</div>
                        <div className="text-sm text-muted-foreground">+1 (555) 123-4567</div>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      <div className="text-center">
                        <div className="font-medium">Live Chat</div>
                        <div className="text-sm text-muted-foreground">Available 24/7</div>
                      </div>
                    </Button>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Response Time</h3>
                    <p className="text-sm text-muted-foreground">
                      We aim to respond to accessibility feedback within 2 business days and resolve 
                      issues within 10 business days, depending on complexity.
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

const Accessibility = () => {
  return (
    <LanguageProvider>
      <AccessibilityContent />
    </LanguageProvider>
  );
};

export default Accessibility;