import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QuoteModal } from '@/components/QuoteModal';
import { 
  Ship, 
  Plane, 
  Truck, 
  Warehouse, 
  Package, 
  Globe,
  ArrowRight,
  Clock,
  Shield,
  TrendingUp
} from 'lucide-react';

interface ServicesSectionProps {
  language: string;
}

const content = {
  en: {
    title: "Comprehensive Logistics Services",
    subtitle: "End-to-end solutions for your global supply chain",
    services: [
      {
        icon: Ship,
        title: "Ocean Freight",
        description: "Full container load (FCL) and less container load (LCL) services across all major trade routes.",
        features: ["Global port coverage", "Customs clearance", "Door-to-door delivery"],
        badge: "Most Popular"
      },
      {
        icon: Plane,
        title: "Air Cargo",
        description: "Fast and reliable air freight solutions for time-sensitive shipments worldwide.",
        features: ["Express delivery", "Temperature controlled", "Charter services"],
        badge: "Fastest"
      },
      {
        icon: Truck,
        title: "Ground Transport",
        description: "Comprehensive road freight services including FTL, LTL, and last-mile delivery.",
        features: ["Real-time tracking", "Cross-border", "Specialized cargo"],
        badge: "Flexible"
      },
      {
        icon: Warehouse,
        title: "Warehousing",
        description: "Strategic warehouse locations with advanced inventory management systems.",
        features: ["Multi-channel fulfillment", "Pick & pack", "Distribution"],
        badge: "Scalable"
      }
    ],
    cta: "Explore All Services",
    stats: [
      { icon: Globe, value: "130+", label: "Countries Served" },
      { icon: Clock, value: "24/7", label: "Customer Support" },
      { icon: Shield, value: "99.8%", label: "Cargo Safety" },
      { icon: TrendingUp, value: "15%", label: "Cost Savings" }
    ]
  },
  es: {
    title: "Servicios Logísticos Integrales",
    subtitle: "Soluciones completas para su cadena de suministro global",
    services: [
      {
        icon: Ship,
        title: "Transporte Marítimo",
        description: "Servicios de carga completa (FCL) y carga agrupada (LCL) en todas las rutas comerciales principales.",
        features: ["Cobertura portuaria global", "Despacho de aduanas", "Entrega puerta a puerta"],
        badge: "Más Popular"
      },
      {
        icon: Plane,
        title: "Carga Aérea",
        description: "Soluciones de carga aérea rápidas y confiables para envíos urgentes en todo el mundo.",
        features: ["Entrega express", "Control de temperatura", "Servicios charter"],
        badge: "Más Rápido"
      },
      {
        icon: Truck,
        title: "Transporte Terrestre",
        description: "Servicios completos de transporte por carretera incluyendo FTL, LTL y entrega de última milla.",
        features: ["Seguimiento en tiempo real", "Transfronterizo", "Carga especializada"],
        badge: "Flexible"
      },
      {
        icon: Warehouse,
        title: "Almacenamiento",
        description: "Ubicaciones estratégicas de almacenes con sistemas avanzados de gestión de inventario.",
        features: ["Cumplimiento multicanal", "Picking y packing", "Distribución"],
        badge: "Escalable"
      }
    ],
    cta: "Explorar Todos los Servicios",
    stats: [
      { icon: Globe, value: "130+", label: "Países Atendidos" },
      { icon: Clock, value: "24/7", label: "Soporte al Cliente" },
      { icon: Shield, value: "99.8%", label: "Seguridad de Carga" },
      { icon: TrendingUp, value: "15%", label: "Ahorro de Costos" }
    ]
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;
  const navigate = useNavigate();

  const serviceRoutes = {
    'Ocean Freight': '/services/ocean-freight',
    'Air Cargo': '/services/air-cargo', 
    'Ground Transport': '/services/ground-transport',
    'Warehousing': '/services/warehousing',
    'Transporte Marítimo': '/services/ocean-freight',
    'Carga Aérea': '/services/air-cargo',
    'Transporte Terrestre': '/services/ground-transport',
    'Almacenamiento': '/services/warehousing'
  };

  const handleServiceLearnMore = (serviceTitle: string) => {
    const route = serviceRoutes[serviceTitle as keyof typeof serviceRoutes];
    if (route) {
      navigate(route);
    }
  };

  return (
    <section className="py-20 bg-gradient-light">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-ocean">{t.title}</h2>
          <p className="text-xl text-neutral max-w-3xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {t.services.map((service, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 border-0 shadow-sm hover:-translate-y-2">
              <CardHeader className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-ocean rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <Badge 
                    variant="secondary" 
                    className="absolute -top-2 -right-8 bg-secondary text-white text-xs"
                  >
                    {service.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-ocean">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-neutral text-center">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                      <span className="text-neutral">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-6 group-hover:bg-ocean group-hover:text-white transition-colors duration-300"
                  onClick={() => handleServiceLearnMore(service.title)}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {t.stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center mx-auto">
                <stat.icon className="w-6 h-6 text-ocean" />
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-ocean">{stat.value}</div>
                <div className="text-sm text-neutral">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-ocean hover:bg-ocean/90 text-white shadow-ocean"
            onClick={() => navigate('/services')}
          >
            {t.cta}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};