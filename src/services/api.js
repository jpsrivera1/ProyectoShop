'use client';

/**
 * Servicio centralizado para comunicación con la API
 * Este enfoque separa la lógica de API del hook useCart para mejor mantenimiento
 * NOTA: API DESHABILITADA TEMPORALMENTE - TRABAJANDO SOLO CON FRONT
 */

// URL base de la API - Deshabilitada
const API_BASE_URL = 'http://localhost:3000';

/**
 * Función genérica para hacer peticiones a la API con manejo de errores
 * NOTA: Esta función está deshabilitada actualmente para trabajar solo con el front
 */
export const fetchFromAPI = async (endpoint, options = {}) => {
  console.log(`❌ API deshabilitada: no se realizará la petición a ${API_BASE_URL}${endpoint}`);
  throw new Error('API deshabilitada temporalmente');
};

// API de productos (deshabilitada)
export const productAPI = {
  // Obtener todos los productos
  getAll: async () => {
    console.log('API deshabilitada: usando datos de muestra');
    return SAMPLE_PRODUCTS;
  },
  
  // Obtener un producto específico
  getById: async (id) => {
    console.log(`API deshabilitada: buscando producto ${id} en datos de muestra`);
    return SAMPLE_PRODUCTS.find(product => product.id === id) || null;
  }
};

// API de carritos (deshabilitada)
export const cartAPI = {
  // Crear un nuevo carrito
  create: async (userId) => {
    console.log('API deshabilitada: simulando creación de carrito');
    return { id: 'sample-cart-' + Date.now(), usuario_id: userId, estado: 'activo' };
  },
  
  // Obtener un carrito específico
  getById: async (cartId) => {
    console.log(`API deshabilitada: simulando carrito ${cartId}`);
    return { id: cartId, items: [], estado: 'activo' };
  },
  
  // Actualizar estado de un carrito (pagar, cancelar)
  updateStatus: async (cartId, status) => {
    console.log(`API deshabilitada: simulando actualización de estado del carrito ${cartId} a ${status}`);
    return true;
  },
  
  // Obtener todos los carritos de un usuario
  getByUser: async (userId) => {
    console.log(`API deshabilitada: simulando carritos para usuario ${userId}`);
    return [{ id: 'sample-cart-' + userId, estado: 'activo' }];
  }
};

// API de items de carrito (deshabilitada)
export const cartItemAPI = {
  // Agregar item al carrito
  add: async (cartId, productId, quantity) => {
    console.log(`API deshabilitada: simulando agregar producto ${productId} al carrito ${cartId}`);
    return { id: 'sample-item-' + Date.now(), carrito_id: cartId, producto_id: productId, cantidad: quantity };
  },
  
  // Actualizar cantidad de un item
  updateQuantity: async (itemId, quantity) => {
    console.log(`API deshabilitada: simulando actualización de cantidad del item ${itemId} a ${quantity}`);
    return { id: itemId, cantidad: quantity };
  },
  
  // Eliminar un item del carrito
  remove: async (itemId) => {
    console.log(`API deshabilitada: simulando eliminación del item ${itemId}`);
    return true;
  }
};

// API de usuarios (deshabilitada)
export const userAPI = {
  // Crear un nuevo usuario
  create: async (nombre, correo) => {
    console.log(`API deshabilitada: simulando creación de usuario ${nombre} (${correo})`);
    return { id: 'sample-user-' + Date.now(), nombre, correo };
  },
  
  // Buscar un usuario por correo
  getByEmail: async (email) => {
    console.log(`API deshabilitada: simulando búsqueda de usuario con email ${email}`);
    return { id: 'sample-user-' + Date.now(), nombre: 'Usuario de Muestra', correo: email };
  }
};

