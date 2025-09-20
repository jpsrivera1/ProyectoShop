# 📚 APINEOTECH - Documentación de API

## 🌐 Información General

**Base URL:** `http://localhost:3000`  
**Versión:** 1.0.0  
**Protocolo:** HTTP/HTTPS  
**Formato de datos:** JSON  

## 🔧 Configuración Inicial

### Headers Requeridos
```json
{
  "Content-Type": "application/json"
}
```

### Respuesta Estándar
Todas las respuestas siguen esta estructura:

```json
{
  "success": true,
  "message": "Descripción del resultado",
  "data": {}, // Datos específicos del endpoint
  "timestamp": "2025-09-19T06:00:00.000Z"
}
```

## 📋 Endpoints Disponibles

### 🏠 **Información General**

#### `GET /`
Información básica de la API.

**Respuesta:**
```json
{
  "success": true,
  "message": "Bienvenido a la API de APINEOTECH",
  "data": {
    "name": "APINEOTECH Backend API",
    "version": "1.0.0",
    "description": "API para sistema de carrito de compras"
  }
}
```

---

### ❤️ **Health Check**

#### `GET /api/health`
Verificar estado del servidor.

**Respuesta:**
```json
{
  "success": true,
  "message": "Sistema saludable",
  "status": "healthy",
  "checks": {
    "database": "connected",
    "memory": "ok",
    "uptime": "243.817589s",
    "environment": "development"
  },
  "timestamp": "2025-09-19T06:00:00.000Z",
  "uptime": 243.817589
}
```

---

## 👥 **USUARIOS**

### `GET /api/usuarios`
Obtener lista de usuarios con paginación.

**Parámetros de consulta (opcionales):**
- `page`: Número de página (default: 1)
- `limit`: Elementos por página (default: 10)

**Respuesta:**
```json
{
  "success": true,
  "message": "Lista de usuarios obtenida exitosamente",
  "data": [
    {
      "id": "9dbc9549-9129-4d2f-8d23-8d366fe9f550",
      "nombre": "Juan Perez",
      "correo": "juan.perez@test.com",
      "created_at": "2025-09-19T05:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "itemsPerPage": 10,
    "totalItems": 1,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPreviousPage": false
  }
}
```

### `POST /api/usuarios`
Crear nuevo usuario.

**Body:**
```json
{
  "nombre": "María García",
  "correo": "maria.garcia@email.com"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": "uuid-generado-automaticamente",
    "nombre": "María García",
    "correo": "maria.garcia@email.com",
    "created_at": "2025-09-19T06:00:00.000Z"
  }
}
```

**Errores comunes:**
- `400`: Nombre y correo son requeridos
- `409`: El correo ya está registrado

---

## 🛍️ **PRODUCTOS**

### `GET /api/productos`
Obtener lista de productos.

**Respuesta:**
```json
{
  "success": true,
  "message": "Lista de productos obtenida exitosamente",
  "data": [
    {
      "id": "1a461290-2db6-4777-8ea1-f6fdc4e897f5",
      "nombre": "Laptop ASUS",
      "precio": 1299.99,
      "stock": 10,
      "descripcion": "Laptop para gaming de alta gama",
      "created_at": "2025-09-19T05:45:00.000Z"
    }
  ],
  "pagination": { /* ... */ }
}
```

### `POST /api/productos`
Crear nuevo producto.

**Body:**
```json
{
  "nombre": "Mouse Gaming",
  "precio": 79.99,
  "stock": 25,
  "descripcion": "Mouse ergonómico inalámbrico"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Producto creado exitosamente",
  "data": {
    "id": "uuid-generado-automaticamente",
    "nombre": "Mouse Gaming",
    "precio": 79.99,
    "stock": 25,
    "descripcion": "Mouse ergonómico inalámbrico",
    "created_at": "2025-09-19T06:00:00.000Z"
  }
}
```

---

## 🛒 **CARRITOS**

### `GET /api/carritos`
Obtener lista de carritos.

**Respuesta:**
```json
{
  "success": true,
  "message": "Lista de carritos obtenida exitosamente",
  "data": {
    "carritos": [
      {
        "id": "3cb93cf5-3eda-4eef-a4d3-c5dae879a34e",
        "usuario_id": "9dbc9549-9129-4d2f-8d23-8d366fe9f550",
        "estado": "activo",
        "total": 2599.98,
        "created_at": "2025-09-19T05:50:00.000Z",
        "usuario": {
          "nombre": "Juan Perez",
          "correo": "juan.perez@test.com"
        }
      }
    ]
  }
}
```

### `POST /api/carritos`
Crear nuevo carrito para un usuario.

**Body:**
```json
{
  "usuario_id": "9dbc9549-9129-4d2f-8d23-8d366fe9f550"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Carrito creado exitosamente",
  "data": {
    "id": "uuid-generado-automaticamente",
    "usuario_id": "9dbc9549-9129-4d2f-8d23-8d366fe9f550",
    "estado": "activo",
    "total": 0,
    "created_at": "2025-09-19T06:00:00.000Z"
  }
}
```

