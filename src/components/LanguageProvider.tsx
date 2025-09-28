import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: React.ReactNode;
}

const translations = {
  en: {
    // Navigation
    'nav.services': 'Services',
    'nav.industries': 'Industries',
    'nav.solutions': 'Solutions',
    'nav.insights': 'Insights',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    
    // Common actions
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Get Started',
    'common.contactUs': 'Contact Us',
    'common.readMore': 'Read More',
    'common.viewAll': 'View All',
    'common.search': 'Search',
    'common.track': 'Track',
    'common.book': 'Book Now',
    'common.getQuote': 'Get Quote',
    'common.requestQuote': 'Request Quote',
    'common.close': 'Close',
    
    // Header
    'header.searchPlaceholder': 'Search services, industries, insights, and more...',
    'header.searchTitle': 'Search FreightEase',
    'header.noResults': 'No results found',
    'header.popularSearches': 'Popular searches:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': 'Ocean Freight',
    'header.dropdown.services.oceanFreightDesc': 'Full container and LCL services',
    'header.dropdown.services.airCargo': 'Air Cargo',
    'header.dropdown.services.airCargoDesc': 'Express air freight solutions',
    'header.dropdown.services.groundTransport': 'Ground Transport',
    'header.dropdown.services.groundTransportDesc': 'Road freight and delivery',
    'header.dropdown.services.warehousing': 'Warehousing',
    'header.dropdown.services.warehousingDesc': 'Storage and distribution',
    'header.dropdown.services.customsClearance': 'Customs Clearance',
    'header.dropdown.services.customsClearanceDesc': 'Import/export documentation',
    'header.dropdown.services.supplyChain': 'Supply Chain',
    'header.dropdown.services.supplyChainDesc': 'End-to-end logistics',
    
    'header.dropdown.industries.automotive': 'Automotive',
    'header.dropdown.industries.automotiveDesc': 'Car and parts logistics',
    'header.dropdown.industries.retailFashion': 'Retail & Fashion',
    'header.dropdown.industries.retailFashionDesc': 'Consumer goods shipping',
    'header.dropdown.industries.technology': 'Technology',
    'header.dropdown.industries.technologyDesc': 'Electronics and components',
    'header.dropdown.industries.healthcare': 'Healthcare',
    'header.dropdown.industries.healthcareDesc': 'Medical equipment transport',
    'header.dropdown.industries.foodBeverage': 'Food & Beverage',
    'header.dropdown.industries.foodBeverageDesc': 'Temperature-controlled logistics',
    'header.dropdown.industries.energy': 'Energy',
    'header.dropdown.industries.energyDesc': 'Oil, gas, and renewable energy',
    
    'header.dropdown.solutions.digitalPlatform': 'Digital Platform',
    'header.dropdown.solutions.digitalPlatformDesc': 'Online booking and tracking',
    'header.dropdown.solutions.apiIntegration': 'API Integration',
    'header.dropdown.solutions.apiIntegrationDesc': 'System connectivity',
    'header.dropdown.solutions.sustainability': 'Sustainability',
    'header.dropdown.solutions.sustainabilityDesc': 'Green logistics options',
    'header.dropdown.solutions.insurance': 'Insurance',
    'header.dropdown.solutions.insuranceDesc': 'Cargo protection plans',
    'header.dropdown.solutions.financing': 'Financing',
    'header.dropdown.solutions.financingDesc': 'Trade finance solutions',
    'header.dropdown.solutions.consulting': 'Consulting',
    'header.dropdown.solutions.consultingDesc': 'Logistics optimization',
    
    'header.dropdown.about.ourStory': 'Our Story',
    'header.dropdown.about.ourStoryDesc': 'Company history and mission',
    'header.dropdown.about.leadership': 'Leadership',
    'header.dropdown.about.leadershipDesc': 'Meet our executive team',
    'header.dropdown.about.locations': 'Locations',
    'header.dropdown.about.locationsDesc': 'Global office network',
    'header.dropdown.about.careers': 'Careers',
    'header.dropdown.about.careersDesc': 'Join our team',
    'header.dropdown.about.newsMedia': 'News & Media',
    'header.dropdown.about.newsMediaDesc': 'Latest company updates',
    
    // Hero Section
    'hero.title': 'On the road, and at home',
    'hero.description': 'Be ready for seamless and reliable LTL and FTL freight deliveries with FreightEase Ground Freight. From warehouse to linehaul to home delivery, we move your goods across the continent, and across borders.',
    'hero.subtitle': 'Learn more about our services to go all the way.',
    'hero.primaryButton': 'Contact us',
    'hero.secondaryButton': 'Learn More - Specialized LTL',
    'hero.services.dedicated': 'Dedicated',
    'hero.services.whiteGlove': 'White Glove',
    'hero.services.expedited': 'Expedited',
    
    // Service Cards
    'serviceCards.howToStart.title': 'How to get started',
    'serviceCards.howToStart.description': 'Whether you need to find prices, place a booking, submit documents, or track your cargo, our step-by-step guides will help you find your way around.',
    'serviceCards.howToStart.button': 'Read updates',
    'serviceCards.readyToBook.title': 'Ready to book?',
    'serviceCards.readyToBook.description': 'Current global tariffs',
    'serviceCards.readyToBook.subtitle': 'Stay up to date with our latest information, links and guidances here.',
    'serviceCards.readyToBook.button': 'Read updates',
    'serviceCards.becomeExpert.title': 'Become a logistics expert',
    'serviceCards.becomeExpert.description': 'Access our comprehensive learning resources and industry insights to enhance your supply chain knowledge.',
    'serviceCards.becomeExpert.button': 'Learn more',
    
    // News Section
    'news.title': 'Latest news',
    'news.subtitle': 'Stay informed with the latest developments in global logistics and supply chain management',
    'news.viewAll': 'View all news',
    'news.readMore': 'Read more',
    
    // Footer
    'footer.newsletter.title': 'Stay updated',
    'footer.newsletter.description': 'Get the latest news, insights and updates from FreightEase delivered to your inbox.',
    'footer.newsletter.placeholder': 'Enter your email address',
    'footer.newsletter.button': 'Subscribe',
    'footer.newsletter.joinText': 'Join 50,000+ logistics professionals getting weekly insights',
    'footer.company': 'Company',
    'footer.companyDescription': 'Global logistics and shipping solutions connecting your business to the world with reliability and innovation.',
    'footer.services': 'Services',
    'footer.industries': 'Industries',
    'footer.support': 'Support',
    'footer.legal': 'Legal',
    'footer.insights': 'Insights',  
    'footer.followUs': 'Follow Us',
    'footer.contact.title': 'Contact Information',
    'footer.contact.salesBookings': 'Sales & Bookings',
    'footer.contact.customerSupport': 'Customer Support',
    'footer.contact.emergency': 'Emergency',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': 'About Us',
    'footer.contactUs': 'Contact Us',
    'footer.trackTrace': 'Track & Trace',
    'footer.helpCenter': 'Help Center',
    'footer.marketAnalysis': 'Market Analysis',
    'footer.privacyPolicy': 'Privacy Policy',
    'footer.termsOfService': 'Terms of Service',
    'footer.stats.countriesServed': 'Countries Served',
    'footer.stats.portLocations': 'Port Locations',
    'footer.stats.teuHandled': 'TEU Handled Annually',
    'footer.certifications.title': 'Certifications & Memberships',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'C-TPAT Certified',
    'footer.certifications.iata': 'IATA Member',
    'footer.certifications.trustedBy': 'Trusted by 10,000+ companies worldwide',
    'footer.rights': '© 2025 FreightEase. All rights reserved.',
    
    // Pages content translations
    pages: {
      // Services pages
      oceanFreight: {
        title: "Ocean Freight Services",
        subtitle: "Reliable container shipping solutions across all major trade routes",
        description: "Our ocean freight services provide cost-effective and dependable shipping solutions for businesses of all sizes. With access to major shipping lines and ports worldwide, we ensure your cargo reaches its destination safely and on time.",
        services: [
          {
            title: "Full Container Load (FCL)",
            description: "Dedicated containers for your exclusive use with maximum security and faster transit times.",
            features: ["20ft & 40ft containers", "Exclusive use", "Direct loading", "Enhanced security"]
          },
          {
            title: "Less Container Load (LCL)",
            description: "Cost-effective solution for smaller shipments by sharing container space with other cargo.",
            features: ["Flexible volumes", "Cost-effective", "Weekly departures", "Consolidated shipping"]
          },
          {
            title: "Break Bulk & Project Cargo",
            description: "Specialized handling for oversized, heavy, or uniquely shaped cargo that cannot fit in standard containers.",
            features: ["Heavy lift capability", "Project coordination", "Special equipment", "Door-to-door service"]
          }
        ],
        routes: [
          { from: "Asia Pacific", to: "North America", transit: "12-16 days" },
          { from: "Europe", to: "Asia Pacific", transit: "18-25 days" },
          { from: "North America", to: "Europe", transit: "8-12 days" },
          { from: "Asia Pacific", to: "Europe", transit: "20-28 days" }
        ],
        features: [
          "Real-time tracking and visibility",
          "Customs clearance support", 
          "Door-to-door delivery options",
          "Temperature-controlled containers",
          "Cargo insurance coverage",
          "24/7 customer support"
        ]
      },

      // Company pages  
      aboutUs: {
        title: "About FreightEase",
        subtitle: "Connecting global commerce through innovative logistics solutions",
        description: "Founded in 2010, FreightEase has grown from a regional logistics provider to a global leader in supply chain solutions. We're dedicated to making international trade accessible, efficient, and sustainable for businesses worldwide.",
        mission: "To simplify global logistics and empower businesses to reach new markets with confidence, reliability, and sustainability at the core of everything we do.",
        vision: "To be the world's most trusted logistics partner, enabling seamless global commerce through innovative technology and exceptional service.",
        values: [
          {
            title: "Customer First",
            description: "Our customers' success is our success. We go above and beyond to exceed expectations."
          },
          {
            title: "Excellence",
            description: "We strive for operational excellence in every shipment, every interaction, every day."
          },
          {
            title: "Integrity",
            description: "We conduct business with transparency, honesty, and ethical practices always."
          },
          {
            title: "Innovation",
            description: "We embrace technology and innovation to continuously improve our services."
          }
        ],
        stats: [
          { number: "130+", label: "Countries Served", description: "Global reach across six continents" },
          { number: "10,000+", label: "Happy Customers", description: "Businesses trust us worldwide" },
          { number: "500+", label: "Expert Staff", description: "Logistics professionals at your service" },
          { number: "50M+", label: "TEU Handled", description: "Containers moved annually" }
        ],
        milestones: [
          { year: "2010", event: "FreightEase founded in Singapore" },
          { year: "2013", event: "Expanded to 25 countries across Asia Pacific" },
          { year: "2016", event: "Launched digital platform and API services" },
          { year: "2019", event: "Opened European headquarters in Amsterdam" },
          { year: "2021", event: "Achieved carbon-neutral operations" },
          { year: "2025", event: "Serving 130+ countries with 500+ ports" }
        ]
      },

      // Industries pages
      automotive: {
        title: "Automotive Logistics",
        subtitle: "Specialized transportation for the automotive industry",
        description: "From raw materials to finished vehicles, we provide comprehensive logistics solutions for automotive manufacturers, suppliers, and dealers. Our expertise ensures just-in-time delivery and supply chain efficiency.",
        services: [
          {
            title: "Manufacturing Logistics",
            description: "Support automotive production with just-in-time delivery and supply chain optimization.",
            features: ["Just-in-time delivery", "Supplier coordination", "Production scheduling", "Inventory management"]
          },
          {
            title: "Parts & Components",
            description: "Specialized handling and transportation of automotive parts and components.",
            features: ["Parts warehousing", "Kitting services", "Reverse logistics", "Aftermarket distribution"]
          },
          {
            title: "Vehicle Transportation",
            description: "Safe and secure transportation of finished vehicles to dealers and customers.",
            features: ["Multi-car carriers", "Enclosed transport", "Damage-free delivery", "Dealer network"]
          }
        ],
        clients: [
          { type: "OEMs", count: "25+", description: "Original Equipment Manufacturers" },
          { type: "Tier 1 Suppliers", count: "150+", description: "Direct suppliers to OEMs" },
          { type: "Dealerships", count: "500+", description: "Automotive retail partners" },
          { type: "Aftermarket", count: "200+", description: "Parts and service providers" }
        ],
        capabilities: [
          "Temperature-controlled transport",
          "Hazardous materials handling",
          "Cross-docking facilities",
          "EDI integration with OEM systems",
          "Quality inspection services",
          "Sequenced parts delivery"
        ]
      }
    },
  },
  es: {
    // Navigation
    'nav.services': 'Servicios',
    'nav.industries': 'Industrias',
    'nav.solutions': 'Soluciones',
    'nav.insights': 'Información',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.login': 'Iniciar Sesión',
    'nav.register': 'Registrarse',
    
    // Common actions
    'common.learnMore': 'Saber Más',
    'common.getStarted': 'Comenzar',
    'common.contactUs': 'Contáctanos',
    'common.readMore': 'Leer Más',
    'common.viewAll': 'Ver Todo',
    'common.search': 'Buscar',
    'common.track': 'Rastrear',
    'common.book': 'Reservar Ahora',
    'common.getQuote': 'Obtener Cotización',
    'common.requestQuote': 'Solicitar Cotización',
    'common.close': 'Cerrar',
    
    // Header
    'header.searchPlaceholder': 'Buscar servicios, industrias, información y más...',
    'header.searchTitle': 'Buscar FreightEase',
    'header.noResults': 'No se encontraron resultados',
    'header.popularSearches': 'Búsquedas populares:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': 'Transporte Marítimo',
    'header.dropdown.services.oceanFreightDesc': 'Servicios FCL y LCL',
    'header.dropdown.services.airCargo': 'Carga Aérea',
    'header.dropdown.services.airCargoDesc': 'Soluciones de carga aérea express',
    'header.dropdown.services.groundTransport': 'Transporte Terrestre',
    'header.dropdown.services.groundTransportDesc': 'Transporte por carretera y entrega',
    'header.dropdown.services.warehousing': 'Almacenamiento',
    'header.dropdown.services.warehousingDesc': 'Almacenamiento y distribución',
    'header.dropdown.services.customsClearance': 'Despacho de Aduanas',
    'header.dropdown.services.customsClearanceDesc': 'Documentación de importación/exportación',
    'header.dropdown.services.supplyChain': 'Cadena de Suministro',
    'header.dropdown.services.supplyChainDesc': 'Logística de extremo a extremo',
    
    'header.dropdown.industries.automotive': 'Automotriz',
    'header.dropdown.industries.automotiveDesc': 'Logística de automóviles y piezas',
    'header.dropdown.industries.retailFashion': 'Retail y Moda',
    'header.dropdown.industries.retailFashionDesc': 'Envío de bienes de consumo',
    'header.dropdown.industries.technology': 'Tecnología',
    'header.dropdown.industries.technologyDesc': 'Electrónicos y componentes',
    'header.dropdown.industries.healthcare': 'Salud',
    'header.dropdown.industries.healthcareDesc': 'Transporte de equipos médicos',
    'header.dropdown.industries.foodBeverage': 'Alimentos y Bebidas',
    'header.dropdown.industries.foodBeverageDesc': 'Logística con control de temperatura',
    'header.dropdown.industries.energy': 'Energía',
    'header.dropdown.industries.energyDesc': 'Petróleo, gas y energía renovable',
    
    'header.dropdown.solutions.digitalPlatform': 'Plataforma Digital',
    'header.dropdown.solutions.digitalPlatformDesc': 'Reservas y seguimiento en línea',
    'header.dropdown.solutions.apiIntegration': 'Integración API',
    'header.dropdown.solutions.apiIntegrationDesc': 'Conectividad de sistemas',
    'header.dropdown.solutions.sustainability': 'Sostenibilidad',
    'header.dropdown.solutions.sustainabilityDesc': 'Opciones de logística verde',
    'header.dropdown.solutions.insurance': 'Seguro',
    'header.dropdown.solutions.insuranceDesc': 'Planes de protección de carga',
    'header.dropdown.solutions.financing': 'Financiamiento',
    'header.dropdown.solutions.financingDesc': 'Soluciones de financiamiento comercial',
    'header.dropdown.solutions.consulting': 'Consultoría',
    'header.dropdown.solutions.consultingDesc': 'Optimización logística',
    
    'header.dropdown.about.ourStory': 'Nuestra Historia',
    'header.dropdown.about.ourStoryDesc': 'Historia y misión de la empresa',
    'header.dropdown.about.leadership': 'Liderazgo',
    'header.dropdown.about.leadershipDesc': 'Conoce a nuestro equipo ejecutivo',
    'header.dropdown.about.locations': 'Ubicaciones',
    'header.dropdown.about.locationsDesc': 'Red global de oficinas',
    'header.dropdown.about.careers': 'Carreras',
    'header.dropdown.about.careersDesc': 'Únete a nuestro equipo',
    'header.dropdown.about.newsMedia': 'Noticias y Medios',
    'header.dropdown.about.newsMediaDesc': 'Últimas actualizaciones de la empresa',
    
    // Hero Section
    'hero.title': 'En el camino, y en casa',
    'hero.description': 'Prepárate para entregas de carga LTL y FTL fluidas y confiables con FreightEase Ground Freight. Desde almacén hasta transporte de línea hasta entrega a domicilio, movemos tus mercancías a través del continente y a través de fronteras.',
    'hero.subtitle': 'Aprende más sobre nuestros servicios para llegar hasta el final.',
    'hero.primaryButton': 'Contáctanos',
    'hero.secondaryButton': 'Aprende Más - LTL Especializado',
    'hero.services.dedicated': 'Dedicado',
    'hero.services.whiteGlove': 'Guante Blanco',
    'hero.services.expedited': 'Acelerado',
    
    // Service Cards
    'serviceCards.howToStart.title': 'Cómo empezar',
    'serviceCards.howToStart.description': 'Ya sea que necesites encontrar precios, hacer una reserva, enviar documentos o rastrear tu carga, nuestras guías paso a paso te ayudarán a encontrar tu camino.',
    'serviceCards.howToStart.button': 'Leer actualizaciones',
    'serviceCards.readyToBook.title': '¿Listo para reservar?',
    'serviceCards.readyToBook.description': 'Tarifas globales actuales',
    'serviceCards.readyToBook.subtitle': 'Mantente actualizado con nuestra información más reciente, enlaces y orientaciones aquí.',
    'serviceCards.readyToBook.button': 'Leer actualizaciones',
    'serviceCards.becomeExpert.title': 'Conviértete en un experto en logística',
    'serviceCards.becomeExpert.description': 'Accede a nuestros recursos de aprendizaje integrales y conocimientos de la industria para mejorar tu conocimiento de la cadena de suministro.',
    'serviceCards.becomeExpert.button': 'Aprende más',
    
    // News Section
    'news.title': 'Últimas noticias',
    'news.subtitle': 'Manténgase informado con los últimos desarrollos en logística global y gestión de la cadena de suministro',
    'news.viewAll': 'Ver todas las noticias',
    'news.readMore': 'Leer más',
    
    // Footer
    'footer.newsletter.title': 'Manténgase actualizado',
    'footer.newsletter.description': 'Reciba las últimas noticias, información y actualizaciones de FreightEase en su bandeja de entrada.',
    'footer.newsletter.placeholder': 'Ingrese su dirección de correo electrónico',
    'footer.newsletter.button': 'Suscribirse',
    'footer.newsletter.joinText': 'Únase a más de 50,000 profesionales de logística que reciben perspectivas semanales',
    'footer.company': 'Empresa',
    'footer.companyDescription': 'Soluciones globales de logística y envío que conectan su negocio con el mundo con confiabilidad e innovación.',
    'footer.services': 'Servicios',
    'footer.industries': 'Industrias',
    'footer.support': 'Soporte',
    'footer.legal': 'Legal',
    'footer.insights': 'Información',
    'footer.followUs': 'Síguenos',
    'footer.contact.title': 'Información de Contacto',
    'footer.contact.salesBookings': 'Ventas y Reservas',
    'footer.contact.customerSupport': 'Soporte al Cliente',
    'footer.contact.emergency': 'Emergencias',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': 'Acerca de Nosotros',
    'footer.contactUs': 'Contáctanos',
    'footer.trackTrace': 'Rastrear y Seguir',
    'footer.helpCenter': 'Centro de Ayuda',
    'footer.marketAnalysis': 'Análisis de Mercado', 
    'footer.privacyPolicy': 'Política de Privacidad',
    'footer.termsOfService': 'Términos de Servicio',
    'footer.stats.countriesServed': 'Países Atendidos',
    'footer.stats.portLocations': 'Ubicaciones de Puertos',
    'footer.stats.teuHandled': 'TEU Manejados Anualmente',
    'footer.certifications.title': 'Certificaciones y Membresías',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'Certificado C-TPAT',
    'footer.certifications.iata': 'Miembro IATA',
    'footer.certifications.trustedBy': 'De confianza para más de 10,000 empresas en todo el mundo',
    'footer.rights': '© 2025 FreightEase. Todos los derechos reservados.',
    
    // Pages content translations  
    pages: {
      // Services pages
      oceanFreight: {
        title: "Servicios de Transporte Marítimo",
        subtitle: "Soluciones confiables de transporte en contenedores en todas las principales rutas comerciales",
        description: "Nuestros servicios de transporte marítimo proporcionan soluciones de envío rentables y confiables para empresas de todos los tamaños. Con acceso a las principales líneas navieras y puertos de todo el mundo, aseguramos que su carga llegue a su destino de manera segura y a tiempo.",
        services: [
          {
            title: "Contenedor Completo (FCL)",
            description: "Contenedores dedicados para su uso exclusivo con máxima seguridad y tiempos de tránsito más rápidos.",
            features: ["Contenedores de 20' y 40'", "Uso exclusivo", "Carga directa", "Seguridad mejorada"]
          },
          {
            title: "Contenedor Compartido (LCL)",
            description: "Solución rentable para envíos más pequeños compartiendo espacio de contenedor con otra carga.",
            features: ["Volúmenes flexibles", "Rentable", "Salidas semanales", "Envío consolidado"]
          },
          {
            title: "Carga a Granel y Proyectos",
            description: "Manejo especializado para carga sobredimensionada, pesada o de forma única que no cabe en contenedores estándar.",
            features: ["Capacidad de elevación pesada", "Coordinación de proyectos", "Equipo especial", "Servicio puerta a puerta"]
          }
        ],
        routes: [
          { from: "Asia Pacífico", to: "América del Norte", transit: "12-16 días" },
          { from: "Europa", to: "Asia Pacífico", transit: "18-25 días" },
          { from: "América del Norte", to: "Europa", transit: "8-12 días" },
          { from: "Asia Pacífico", to: "Europa", transit: "20-28 días" }
        ],
        features: [
          "Seguimiento y visibilidad en tiempo real",
          "Soporte de despacho aduanero",
          "Opciones de entrega puerta a puerta",
          "Contenedores con temperatura controlada",
          "Cobertura de seguro de carga",
          "Soporte al cliente 24/7"
        ]
      },

      // Company pages  
      aboutUs: {
        title: "Acerca de FreightEase",
        subtitle: "Conectando el comercio global a través de soluciones logísticas innovadoras",
        description: "Fundada en 2010, FreightEase ha crecido de un proveedor de logística regional a un líder global en soluciones de cadena de suministro. Estamos dedicados a hacer el comercio internacional accesible, eficiente y sostenible para empresas de todo el mundo.",
        mission: "Simplificar la logística global y empoderar a las empresas para alcanzar nuevos mercados con confianza, confiabilidad y sostenibilidad en el centro de todo lo que hacemos.",
        vision: "Ser el socio logístico más confiable del mundo, habilitando el comercio global sin problemas a través de tecnología innovadora y servicio excepcional.",
        values: [
          {
            title: "Cliente Primero",
            description: "El éxito de nuestros clientes es nuestro éxito. Vamos más allá para superar las expectativas."
          },
          {
            title: "Excelencia",
            description: "Nos esforzamos por la excelencia operacional en cada envío, cada interacción, todos los días."
          },
          {
            title: "Integridad",
            description: "Conducimos los negocios con transparencia, honestidad y prácticas éticas siempre."
          },
          {
            title: "Innovación",
            description: "Abrazamos la tecnología e innovación para mejorar continuamente nuestros servicios."
          }
        ],
        stats: [
          { number: "130+", label: "Países Servidos", description: "Alcance global en seis continentes" },
          { number: "10,000+", label: "Clientes Satisfechos", description: "Empresas confían en nosotros mundialmente" },
          { number: "500+", label: "Personal Experto", description: "Profesionales de logística a su servicio" },
          { number: "50M+", label: "TEU Manejados", description: "Contenedores movidos anualmente" }
        ],
        milestones: [
          { year: "2010", event: "FreightEase fundada en Singapur" },
          { year: "2013", event: "Expandida a 25 países en Asia Pacífico" },
          { year: "2016", event: "Lanzó plataforma digital y servicios API" },
          { year: "2019", event: "Abrió sede europea en Ámsterdam" },
          { year: "2021", event: "Logró operaciones carbono neutral" },
          { year: "2025", event: "Sirviendo 130+ países con 500+ puertos" }
        ]
      },

      // Industries pages
      automotive: {
        title: "Logística Automotriz",
        subtitle: "Transporte especializado para la industria automotriz",
        description: "Desde materias primas hasta vehículos terminados, proporcionamos soluciones logísticas integrales para fabricantes, proveedores y concesionarios automotrices. Nuestra experiencia asegura entrega justo a tiempo y eficiencia en la cadena de suministro.",
        services: [
          {
            title: "Logística de Manufactura",
            description: "Apoyar la producción automotriz con entrega justo a tiempo y optimización de cadena de suministro.",
            features: ["Entrega justo a tiempo", "Coordinación de proveedores", "Programación de producción", "Gestión de inventario"]
          },
          {
            title: "Partes y Componentes",
            description: "Manejo especializado y transporte de partes y componentes automotrices.",
            features: ["Almacenamiento de partes", "Servicios de kitting", "Logística inversa", "Distribución de posventa"]
          },
          {
            title: "Transporte de Vehículos",
            description: "Transporte seguro y protegido de vehículos terminados a concesionarios y clientes.",
            features: ["Transportadores multi-vehículo", "Transporte cerrado", "Entrega sin daños", "Red de concesionarios"]
          }
        ],
        clients: [
          { type: "OEMs", count: "25+", description: "Fabricantes de Equipos Originales" },
          { type: "Proveedores Tier 1", count: "150+", description: "Proveedores directos a OEMs" },
          { type: "Concesionarios", count: "500+", description: "Socios minoristas automotrices" },
          { type: "Posventa", count: "200+", description: "Proveedores de partes y servicios" }
        ],
        capabilities: [
          "Transporte con temperatura controlada",
          "Manejo de materiales peligrosos",
          "Instalaciones de cross-docking",
          "Integración EDI con sistemas OEM",
          "Servicios de inspección de calidad",
          "Entrega secuenciada de partes"
        ]
      }
    },
  },
  fr: {
    // Navigation
    'nav.services': 'Services',
    'nav.industries': 'Industries',
    'nav.solutions': 'Solutions',
    'nav.insights': 'Perspectives',
    'nav.about': 'À Propos',
    'nav.contact': 'Contact',
    'nav.login': 'Connexion',
    'nav.register': 'S\'inscrire',
    
    // Common actions
    'common.learnMore': 'En Savoir Plus',
    'common.getStarted': 'Commencer',
    'common.contactUs': 'Nous Contacter',
    'common.readMore': 'Lire Plus',
    'common.viewAll': 'Voir Tout',
    'common.search': 'Rechercher',
    'common.track': 'Suivre',
    'common.book': 'Réserver Maintenant',
    'common.close': 'Fermer',
    
    // Header
    'header.searchPlaceholder': 'Rechercher services, industries, perspectives et plus...',
    'header.searchTitle': 'Rechercher FreightEase',
    'header.noResults': 'Aucun résultat trouvé',
    'header.popularSearches': 'Recherches populaires:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': 'Fret Maritime',
    'header.dropdown.services.oceanFreightDesc': 'Services FCL et LCL',
    'header.dropdown.services.airCargo': 'Fret Aérien',
    'header.dropdown.services.airCargoDesc': 'Solutions de fret aérien express',
    'header.dropdown.services.groundTransport': 'Transport Terrestre',
    'header.dropdown.services.groundTransportDesc': 'Fret routier et livraison',
    'header.dropdown.services.warehousing': 'Entreposage',
    'header.dropdown.services.warehousingDesc': 'Stockage et distribution',
    'header.dropdown.services.customsClearance': 'Dédouanement',
    'header.dropdown.services.customsClearanceDesc': 'Documentation import/export',
    'header.dropdown.services.supplyChain': 'Chaîne d\'Approvisionnement',
    'header.dropdown.services.supplyChainDesc': 'Logistique de bout en bout',
    
    'header.dropdown.industries.automotive': 'Automobile',
    'header.dropdown.industries.automotiveDesc': 'Logistique automobile et pièces',
    'header.dropdown.industries.retailFashion': 'Commerce & Mode',
    'header.dropdown.industries.retailFashionDesc': 'Expédition de biens de consommation',
    'header.dropdown.industries.technology': 'Technologie',
    'header.dropdown.industries.technologyDesc': 'Électronique et composants',
    'header.dropdown.industries.healthcare': 'Santé',
    'header.dropdown.industries.healthcareDesc': 'Transport d\'équipements médicaux',
    'header.dropdown.industries.foodBeverage': 'Alimentation & Boissons',
    'header.dropdown.industries.foodBeverageDesc': 'Logistique à température contrôlée',
    'header.dropdown.industries.energy': 'Énergie',
    'header.dropdown.industries.energyDesc': 'Pétrole, gaz et énergies renouvelables',
    
    'header.dropdown.solutions.digitalPlatform': 'Plateforme Numérique',
    'header.dropdown.solutions.digitalPlatformDesc': 'Réservation et suivi en ligne',
    'header.dropdown.solutions.apiIntegration': 'Intégration API',
    'header.dropdown.solutions.apiIntegrationDesc': 'Connectivité des systèmes',
    'header.dropdown.solutions.sustainability': 'Durabilité',
    'header.dropdown.solutions.sustainabilityDesc': 'Options logistiques vertes',
    'header.dropdown.solutions.insurance': 'Assurance',
    'header.dropdown.solutions.insuranceDesc': 'Plans de protection du fret',
    'header.dropdown.solutions.financing': 'Financement',
    'header.dropdown.solutions.financingDesc': 'Solutions de financement commercial',
    'header.dropdown.solutions.consulting': 'Conseil',
    'header.dropdown.solutions.consultingDesc': 'Optimisation logistique',
    
    'header.dropdown.about.ourStory': 'Notre Histoire',
    'header.dropdown.about.ourStoryDesc': 'Histoire et mission de l\'entreprise',
    'header.dropdown.about.leadership': 'Direction',
    'header.dropdown.about.leadershipDesc': 'Rencontrez notre équipe dirigeante',
    'header.dropdown.about.locations': 'Emplacements',
    'header.dropdown.about.locationsDesc': 'Réseau de bureaux mondial',
    'header.dropdown.about.careers': 'Carrières',
    'header.dropdown.about.careersDesc': 'Rejoignez notre équipe',
    'header.dropdown.about.newsMedia': 'Actualités & Médias',
    'header.dropdown.about.newsMediaDesc': 'Dernières actualités de l\'entreprise',
    
    // Hero Section
    'hero.title': 'Sur la route, et à la maison',
    'hero.description': 'Soyez prêt pour des livraisons de fret LTL et FTL fluides et fiables avec FreightEase Ground Freight.',
    'hero.subtitle': 'En savoir plus sur nos services pour aller jusqu\'au bout.',
    'hero.primaryButton': 'Nous contacter',
    'hero.secondaryButton': 'En savoir plus - LTL spécialisé',
    'hero.services.dedicated': 'Dédié',
    'hero.services.whiteGlove': 'Gants Blancs',
    'hero.services.expedited': 'Accéléré',
    
    // Service Cards
    'serviceCards.howToStart.title': 'Comment commencer',
    'serviceCards.howToStart.description': 'Que vous ayez besoin de trouver des prix, de passer une réservation, de soumettre des documents ou de suivre votre cargaison, nos guides étape par étape vous aideront.',
    'serviceCards.howToStart.button': 'Lire les mises à jour',
    'serviceCards.readyToBook.title': 'Prêt à réserver?',
    'serviceCards.readyToBook.description': 'Tarifs mondiaux actuels',
    'serviceCards.readyToBook.subtitle': 'Restez à jour avec nos dernières informations, liens et conseils ici.',
    'serviceCards.readyToBook.button': 'Lire les mises à jour',
    'serviceCards.becomeExpert.title': 'Devenez expert en logistique',
    'serviceCards.becomeExpert.description': 'Accédez à nos ressources d\'apprentissage complètes et aux perspectives de l\'industrie pour améliorer vos connaissances de la chaîne d\'approvisionnement.',
    'serviceCards.becomeExpert.button': 'En savoir plus',
    
    // News Section
    'news.title': 'Dernières actualités',
    'news.subtitle': 'Restez informé des derniers développements en logistique mondiale et gestion de la chaîne d\'approvisionnement',
    'news.viewAll': 'Voir toutes les actualités',
    'news.readMore': 'Lire plus',
    
    // Footer
    'footer.newsletter.title': 'Restez informé',
    'footer.newsletter.description': 'Recevez les dernières nouvelles et mises à jour de FreightEase dans votre boîte de réception.',
    'footer.newsletter.placeholder': 'Entrez votre adresse email',
    'footer.newsletter.button': 'S\'abonner',
    'footer.newsletter.joinText': 'Rejoignez plus de 50 000 professionnels de la logistique qui reçoivent des informations hebdomadaires',
    'footer.company': 'Entreprise',
    'footer.companyDescription': 'Solutions mondiales de logistique et d\'expédition connectant votre entreprise au monde avec fiabilité et innovation.',
    'footer.services': 'Services',
    'footer.industries': 'Industries',
    'footer.support': 'Support',
    'footer.legal': 'Légal',
    'footer.insights': 'Perspectives',
    'footer.followUs': 'Suivez-nous',
    'footer.contact.title': 'Informations de Contact',
    'footer.contact.salesBookings': 'Ventes et Réservations',
    'footer.contact.customerSupport': 'Support Client',
    'footer.contact.emergency': 'Urgence',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': 'À Propos de Nous',
    'footer.contactUs': 'Nous Contacter',
    'footer.trackTrace': 'Suivi & Traçabilité',
    'footer.helpCenter': 'Centre d\'Aide',
    'footer.marketAnalysis': 'Analyse de Marché',
    'footer.privacyPolicy': 'Politique de Confidentialité',
    'footer.termsOfService': 'Conditions de Service',
    'footer.stats.countriesServed': 'Pays Desservis',
    'footer.stats.portLocations': 'Emplacements Portuaires',
    'footer.stats.teuHandled': 'EVP Traités Annuellement',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'Certifié C-TPAT',
    'footer.certifications.iata': 'Membre IATA',
    'footer.certifications.trustedBy': 'Approuvé par plus de 10 000 entreprises dans le monde',
    'footer.rights': '© 2025 FreightEase. Tous droits réservés.',
  },
  de: {
    // Navigation
    'nav.services': 'Dienstleistungen',
    'nav.industries': 'Branchen',
    'nav.solutions': 'Lösungen',
    'nav.insights': 'Einblicke',
    'nav.about': 'Über Uns',
    'nav.contact': 'Kontakt',
    'nav.login': 'Anmelden',
    'nav.register': 'Registrieren',
    
    // Common actions
    'common.learnMore': 'Mehr Erfahren',
    'common.getStarted': 'Loslegen',
    'common.contactUs': 'Kontaktiere Uns',
    'common.readMore': 'Weiterlesen',
    'common.viewAll': 'Alle Anzeigen',
    'common.search': 'Suchen',
    'common.track': 'Verfolgen',
    'common.book': 'Jetzt Buchen',
    'common.close': 'Schließen',
    
    // Header
    'header.searchPlaceholder': 'Dienstleistungen, Branchen, Einblicke und mehr suchen...',
    'header.searchTitle': 'FreightEase durchsuchen',
    'header.noResults': 'Keine Ergebnisse gefunden',
    'header.popularSearches': 'Beliebte Suchen:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': 'Seefracht',
    'header.dropdown.services.oceanFreightDesc': 'FCL- und LCL-Services',
    'header.dropdown.services.airCargo': 'Luftfracht',
    'header.dropdown.services.airCargoDesc': 'Express-Luftfracht-Lösungen',
    'header.dropdown.services.groundTransport': 'Landtransport',
    'header.dropdown.services.groundTransportDesc': 'Straßenfracht und Lieferung',
    'header.dropdown.services.warehousing': 'Lagerung',
    'header.dropdown.services.warehousingDesc': 'Lagerung und Vertrieb',
    'header.dropdown.services.customsClearance': 'Zollabfertigung',
    'header.dropdown.services.customsClearanceDesc': 'Import-/Export-Dokumentation',
    'header.dropdown.services.supplyChain': 'Lieferkette',
    'header.dropdown.services.supplyChainDesc': 'End-to-End-Logistik',
    
    'header.dropdown.industries.automotive': 'Automobil',
    'header.dropdown.industries.automotiveDesc': 'Auto- und Teilelogistik',
    'header.dropdown.industries.retailFashion': 'Einzelhandel & Mode',
    'header.dropdown.industries.retailFashionDesc': 'Konsumgüterversand',
    'header.dropdown.industries.technology': 'Technologie',
    'header.dropdown.industries.technologyDesc': 'Elektronik und Komponenten',
    'header.dropdown.industries.healthcare': 'Gesundheitswesen',
    'header.dropdown.industries.healthcareDesc': 'Medizingerätetransport',
    'header.dropdown.industries.foodBeverage': 'Lebensmittel & Getränke',
    'header.dropdown.industries.foodBeverageDesc': 'Temperaturkontrollierte Logistik',
    'header.dropdown.industries.energy': 'Energie',
    'header.dropdown.industries.energyDesc': 'Öl, Gas und erneuerbare Energien',
    
    'header.dropdown.solutions.digitalPlatform': 'Digitale Plattform',
    'header.dropdown.solutions.digitalPlatformDesc': 'Online-Buchung und -Verfolgung',
    'header.dropdown.solutions.apiIntegration': 'API-Integration',
    'header.dropdown.solutions.apiIntegrationDesc': 'Systemkonnektivität',
    'header.dropdown.solutions.sustainability': 'Nachhaltigkeit',
    'header.dropdown.solutions.sustainabilityDesc': 'Grüne Logistikoptionen',
    'header.dropdown.solutions.insurance': 'Versicherung',
    'header.dropdown.solutions.insuranceDesc': 'Frachtschutzpläne',
    'header.dropdown.solutions.financing': 'Finanzierung',
    'header.dropdown.solutions.financingDesc': 'Handelsfinanzierungslösungen',
    'header.dropdown.solutions.consulting': 'Beratung',
    'header.dropdown.solutions.consultingDesc': 'Logistikoptimierung',
    
    'header.dropdown.about.ourStory': 'Unsere Geschichte',
    'header.dropdown.about.ourStoryDesc': 'Unternehmensgeschichte und Mission',
    'header.dropdown.about.leadership': 'Führung',
    'header.dropdown.about.leadershipDesc': 'Lernen Sie unser Führungsteam kennen',
    'header.dropdown.about.locations': 'Standorte',
    'header.dropdown.about.locationsDesc': 'Globales Büronetzwerk',
    'header.dropdown.about.careers': 'Karriere',
    'header.dropdown.about.careersDesc': 'Treten Sie unserem Team bei',
    'header.dropdown.about.newsMedia': 'News & Medien',
    'header.dropdown.about.newsMediaDesc': 'Neueste Unternehmensnachrichten',
    
    // Hero Section
    'hero.title': 'Unterwegs und zu Hause',
    'hero.description': 'Seien Sie bereit für nahtlose und zuverlässige LTL- und FTL-Frachtzustellungen mit FreightEase Ground Freight.',
    'hero.subtitle': 'Erfahren Sie mehr über unsere Dienstleistungen.',
    'hero.primaryButton': 'Kontaktiere uns',
    'hero.secondaryButton': 'Mehr erfahren - Spezialisierte LTL',
    'hero.services.dedicated': 'Dediziert',
    'hero.services.whiteGlove': 'White Glove',
    'hero.services.expedited': 'Beschleunigt',
    
    // Service Cards
    'serviceCards.howToStart.title': 'Wie man anfängt',
    'serviceCards.howToStart.description': 'Ob Sie Preise finden, eine Buchung vornehmen, Dokumente einreichen oder Ihre Fracht verfolgen müssen, unsere Schritt-für-Schritt-Anleitungen helfen Ihnen.',
    'serviceCards.howToStart.button': 'Updates lesen',
    'serviceCards.readyToBook.title': 'Bereit zum Buchen?',
    'serviceCards.readyToBook.description': 'Aktuelle globale Tarife',
    'serviceCards.readyToBook.subtitle': 'Bleiben Sie hier über unsere neuesten Informationen, Links und Anleitungen auf dem Laufenden.',
    'serviceCards.readyToBook.button': 'Updates lesen',
    'serviceCards.becomeExpert.title': 'Werden Sie Logistikexperte',
    'serviceCards.becomeExpert.description': 'Greifen Sie auf unsere umfassenden Lernressourcen und Brancheneinblicke zu, um Ihr Supply-Chain-Wissen zu erweitern.',
    'serviceCards.becomeExpert.button': 'Mehr erfahren',
    
    // News Section
    'news.title': 'Neueste Nachrichten',
    'news.subtitle': 'Bleiben Sie über die neuesten Entwicklungen in der globalen Logistik und im Supply Chain Management informiert',
    'news.viewAll': 'Alle Nachrichten anzeigen',
    'news.readMore': 'Weiterlesen',
    
    // Footer
    'footer.newsletter.title': 'Bleiben Sie auf dem Laufenden',
    'footer.newsletter.description': 'Erhalten Sie die neuesten Nachrichten und Updates von FreightEase in Ihrem Posteingang.',
    'footer.newsletter.placeholder': 'Geben Sie Ihre E-Mail-Adresse ein',
    'footer.newsletter.button': 'Abonnieren',
    'footer.newsletter.joinText': 'Mehr als 50.000 Logistikprofis erhalten wöchentliche Einblicke',
    'footer.company': 'Unternehmen',
    'footer.companyDescription': 'Globale Logistik- und Versandlösungen, die Ihr Unternehmen zuverlässig und innovativ mit der Welt verbinden.',
    'footer.services': 'Dienstleistungen',
    'footer.industries': 'Branchen',
    'footer.support': 'Support',
    'footer.legal': 'Rechtliches',
    'footer.insights': 'Einblicke',
    'footer.followUs': 'Folgen Sie uns',
    'footer.contact.title': 'Kontaktinformationen',
    'footer.contact.salesBookings': 'Vertrieb & Buchungen',
    'footer.contact.customerSupport': 'Kundensupport',
    'footer.contact.emergency': 'Notfall',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': 'Über Uns',
    'footer.contactUs': 'Kontakt',
    'footer.trackTrace': 'Verfolgen & Nachverfolgen',
    'footer.helpCenter': 'Hilfezentrum',
    'footer.marketAnalysis': 'Marktanalyse',
    'footer.privacyPolicy': 'Datenschutzrichtlinie',
    'footer.termsOfService': 'Nutzungsbedingungen',
    'footer.stats.countriesServed': 'Länder bedient',
    'footer.stats.portLocations': 'Hafenstandorte',
    'footer.stats.teuHandled': 'TEU jährlich bearbeitet',
    'footer.certifications.title': 'Zertifizierungen & Mitgliedschaften',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'C-TPAT Zertifiziert',
    'footer.certifications.iata': 'IATA Mitglied',
    'footer.certifications.trustedBy': 'Vertraut von über 10.000 Unternehmen weltweit',
    'footer.rights': '© 2025 FreightEase. Alle Rechte vorbehalten.',
  },
  zh: {
    // Navigation
    'nav.services': '服务',
    'nav.industries': '行业',
    'nav.solutions': '解决方案',
    'nav.insights': '洞察',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',
    'nav.login': '登录',
    'nav.register': '注册',
    
    // Common actions
    'common.learnMore': '了解更多',
    'common.getStarted': '开始使用',
    'common.contactUs': '联系我们',
    'common.readMore': '阅读更多',
    'common.viewAll': '查看全部',
    'common.search': '搜索',
    'common.track': '追踪',
    'common.book': '立即预订',
    'common.close': '关闭',
    
    // Header
    'header.searchPlaceholder': '搜索服务、行业、洞察等...',
    'header.searchTitle': '搜索 FreightEase',
    'header.noResults': '未找到结果',
    'header.popularSearches': '热门搜索:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': '海运',
    'header.dropdown.services.oceanFreightDesc': '整箱和拼箱服务',
    'header.dropdown.services.airCargo': '空运',
    'header.dropdown.services.airCargoDesc': '快捷空运解决方案',
    'header.dropdown.services.groundTransport': '陆运',
    'header.dropdown.services.groundTransportDesc': '公路货运和配送',
    'header.dropdown.services.warehousing': '仓储',
    'header.dropdown.services.warehousingDesc': '存储和分销',
    'header.dropdown.services.customsClearance': '清关',
    'header.dropdown.services.customsClearanceDesc': '进出口文件处理',
    'header.dropdown.services.supplyChain': '供应链',
    'header.dropdown.services.supplyChainDesc': '端到端物流',
    
    'header.dropdown.industries.automotive': '汽车',
    'header.dropdown.industries.automotiveDesc': '汽车和零件物流',
    'header.dropdown.industries.retailFashion': '零售与时尚',
    'header.dropdown.industries.retailFashionDesc': '消费品运输',
    'header.dropdown.industries.technology': '技术',
    'header.dropdown.industries.technologyDesc': '电子产品和组件',
    'header.dropdown.industries.healthcare': '医疗',
    'header.dropdown.industries.healthcareDesc': '医疗设备运输',
    'header.dropdown.industries.foodBeverage': '食品饮料',
    'header.dropdown.industries.foodBeverageDesc': '温控物流',
    'header.dropdown.industries.energy': '能源',
    'header.dropdown.industries.energyDesc': '石油、天然气和可再生能源',
    
    'header.dropdown.solutions.digitalPlatform': '数字平台',
    'header.dropdown.solutions.digitalPlatformDesc': '在线预订和跟踪',
    'header.dropdown.solutions.apiIntegration': 'API集成',
    'header.dropdown.solutions.apiIntegrationDesc': '系统连接',
    'header.dropdown.solutions.sustainability': '可持续性',
    'header.dropdown.solutions.sustainabilityDesc': '绿色物流选项',
    'header.dropdown.solutions.insurance': '保险',
    'header.dropdown.solutions.insuranceDesc': '货物保护计划',
    'header.dropdown.solutions.financing': '融资',
    'header.dropdown.solutions.financingDesc': '贸易融资解决方案',
    'header.dropdown.solutions.consulting': '咨询',
    'header.dropdown.solutions.consultingDesc': '物流优化',
    
    'header.dropdown.about.ourStory': '我们的故事',
    'header.dropdown.about.ourStoryDesc': '公司历史和使命',
    'header.dropdown.about.leadership': '领导团队',
    'header.dropdown.about.leadershipDesc': '认识我们的执行团队',
    'header.dropdown.about.locations': '办公地点',
    'header.dropdown.about.locationsDesc': '全球办公网络',
    'header.dropdown.about.careers': '职业',
    'header.dropdown.about.careersDesc': '加入我们的团队',
    'header.dropdown.about.newsMedia': '新闻媒体',
    'header.dropdown.about.newsMediaDesc': '最新公司动态',
    
    // Hero Section
    'hero.title': '在路上，在家中',
    'hero.description': '使用 FreightEase 陆运货运，为无缝可靠的 LTL 和 FTL 货运交付做好准备。',
    'hero.subtitle': '了解更多关于我们的服务。',
    'hero.primaryButton': '联系我们',
    'hero.secondaryButton': '了解更多 - 专业 LTL',
    'hero.services.dedicated': '专用',
    'hero.services.whiteGlove': '白手套',
    'hero.services.expedited': '加急',
    
    // Service Cards
    'serviceCards.howToStart.title': '如何开始',
    'serviceCards.howToStart.description': '无论您需要查找价格、下订单、提交文件或跟踪货物，我们的分步指南将帮助您找到方向。',
    'serviceCards.howToStart.button': '阅读更新',
    'serviceCards.readyToBook.title': '准备预订？',
    'serviceCards.readyToBook.description': '当前全球价格',
    'serviceCards.readyToBook.subtitle': '在这里了解我们的最新信息、链接和指导。',
    'serviceCards.readyToBook.button': '阅读更新',
    'serviceCards.becomeExpert.title': '成为物流专家',
    'serviceCards.becomeExpert.description': '访问我们的综合学习资源和行业见解，提升您的供应链知识。',
    'serviceCards.becomeExpert.button': '了解更多',
    
    // News Section
    'news.title': '最新新闻',
    'news.subtitle': '了解全球物流和供应链管理的最新发展',
    'news.viewAll': '查看所有新闻',
    'news.readMore': '阅读更多',
    
    // Footer
    'footer.newsletter.title': '保持更新',
    'footer.newsletter.description': '在您的收件箱中获取 FreightEase 的最新新闻和更新。',
    'footer.newsletter.placeholder': '输入您的邮箱地址',
    'footer.newsletter.button': '订阅',
    'footer.newsletter.joinText': '加入50,000多位物流专业人员，获取每周见解',
    'footer.company': '公司',
    'footer.companyDescription': '全球物流和运输解决方案，以可靠性和创新性将您的业务与世界连接。',
    'footer.services': '服务',
    'footer.industries': '行业',
    'footer.support': '支持',
    'footer.legal': '法律',
    'footer.insights': '洞察',
    'footer.followUs': '关注我们',
    'footer.contact.title': '联系信息',
    'footer.contact.salesBookings': '销售和预订',
    'footer.contact.customerSupport': '客户支持',
    'footer.contact.emergency': '紧急联系',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': '关于我们',
    'footer.contactUs': '联系我们',
    'footer.trackTrace': '跟踪追溯',
    'footer.helpCenter': '帮助中心',
    'footer.marketAnalysis': '市场分析',
    'footer.privacyPolicy': '隐私政策',
    'footer.termsOfService': '服务条款',
    'footer.stats.countriesServed': '服务国家',
    'footer.stats.portLocations': '港口位置',
    'footer.stats.teuHandled': '年处理TEU',
    'footer.certifications.trustedBy': '全球10,000多家企业的信赖之选',
    'footer.certifications.title': '认证和会员资格',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'C-TPAT 认证',
    'footer.certifications.iata': 'IATA 会员',
    'footer.rights': '© 2025 FreightEase. 版权所有。',
  },
  ja: {
    // Navigation
    'nav.services': 'サービス',
    'nav.industries': '業界',
    'nav.solutions': 'ソリューション',
    'nav.insights': 'インサイト',
    'nav.about': '私たちについて',
    'nav.contact': 'お問い合わせ',
    'nav.login': 'ログイン',
    'nav.register': '登録',
    
    // Common actions
    'common.learnMore': '詳細を見る',
    'common.getStarted': '始める',
    'common.contactUs': 'お問い合わせ',
    'common.readMore': 'もっと読む',
    'common.viewAll': 'すべて見る',
    'common.search': '検索',
    'common.track': '追跡',
    'common.book': '今すぐ予約',
    'common.close': '閉じる',
    
    // Header
    'header.searchPlaceholder': 'サービス、業界、インサイトなどを検索...',
    'header.searchTitle': 'FreightEase を検索',
    'header.noResults': '結果が見つかりませんでした',
    'header.popularSearches': '人気の検索:',
    
    // Header - Dropdown content
    'header.dropdown.services.oceanFreight': '海上輸送',
    'header.dropdown.services.oceanFreightDesc': 'FCL・LCLサービス',
    'header.dropdown.services.airCargo': '航空貨物',
    'header.dropdown.services.airCargoDesc': '航空貨物輸送ソリューション',
    'header.dropdown.services.groundTransport': '陸上輸送',
    'header.dropdown.services.groundTransportDesc': '陸路貨物と配送',
    'header.dropdown.services.warehousing': '倉庫保管',
    'header.dropdown.services.warehousingDesc': '保管と配送',
    'header.dropdown.services.customsClearance': '通関',
    'header.dropdown.services.customsClearanceDesc': '輸出入書類処理',
    'header.dropdown.services.supplyChain': 'サプライチェーン',
    'header.dropdown.services.supplyChainDesc': 'エンドツーエンド物流',
    
    'header.dropdown.industries.automotive': '自動車',
    'header.dropdown.industries.automotiveDesc': '自動車・部品物流',
    'header.dropdown.industries.retailFashion': '小売・ファッション',
    'header.dropdown.industries.retailFashionDesc': '消費財輸送',
    'header.dropdown.industries.technology': 'テクノロジー',
    'header.dropdown.industries.technologyDesc': '電子機器・部品',
    'header.dropdown.industries.healthcare': 'ヘルスケア',
    'header.dropdown.industries.healthcareDesc': '医療機器輸送',
    'header.dropdown.industries.foodBeverage': '食品・飲料',
    'header.dropdown.industries.foodBeverageDesc': '温度管理物流',
    'header.dropdown.industries.energy': 'エネルギー',
    'header.dropdown.industries.energyDesc': '石油・ガス・再生可能エネルギー',
    
    'header.dropdown.solutions.digitalPlatform': 'デジタルプラットフォーム',
    'header.dropdown.solutions.digitalPlatformDesc': 'オンライン予約・追跡',
    'header.dropdown.solutions.apiIntegration': 'API統合',
    'header.dropdown.solutions.apiIntegrationDesc': 'システム連携',
    'header.dropdown.solutions.sustainability': '持続可能性',
    'header.dropdown.solutions.sustainabilityDesc': 'グリーン物流オプション',
    'header.dropdown.solutions.insurance': '保険',
    'header.dropdown.solutions.insuranceDesc': '貨物保護プラン',
    'header.dropdown.solutions.financing': '融資',
    'header.dropdown.solutions.financingDesc': '貿易金融ソリューション',
    'header.dropdown.solutions.consulting': 'コンサルティング',
    'header.dropdown.solutions.consultingDesc': '物流最適化',
    
    'header.dropdown.about.ourStory': '私たちのストーリー',
    'header.dropdown.about.ourStoryDesc': '会社の歴史とミッション',
    'header.dropdown.about.leadership': 'リーダーシップ',
    'header.dropdown.about.leadershipDesc': '経営陣のご紹介',
    'header.dropdown.about.locations': '拠点',
    'header.dropdown.about.locationsDesc': 'グローバルオフィスネットワーク',
    'header.dropdown.about.careers': 'キャリア',
    'header.dropdown.about.careersDesc': 'チームに参加',
    'header.dropdown.about.newsMedia': 'ニュース・メディア',
    'header.dropdown.about.newsMediaDesc': '最新の会社情報',
    
    // Hero Section
    'hero.title': '道路で、そして自宅で',
    'hero.description': 'FreightEase Ground Freight でシームレスで信頼性の高い LTL および FTL 貨物配送の準備をしてください。',
    'hero.subtitle': '私たちのサービスについて詳しく学んでください。',
    'hero.primaryButton': 'お問い合わせ',
    'hero.secondaryButton': '詳細を見る - 専門 LTL',
    'hero.services.dedicated': '専用',
    'hero.services.whiteGlove': 'ホワイトグローブ',
    'hero.services.expedited': '速達',
    
    // Service Cards
    'serviceCards.howToStart.title': '始め方',
    'serviceCards.howToStart.description': '価格検索、予約、書類提出、貨物追跡など、ステップバイステップガイドでご案内します。',
    'serviceCards.howToStart.button': '更新情報を読む',
    'serviceCards.readyToBook.title': '予約の準備はできましたか？',
    'serviceCards.readyToBook.description': '現在のグローバル料金',
    'serviceCards.readyToBook.subtitle': '最新情報、リンク、ガイダンスをここで確認してください。',
    'serviceCards.readyToBook.button': '更新情報を読む',
    'serviceCards.becomeExpert.title': '物流エキスパートになる',
    'serviceCards.becomeExpert.description': '包括的な学習リソースと業界インサイトにアクセスして、サプライチェーンの知識を向上させてください。',
    'serviceCards.becomeExpert.button': '詳細を見る',
    
    // News Section
    'news.title': '最新ニュース',
    'news.subtitle': 'グローバル物流とサプライチェーン管理の最新動向をお届けします',
    'news.viewAll': 'すべてのニュースを見る',
    'news.readMore': 'もっと読む',
    
    // Footer
    'footer.newsletter.title': '最新情報を受け取る',
    'footer.newsletter.description': 'FreightEase の最新ニュースと更新をあなたの受信箱で受け取ってください。',
    'footer.newsletter.placeholder': 'メールアドレスを入力してください',
    'footer.newsletter.button': '購読する',
    'footer.newsletter.joinText': '50,000人以上の物流プロフェッショナルが毎週のインサイトを受け取っています',
    'footer.company': '会社',
    'footer.companyDescription': '信頼性と革新性でお客様のビジネスを世界につなぐグローバル物流・配送ソリューション。',
    'footer.services': 'サービス',
    'footer.industries': '業界',
    'footer.support': 'サポート',
    'footer.legal': '法的事項',
    'footer.insights': 'インサイト',
    'footer.followUs': 'フォローする',
    'footer.contact.title': '連絡先情報',
    'footer.contact.salesBookings': '営業・予約',
    'footer.contact.customerSupport': 'カスタマーサポート',
    'footer.contact.emergency': '緊急連絡先',
    'footer.contact.email': 'info@FreightEase.com',
    'footer.aboutUs': '私たちについて',
    'footer.contactUs': 'お問い合わせ',
    'footer.trackTrace': '追跡・トレース',
    'footer.helpCenter': 'ヘルプセンター',
    'footer.marketAnalysis': '市場分析',
    'footer.privacyPolicy': 'プライバシーポリシー',
    'footer.termsOfService': '利用規約',
    'footer.stats.countriesServed': 'サービス提供国',
    'footer.stats.portLocations': '港湾拠点',
    'footer.stats.teuHandled': '年間処理TEU',
    'footer.certifications.trustedBy': '世界中の10,000社以上の企業に信頼されています',
    'footer.certifications.title': '認証・会員資格',
    'footer.certifications.iso9001': 'ISO 9001:2015',
    'footer.certifications.iso14001': 'ISO 14001:2015',
    'footer.certifications.ctpat': 'C-TPAT認証',
    'footer.certifications.iata': 'IATA会員',
    'footer.rights': '© 2025 FreightEase. すべての権利予約済み。',
  }
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<string>('en');

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('FreightEase-language');
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (newLanguage: string) => {
    setLanguageState(newLanguage);
    localStorage.setItem('FreightEase-language', newLanguage);
    
    // Update document language attribute
    document.documentElement.lang = newLanguage;
    
    // Trigger custom event for other components that might need to update
    window.dispatchEvent(new CustomEvent('languageChange', { detail: newLanguage }));
  };

  const t = (key: string): any => {
    const langTranslations = translations[language as keyof typeof translations] || translations.en;
    
    // Handle nested keys like 'pages.oceanFreight' or 'footer.services'
    if (key.includes('.')) {
      const keys = key.split('.');
      let value: any = langTranslations;
      
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          // If nested path doesn't exist, try the flat key approach
          const flatKey = key as keyof typeof langTranslations;
          return langTranslations[flatKey] || key;
        }
      }
      
      return value !== undefined ? value : key;
    }
    
    // Handle flat keys
    const flatKey = key as keyof typeof langTranslations;
    return langTranslations[flatKey] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};