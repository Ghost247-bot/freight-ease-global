import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { QuoteModal } from '@/components/QuoteModal';
import { ArrowRight, Play, Truck, Ship, Plane } from 'lucide-react';
import heroImage from '@/assets/hero-logistics.jpg';

interface HeroSectionProps {
  language: string;
}

const content = {
  en: {
    title: "Global Logistics Solutions",
    subtitle: "Connecting your business to the world",
    description: "FreightEase delivers seamless container shipping, freight solutions, and supply chain management across 130+ countries. Track your cargo, book shipments, and optimize your logistics with our integrated platform.",
    cta1: "Get Started",
    cta2: "Watch Demo",
    trackPlaceholder: "Enter container/B/L number",
    trackButton: "Track",
    services: ["Ocean Freight", "Air Cargo", "Ground Transport", "Warehousing"],
    stats: [
      { value: "130+", label: "Countries" },
      { value: "500+", label: "Ports" },
      { value: "50M+", label: "TEU Handled" },
      { value: "99.8%", label: "On-time Delivery" }
    ]
  },
  es: {
    title: "Soluciones Logísticas Globales",
    subtitle: "Conectando su negocio con el mundo",
    description: "FreightEase ofrece transporte marítimo de contenedores, soluciones de carga y gestión de cadena de suministro en más de 130 países. Rastree su carga, reserve envíos y optimice su logística.",
    cta1: "Comenzar",
    cta2: "Ver Demo",
    trackPlaceholder: "Ingrese número de contenedor/B/L",
    trackButton: "Rastrear",
    services: ["Carga Marítima", "Carga Aérea", "Transporte Terrestre", "Almacenamiento"],
    stats: [
      { value: "130+", label: "Países" },
      { value: "500+", label: "Puertos" },
      { value: "50M+", label: "TEU Manejados" },
      { value: "99.8%", label: "Entrega Puntual" }
    ]
  },
  fr: {
    title: "Solutions Logistiques Mondiales",
    subtitle: "Connecter votre entreprise au monde",
    description: "FreightEase offre un transport maritime de conteneurs, des solutions de fret et une gestion de chaîne d'approvisionnement dans plus de 130 pays.",
    cta1: "Commencer",
    cta2: "Voir Démo",
    trackPlaceholder: "Entrez le numéro de conteneur/B/L",
    trackButton: "Suivre",
    services: ["Fret Maritime", "Fret Aérien", "Transport Terrestre", "Entreposage"],
    stats: [
      { value: "130+", label: "Pays" },
      { value: "500+", label: "Ports" },
      { value: "50M+", label: "EVP Traités" },
      { value: "99.8%", label: "Livraison Ponctuelle" }
    ]
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;
  const navigate = useNavigate();

  const handleWatchDemo = () => {
    // Open demo modal instead of external URL
    // For now, redirect to a demo page or open a demo modal
    window.open('/demo', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-16 sm:pt-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 sm:space-y-8 animate-fade-in">
            <div className="space-y-3 sm:space-y-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs sm:text-sm">
                <Ship className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Global Shipping Network
              </Badge>
              <h1 className="text-hero text-white leading-tight">
                {t.title}
              </h1>
              <p className="text-subtitle text-white/90 max-w-lg">
                {t.subtitle}
              </p>
              <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <QuoteModal 
                trigger={
                  <Button size="lg" className="bg-secondary hover:bg-secondary-hover text-white shadow-elegant touch-target">
                    {t.cta1}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Button>
                }
                title="Get Started - Free Quote"
              />
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm touch-target"
                onClick={handleWatchDemo}
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                {t.cta2}
              </Button>
            </div>

            {/* Service Icons */}
            <div className="flex flex-wrap gap-4 sm:gap-6 pt-4">
              {[
                { icon: Ship, label: t.services[0] },
                { icon: Plane, label: t.services[1] },
                { icon: Truck, label: t.services[2] },
              ].map((service, index) => (
                <div key={index} className="flex items-center space-x-2 text-white/90">
                  <service.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium">{service.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Tracking Card */}
          <div className="relative animate-fade-in">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-6 lg:p-8 shadow-elegant">
              <div className="space-y-4 sm:space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-ocean">Track Your Shipment</h3>
                  <p className="text-sm sm:text-base text-neutral">Enter your tracking number to get real-time updates</p>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      placeholder={t.trackPlaceholder}
                      className="flex-1 h-10 sm:h-12 text-base sm:text-lg border-ocean/20 focus:border-ocean"
                    />
                    <Button className="h-10 sm:h-12 px-4 sm:px-6 bg-ocean hover:bg-ocean/90 touch-target">
                      {t.trackButton}
                    </Button>
                  </div>
                  
                  {/* Quick Quote Button */}
                  <div className="pt-2 border-t border-gray-200">
                    <QuoteModal 
                      trigger={
                        <Button 
                          variant="outline" 
                          className="w-full h-10 sm:h-12 border-secondary text-secondary hover:bg-secondary hover:text-white touch-target"
                        >
                          Get Free Quote
                        </Button>
                      }
                      title="Quick Quote Request"
                    />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-gray-200">
                  {t.stats.map((stat, index) => (
                    <div key={index} className="text-center space-y-1">
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-ocean">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-neutral">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-secondary rounded-full animate-float shadow-card"></div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-ocean rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};