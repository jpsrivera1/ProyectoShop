// Constantes de la aplicación NeoTech
export const COMPANY_INFO = {
  name: 'NeoTech',
  fullName: 'NeoTech - Componentes de Computadoras',
  description: 'La mejor tienda de componentes de computadoras y laptops en Guatemala',
  tagline: 'Tecnología de vanguardia para profesionales',
  
  // Información de contacto
  contact: {
    phone: '78448211',
    email: 'jriverat1@miumg.edu.gt',
    address: 'San Martín Jilotepeque, Chimaltenango, Guatemala',
    coordinates: {
      lat: 14.7167,
      lng: -90.8167
    }
  },
  
  // Redes sociales (puedes agregar más adelante)
  social: {
    facebook: '',
    instagram: '',
    whatsapp: 'https://wa.me/502' + '78448211'
  }
};

// Navegación del sitio
export const NAVIGATION = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'productos', label: 'Productos', href: '#productos' },
  { id: 'tienda', label: 'Tienda', href: '/tienda' },
  { id: 'categorias', label: 'Categorías', href: '#categorias' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' }
];

// Categorías de productos
export const PRODUCT_CATEGORIES = [
  {
    id: 'componentes',
    name: 'Componentes',
    description: 'Procesadores, RAM, Motherboards, Tarjetas Gráficas'
  },
  {
    id: 'laptops',
    name: 'Laptops',
    description: 'Laptops para gaming, trabajo y estudiantes'
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    description: 'Teclados, ratones, monitores, auriculares'
  },
  {
    id: 'almacenamiento',
    name: 'Almacenamiento',
    description: 'SSD, HDD, Memorias USB, Tarjetas SD'
  }
];

// Productos de ejemplo (para el diseño inicial)
export const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Laptop Gaming MSI',
    category: 'laptops',
    price: 12999.00,
    image: '/images/laptop-gaming.jpg',
    description: 'Laptop gaming de alto rendimiento con RTX 4060',
    specs: ['Intel Core i7', '16GB RAM', 'RTX 4060', '512GB SSD']
  },
  {
    id: 2,
    name: 'Procesador AMD Ryzen 7',
    category: 'componentes',
    price: 2899.00,
    image: '/images/cpu-ryzen.jpg',
    description: 'Procesador de 8 núcleos para gaming y productividad',
    specs: ['8 núcleos/16 hilos', '3.8GHz base', '4.5GHz boost', 'AM4']
  },
  {
    id: 3,
    name: 'Tarjeta Gráfica RTX 4070',
    category: 'componentes',
    price: 7999.00,
    image: '/images/gpu-rtx.jpg',
    description: 'Tarjeta gráfica de última generación para 4K gaming',
    specs: ['12GB GDDR6X', 'Ray Tracing', 'DLSS 3.0', 'PCIe 4.0']
  },
  {
    id: 4,
    name: 'Monitor Gaming 27"',
    category: 'accesorios',
    price: 3299.00,
    image: '/images/monitor-gaming.jpg',
    description: 'Monitor QHD 165Hz para gaming competitivo',
    specs: ['2560x1440', '165Hz', '1ms', 'G-Sync Compatible']
  }
];

// Información sobre la empresa
export const ABOUT_INFO = {
  history: 'Desde 2020, NeoTech ha sido el referente en tecnología en Chimaltenango, ofreciendo los mejores componentes de computadoras y laptops del mercado.',
  
  mission: 'Democratizar el acceso a la tecnología de vanguardia, brindando productos de calidad y servicio excepcional a precios justos.',
  
  vision: 'Ser la tienda líder de tecnología en Guatemala, reconocida por nuestra excelencia en servicio al cliente y productos innovadores.',
  
  values: [
    'Calidad en cada producto',
    'Servicio al cliente excepcional',
    'Precios competitivos',
    'Asesoramiento técnico especializado'
  ],
  
  experience: '5+ años de experiencia',
  clients: '1000+ clientes satisfechos',
  products: '500+ productos disponibles'
};

// Servicios que ofrece NeoTech
export const SERVICES_INFO = [
  {
    id: 'instalacion',
    icon: '🔧',
    title: 'Instalación de Equipos',
    description: 'Servicio completo de instalación y configuración de equipos en tu oficina o negocio.',
    features: [
      'Instalación profesional',
      'Configuración completa',
      'Pruebas de funcionamiento'
    ],
    actionText: 'Solicitar servicio'
  },
  {
    id: 'asesoria',
    icon: '👨‍💼',
    title: 'Asesoría Personalizada',
    description: 'Te ayudamos a elegir los equipos y componentes perfectos para tus necesidades técnicas.',
    features: [
      'Consulta personalizada',
      'Análisis de necesidades',
      'Recomendaciones expertas'
    ],
    actionText: 'Solicitar asesoría'
  },
  {
    id: 'entrega',
    icon: '🚚',
    title: 'Entrega a Domicilio',
    description: 'Servicio de entrega en toda la región de Chimaltenango y áreas cercanas.',
    features: [
      'Entrega rápida',
      'Cobertura regional',
      'Productos protegidos'
    ],
    actionText: 'Consultar entrega'
  },
  {
    id: 'mantenimiento',
    icon: '⚙️',
    title: 'Mantenimiento',
    description: 'Servicio técnico especializado para mantener tus equipos en óptimas condiciones.',
    features: [
      'Revisión preventiva',
      'Reparaciones expertas',
      'Repuestos originales'
    ],
    actionText: 'Solicitar mantenimiento'
  }
];

// Configuración del slider de hero
export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Las Mejores Laptops Gaming',
    subtitle: 'Rendimiento excepcional para gamers exigentes',
    description: 'Descubre nuestra colección de laptops gaming con las últimas tecnologías',
    image: '/logo/Portada1.jpg',
    cta: 'Ver Laptops',
    ctaLink: '#productos'
  },
  {
    id: 2,
    title: 'Componentes de Última Generación',
    subtitle: 'Construye la PC de tus sueños',
    description: 'Procesadores, tarjetas gráficas y componentes de las mejores marcas',
    image: '/logo/Portada2.jpg',
    cta: 'Ver Componentes',
    ctaLink: '#productos'
  }
];

// Configuración de animaciones
export const ANIMATION_SETTINGS = {
  sliderInterval: 5000, // 5 segundos
  fadeTransition: 300,
  slideTransition: 800
};

// Colores del tema (sincronizado con CSS)
export const THEME_COLORS = {
  primary: {
    blue: '#4A90E2',
    coral: '#FF6B5A',
    yellow: '#F5D76E',
    lightBlue: '#A8D8EA',
    deepBlue: '#2C5F7F'
  },
  neutral: {
    white: '#FFFFFF',
    grayLight: '#F8F9FA',
    grayMedium: '#6C757D',
    grayDark: '#343A40',
    black: '#000000'
  }
};