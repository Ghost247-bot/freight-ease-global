import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QuoteModal } from '@/components/QuoteModal';
import { handlePhoneCall, handleEmailClick } from '@/utils/interactions';
import { 
  ArrowRight, 
  Phone, 
  Calendar, 
  MessageCircle, 
  PlayCircle,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';

interface CTASectionProps {
  language: string;
}

const content = {
  en: {
    title: "Ready to Transform Your Logistics?",
    subtitle: "Join thousands of companies already using FreightEase to streamline their global supply chain operations.",
    description: "Get started today with a personalized consultation and see how we can optimize your logistics operations.",
    
    primaryCTA: {
      title: "Get Started Now",
      description: "Book a free consultation with our logistics experts",
      button: "Start Free Consultation",
      features: ["Free 30-minute consultation", "Custom logistics audit", "Personalized recommendations"]
    },
    
    secondaryCTA: {
      title: "See FreightEase in Action",
      description: "Watch a live demo of our platform",
      button: "Watch Demo",
      features: ["15-minute product tour", "Real-time tracking demo", "Q&A with experts"]
    },
    
    contactOptions: [
      {
        icon: Phone,
        title: "Call Us",
        description: "Speak with our sales team",
        action: "+1 (800) 123-4567",
        availability: "Mon-Fri 8AM-8PM EST"
      },
      {
        icon: MessageCircle,
        title: "Live Chat",
        description: "Chat with our support team",
        action: "Start Chat",
        availability: "24/7 Available"
      },
      {
        icon: Calendar,
        title: "Schedule Meeting",
        description: "Book a personalized demo",
        action: "Book Now",
        availability: "Next available: Today"
      }
    ],
    
    stats: [
      { icon: Clock, value: "5 min", label: "Average setup time" },
      { icon: Users, value: "500+", label: "Onboarded this month" },
      { icon: CheckCircle, value: "99%", label: "Customer satisfaction" }
    ]
  },
  es: {
    title: "¿Listo para Transformar su Logística?",
    subtitle: "Únase a miles de empresas que ya usan FreightEase para optimizar sus operaciones de cadena de suministro global.",
    description: "Comience hoy con una consulta personalizada y vea cómo podemos optimizar sus operaciones logísticas.",
    
    primaryCTA: {
      title: "Comience Ahora",
      description: "Reserve una consulta gratuita con nuestros expertos en logística",
      button: "Iniciar Consulta Gratuita",
      features: ["Consulta gratuita de 30 minutos", "Auditoría logística personalizada", "Recomendaciones personalizadas"]
    },
    
    secondaryCTA: {
      title: "Vea FreightEase en Acción",
      description: "Vea una demostración en vivo de nuestra plataforma",
      button: "Ver Demostración",
      features: ["Tour del producto de 15 minutos", "Demo de seguimiento en tiempo real", "P&R con expertos"]
    },
    
    contactOptions: [
      {
        icon: Phone,
        title: "Llámenos",
        description: "Hable con nuestro equipo de ventas",
        action: "+1 (800) 123-4567",
        availability: "Lun-Vie 8AM-8PM EST"
      },
      {
        icon: MessageCircle,
        title: "Chat en Vivo",
        description: "Chatea con nuestro equipo de soporte",
        action: "Iniciar Chat",
        availability: "24/7 Disponible"
      },
      {
        icon: Calendar,
        title: "Programar Reunión",
        description: "Reserve una demo personalizada",
        action: "Reservar Ahora",
        availability: "Próximo disponible: Hoy"
      }
    ],
    
    stats: [
      { icon: Clock, value: "5 min", label: "Tiempo promedio de configuración" },
      { icon: Users, value: "500+", label: "Incorporados este mes" },
      { icon: CheckCircle, value: "99%", label: "Satisfacción del cliente" }
    ]
  }
};

export const CTASection: React.FC<CTASectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;

  const handleWatchDemo = () => {
    // Open demo modal instead of external URL
    // For now, redirect to a demo page or open a demo modal
    window.open('/demo', '_blank');
  };

  const handleContactAction = (option: { title: string; action: string }) => {
    switch (option.title) {
      case 'Call Us':
      case 'Llámenos':
        handlePhoneCall('+1-800-123-4567');
        break;
      case 'Live Chat':
      case 'Chat en Vivo':
        // Open chat widget - implement with your preferred chat service
        // For now, open a chat interface or redirect to chat page
        window.open('/chat', '_blank');
        break;
      case 'Schedule Meeting':
      case 'Programar Reunión':
        // Open calendar booking - implement with your preferred booking service
        // For now, open a booking interface or redirect to booking page
        window.open('/booking', '_blank');
        break;
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean">{t.title}</h2>
          <p className="text-lg sm:text-xl text-neutral max-w-3xl mx-auto">{t.subtitle}</p>
          <p className="text-base sm:text-lg text-neutral max-w-2xl mx-auto">{t.description}</p>
        </div>

        {/* Main CTA Cards */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Primary CTA */}
          <Card className="group hover:shadow-elegant transition-all duration-300 border-2 border-ocean/20 hover:border-ocean/40 overflow-hidden">
            <CardContent className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
              <div className="space-y-2 sm:space-y-3">
                <Badge className="bg-secondary text-white text-xs sm:text-sm">Recommended</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-ocean">{t.primaryCTA.title}</h3>
                <p className="text-sm sm:text-base text-neutral">{t.primaryCTA.description}</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                {t.primaryCTA.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-neutral">{feature}</span>
                  </div>
                ))}
              </div>
              
              <QuoteModal 
                trigger={
                  <Button 
                    size="lg" 
                    className="w-full bg-ocean hover:bg-ocean/90 text-white shadow-ocean group-hover:shadow-elegant transition-all duration-300 touch-target"
                  >
                    {t.primaryCTA.button}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Button>
                }
                title="Free Consultation - Get Quote"
              />
            </CardContent>
          </Card>

          {/* Secondary CTA */}
          <Card className="group hover:shadow-elegant transition-all duration-300 border-2 border-secondary/20 hover:border-secondary/40 overflow-hidden">
            <CardContent className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
              <div className="space-y-2 sm:space-y-3">
                <Badge variant="outline" className="border-secondary text-secondary text-xs sm:text-sm">Popular</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-ocean">{t.secondaryCTA.title}</h3>
                <p className="text-sm sm:text-base text-neutral">{t.secondaryCTA.description}</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                {t.secondaryCTA.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                    <PlayCircle className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-neutral">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg" 
                variant="outline"
                className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white group-hover:shadow-card transition-all duration-300 touch-target"
                onClick={handleWatchDemo}
              >
                {t.secondaryCTA.button}
                <PlayCircle className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Options */}
        <div className="bg-gradient-light rounded-3xl p-4 sm:p-6 lg:p-8 mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-ocean mb-2">Or Contact Us Directly</h3>
            <p className="text-sm sm:text-base text-neutral">Choose the way that works best for you</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {t.contactOptions.map((option, index) => (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 border-0">
                <CardContent className="p-4 sm:p-6 text-center space-y-3 sm:space-y-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-ocean/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-ocean group-hover:text-white transition-colors duration-300">
                    <option.icon className="w-5 h-5 sm:w-6 sm:h-6 text-ocean group-hover:text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm sm:text-base font-semibold text-ocean">{option.title}</h4>
                    <p className="text-xs sm:text-sm text-neutral">{option.description}</p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group-hover:bg-ocean group-hover:text-white group-hover:border-ocean touch-target"
                      onClick={() => handleContactAction(option)}
                    >
                      {option.action}
                    </Button>
                    <p className="text-xs text-neutral">{option.availability}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust Stats */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 lg:space-x-8 bg-white rounded-2xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6 shadow-card">
            {t.stats.map((stat, index) => (
              <React.Fragment key={index}>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-ocean/10 rounded-full flex items-center justify-center">
                    <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-ocean" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg sm:text-xl font-bold text-ocean">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-neutral">{stat.label}</div>
                  </div>
                </div>
                {index < t.stats.length - 1 && (
                  <div className="w-full sm:w-px h-px sm:h-12 bg-border"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};