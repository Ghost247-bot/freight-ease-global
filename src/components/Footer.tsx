import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/components/LanguageProvider';
import { useToast } from '@/components/ui/use-toast';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowRight,
  Ship,
  Award,
  Shield,
  Clock
} from 'lucide-react';

// Remove the large footerContent object since we're now using the centralized translation system

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = () => {
    const email = newsletterEmail.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValid) {
      toast({
        title: 'Invalid email',
        description: 'Please enter a valid email address.',
        variant: 'destructive'
      });
      return;
    }
    navigate(`/newsletter/subscribe?email=${encodeURIComponent(email)}`);
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean/10 via-primary/10 to-secondary/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.1),transparent_50%),radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.1),transparent_50%)]"></div>
        
        {/* Floating animated orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-ocean/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-primary/20 rounded-full blur-xl animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-secondary/20 rounded-full blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-ocean/20 rounded-full blur-xl animate-pulse animation-delay-3000"></div>
        
        {/* Animated gradient lines */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ocean/50 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-pulse animation-delay-1000"></div>
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 bg-gradient-to-r from-ocean/5 via-primary/5 to-secondary/5 backdrop-blur-sm py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 animate-fade-in">{t('footer.newsletter.title')}</h3>
                <p className="text-base sm:text-lg text-gray-600 max-w-lg animate-fade-in">
                  {t('footer.newsletter.description')}
                </p>
              </div>
              <div className="space-y-3 sm:space-y-4 animate-fade-in">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Input
                    placeholder={t('footer.newsletter.placeholder')}
                    className="flex-1 h-10 sm:h-12 border-gray-300 focus:border-ocean focus:ring-ocean/20 bg-white/80 backdrop-blur-sm touch-target"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { handleSubscribe(); } }}
                  />
                  <Button className="bg-ocean hover:bg-ocean/90 text-white h-10 sm:h-12 px-6 sm:px-8 shadow-ocean hover-scale touch-target" onClick={handleSubscribe}>
                    {t('footer.newsletter.button')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <p className="text-xs sm:text-sm text-gray-500">
                  {t('footer.newsletter.joinText')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 py-12 sm:py-16 bg-gradient-to-b from-white/90 to-gray-50/90 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Brand Section */}
            <div className="mb-12 sm:mb-16 pb-8 sm:pb-12 border-b border-gray-200">
              <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-1 space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-ocean rounded-xl flex items-center justify-center">
                      <Ship className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-3xl font-bold text-gray-900">FreightEase</span>
                  </div>
                  <p className="text-gray-600 max-w-sm leading-relaxed">
                    {t('footer.companyDescription')}
                  </p>
                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-900">{t('footer.followUs')}</h5>
                    <div className="flex space-x-3">
                      {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="icon"
                          className="border-gray-300 text-gray-600 hover:bg-ocean hover:border-ocean hover:text-white transition-all duration-200"
                        >
                          <Icon className="w-5 h-5" />
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Info Card */}
                    <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                      <h5 className="font-semibold text-gray-900 flex items-center">
                        <Phone className="w-5 h-5 mr-2 text-ocean" />
                        {t('footer.contact.title')}
                      </h5>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-ocean rounded-full mt-2"></div>
                          <div>
                            <div className="font-medium text-gray-900">{t('footer.contact.salesBookings')}</div>
                            <div className="text-gray-600">+1 (800) 123-4567</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                          <div>
                            <div className="font-medium text-gray-900">{t('footer.contact.customerSupport')}</div>
                            <div className="text-gray-600">+1 (800) 123-4568</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <div>
                            <div className="font-medium text-gray-900">{t('footer.contact.emergency')}</div>
                            <div className="text-gray-600">+1 (800) 123-4569</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 pt-2 border-t border-gray-200">
                          <Mail className="w-4 h-4 text-ocean" />
                          <span className="text-ocean font-medium">{t('footer.contact.email')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Certifications Card */}
                    <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                      <h5 className="font-semibold text-gray-900 flex items-center">
                        <Award className="w-5 h-5 mr-2 text-ocean" />
                        {t('footer.certifications.title')}
                      </h5>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-xs font-medium text-gray-900">{t('footer.certifications.iso9001')}</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-xs font-medium text-gray-900">{t('footer.certifications.iso14001')}</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-xs font-medium text-gray-900">{t('footer.certifications.ctpat')}</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-xs font-medium text-gray-900">{t('footer.certifications.iata')}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 pt-2 border-t border-gray-200">
                        <Shield className="w-4 h-4 text-ocean" />
                        <span>{t('footer.certifications.trustedBy')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Links Grid */}
            <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
              {/* Services */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">{t('footer.services')}</h4>
                <ul className="space-y-2">
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/ocean-freight')}
                    >
                      {t('header.dropdown.services.oceanFreight')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/air-cargo')}
                    >
                      {t('header.dropdown.services.airCargo')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/ground-transport')}
                    >
                      {t('header.dropdown.services.groundTransport')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/warehousing')}
                    >
                      {t('header.dropdown.services.warehousing')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/customs-clearance')}
                    >
                      {t('header.dropdown.services.customsClearance')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/services/supply-chain')}
                    >
                      {t('header.dropdown.services.supplyChain')}
                    </Button>
                  </li>
                </ul>
              </div>

              {/* Industries */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">{t('footer.industries')}</h4>
                <ul className="space-y-2">
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/automotive')}
                    >
                      {t('header.dropdown.industries.automotive')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/retail-fashion')}
                    >
                      {t('header.dropdown.industries.retailFashion')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/technology')}
                    >
                      {t('header.dropdown.industries.technology')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/healthcare')}
                    >
                      {t('header.dropdown.industries.healthcare')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/food')}
                    >
                      {t('header.dropdown.industries.foodBeverage')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/industries/energy')}
                    >
                      {t('header.dropdown.industries.energy')}
                    </Button>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">{t('footer.company')}</h4>
                <ul className="space-y-2">
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/company/about-us')}
                    >
                      {t('footer.aboutUs')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/company/our-story')}
                    >
                      {t('header.dropdown.about.ourStory')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/company/leadership')}
                    >
                      {t('header.dropdown.about.leadership')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/company/careers')}
                    >
                      {t('header.dropdown.about.careers')}
                    </Button>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">{t('footer.support')}</h4>
                <ul className="space-y-2">
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/support/contact-us')}
                    >
                      {t('footer.contactUs')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/support/track-trace')}
                    >
                      {t('footer.trackTrace')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                    >
                      {t('footer.helpCenter')}
                    </Button>
                  </li>
                </ul>
              </div>

              {/* Insights */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">{t('footer.insights')}</h4>
                <ul className="space-y-2">
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/insights/market-analysis')}
                    >
                      {t('footer.marketAnalysis')}
                    </Button>
                  </li>
                  <li>
                    <Button 
                      variant="link" 
                      className="text-gray-600 hover:text-ocean p-0 h-auto font-normal text-left justify-start"
                      onClick={() => navigate('/insights/sustainability')}
                    >
                      {t('header.dropdown.solutions.sustainability')}
                    </Button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Global Stats */}
            <div className="bg-gradient-to-r from-ocean/5 to-secondary/5 rounded-2xl p-6 sm:p-8 mb-8 sm:mb-12">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-center">
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-ocean" />
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">130+</span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">{t('footer.stats.countriesServed')}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-ocean" />
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">500+</span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">{t('footer.stats.portLocations')}</div>
                </div>
                <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                  <div className="flex items-center justify-center space-x-2">
                    <Ship className="w-5 h-5 sm:w-6 sm:h-6 text-ocean" />
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">50M+</span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">{t('footer.stats.teuHandled')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-4 sm:py-6 overflow-hidden">
        {/* Animated bottom bar background */}
        <div className="absolute inset-0 bg-gradient-to-r from-ocean/20 via-transparent to-primary/20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ocean/60 to-transparent animate-pulse"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 lg:space-y-0">
              <p className="text-gray-400 text-xs sm:text-sm animate-fade-in">{t('footer.rights')}</p>
              <div className="flex flex-wrap gap-4 sm:gap-6 animate-fade-in">
                <Button 
                  variant="link" 
                  className="text-gray-400 hover:text-white p-0 h-auto text-xs sm:text-sm hover-scale story-link touch-target"
                  onClick={() => navigate('/legal/privacy-policy')}
                >
                  {t('footer.privacyPolicy')}
                </Button>
                <Button 
                  variant="link" 
                  className="text-gray-400 hover:text-white p-0 h-auto text-xs sm:text-sm hover-scale story-link touch-target"
                  onClick={() => navigate('/legal/terms-of-service')}
                >
                  {t('footer.termsOfService')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};