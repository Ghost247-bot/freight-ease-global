import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Globe,
  ArrowRight,
  Building,
  Users,
  HeadphonesIcon
} from 'lucide-react';

const ContactUs = () => {
  const { language, setLanguage } = useLanguage();

  const content = {
    en: {
      title: "Contact FreightEase",
      subtitle: "Get in touch with our logistics experts",
      description: "Our team of experienced logistics professionals is ready to help you find the best shipping solutions for your business needs.",
      
      contactMethods: [
        {
          icon: Phone,
          title: "Call Us",
          description: "Speak directly with our experts",
          details: [
            { label: "Sales & Bookings", value: "+1 (800) 123-4567", available: "Mon-Fri 8AM-8PM EST" },
            { label: "Customer Support", value: "+1 (800) 123-4568", available: "24/7 Available" },
            { label: "Emergency Line", value: "+1 (800) 123-4569", available: "24/7 Emergency Support" }
          ]
        },
        {
          icon: MessageCircle,
          title: "Live Chat",
          description: "Instant support via chat",
          details: [
            { label: "General Inquiries", value: "Start Chat", available: "24/7 Available" },
            { label: "Technical Support", value: "Tech Chat", available: "Mon-Fri 6AM-10PM EST" },
            { label: "Billing Questions", value: "Billing Chat", available: "Mon-Fri 8AM-6PM EST" }
          ]
        },
        {
          icon: Mail,
          title: "Email Us",
          description: "Send us detailed inquiries",
          details: [
            { label: "General Information", value: "info@freightease.com", available: "Response within 4 hours" },
            { label: "Sales Inquiries", value: "sales@freightease.com", available: "Response within 2 hours" },
            { label: "Customer Support", value: "support@freightease.com", available: "Response within 1 hour" }
          ]
        }
      ],
      
      offices: [
        {
          city: "Singapore",
          type: "Global Headquarters",
          address: "123 Marina Bay Street, Singapore 018936",
          phone: "+65 6123 4567",
          email: "singapore@freightease.com"
        },
        {
          city: "Amsterdam",
          type: "European Headquarters", 
          address: "456 Zuidplein, 1077 XV Amsterdam, Netherlands",
          phone: "+31 20 123 4567",
          email: "amsterdam@freightease.com"
        },
        {
          city: "Los Angeles",
          type: "Americas Hub",
          address: "789 Harbor Blvd, Los Angeles, CA 90731, USA",
          phone: "+1 (310) 123-4567",
          email: "losangeles@freightease.com"
        },
        {
          city: "Dubai",
          type: "Middle East & Africa Hub",
          address: "321 Sheikh Zayed Road, Dubai, UAE",
          phone: "+971 4 123 4567",
          email: "dubai@freightease.com"
        }
      ],
      
      form: {
        title: "Send us a Message",
        subtitle: "Fill out the form below and we'll get back to you within 24 hours",
        fields: {
          name: "Full Name",
          email: "Email Address",
          company: "Company Name",
          phone: "Phone Number",
          service: "Service Interest",
          message: "Message"
        },
        services: [
          "Ocean Freight",
          "Air Cargo", 
          "Ground Transport",
          "Warehousing",
          "Customs Clearance",
          "Supply Chain Consulting"
        ],
        submit: "Send Message"
      }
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
              <Badge className="bg-ocean text-white">Contact Us</Badge>
              <h1 className="text-5xl font-bold text-ocean">{t.title}</h1>
              <p className="text-xl text-neutral">{t.subtitle}</p>
              <p className="text-lg text-neutral max-w-3xl mx-auto">{t.description}</p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ocean mb-4">How to Reach Us</h2>
              <p className="text-xl text-neutral">Choose the method that works best for you</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {t.contactMethods.map((method, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <method.icon className="w-8 h-8 text-ocean" />
                    </div>
                    <CardTitle className="text-ocean">{method.title}</CardTitle>
                    <p className="text-neutral">{method.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {method.details.map((detail, idx) => (
                      <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0">
                        <div className="font-medium text-gray-900">{detail.label}</div>
                        <div className="text-ocean font-semibold">{detail.value}</div>
                        <div className="text-sm text-neutral">{detail.available}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Offices */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-ocean mb-4">{t.form.title}</h3>
                  <p className="text-neutral">{t.form.subtitle}</p>
                </div>
                
                <Card className="border-0 shadow-card">
                  <CardContent className="p-8">
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-2">
                            {t.form.fields.name} *
                          </label>
                          <Input placeholder="John Doe" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-2">
                            {t.form.fields.email} *
                          </label>
                          <Input type="email" placeholder="john@company.com" />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-2">
                            {t.form.fields.company}
                          </label>
                          <Input placeholder="Company Name" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-2">
                            {t.form.fields.phone}
                          </label>
                          <Input placeholder="+1 (555) 123-4567" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          {t.form.fields.service}
                        </label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg focus:border-ocean focus:ring-ocean/20">
                          <option value="">Select a service</option>
                          {t.form.services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          {t.form.fields.message} *
                        </label>
                        <Textarea 
                          placeholder="Tell us about your shipping requirements..."
                          rows={5}
                        />
                      </div>
                      
                      <Button size="lg" className="w-full bg-ocean hover:bg-ocean/90">
                        {t.form.submit}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Office Locations */}
              <div>
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-ocean mb-4">Our Global Offices</h3>
                  <p className="text-neutral">Visit us at one of our worldwide locations</p>
                </div>
                
                <div className="space-y-6">
                  {t.offices.map((office, index) => (
                    <Card key={index} className="border-0 shadow-card">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-ocean/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Building className="w-6 h-6 text-ocean" />
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="text-xl font-bold text-ocean">{office.city}</h4>
                              <Badge variant="outline" className="text-xs">{office.type}</Badge>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-start space-x-2">
                                <MapPin className="w-4 h-4 text-neutral mt-0.5" />
                                <span className="text-neutral">{office.address}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-neutral" />
                                <span className="text-ocean font-medium">{office.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-neutral" />
                                <span className="text-ocean font-medium">{office.email}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-ocean">Need Immediate Assistance?</h2>
              <p className="text-xl text-neutral">Our support team is available 24/7 for urgent matters</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <Button size="lg" variant="outline" className="h-auto p-6 flex-col space-y-2">
                  <Phone className="w-8 h-8 text-ocean" />
                  <span>Call Emergency Line</span>
                  <span className="text-sm text-neutral">+1 (800) 123-4569</span>
                </Button>
                
                <Button size="lg" variant="outline" className="h-auto p-6 flex-col space-y-2">
                  <MessageCircle className="w-8 h-8 text-ocean" />
                  <span>Start Live Chat</span>
                  <span className="text-sm text-neutral">Available 24/7</span>
                </Button>
                
                <Button size="lg" variant="outline" className="h-auto p-6 flex-col space-y-2">
                  <HeadphonesIcon className="w-8 h-8 text-ocean" />
                  <span>Schedule Callback</span>
                  <span className="text-sm text-neutral">Within 30 minutes</span>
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

export default ContactUs;