// Datos de muestra (productos por defecto) para usar en lugar de la API
export const SAMPLE_PRODUCTS = [
  {
    id: "sample-1",
    nombre: "Laptop Gaming Pro",
    descripcion: "Potente laptop para gaming con procesador de última generación y tarjeta gráfica dedicada.",
    precio: 1299.99,
    stock: 10,
    categoria: "laptops",
    imagen_url: "/imgref/Laptop Gaming Pro.jpg",
    especificaciones: {
      "Procesador": "Intel Core i9-13900K",
      "Memoria": "32GB DDR5",
      "Almacenamiento": "1TB SSD NVMe",
      "Tarjeta Gráfica": "NVIDIA RTX 4080 16GB",
      "Pantalla": "17.3\" 240Hz QHD",
      "Sistema Operativo": "Windows 11 Pro",
      "Batería": "6 horas de duración"
    }
  },
  {
    id: "sample-2",
    nombre: "Memoria RAM 16GB RGB",
    descripcion: "Memoria RAM DDR4 de alta velocidad con iluminación RGB personalizable.",
    precio: 89.99,
    stock: 25,
    categoria: "componentes",
    imagen_url: "/imgref/Memoria RAM RGB.jpg",
    especificaciones: {
      "Capacidad": "16GB (2x8GB)",
      "Tipo": "DDR4",
      "Velocidad": "3600MHz",
      "CAS Latency": "CL16",
      "Voltaje": "1.35V",
      "Iluminación": "RGB personalizable",
      "Perfil": "XMP 2.0"
    }
  },
  {
    id: "sample-3",
    nombre: "Teclado Mecánico Pro",
    descripcion: "Teclado gaming con switches mecánicos y retroiluminación RGB.",
    precio: 129.99,
    stock: 15,
    categoria: "accesorios",
    imagen_url: "/imgref/Teclado Mecánico Pro.jpg",
    especificaciones: {
      "Tipo": "Mecánico",
      "Switches": "Cherry MX Red",
      "Iluminación": "RGB por tecla",
      "Anti-ghosting": "N-Key Rollover",
      "Conexión": "USB-C desmontable",
      "Material": "Aluminio y ABS",
      "Distribución": "ANSI (US)"
    }
  },
  {
    id: "sample-4",
    nombre: "SSD 1TB Ultra Rápido",
    descripcion: "Unidad de estado sólido con velocidades de lectura de hasta 7000MB/s.",
    precio: 159.99,
    stock: 20,
    categoria: "almacenamiento",
    imagen_url: "/imgref/SSD 1TB Ultra Rápido.jpg",
    especificaciones: {
      "Capacidad": "1TB",
      "Interfaz": "PCIe Gen4 x4 NVMe",
      "Lectura": "7000 MB/s",
      "Escritura": "5500 MB/s",
      "IOPS Lectura": "1M",
      "IOPS Escritura": "700K",
      "TBW": "600 TB",
      "Garantía": "5 años"
    }
  },
  {
    id: "sample-5",
    nombre: "Monitor Gaming 27\" QHD",
    descripcion: "Monitor gaming con alta tasa de refresco y tiempo de respuesta ultrarrápido.",
    precio: 349.99,
    stock: 8,
    categoria: "accesorios",
    imagen_url: "/imgref/Monitor Gaming 27 QHD.jpg",
    especificaciones: {
      "Tamaño": "27 pulgadas",
      "Resolución": "2560x1440 (QHD)",
      "Tasa de refresco": "165Hz",
      "Tiempo de respuesta": "1ms GTG",
      "Panel": "IPS",
      "HDR": "HDR10",
      "Conectividad": "2x HDMI 2.0, 1x DisplayPort 1.4",
      "Ergonomía": "Ajuste de altura, inclinación y giro"
    }
  },
  {
    id: "sample-6",
    nombre: "Procesador Ryzen 9 7950X",
    descripcion: "Procesador de alto rendimiento con 16 núcleos y 32 hilos para tareas exigentes.",
    precio: 599.99,
    stock: 5,
    categoria: "componentes",
    imagen_url: "/imgref/Procesador Ryzen 9 7950X.jpg",
    especificaciones: {
      "Núcleos/Hilos": "16/32",
      "Frecuencia base": "4.5 GHz",
      "Frecuencia máxima": "5.7 GHz",
      "Caché L3": "64MB",
      "TDP": "170W",
      "Socket": "AM5",
      "Proceso": "5nm",
      "Gráficos integrados": "Radeon Graphics"
    }
  },
  {
    id: "sample-7",
    nombre: "Mouse Inalámbrico Gaming",
    descripcion: "Mouse ultraligero con sensor óptico de alta precisión y batería de larga duración.",
    precio: 79.99,
    stock: 30,
    categoria: "accesorios",
    imagen_url: "/imgref/Mouse Inalámbrico Gaming.jpg",
    especificaciones: {
      "Sensor": "Óptico 25K DPI",
      "Peso": "65g",
      "Conectividad": "Inalámbrico 2.4GHz y Bluetooth",
      "Batería": "Hasta 70 horas",
      "Botones": "6 programables",
      "Iluminación": "RGB personalizable",
      "Polling rate": "1000Hz"
    }
  },
  {
    id: "sample-8",
    nombre: "Placa Base X670E",
    descripcion: "Placa base de gama alta con soporte para PCIe 5.0 y múltiples puertos M.2.",
    precio: 329.99,
    stock: 7,
    categoria: "componentes",
    imagen_url: "/imgref/Placa Base X670E.jpg",
    especificaciones: {
      "Socket": "AM5",
      "Chipset": "X670E",
      "Memoria": "4x DDR5 DIMM, hasta 128GB",
      "PCIe": "1x PCIe 5.0 x16, 2x PCIe 4.0 x16",
      "Almacenamiento": "4x M.2 PCIe 5.0/4.0, 8x SATA 6Gb/s",
      "USB": "2x USB 3.2 Gen2x2, 8x USB 3.2 Gen2, 8x USB 3.2 Gen1",
      "Red": "2.5G LAN, Wi-Fi 6E",
      "Audio": "Realtek ALC1220 7.1 Channel"
    }
  },
  {
    id: "sample-9",
    nombre: "Tarjeta Gráfica RTX 4070",
    descripcion: "GPU de gama alta con tecnología ray tracing y DLSS 3.0 para gaming y diseño.",
    precio: 649.99,
    stock: 4,
    categoria: "componentes",
    imagen_url: "/imgref/Tarjeta Gráfica RTX 4070.jpg",
    especificaciones: {
      "GPU": "NVIDIA GeForce RTX 4070",
      "VRAM": "12GB GDDR6X",
      "Bus": "192-bit",
      "Núcleos CUDA": "5888",
      "Reloj base": "1920 MHz",
      "Reloj boost": "2475 MHz",
      "Ray Tracing": "Generación 3",
      "DLSS": "Versión 3.0",
      "Conectores": "3x DisplayPort 1.4a, 1x HDMI 2.1",
      "Alimentación": "1x 12-pin (8-pin adapter included)"
    }
  },
  {
    id: "sample-10",
    nombre: "Laptop Ultradelgada",
    descripcion: "Laptop ultraligera y potente con pantalla OLED y batería de larga duración.",
    precio: 1099.99,
    stock: 12,
    categoria: "laptops",
    imagen_url: "/imgref/Laptop Ultradelgada.jpg",
    especificaciones: {
      "Procesador": "Intel Core i7-1360P",
      "Memoria": "16GB LPDDR5",
      "Almacenamiento": "512GB SSD NVMe",
      "Pantalla": "14\" 2.8K OLED (90Hz)",
      "Gráficos": "Intel Iris Xe",
      "Batería": "Hasta 12 horas",
      "Peso": "1.1 kg",
      "Sistema Operativo": "Windows 11 Home"
    }
  },
  {
    id: "sample-11",
    nombre: "Fuente de Poder 850W Gold",
    descripcion: "Fuente de alimentación modular con certificación 80 Plus Gold y protección contra sobretensiones.",
    precio: 129.99,
    stock: 15,
    categoria: "componentes",
    imagen_url: "/imgref/Fuente de Poder 850W Gold.jpg",
    especificaciones: {
      "Potencia": "850W",
      "Certificación": "80 Plus Gold",
      "Tipo": "Totalmente modular",
      "Ventilador": "135mm silencioso",
      "PFC": "Activo",
      "Protecciones": "OVP, UVP, OCP, OPP, SCP",
      "Conectores": "1x ATX 24-pin, 2x EPS 8-pin, 4x PCIe 8-pin, 8x SATA, 4x Molex",
      "Garantía": "10 años"
    }
  },
  {
    id: "sample-12",
    nombre: "Refrigeración Líquida RGB",
    descripcion: "Sistema de refrigeración líquida AIO con radiador de 360mm e iluminación RGB avanzada.",
    precio: 179.99,
    stock: 8,
    categoria: "componentes",
    imagen_url: "/imgref/Refrigeración Líquida RGB.jpg",
    especificaciones: {
      "Tipo": "AIO (All-In-One)",
      "Radiador": "360mm aluminio",
      "Ventiladores": "3x 120mm PWM (500-1800 RPM)",
      "Iluminación": "ARGB personalizable",
      "Socket compatibles": "Intel LGA 1700/1200/115x, AMD AM5/AM4",
      "TDP soportado": "Hasta 350W",
      "Bomba": "2800 RPM, cerámica",
      "Software": "Control RGB y rendimiento"
    }
  },
  {
    id: "sample-13",
    nombre: "Disco Duro 4TB NAS",
    descripcion: "Disco duro optimizado para sistemas NAS con alta durabilidad y funcionamiento 24/7.",
    precio: 119.99,
    stock: 10,
    categoria: "almacenamiento",
    imagen_url: "/imgref/Disco Duro 4TB NAS.jpg",
    especificaciones: {
      "Capacidad": "4TB",
      "Interfaz": "SATA 6Gb/s",
      "RPM": "5400",
      "Caché": "64MB",
      "Diseño": "Optimizado para NAS 1-8 bahías",
      "MTBF": "1 millón de horas",
      "Workload Rate": "180TB/año",
      "Garantía": "3 años"
    }
  },
  {
    id: "sample-14",
    nombre: "Laptop Workstation Pro",
    descripcion: "Laptop para profesionales con GPU Quadro, pantalla calibrada y alta potencia de procesamiento.",
    precio: 2499.99,
    stock: 3,
    categoria: "laptops",
    imagen_url: "/imgref/Laptop Workstation Pro.jpg",
    especificaciones: {
      "Procesador": "Intel Core i9-13980HX",
      "Memoria": "64GB DDR5 4800MHz",
      "Almacenamiento": "2TB SSD NVMe PCIe 4.0",
      "GPU": "NVIDIA RTX A5000 16GB",
      "Pantalla": "16\" 4K 16:10 (3840x2400) 100% AdobeRGB",
      "Conectividad": "Thunderbolt 4, USB-A, HDMI 2.1, SD Card reader",
      "Batería": "94Wh",
      "Certificaciones": "ISV certified, MIL-STD-810H"
    }
  },
  {
    id: "sample-15",
    nombre: "Auriculares Premium 7.1",
    descripcion: "Auriculares gaming con sonido envolvente, micrófono con cancelación de ruido y confort prolongado.",
    precio: 149.99,
    stock: 20,
    categoria: "accesorios",
    imagen_url: "/imgref/Auriculares Premium 7_1.jpg",
    especificaciones: {
      "Tipo": "Circumaural cerrado",
      "Sonido": "Virtual Surround 7.1",
      "Drivers": "50mm neodimio",
      "Frecuencia": "20Hz - 20kHz",
      "Micrófono": "Desmontable con cancelación de ruido",
      "Conexión": "USB / Jack 3.5mm",
      "Iluminación": "RGB",
      "Almohadillas": "Memory foam con cuero sintético"
    }
  },
  {
    id: "sample-16",
    nombre: "SSD Externo 2TB USB-C",
    descripcion: "Unidad SSD portátil ultrarrápida con conectividad USB-C y carcasa resistente a golpes.",
    precio: 229.99,
    stock: 9,
    categoria: "almacenamiento",
    imagen_url: "/imgref/SSD Externo 2TB USB-C.jpg",
    especificaciones: {
      "Capacidad": "2TB",
      "Interfaz": "USB 3.2 Gen 2x2 (20Gbps)",
      "Velocidad lectura": "2000 MB/s",
      "Velocidad escritura": "1900 MB/s",
      "Encriptación": "AES 256-bit",
      "Resistencia": "Caídas hasta 2m, IP55",
      "Compatibilidad": "Windows, macOS, Android, iOS",
      "Dimensiones": "95 x 50 x 9 mm"
    }
  },
  {
    id: "sample-17",
    nombre: "Gabinete Gaming RGB",
    descripcion: "Gabinete gaming de cristal templado con excelente flujo de aire y soporte para múltiples ventiladores.",
    precio: 129.99,
    stock: 12,
    categoria: "componentes",
    imagen_url: "/imgref/Gabinete Gaming RGB.jpg",
    especificaciones: {
      "Factor de forma": "Mid Tower ATX",
      "Material": "Acero SPCC, cristal templado",
      "Bahías": "2x 3.5\", 3x 2.5\"",
      "Ventiladores incluidos": "3x 120mm ARGB frontal, 1x 120mm posterior",
      "Soporte refrigeración": "Hasta 360mm radiador frontal, 240mm superior",
      "I/O frontal": "1x USB 3.1 Type-C, 2x USB 3.0, Audio HD",
      "Longitud máx. GPU": "380mm",
      "Altura máx. cooler CPU": "175mm"
    }
  },
  {
    id: "sample-18",
    nombre: "Tablet Gráfica Profesional",
    descripcion: "Tableta gráfica con sensibilidad a la presión y área activa amplia para diseñadores profesionales.",
    precio: 299.99,
    stock: 8,
    categoria: "accesorios",
    imagen_url: "/imgref/Tablet Gráfica Profesional.jpg",
    especificaciones: {
      "Área activa": "350 x 220 mm",
      "Niveles de presión": "8192",
      "Resolución": "5080 LPI",
      "Tasa de reporte": "220 RPS",
      "Conexión": "USB-C / Bluetooth",
      "Botones programables": "8 + Touch Ring",
      "Compatibilidad": "Windows, macOS",
      "Incluye": "Lápiz sin batería, soporte, puntas de repuesto"
    }
  },
  {
    id: "sample-19",
    nombre: "Router Gaming WiFi 6E",
    descripcion: "Router de alto rendimiento con tecnología WiFi 6E, perfecto para gaming y streaming 4K.",
    precio: 329.99,
    stock: 6,
    categoria: "redes",
    imagen_url: "/imgref/Router Gaming WiFi 6E.jpg",
    especificaciones: {
      "Estándar": "WiFi 6E (802.11ax)",
      "Bandas": "Tri-banda (2.4GHz, 5GHz, 6GHz)",
      "Velocidad": "11000 Mbps combinados",
      "Procesador": "Quad-core 2.0 GHz",
      "Puertos": "1x 2.5G WAN, 4x 1G LAN, 1x USB 3.0",
      "Antenas": "8 externas de alta ganancia",
      "Tecnologías": "MU-MIMO, OFDMA, Beamforming",
      "Seguridad": "WPA3, VPN, control parental"
    }
  },
  {
    id: "sample-20",
    nombre: "Smartphone Gaming Pro",
    descripcion: "Smartphone optimizado para gaming con pantalla AMOLED 165Hz y sistema de refrigeración avanzado.",
    precio: 899.99,
    stock: 7,
    categoria: "moviles",
    imagen_url: "/imgref/Smartphone Gaming Pro.jpg",
    especificaciones: {
      "Procesador": "Snapdragon 8 Gen 2",
      "Memoria": "16GB LPDDR5X",
      "Almacenamiento": "512GB UFS 4.0",
      "Pantalla": "6.78\" AMOLED 165Hz HDR10+",
      "Batería": "6000mAh, carga 120W",
      "Cámaras": "Principal 50MP OIS, Ultra gran angular 13MP, Macro 5MP",
      "Refrigeración": "Cámara de vapor + disipador",
      "Extras": "Gatillos táctiles, LED RGB, altavoces estéreo"
    }
  },
  {
    id: "sample-21",
    nombre: "Kit de Realidad Virtual",
    descripcion: "Sistema completo de realidad virtual con controles de movimiento y seguimiento preciso.",
    precio: 499.99,
    stock: 5,
    categoria: "accesorios",
    imagen_url: "/imgref/Kit de Realidad Virtual.jpg",
    especificaciones: {
      "Pantallas": "Dual LCD 2880x1700 (por ojo)",
      "Campo de visión": "110 grados",
      "Tasa de refresco": "120Hz",
      "Tracking": "Interno 6DoF, sin estaciones base",
      "Audio": "Integrado espacial + entrada 3.5mm",
      "Controles": "2 controladores con sensores hápticos",
      "Conectividad": "DisplayPort 1.4, USB 3.0",
      "Ajuste": "IPD ajustable 58-72mm, correa ergonómica"
    }
  },
  {
    id: "sample-22",
    nombre: "Impresora 3D Alta Precisión",
    descripcion: "Impresora 3D con gran volumen de impresión, doble extrusor y alta precisión.",
    precio: 649.99,
    stock: 3,
    categoria: "impresoras",
    imagen_url: "/imgref/Impresora 3D Alta Precisión.jpg",
    especificaciones: {
      "Tecnología": "FDM (Fused Deposition Modeling)",
      "Volumen": "300 x 300 x 400 mm",
      "Resolución": "0.05-0.3mm",
      "Extrusores": "Doble extrusor independiente",
      "Velocidad": "Hasta 180mm/s",
      "Filamentos": "PLA, ABS, PETG, TPU, Nylon, PC",
      "Conectividad": "USB, WiFi, Ethernet, tarjeta SD",
      "Software": "Incluye slicing software y control remoto"
    }
  },
  {
    id: "sample-23",
    nombre: "Cámara Web 4K HDR",
    descripcion: "Webcam profesional con resolución 4K, HDR y micrófono con cancelación de ruido.",
    precio: 199.99,
    stock: 15,
    categoria: "accesorios",
    imagen_url: "/imgref/Cámara Web 4K HDR.jpg",
    especificaciones: {
      "Resolución": "4K UHD 3840x2160 @ 30fps",
      "Sensor": "Sony STARVIS CMOS",
      "Lente": "Cristal HD con apertura f/2.0",
      "HDR": "Sí, automático",
      "Campo de visión": "90° ajustable",
      "Micrófono": "Dual con cancelación de ruido AI",
      "Conexión": "USB 3.0, plug & play",
      "Extras": "Tapa de privacidad, trípode incluido"
    }
  },
  {
    id: "sample-24",
    nombre: "Servidor NAS 4-bahías",
    descripcion: "Servidor de almacenamiento en red con 4 bahías para discos, ideal para hogar y pequeñas empresas.",
    precio: 449.99,
    stock: 4,
    categoria: "almacenamiento",
    imagen_url: "/imgref/Servidor NAS 4-bahías.jpg",
    especificaciones: {
      "Procesador": "Quad-core 2.0GHz",
      "Memoria": "4GB DDR4 (expandible a 8GB)",
      "Bahías": "4x 3.5\"/2.5\" Hot-swap SATA",
      "Capacidad máxima": "Hasta 64TB (4x16TB)",
      "Puertos": "2x 2.5GbE, 3x USB 3.2 Gen 1",
      "RAID": "0, 1, 5, 6, 10, JBOD",
      "Aplicaciones": "Backup, multimedia, virtualización, Docker",
      "Consumo": "35W en funcionamiento"
    }
  },
  {
    id: "sample-25",
    nombre: "Silla Gaming Ergonómica",
    descripcion: "Silla gaming con diseño ergonómico, soporte lumbar ajustable y descansabrazos 4D.",
    precio: 289.99,
    stock: 10,
    categoria: "mobiliario",
    imagen_url: "/imgref/Silla Gaming Ergonómica.jpg",
    especificaciones: {
      "Material": "Cuero PU premium y malla transpirable",
      "Estructura": "Acero reforzado",
      "Reclinación": "90-165 grados",
      "Reposabrazos": "4D ajustables",
      "Soporte lumbar": "Ajustable con masaje",
      "Cilindro": "Clase 4 certificado SGS",
      "Capacidad": "Hasta 150kg",
      "Extras": "Almohada cervical, reposapiés retráctil"
    }
  }
];