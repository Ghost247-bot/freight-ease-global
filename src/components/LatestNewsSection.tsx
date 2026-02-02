import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

import { useLanguage } from '@/components/LanguageProvider';
import { useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import logisticsGreen from '@/assets/logistics-green.jpg';
import logisticsAi from '@/assets/logistics-ai.jpg';
import logisticsRoutes from '@/assets/logistics-routes.jpg';
import logisticsAutomation from '@/assets/logistics-automation.jpg';
import logisticsAfrica from '@/assets/logistics-africa.jpg';
import logisticsBlockchain from '@/assets/logistics-blockchain.jpg';

interface LatestNewsSectionProps {
  language: string;
}

export const LatestNewsSection: React.FC<LatestNewsSectionProps> = ({ language }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const content = {
    en: {
      news: [
        {
          id: 1,
          category: "Sustainability",
          title: "Green Shipping Initiative Reduces Carbon Emissions by 30%",
          excerpt: "Our latest sustainability efforts have achieved significant reductions in maritime transportation emissions through innovative fuel technologies and optimized routing.",
          date: "2025-01-15",
          readTime: "3 min read",
          image: "logistics-green"
        },
        {
          id: 2,
          category: "Technology",
          title: "AI-Powered Supply Chain Optimization Launches Globally",
          excerpt: "Revolutionary artificial intelligence technology now predicts and prevents supply chain disruptions across our global network of shipping routes.",
          date: "2024-01-12",
          readTime: "5 min read",
          image: "logistics-ai"
        },
        {
          id: 3,
          category: "Industry",
          title: "New Trade Routes Connect Europe and Asia",
          excerpt: "Expanded shipping corridors now provide faster, more efficient connections between major European and Asian markets, reducing delivery times by 20%.",
          date: "2024-01-10",
          readTime: "4 min read",
          image: "logistics-routes"
        },
        {
          id: 4,
          category: "Innovation",
          title: "Automated Port Operations Increase Efficiency by 40%",
          excerpt: "Robotic cargo handling systems and automated cranes revolutionize port operations worldwide.",
          date: "2024-01-08",
          readTime: "3 min read",
          image: "logistics-automation"
        },
        {
          id: 5,
          category: "Partnership",
          title: "Strategic Alliance Expands African Trade Network",
          excerpt: "New partnerships with regional carriers strengthen logistics capabilities across African markets.",
          date: "2024-01-05",
          readTime: "2 min read",
          image: "logistics-africa"
        },
        {
          id: 6,
          category: "Digital",
          title: "Blockchain Technology Enhances Supply Chain Transparency",
          excerpt: "Implementation of distributed ledger technology provides end-to-end visibility and security.",
          date: "2024-01-03",
          readTime: "4 min read",
          image: "logistics-blockchain"
        },
        {
          id: 7,
          category: "Sustainability",
          title: "Zero-Emission Vessels Begin Commercial Operations",
          excerpt: "First fleet of hydrogen-powered cargo ships starts operation on major shipping lanes, marking a milestone in clean maritime transport.",
          date: "2024-01-20",
          readTime: "6 min read",
          image: "logistics-green"
        },
        {
          id: 8,
          category: "Technology",
          title: "IoT Sensors Monitor Cargo Conditions in Real-Time",
          excerpt: "Advanced sensor networks provide unprecedented visibility into temperature, humidity, and location tracking for sensitive shipments.",
          date: "2024-01-18",
          readTime: "4 min read",
          image: "logistics-ai"
        },
        {
          id: 9,
          category: "Industry",
          title: "Arctic Shipping Routes Open New Trade Possibilities",
          excerpt: "Climate change creates new northern passages, offering shorter routes between Asia and Europe during summer months.",
          date: "2024-01-16",
          readTime: "5 min read",
          image: "logistics-routes"
        },
        {
          id: 10,
          category: "Innovation",
          title: "Drone Technology Revolutionizes Last-Mile Delivery",
          excerpt: "Autonomous aerial vehicles now handle urgent deliveries to remote locations, reducing costs and improving speed.",
          date: "2024-01-14",
          readTime: "3 min read",
          image: "logistics-automation"
        }
      ]
    },
    es: {
      news: [
        {
          id: 1,
          category: "Sostenibilidad",
          title: "Iniciativa de Transporte Verde Reduce Emisiones de Carbono en 30%",
          excerpt: "Nuestros últimos esfuerzos de sostenibilidad han logrado reducciones significativas en las emisiones del transporte marítimo a través de tecnologías de combustible innovadoras y enrutamiento optimizado.",
          date: "2024-01-15",
          readTime: "3 min de lectura",
          image: "logistics-green"
        },
        {
          id: 2,
          category: "Tecnología",
          title: "Optimización de Cadena de Suministro con IA se Lanza Globalmente",
          excerpt: "La tecnología revolucionaria de inteligencia artificial ahora predice y previene interrupciones en la cadena de suministro en nuestra red global de rutas de envío.",
          date: "2024-01-12",
          readTime: "5 min de lectura",
          image: "logistics-ai"
        },
        {
          id: 3,
          category: "Industria",
          title: "Nuevas Rutas Comerciales Conectan Europa y Asia",
          excerpt: "Los corredores de envío ampliados ahora proporcionan conexiones más rápidas y eficientes entre los principales mercados europeos y asiáticos, reduciendo los tiempos de entrega en un 20%.",
          date: "2024-01-10",
          readTime: "4 min de lectura",
          image: "logistics-routes"
        },
        {
          id: 4,
          category: "Innovación",
          title: "Operaciones Portuarias Automatizadas Aumentan Eficiencia en 40%",
          excerpt: "Los sistemas robóticos de manejo de carga y grúas automatizadas revolucionan las operaciones portuarias en todo el mundo.",
          date: "2024-01-08",
          readTime: "3 min de lectura",
          image: "logistics-automation"
        },
        {
          id: 5,
          category: "Alianza",
          title: "Alianza Estratégica Expande Red Comercial Africana",
          excerpt: "Nuevas asociaciones con transportistas regionales fortalecen las capacidades logísticas en los mercados africanos.",
          date: "2024-01-05",
          readTime: "2 min de lectura",
          image: "logistics-africa"
        },
        {
          id: 6,
          category: "Digital",
          title: "Tecnología Blockchain Mejora Transparencia de Cadena de Suministro",
          excerpt: "La implementación de tecnología de libro mayor distribuido proporciona visibilidad y seguridad de extremo a extremo.",
          date: "2024-01-03",
          readTime: "4 min de lectura",
          image: "logistics-blockchain"
        },
        {
          id: 7,
          category: "Sostenibilidad",
          title: "Buques de Cero Emisiones Comienzan Operaciones Comerciales",
          excerpt: "Primera flota de buques de carga alimentados por hidrógeno inicia operaciones en rutas principales, marcando un hito en el transporte marítimo limpio.",
          date: "2024-01-20",
          readTime: "6 min de lectura",
          image: "logistics-green"
        },
        {
          id: 8,
          category: "Tecnología",
          title: "Sensores IoT Monitorean Condiciones de Carga en Tiempo Real",
          excerpt: "Redes avanzadas de sensores proporcionan visibilidad sin precedentes del seguimiento de temperatura, humedad y ubicación para envíos sensibles.",
          date: "2024-01-18",
          readTime: "4 min de lectura",
          image: "logistics-ai"
        },
        {
          id: 9,
          category: "Industria",
          title: "Rutas de Navegación Ártica Abren Nuevas Posibilidades Comerciales",
          excerpt: "El cambio climático crea nuevos pasajes del norte, ofreciendo rutas más cortas entre Asia y Europa durante los meses de verano.",
          date: "2024-01-16",
          readTime: "5 min de lectura",
          image: "logistics-routes"
        },
        {
          id: 10,
          category: "Innovación",
          title: "Tecnología de Drones Revoluciona Entrega de Última Milla",
          excerpt: "Vehículos aéreos autónomos ahora manejan entregas urgentes a ubicaciones remotas, reduciendo costos y mejorando velocidad.",
          date: "2024-01-14",
          readTime: "3 min de lectura",
          image: "logistics-automation"
        }
      ]
    }
  };
  
  const newsContent = content[language as keyof typeof content] || content.en;
  
  // Safety check - if newsContent or newsContent.news is undefined, use English fallback
  const safeNewsContent = newsContent?.news ? newsContent : content.en;

  // Image mapping
  const imageMap = {
    'logistics-green': logisticsGreen,
    'logistics-ai': logisticsAi,
    'logistics-routes': logisticsRoutes,
    'logistics-automation': logisticsAutomation,
    'logistics-africa': logisticsAfrica,
    'logistics-blockchain': logisticsBlockchain,
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section 
      ref={elementRef}
      className={`py-12 sm:py-16 bg-background transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 sm:mb-12">
          <div className="max-w-2xl mb-4 sm:mb-6 lg:mb-0">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
              {t('news.title')}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t('news.subtitle')}
            </p>
          </div>
          <Button 
            className="self-start lg:self-end bg-primary hover:bg-primary-hover text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 touch-target"
            onClick={() => navigate('/insights')}
          >
            {t('news.viewAll')}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* News Slider */}
        <Carousel className="w-full" opts={{ align: "start", loop: true }}>
          <CarouselContent className="-ml-2 sm:-ml-4">
            {safeNewsContent.news.map((article, index) => (
              <CarouselItem key={article.id} className="pl-2 sm:pl-4 sm:basis-1/2 lg:basis-1/3">
                <Card 
                  className="group bg-card border-border hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 cursor-pointer animate-fade-in h-full touch-target"
                  onClick={() => navigate(`/insights?article=${article.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { navigate(`/insights?article=${article.id}`); } }}
                >
                  <CardContent className="p-0 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative w-full h-40 sm:h-48 overflow-hidden">
                      <img 
                        src={imageMap[article.image as keyof typeof imageMap]}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                        <Badge className="bg-primary text-primary-foreground hover:bg-primary-hover px-2 sm:px-3 py-1 text-xs font-medium shadow-lg">
                          {article.category}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6 flex-1 flex flex-col">
                      {/* Date and Read Time */}
                      <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(article.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4 line-clamp-3 flex-1">
                        {article.excerpt}
                      </p>

                      {/* Read More Link */}
                      <Button 
                        variant="ghost" 
                        className="p-0 h-auto font-semibold text-xs text-primary hover:text-primary-hover self-start group/button touch-target"
                        onClick={(e) => { e.stopPropagation(); navigate(`/insights?article=${article.id}`); }}
                      >
                        {t('news.readMore')}
                        <ArrowRight className="ml-1 w-3 h-3 group-hover/button:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Navigation */}
          <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <CarouselPrevious className="relative inset-auto translate-y-0 bg-primary hover:bg-primary-hover text-primary-foreground border-primary touch-target" />
            <CarouselNext className="relative inset-auto translate-y-0 bg-primary hover:bg-primary-hover text-primary-foreground border-primary touch-target" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};