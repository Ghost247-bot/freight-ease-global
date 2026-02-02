import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/components/LanguageProvider';
import { 
  MapPin, 
  Ship, 
  Clock, 
  Globe, 
  Anchor, 
  ArrowRight,
  Container,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';

const content = {
  en: {
    hero: {
      title: "Global Ocean Routes",
      subtitle: "Navigate the world's busiest shipping lanes with our comprehensive ocean freight network",
      description: "Connect to major ports across six continents through our extensive network of ocean routes. From Asia-Pacific corridors to transatlantic passages, we provide reliable cargo transportation solutions."
    },
    routes: {
      title: "Major Shipping Routes",
      subtitle: "Explore our primary ocean freight corridors connecting global markets",
      items: [
        {
          name: "Asia-Europe Route",
          description: "Connect major Asian manufacturing hubs with European markets via the Suez Canal",
          ports: ["Shanghai", "Singapore", "Hamburg", "Rotterdam"],
          transitTime: "25-35 days",
          frequency: "Daily",
          cargo: "Electronics, Automotive, Consumer Goods"
        },
        {
          name: "Transpacific Route",
          description: "Direct connections between Asia and North American West Coast ports",
          ports: ["Hong Kong", "Tokyo", "Los Angeles", "Seattle"],
          transitTime: "12-18 days", 
          frequency: "3x Weekly",
          cargo: "Manufacturing, Technology, Raw Materials"
        },
        {
          name: "Transatlantic Route",
          description: "Traditional shipping corridor linking Europe and North America",
          ports: ["Liverpool", "Le Havre", "New York", "Boston"],
          transitTime: "8-12 days",
          frequency: "2x Weekly", 
          cargo: "Automotive, Machinery, Chemicals"
        },
        {
          name: "Asia-Americas Route",
          description: "Southern route connecting Asian markets with Latin American ports",
          ports: ["Busan", "Yokohama", "Long Beach", "Manzanillo"],
          transitTime: "15-22 days",
          frequency: "Weekly",
          cargo: "Electronics, Textiles, Food Products"
        }
      ]
    },
    features: {
      title: "Route Features & Benefits",
      items: [
        {
          icon: Shield,
          title: "Cargo Security",
          description: "Advanced tracking and security protocols across all major shipping lanes"
        },
        {
          icon: Clock,
          title: "Reliable Schedules",
          description: "Consistent departure and arrival times with 98% on-time performance"
        },
        {
          icon: Container,
          title: "Flexible Capacity",
          description: "Multiple container options from 20ft to 40ft high-cube containers"
        },
        {
          icon: Globe,
          title: "Global Coverage", 
          description: "Access to 200+ ports worldwide through our partner network"
        },
        {
          icon: TrendingUp,
          title: "Cost Efficiency",
          description: "Optimized routes and fuel management for competitive pricing"
        },
        {
          icon: Zap,
          title: "Digital Integration",
          description: "Real-time visibility and automated documentation processing"
        }
      ]
    },
    cta: {
      title: "Ready to Ship?",
      description: "Get instant quotes for your ocean freight requirements across our global route network.",
      button: "Get Ocean Freight Quote"
    }
  },
  es: {
    hero: {
      title: "Rutas Oceánicas Globales",
      subtitle: "Navega por las rutas marítimas más transitadas del mundo con nuestra amplia red de transporte oceánico",
      description: "Conéctate con los principales puertos de seis continentes a través de nuestra extensa red de rutas oceánicas. Desde corredores Asia-Pacífico hasta pasajes transatlánticos, proporcionamos soluciones confiables de transporte de carga."
    },
    routes: {
      title: "Rutas Marítimas Principales",
      subtitle: "Explora nuestros principales corredores de transporte oceánico que conectan mercados globales",
      items: [
        {
          name: "Ruta Asia-Europa",
          description: "Conecta los principales centros de manufactura asiáticos con mercados europeos vía Canal de Suez",
          ports: ["Shanghai", "Singapur", "Hamburgo", "Rotterdam"],
          transitTime: "25-35 días",
          frequency: "Diario",
          cargo: "Electrónicos, Automotriz, Bienes de Consumo"
        },
        {
          name: "Ruta Transpacífica",
          description: "Conexiones directas entre Asia y puertos de la Costa Oeste de América del Norte",
          ports: ["Hong Kong", "Tokio", "Los Ángeles", "Seattle"],
          transitTime: "12-18 días",
          frequency: "3x Semanal",
          cargo: "Manufactura, Tecnología, Materias Primas"
        },
        {
          name: "Ruta Transatlántica",
          description: "Corredor tradicional de envío que une Europa y América del Norte",
          ports: ["Liverpool", "Le Havre", "Nueva York", "Boston"],
          transitTime: "8-12 días",
          frequency: "2x Semanal",
          cargo: "Automotriz, Maquinaria, Químicos"
        },
        {
          name: "Ruta Asia-Américas",
          description: "Ruta sur que conecta mercados asiáticos con puertos latinoamericanos",
          ports: ["Busan", "Yokohama", "Long Beach", "Manzanillo"],
          transitTime: "15-22 días",
          frequency: "Semanal",
          cargo: "Electrónicos, Textiles, Productos Alimenticios"
        }
      ]
    },
    features: {
      title: "Características y Beneficios de las Rutas",
      items: [
        {
          icon: Shield,
          title: "Seguridad de Carga",
          description: "Protocolos avanzados de seguimiento y seguridad en todas las principales rutas marítimas"
        },
        {
          icon: Clock,
          title: "Horarios Confiables",
          description: "Tiempos consistentes de salida y llegada con 98% de puntualidad"
        },
        {
          icon: Container,
          title: "Capacidad Flexible",
          description: "Múltiples opciones de contenedores desde 20ft hasta contenedores de 40ft high-cube"
        },
        {
          icon: Globe,
          title: "Cobertura Global",
          description: "Acceso a más de 200 puertos mundiales a través de nuestra red de socios"
        },
        {
          icon: TrendingUp,
          title: "Eficiencia de Costos",
          description: "Rutas optimizadas y gestión de combustible para precios competitivos"
        },
        {
          icon: Zap,
          title: "Integración Digital",
          description: "Visibilidad en tiempo real y procesamiento automatizado de documentación"
        }
      ]
    },
    cta: {
      title: "¿Listo para Enviar?",
      description: "Obtén cotizaciones instantáneas para tus requerimientos de transporte oceánico en toda nuestra red global de rutas.",
      button: "Obtener Cotización de Transporte Oceánico"
    }
  }
};

const OceanRoutes = () => {
  const { language, setLanguage } = useLanguage();
  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      <Header currentLanguage={language} onLanguageChange={setLanguage} />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-ocean/5 to-cyan/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Ship className="w-6 h-6 text-ocean" />
              <Badge variant="secondary" className="bg-ocean/10 text-ocean border-ocean/20">
                Ocean Routes
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {t.hero.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* Major Routes Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.routes.title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.routes.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.routes.items.map((route, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-ocean/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Anchor className="w-6 h-6 text-ocean" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {route.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {route.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Ports:</span>
                      <div className="flex flex-wrap gap-1">
                        {route.ports.map((port, portIndex) => (
                          <Badge key={portIndex} variant="outline" className="text-xs">
                            {port}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{route.transitTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Ship className="w-4 h-4 text-muted-foreground" />
                        <span>{route.frequency}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-border">
                      <span className="text-xs text-muted-foreground font-medium">
                        Primary Cargo: {route.cargo}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.features.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.features.items.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="bg-card border-border text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-ocean" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-ocean to-cyan">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.cta.title}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t.cta.description}
            </p>
            <Button 
              size="lg" 
              className="bg-white text-ocean hover:bg-gray-100 px-8 py-3"
            >
              {t.cta.button}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OceanRoutes;