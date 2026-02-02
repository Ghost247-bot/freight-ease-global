import React from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { QuoteModal } from '@/components/QuoteModal';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/components/LanguageProvider';
import heroLogistics from '@/assets/hero-logistics.jpg';

interface MaerskHeroSectionProps {
  language: string;
}

export const MaerskHeroSection: React.FC<MaerskHeroSectionProps> = ({ language }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/services/ground-transport');
  };

  return (
    <section className="relative h-[600px] bg-cover bg-center bg-no-repeat overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroLogistics})`
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          {/* Main Title */}
          <h1 className="text-4xl lg:text-5xl font-light mb-6 leading-tight animate-slide-in-left">
            {t('hero.title')}
          </h1>

          {/* Description */}
          <p className="text-lg lg:text-xl mb-4 leading-relaxed font-light animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            {t('hero.description')}
          </p>

          {/* Subtitle */}
          <p className="text-base mb-8 font-light animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
            {t('hero.subtitle')}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-in-up" style={{ animationDelay: '0.6s' }}>
            <QuoteModal 
              trigger={
                <Button 
                  size="lg"
                  className="bg-white text-black hover:bg-gray-100 px-8 py-3 font-medium"
                >
                  {t('hero.primaryButton')}
                </Button>
              }
              title={t('hero.primaryButton')}
            />
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black px-8 py-3 font-medium"
              onClick={handleLearnMore}
            >
              {t('hero.secondaryButton')}
            </Button>
          </div>

          {/* Service Highlights */}
          <div className="flex flex-wrap gap-6 animate-slide-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-base font-medium">{t('hero.services.dedicated')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-base font-medium">{t('hero.services.whiteGlove')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-base font-medium">{t('hero.services.expedited')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};