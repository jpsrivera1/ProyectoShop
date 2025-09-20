# 🛠️ GUÍA DE TRABAJO - TIENDA DE COMPONENTES DE COMPUTADORAS

## 📋 INFORMACIÓN DEL PROYECTO

**Nombre:** Tienda de Componentes y Laptops  
**Ubicación:** San Martín Jilotepeque, Chimaltenango, Guatemala  
**Contacto:** 78448211 | jriverat1@miumg.edu.gt  
**Tecnologías:** React, Next.js, CSS3 Puro  
**API Backend:** Disponible para futura implementación del carrito

---

## 🎯 OBJETIVO GENERAL

Desarrollar una página web moderna y responsive para una tienda de componentes de computadoras y laptops, con navegación intuitiva, diseño atractivo y preparada para integración futura con sistema de carrito de compras.

---

## 📐 ESTRUCTURA DE LA PÁGINA

### 1. **HEADER/NAVEGACIÓN**
- **Logo:** Posición superior izquierda
- **Menú:** Inicio | Nosotros | Productos | Contacto
- **Responsive:** Menú hamburguesa en móviles
- **Diseño:** Moderno y limpio según referencia visual

### 2. **SECCIÓN INICIO/HERO**
- **Slider:** 2 imágenes rotando cada 5 segundos
- **Contenido:** Promociones y productos destacados
- **Call-to-Action:** Botones de acción principal
- **Responsive:** Adaptable a todos los dispositivos

### 3. **SECCIÓN NOSOTROS**
- **Historia:** Información de la empresa
- **Misión y Visión:** Valores corporativos
- **Experiencia:** Años en el mercado de tecnología
- **Ubicación:** Destacar presencia en Chimaltenango

### 4. **SECCIÓN PRODUCTOS**
- **Estructura Base:** Grid de productos
- **Categorías:** Componentes, Laptops, Accesorios
- **Preparación API:** Estructura lista para carrito
- **Diseño:** Cards modernas y atractivas

### 5. **SECCIÓN CONTACTO**
- **Información:**
  - 📍 San Martín Jilotepeque, Chimaltenango
  - 📱 78448211
  - ✉️ jriverat1@miumg.edu.gt
- **Mapa:** Integración opcional
- **Formulario:** Contacto básico

---

## 🗂️ ESTRUCTURA DE ARCHIVOS

