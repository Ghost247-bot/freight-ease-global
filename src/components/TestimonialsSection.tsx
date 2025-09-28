import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Quote, Star, ChevronLeft, ChevronRight, Award, TrendingUp, Users, Pause, Play, Sparkles } from 'lucide-react';
import { QuoteModal } from '@/components/QuoteModal';

interface TestimonialsSectionProps {
  language: string;
}

const content = {
  en: {
    title: "Trusted by Industry Leaders",
    subtitle: "See what our customers say about FreightEase's logistics solutions",
    testimonials: [
      {
        name: "Sarah Chen",
        title: "Supply Chain Director",
        company: "TechFlow Industries",
        avatar: "SC",
        rating: 5,
        quote: "FreightEase has transformed our global logistics operations. Their platform gives us complete visibility and control over our supply chain, reducing costs by 20% while improving delivery times.",
        industry: "Technology"
      },
      {
        name: "Marcus Rodriguez",
        title: "Logistics Manager", 
        company: "Global Retail Corp",
        avatar: "MR",
        rating: 5,
        quote: "The level of service and attention to detail is exceptional. FreightEase's team handled our complex multi-modal shipments across 15 countries flawlessly.",
        industry: "Retail"
      },
      {
        name: "Dr. Aisha Patel",
        title: "Operations Director",
        company: "MedDevice Solutions",
        avatar: "AP",
        rating: 5,
        quote: "In the medical device industry, timing is critical. FreightEase's temperature-controlled logistics and real-time tracking ensure our products reach patients safely and on time.",
        industry: "Healthcare"
      },
      {
        name: "James Thompson",
        title: "Procurement Head",
        company: "AutoParts Global",
        avatar: "JT",
        rating: 5,
        quote: "FreightEase streamlined our automotive parts supply chain across three continents. Their predictive analytics help us avoid delays and optimize inventory levels.",
        industry: "Automotive"
      },
      {
        name: "Isabella Hoffmann",
        title: "Trade Director",
        company: "EuroTrade Alliance",
        avatar: "IH",
        rating: 5,
        quote: "Exceptional customs clearance expertise and documentation support. FreightEase makes international trade compliance simple and efficient.",
        industry: "Trade"
      },
      {
        name: "David Kim",
        title: "Operations VP",
        company: "FreshFood Networks",
        avatar: "DK",
        rating: 5,
        quote: "Cold chain logistics done right. FreightEase maintains product quality throughout our global food distribution network with 99.9% temperature compliance.",
        industry: "Food & Beverage"
      }
    ]
  },
  es: {
    title: "Confiado por Líderes de la Industria",
    subtitle: "Vea lo que dicen nuestros clientes sobre las soluciones logísticas de FreightEase",
    testimonials: [
      {
        name: "Sarah Chen",
        title: "Directora de Cadena de Suministro",
        company: "TechFlow Industries",
        avatar: "SC",
        rating: 5,
        quote: "FreightEase ha transformado nuestras operaciones logísticas globales. Su plataforma nos da visibilidad y control completo sobre nuestra cadena de suministro, reduciendo costos en un 20% mientras mejora los tiempos de entrega.",
        industry: "Tecnología"
      },
      {
        name: "Marcus Rodriguez",
        title: "Gerente de Logística",
        company: "Global Retail Corp",
        avatar: "MR",
        rating: 5,
        quote: "El nivel de servicio y atención al detalle es excepcional. El equipo de FreightEase manejó nuestros envíos multimodales complejos a través de 15 países sin problemas.",
        industry: "Retail"
      },
      {
        name: "Dr. Aisha Patel",
        title: "Directora de Operaciones",
        company: "MedDevice Solutions",
        avatar: "AP",
        rating: 5,
        quote: "En la industria de dispositivos médicos, el tiempo es crítico. La logística controlada por temperatura de FreightEase y el seguimiento en tiempo real aseguran que nuestros productos lleguen a los pacientes de forma segura y a tiempo.",
        industry: "Salud"
      },
      {
        name: "James Thompson",
        title: "Jefe de Compras",
        company: "AutoParts Global",
        avatar: "JT",
        rating: 5,
        quote: "FreightEase optimizó nuestra cadena de suministro de autopartes en tres continentes. Sus análisis predictivos nos ayudan a evitar retrasos y optimizar los niveles de inventario.",
        industry: "Automotriz"
      },
      {
        name: "Isabella Hoffmann",
        title: "Directora de Comercio",
        company: "EuroTrade Alliance",
        avatar: "IH",
        rating: 5,
        quote: "Experiencia excepcional en despacho de aduanas y soporte de documentación. FreightEase hace que el cumplimiento del comercio internacional sea simple y eficiente.",
        industry: "Comercio"
      },
      {
        name: "David Kim",
        title: "VP de Operaciones",
        company: "FreshFood Networks",
        avatar: "DK",
        rating: 5,
        quote: "Logística de cadena de frío bien hecha. FreightEase mantiene la calidad del producto en toda nuestra red de distribución global de alimentos con 99.9% de cumplimiento de temperatura.",
        industry: "Alimentos y Bebidas"
      }
    ]
  }
};

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language }) => {
  const t = content[language as keyof typeof content] || content.en;
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  // Auto-rotation functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentTestimonial]);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentTestimonial((prev) => (prev + 1) % t.testimonials.length);
      setIsAnimating(false);
    }, 150);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentTestimonial((prev) => (prev - 1 + t.testimonials.length) % t.testimonials.length);
      setIsAnimating(false);
    }, 150);
  };

  const goToTestimonial = (index: number) => {
    if (isAnimating || index === currentTestimonial) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentTestimonial(index);
      setIsAnimating(false);
    }, 150);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const featuredTestimonial = t.testimonials[currentTestimonial];
  const nextTestimonialIndex = (currentTestimonial + 1) % t.testimonials.length;
  const previewTestimonial = t.testimonials[nextTestimonialIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-ocean/3 via-white to-primary/3 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-ocean/10 to-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-primary/8 to-secondary/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-ocean/20 rounded-full animate-ping delay-300"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-primary/30 rounded-full animate-ping delay-700"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-secondary/25 rounded-full animate-ping delay-500"></div>
        
        {/* Geometric patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--ocean)) 2px, transparent 2px), 
                             radial-gradient(circle at 75% 75%, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '50px 50px, 30px 30px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md rounded-full px-6 py-2 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
            <Award className="w-5 h-5 text-ocean animate-pulse" />
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-ocean">Industry Recognition</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-ocean via-primary to-secondary bg-clip-text text-transparent animate-fade-in">
            {t.title}
          </h2>
          <p className="text-xl text-neutral/80 max-w-3xl mx-auto animate-fade-in delay-100">{t.subtitle}</p>
        </div>

        {/* Enhanced Main Content Layout */}
        <div className="grid lg:grid-cols-4 gap-8 mb-16">
          {/* Featured Testimonial - 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            {/* Main Testimonial Card */}
            <div className="relative">
              <Card className={`relative bg-white/90 backdrop-blur-md border-0 shadow-2xl overflow-hidden group transition-all duration-500 ${
                isAnimating ? 'scale-98 opacity-50' : 'scale-100 opacity-100'
              }`}>
                {/* Gradient border */}
                <div className="absolute inset-0 bg-gradient-to-r from-ocean via-primary to-secondary p-px rounded-2xl">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl h-full w-full"></div>
                </div>
                
                <div className="relative z-10 p-8 space-y-6">
                  {/* Quote Icon & Industry Badge */}
                  <div className="flex justify-between items-start">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-ocean to-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                        <Quote className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
                    </div>
                    <Badge className="bg-gradient-to-r from-ocean to-primary text-white px-4 py-1.5 text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                      {featuredTestimonial.industry}
                    </Badge>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="text-xl lg:text-2xl font-medium text-gray-800 leading-relaxed relative">
                    <span className="absolute -left-2 -top-2 text-6xl text-ocean/20 font-serif">"</span>
                    {featuredTestimonial.quote}
                    <span className="absolute -bottom-4 -right-2 text-6xl text-ocean/20 font-serif">"</span>
                  </blockquote>

                  {/* Author Section */}
                  <div className="flex items-center justify-between pt-6 border-t border-gradient-to-r from-transparent via-gray-200 to-transparent">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                          <AvatarImage src={`/avatars/${featuredTestimonial.avatar.toLowerCase()}.jpg`} />
                          <AvatarFallback className="bg-gradient-to-br from-ocean to-primary text-white font-bold text-lg">
                            {featuredTestimonial.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div>
                        <div className="font-bold text-xl text-ocean">{featuredTestimonial.name}</div>
                        <div className="text-gray-600 font-medium">{featuredTestimonial.title}</div>
                        <div className="text-gray-500 text-sm">{featuredTestimonial.company}</div>
                      </div>
                    </div>
                    
                    {/* Rating Stars */}
                    <div className="flex space-x-1">
                      {[...Array(featuredTestimonial.rating)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-6 h-6 fill-yellow-400 text-yellow-400 animate-pulse" 
                          style={{ animationDelay: `${i * 100}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Navigation & Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* Previous/Next Buttons */}
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full border-2 border-ocean/20 hover:border-ocean hover:bg-ocean hover:text-white transition-all duration-300 hover:scale-110"
                  disabled={isAnimating}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full border-2 border-ocean/20 hover:border-ocean hover:bg-ocean hover:text-white transition-all duration-300 hover:scale-110"
                  disabled={isAnimating}
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>

                {/* Auto-play Toggle */}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={toggleAutoPlay}
                  className={`w-12 h-12 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
                    isAutoPlaying 
                      ? 'border-ocean bg-ocean text-white' 
                      : 'border-gray-300 hover:border-ocean hover:bg-ocean hover:text-white'
                  }`}
                >
                  {isAutoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
              </div>
              
              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {t.testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`relative transition-all duration-300 ${
                      index === currentTestimonial 
                        ? 'w-8 h-3 bg-ocean rounded-full' 
                        : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-400 hover:scale-110'
                    }`}
                    disabled={isAnimating}
                  >
                    {index === currentTestimonial && (
                      <div className="absolute inset-0 bg-ocean rounded-full animate-pulse"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Next Testimonial */}
            <Card className="bg-white/50 backdrop-blur-sm border border-white/20 p-4 hover:bg-white/70 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  onClick={() => goToTestimonial(nextTestimonialIndex)}>
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-500">Next:</div>
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-gradient-to-br from-ocean/20 to-primary/20 text-ocean text-xs">
                    {previewTestimonial.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-medium text-sm text-ocean">{previewTestimonial.name}</div>
                  <div className="text-xs text-gray-500 truncate">{previewTestimonial.quote.substring(0, 60)}...</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </Card>
          </div>

          {/* Enhanced Stats Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Main Stats Card */}
            <Card className="bg-gradient-to-br from-ocean via-primary to-secondary text-white border-0 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-6 space-y-6 relative z-10">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="w-6 h-6 animate-bounce" />
                  <h3 className="font-bold text-lg">Customer Success</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="text-center group-hover:scale-105 transition-transform duration-300">
                    <div className="text-4xl font-bold mb-1">4.9/5</div>
                    <div className="text-sm opacity-90">Average Rating</div>
                    <div className="flex justify-center space-x-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-300 text-yellow-300" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center group-hover:scale-105 transition-transform duration-300 delay-100">
                    <div className="text-4xl font-bold mb-1">10K+</div>
                    <div className="text-sm opacity-90">Happy Customers</div>
                    <Users className="w-5 h-5 mx-auto mt-2 opacity-80" />
                  </div>
                  
                  <div className="text-center group-hover:scale-105 transition-transform duration-300 delay-200">
                    <div className="text-4xl font-bold mb-1">99.8%</div>
                    <div className="text-sm opacity-90">Retention Rate</div>
                    <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                      <div className="bg-white h-2 rounded-full" style={{ width: '99.8%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 gap-3">
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-lg p-4 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="text-center">
                  <div className="text-2xl font-bold text-ocean">25+</div>
                  <div className="text-xs text-gray-600">Countries Served</div>
                </div>
              </Card>
              
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-lg p-4 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">500M+</div>
                  <div className="text-xs text-gray-600">Packages Delivered</div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom CTA */}
        <div className="relative">
          <Card className="bg-gradient-to-r from-white/90 via-white/95 to-white/90 backdrop-blur-md border-0 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-ocean/5 via-transparent to-primary/5"></div>
            <CardContent className="p-8 text-center relative z-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-ocean to-primary bg-clip-text text-transparent">
                    Join Thousands of Satisfied Customers
                  </h3>
                  <p className="text-gray-600">Experience the difference with FreightEase's industry-leading logistics solutions</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <QuoteModal 
                    trigger={
                      <Button size="lg" className="bg-gradient-to-r from-ocean to-primary hover:from-ocean/90 hover:to-primary/90 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Get Your Free Quote
                      </Button>
                    }
                    title="Get Your Free Quote"
                  />
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => navigate('/reviews')}
                    className="border-2 border-ocean/20 hover:border-ocean hover:bg-ocean hover:text-white px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105"
                  >
                    View All Reviews
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};