**Errores:**
- `409`: Ya existe un carrito activo para este usuario

### `GET /api/carritos/:id`
Obtener carrito específico con sus items.

**Respuesta:**
```json
{
  "success": true,
  "message": "Carrito obtenido exitosamente",
  "data": {
    "id": "3cb93cf5-3eda-4eef-a4d3-c5dae879a34e",
    "usuario_id": "9dbc9549-9129-4d2f-8d23-8d366fe9f550",
    "estado": "activo",
    "total": 2599.98,
    "items": [
      {
        "id": "2d958569-d288-4071-b112-8930712bc5f0",
        "cantidad": 2,
        "precio_unitario": 1299.99,
        "subtotal": 2599.98,
        "producto": {
          "id": "1a461290-2db6-4777-8ea1-f6fdc4e897f5",
          "nombre": "Laptop ASUS",
          "precio": 1299.99,
          "descripcion": "Laptop para gaming de alta gama"
        }
      }
    ],
    "usuario": {
      "nombre": "Juan Perez",
      "correo": "juan.perez@test.com"
    }
  }
}
```

### `PATCH /api/carritos/:id/estado`
Cambiar estado del carrito (finalizar compra).

**Body:**
```json
{
  "estado": "pagado"
}
```

**Estados válidos:** `"activo"`, `"pagado"`, `"cancelado"`

---

## 📦 **ITEMS DEL CARRITO**

### `POST /api/carrito-items`
Agregar producto al carrito.

**Body:**
```json
{
  "carrito_id": "3cb93cf5-3eda-4eef-a4d3-c5dae879a34e",
  "producto_id": "1a461290-2db6-4777-8ea1-f6fdc4e897f5",
  "cantidad": 2
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Producto agregado al carrito exitosamente",
  "data": {
    "id": "uuid-generado-automaticamente",
    "carrito_id": "3cb93cf5-3eda-4eef-a4d3-c5dae879a34e",
    "producto_id": "1a461290-2db6-4777-8ea1-f6fdc4e897f5",
    "cantidad": 2,
    "precio_unitario": 1299.99,
    "subtotal": 2599.98
  }
}
```

---

## 📊 **ESTADÍSTICAS**

### `GET /api/stats`
Obtener estadísticas generales del sistema.

**Respuesta:**
```json
{
  "success": true,
  "message": "Estadísticas obtenidas exitosamente",
  "data": {
    "usuarios": {
      "total": 5,
      "nuevos_hoy": 2
    },
    "productos": {
      "total": 15,
      "sin_stock": 2
    },
    "carritos": {
      "activos": 3,
      "pagados": 8,
      "total": 11
    },
    "ventas": {
      "total_vendido": 15999.95,
      "ordenes_completadas": 8
    }
  }
}
```

---

## 🚀 **Ejemplos de Uso con JavaScript**

### Crear Usuario
```javascript
const crearUsuario = async (nombre, correo) => {
  try {
    const response = await fetch('http://localhost:3000/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, correo })
    });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('Usuario creado:', data.data);
      return data.data;
    } else {
      console.error('Error:', data.message);
    }
  } catch (error) {
    console.error('Error de conexión:', error);
  }
};

// Uso
crearUsuario('Ana López', 'ana.lopez@email.com');
```

### Obtener Productos
```javascript
const obtenerProductos = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/productos');
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Agregar al Carrito
```javascript
const agregarAlCarrito = async (carritoId, productoId, cantidad) => {
  try {
    const response = await fetch('http://localhost:3000/api/carrito-items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        carrito_id: carritoId,
        producto_id: productoId,
        cantidad: cantidad
      })
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
};
```

---

## 📋 **Comandos de Prueba PowerShell**

### Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/health" -Method GET
```

### Crear Usuario
```powershell
$userData = @{nombre="Test User"; correo="test@example.com"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/usuarios" -Method POST -Body $userData -ContentType "application/json"
```

### Listar Productos
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/productos" -Method GET
```

---

## ⚠️ **Códigos de Error Comunes**

| Código | Descripción |
|--------|-------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Datos inválidos o faltantes |
| 404 | Not Found - Recurso no encontrado |
| 409 | Conflict - Conflicto (ej: email duplicado) |
| 500 | Internal Server Error - Error del servidor |

---

## 🔄 **Flujo de Compra Típico**

1. **Crear Usuario**: `POST /api/usuarios`
2. **Obtener Productos**: `GET /api/productos`
3. **Crear Carrito**: `POST /api/carritos`
4. **Agregar Items**: `POST /api/carrito-items`
5. **Ver Carrito**: `GET /api/carritos/:id`
6. **Finalizar Compra**: `PATCH /api/carritos/:id/estado`

---

## 🛠️ **Configuración para Desarrollo**

### Variables de Entorno Requeridas
```env
SUPABASE_URL=tu_url_de_supabase
SUPABASE_ANON_KEY=tu_clave_anonima
PORT=3000
NODE_ENV=development
```

### Iniciar Servidor
```bash
node server-final.js
```

¡Listo para desarrollar tu frontend! 🎉