import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LifeBuoy, BookOpen, GraduationCap, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface MaerskServiceCardsProps {
  language: string;
}

export const MaerskServiceCards: React.FC<MaerskServiceCardsProps> = ({ language }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section 
      ref={elementRef}
      className={`py-16 bg-gray-50 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* How to get started */}
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover-scale animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-8 space-y-6">
              <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center">
                <LifeBuoy className="w-6 h-6 text-ocean" />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {t('serviceCards.howToStart.title')}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t('serviceCards.howToStart.description')}
                </p>
              </div>

              <Button 
                className="bg-black hover:bg-gray-800 text-white w-full justify-between group"
                onClick={() => navigate('/services')}
              >
                <span>{t('serviceCards.howToStart.button')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Ready to book */}
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover-scale animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-8 space-y-6">
              <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-ocean" />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {t('serviceCards.readyToBook.title')}
                </h3>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">
                    {t('serviceCards.readyToBook.description')}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {t('serviceCards.readyToBook.subtitle')}
                  </p>
                </div>
              </div>

              <Button 
                className="bg-black hover:bg-gray-800 text-white w-full justify-between group"
                onClick={() => navigate('/booking')}
              >
                <span>{t('serviceCards.readyToBook.button')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Become a logistics expert */}
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative hover-scale animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-ocean" />
                </div>
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                  <span className="sr-only">{t('common.close')}</span>
                </button>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {t('serviceCards.becomeExpert.title')}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t('serviceCards.becomeExpert.description')}
                </p>
              </div>

              <Button 
                className="bg-black hover:bg-gray-800 text-white w-full justify-between group"
                onClick={() => navigate('/insights')}
              >
                <span>{t('serviceCards.becomeExpert.button')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};