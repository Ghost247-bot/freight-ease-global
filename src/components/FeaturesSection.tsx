import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Monitor, 
  Smartphone, 
  BarChart3, 
  Shield, 
  Clock, 
  Zap,
  Globe,
  Users,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface FeaturesSectionProps {
  language: string;
}

const content = {
  en: {
    title: "Why Choose FreightEase?",
    subtitle: "Advanced technology and human expertise working together to deliver exceptional logistics solutions",
    features: [
      {
        icon: Monitor,
        title: "Digital Platform",
        description: "Real-time visibility and control over your entire supply chain through our intuitive platform.",
        benefits: ["Live tracking", "Automated alerts", "Document management"],
        badge: "Most Popular"
      },
      {
        icon: BarChart3,
        title: "Data Analytics",
        description: "Make informed decisions with comprehensive analytics and business intelligence tools.",
        benefits: ["Performance metrics", "Cost optimization", "Predictive insights"],
        badge: "Smart"
      },
      {
        icon: Shield,
        title: "Security & Compliance",
        description: "Industry-leading security measures and full regulatory compliance across all markets.",
        benefits: ["ISO certified", "GDPR compliant", "24/7 monitoring"],
        badge: "Secure"
      },
      {
        icon: Zap,
        title: "Speed & Efficiency",
        description: "Streamlined processes and optimized routes to ensure faster delivery times.",
        benefits: ["Express options", "Route optimization", "Priority handling"],
        badge: "Fast"
      }
    ],
    stats: [
      { icon: Globe, value: "130+", label: "Countries Served", description: "Global network coverage" },
      { icon: Users, value: "10K+", label: "Happy Customers", description: "Trusted worldwide" },
      { icon: Clock, value: "99.8%", label: "On-time Delivery", description: "Reliable service" },
      { icon: CheckCircle, value: "24/7", label: "Customer Support", description: "Always available" }
    ],
    cta: "Discover Our Platform"
  },
  es: {
    title: "¿Por Qué Elegir FreightEase?",
    subtitle: "Tecnología avanzada y experiencia humana trabajando juntas para ofrecer soluciones logísticas excepcionales",
    features: [
      {
        icon: Monitor,
        title: "Plataforma Digital",
        description: "Visibilidad y control en tiempo real de toda su cadena de suministro a través de nuestra plataforma intuitiva.",
        benefits: ["Seguimiento en vivo", "Alertas automatizadas", "Gestión de documentos"],
        badge: "Más Popular"
      },
      {
        icon: BarChart3,
        title: "Análisis de Datos",
        description: "Tome decisiones informadas con herramientas integrales de análisis e inteligencia empresarial.",
        benefits: ["Métricas de rendimiento", "Optimización de costos", "Perspectivas predictivas"],
        badge: "Inteligente"
      },
      {
        icon: Shield,
        title: "Seguridad y Cumplimiento",
        description: "Medidas de seguridad líderes en la industria y cumplimiento regulatorio completo en todos los mercados.",
        benefits: ["Certificado ISO", "Cumple GDPR", "Monitoreo 24/7"],
        badge: "Seguro"
      },
      {
        icon: Zap,
        title: "Velocidad y Eficiencia",
        description: "Procesos optimizados y rutas mejoradas para garantizar tiempos de entrega más rápidos.",
        benefits: ["Opciones express", "Optimización de rutas", "Manejo prioritario"],
        badge: "Rápido"
      }
    ],
    stats: [
      { icon: Globe, value: "130+", label: "Países Atendidos", description: "Cobertura de red global" },
      { icon: Users, value: "10K+", label: "Clientes Satisfechos", description: "Confiado mundialmente" },
      { icon: Clock, value: "99.8%", label: "Entrega Puntual", description: "Servicio confiable" },
      { icon: CheckCircle, value: "24/7", label: "Soporte al Cliente", description: "Siempre disponible" }
    ],
    cta: "Descubra Nuestra Plataforma"
  }
};

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean">{t.title}</h2>
          <p className="text-lg sm:text-xl text-neutral max-w-4xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {t.features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 border-0 shadow-card overflow-hidden">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-gradient-ocean rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-white">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-2xl text-ocean">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-neutral text-lg leading-relaxed">{feature.description}</p>
                <div className="space-y-3">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span className="text-neutral font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="group-hover:bg-ocean group-hover:text-white transition-colors duration-300 mt-4"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-light rounded-3xl p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                  <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-ocean" />
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ocean">{stat.value}</div>
                  <div className="text-base sm:text-lg font-semibold text-navy">{stat.label}</div>
                  <div className="text-xs sm:text-sm text-neutral">{stat.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <Button size="lg" className="bg-ocean hover:bg-ocean/90 text-white shadow-ocean touch-target">
            {t.cta}
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};