```
psegundoparcial/
├── .github/
│   └── copilot-instructions.md
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── favicon.ico
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Nosotros.js
│   │   ├── Productos.js
│   │   ├── Contacto.js
│   │   └── ui/
│   │       ├── Button.js
│   │       ├── Card.js
│   │       └── Modal.js
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   ├── hooks/
│   │   └── useSlider.js
│   └── utils/
│       └── constants.js
├── public/
│   ├── images/
│   └── logos/
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

---

## 📝 PLAN DE DESARROLLO (9 FASES)

### **FASE 1: CONFIGURACIÓN INICIAL** ⚙️
- [x] Crear proyecto Next.js con CSS3 puro
- [x] Configurar estructura de carpetas
- [x] Instalar dependencias adicionales
- [x] Configurar variables de entorno

**Archivos creados:**
- `package.json` (configuración de dependencias)
- `src/styles/globals.css` (estilos CSS3 con tu paleta)
- `next.config.js` (configuración de Next.js)

---

### **FASE 2: ESTRUCTURA BASE** 🏗️
- [x] Crear layout principal
- [x] Configurar estilos globales
- [x] Establecer sistema de colores
- [x] Configurar tipografías

**Archivos creados:**
- `src/app/layout.js`
- `src/app/globals.css`
- `src/utils/constants.js`

---

### **FASE 3: COMPONENTE HEADER** 🎯
- [x] Crear navegación principal
- [x] Implementar tu logo con los colores azul/coral/amarillo
- [x] Menú responsive con paleta de colores definida
- [x] Estados hover usando colores coral y amarillo
- [x] Integrar logo proporcionado

**Archivos creados:**
- `src/components/Header.js`
- `public/logo/` (directorio para tu logo)

**Especificaciones del logo:**
- Posición: Superior izquierda
- Colores: Azul (#4A90E2), Coral (#FF6B5A), Amarillo (#F5D76E), Azul claro (#A8D8EA)

---

### **FASE 4: SECCIÓN HERO/SLIDER** 🖼️
- [x] Crear slider de imágenes
- [x] Implementar auto-rotate (5s)
- [x] Controles manuales
- [x] Contenido promocional

**Archivos creados:**
- `src/components/Hero.js`
- `src/hooks/useSlider.js`

---

### **FASE 5: SECCIÓN NOSOTROS** 👥
- [x] Contenido corporativo
- [x] Historia de la empresa
- [x] Misión y visión
- [x] Diseño atractivo

**Archivos creados:**
- `src/components/Nosotros.js`

---

### **FASE 6: SECCIÓN PRODUCTOS** 📱💻
- [x] Grid de productos
- [x] Categorías básicas
- [x] Cards de productos
- [x] Preparación para API

**Archivos creados:**
- `src/components/Productos.js`
- `src/components/ui/Card.js` (implementado en el componente Productos directamente)

---

### **FASE 7: SECCIÓN CONTACTO** 📞
- [x] Información de contacto
- [x] Formulario básico
- [x] Ubicación
- [x] Redes sociales

**Archivos creados:**
- `src/components/Contacto.js`
- `src/components/Footer.js` (Adicional)

---

### **FASE 8: RESPONSIVE DESIGN** 📱
- [x] Mobile-first approach
- [x] Media queries CSS (breakpoints: 768px, 480px)
- [x] Testing en dispositivos
- [x] Optimización de imágenes

**Mejoras implementadas en todos los componentes**

---

### **FASE 9: TESTING Y OPTIMIZACIÓN** ✅
- [x] Performance optimization
- [x] SEO básico
- [x] Testing de funcionalidades
- [x] Documentación final

**Archivos finales:**
- `README.md` actualizado
- Documentación de componentes completa

---

## 🎨 PALETA DE COLORES (BASADA EN TU DISEÑO)

**Basada en tu logo y referencia de colores:**

```css
:root {
  /* Colores principales de tu paleta */
  --primary-blue: #4A90E2;      /* Azul principal del logo */
  --secondary-coral: #FF6B5A;   /* Coral/naranja vibrante */
  --accent-yellow: #F5D76E;     /* Amarillo suave */
  --light-blue: #A8D8EA;       /* Azul claro suave */
  --deep-blue: #2C5F7F;        /* Azul profundo */
  
  /* Colores de apoyo */
  --white: #FFFFFF;             /* Blanco puro */
  --gray-light: #F8F9FA;       /* Fondo claro */
  --gray-medium: #6C757D;      /* Texto secundario */
  --gray-dark: #343A40;        /* Texto principal */
  
  /* Gradientes y efectos */
  --gradient-primary: linear-gradient(135deg, var(--primary-blue), var(--deep-blue));
  --gradient-accent: linear-gradient(135deg, var(--secondary-coral), var(--accent-yellow));
  --shadow-soft: 0 4px 6px -1px rgba(74, 144, 226, 0.1);
}
```

### **🎨 Aplicación de Colores por Sección:**
- **Header:** Fondo blanco con logo, texto gris oscuro
- **Hero:** Gradient azul como fondo, texto blanco
- **Nosotros:** Fondo gris claro, acentos en azul principal
- **Productos:** Cards con bordes azul suave, hover coral
- **Contacto:** Combinación azul-coral para CTAs

---

## 📦 DEPENDENCIAS PRINCIPALES

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "next": "^14.x",
    "react-icons": "^4.x"
  },
  "devDependencies": {
    "eslint": "^8.x",
    "eslint-config-next": "^14.x"
  }
}
```

---

## 🚀 COMANDOS DE DESARROLLO

```bash
# Instalación inicial
npm install

# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm start

# Linting
npm run lint
```

---

## 📋 CHECKLIST DE CONTROL DE CALIDAD

### **Funcionalidad**
- [x] Navegación funciona correctamente
- [x] Slider cambia cada 5 segundos
- [x] Todas las secciones son accesibles
- [x] Formulario de contacto funciona

### **Diseño**
- [x] Diseño responsive en móviles
- [x] Colores consistentes
- [x] Tipografía legible
- [x] Espaciado uniforme

### **Performance**
- [x] Carga rápida de página
- [x] Imágenes optimizadas
- [x] CSS minificado
- [x] JavaScript optimizado

### **SEO**
- [x] Meta tags básicos
- [x] Títulos descriptivos
- [x] Alt text en imágenes
- [x] Estructura semántica

---

## 🔮 PREPARACIÓN PARA FUTURAS FUNCIONALIDADES

### **Integración API de Carrito**
- Estructura preparada para conectar con la API documentada
- Componentes modulares para fácil extensión
- Estados de carga y error preparados

### **Sistema de Autenticación**
- Estructura de componentes preparada
- Hooks personalizados listos para implementar

### **Sistema de Pagos**
- Interfaz preparada para integración
- Componentes de formulario extensibles

---

## 📞 INFORMACIÓN DE CONTACTO DEL PROYECTO

**Desarrollador:** Sistema de Desarrollo Web  
**Cliente:** Tienda de Componentes  
**Ubicación:** San Martín Jilotepeque, Chimaltenango  
**Teléfono:** 78448211  
**Email:** jriverat1@miumg.edu.gt  

---

## 📄 NOTAS IMPORTANTES

1. **Imágenes:** Usar placeholders temporales hasta recibir imágenes reales
2. **Contenido:** Texto inicial basado en información proporcionada
3. **API:** Documentación disponible para futura implementación
4. **Responsive:** Mobile-first approach obligatorio
5. **Performance:** Optimización constante durante desarrollo

---

**¡Guía creada exitosamente! Listo para comenzar el desarrollo paso a paso.** 🚀