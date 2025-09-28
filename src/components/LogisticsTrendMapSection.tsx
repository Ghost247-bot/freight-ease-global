import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Globe, Zap, Shield, Leaf, Brain } from 'lucide-react';

interface LogisticsTrendMapSectionProps {
  language: string;
}

const content = {
  en: {
    title: "The Logistics Trend Map",
    subtitle: "Explore the key trends shaping the future of global logistics and supply chain management",
    exploreAll: "Explore all trends",
    trends: [
      {
        id: 1,
        icon: Globe,
        title: "Global Trade Digitalization",
        description: "Digital transformation accelerating cross-border commerce through automated documentation and blockchain verification.",
        impact: "High",
        color: "text-green-800",
        bgColor: "bg-green-100"
      },
      {
        id: 2,
        icon: Leaf,
        title: "Sustainable Shipping",
        description: "Green technologies and alternative fuels driving the transition to carbon-neutral maritime transportation.",
        impact: "Critical",
        color: "text-green-600",
        bgColor: "bg-green-100"
      },
      {
        id: 3,
        icon: Brain,
        title: "AI-Powered Optimization",
        description: "Artificial intelligence revolutionizing route planning, cargo management, and predictive maintenance.",
        impact: "High",
        color: "text-purple-600",
        bgColor: "bg-purple-100"
      },
      {
        id: 4,
        icon: Zap,
        title: "Real-time Visibility",
        description: "IoT sensors and satellite tracking providing end-to-end supply chain transparency and control.",
        impact: "Medium",
        color: "text-orange-600",
        bgColor: "bg-orange-100"
      },
      {
        id: 5,
        icon: Shield,
        title: "Supply Chain Resilience",
        description: "Building robust networks that can adapt and respond to global disruptions and unexpected challenges.",
        impact: "Critical",
        color: "text-red-600",
        bgColor: "bg-red-100"
      },
      {
        id: 6,
        icon: TrendingUp,
        title: "E-commerce Integration",
        description: "Seamless connection between online retail platforms and global logistics networks for faster delivery.",
        impact: "High",
        color: "text-indigo-600",
        bgColor: "bg-indigo-100"
      }
    ]
  },
  es: {
    title: "El Mapa de Tendencias Logísticas",
    subtitle: "Explore las tendencias clave que están dando forma al futuro de la logística global y la gestión de la cadena de suministro",
    exploreAll: "Explorar todas las tendencias",
    trends: [
      {
        id: 1,
        icon: Globe,
        title: "Digitalización del Comercio Global",
        description: "La transformación digital acelera el comercio transfronterizo a través de documentación automatizada y verificación blockchain.",
        impact: "Alto",
        color: "text-green-800",
        bgColor: "bg-green-100"
      },
      {
        id: 2,
        icon: Leaf,
        title: "Transporte Sostenible",
        description: "Tecnologías verdes y combustibles alternativos impulsan la transición al transporte marítimo neutral en carbono.",
        impact: "Crítico",
        color: "text-green-600",
        bgColor: "bg-green-100"
      },
      {
        id: 3,
        icon: Brain,
        title: "Optimización con IA",
        description: "La inteligencia artificial revoluciona la planificación de rutas, gestión de carga y mantenimiento predictivo.",
        impact: "Alto",
        color: "text-purple-600",
        bgColor: "bg-purple-100"
      },
      {
        id: 4,
        icon: Zap,
        title: "Visibilidad en Tiempo Real",
        description: "Sensores IoT y seguimiento satelital proporcionan transparencia y control de extremo a extremo de la cadena de suministro.",
        impact: "Medio",
        color: "text-orange-600",
        bgColor: "bg-orange-100"
      },
      {
        id: 5,
        icon: Shield,
        title: "Resistencia de la Cadena de Suministro",
        description: "Construcción de redes robustas que pueden adaptarse y responder a disrupciones globales y desafíos inesperados.",
        impact: "Crítico",
        color: "text-red-600",
        bgColor: "bg-red-100"
      },
      {
        id: 6,
        icon: TrendingUp,
        title: "Integración de E-commerce",
        description: "Conexión perfecta entre plataformas de venta online y redes logísticas globales para entregas más rápidas.",
        impact: "Alto",
        color: "text-indigo-600",
        bgColor: "bg-indigo-100"
      }
    ]
  }
};

export const LogisticsTrendMapSection: React.FC<LogisticsTrendMapSectionProps> = ({ language }) => {
  const [selectedTrend, setSelectedTrend] = useState<number | null>(null);
  const t = content[language as keyof typeof content] || content.en;

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'critical':
      case 'crítico':
        return 'bg-red-500 text-white';
      case 'high':
      case 'alto':
        return 'bg-yellow-500 text-white';
      case 'medium':
      case 'medio':
        return 'bg-green-700 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div className="max-w-3xl mb-8 lg:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          <Button 
            className="self-start lg:self-end bg-primary hover:bg-primary-hover text-primary-foreground"
          >
            {t.exploreAll}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Trends Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.trends.map((trend) => {
            const IconComponent = trend.icon;
            const isSelected = selectedTrend === trend.id;
            
            return (
              <Card 
                key={trend.id}
                className={`group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  isSelected ? 'ring-2 ring-primary shadow-lg' : ''
                }`}
                onClick={() => setSelectedTrend(isSelected ? null : trend.id)}
              >
                <CardContent className="p-6">
                  {/* Icon and Impact Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${trend.bgColor} p-3 rounded-lg`}>
                      <IconComponent className={`w-6 h-6 ${trend.color}`} />
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(trend.impact)}`}>
                      {trend.impact}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {trend.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {trend.description}
                  </p>

                  {/* Expand Indicator */}
                  <div className="flex items-center justify-between">
                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: isSelected ? '100%' : '30%' }}
                      />
                    </div>
                    <ArrowRight 
                      className={`ml-3 w-4 h-4 transition-transform duration-300 ${
                        isSelected ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`} 
                    />
                  </div>

                  {/* Extended Content */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-muted-foreground">Implementation Timeline: 2025-2027</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-muted-foreground">Industry Adoption: Growing rapidly</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-muted-foreground">Key Benefits: Efficiency, sustainability, visibility</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {language === 'es' ? 'Manténgase Adelante de las Tendencias' : 'Stay Ahead of the Trends'}
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              {language === 'es' 
                ? 'Descubra cómo nuestras soluciones logísticas incorporan las últimas innovaciones para mantener su negocio competitivo.'
                : 'Discover how our logistics solutions incorporate the latest innovations to keep your business competitive.'
              }
            </p>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-hover text-primary-foreground"
              onClick={() => window.location.href = '/solutions'}
            >
              {language === 'es' ? 'Explorar Soluciones' : 'Explore Solutions'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};