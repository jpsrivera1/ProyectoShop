'use client';

import { useState, useEffect, createContext, useContext } from 'react';
// Importamos los servicios de API centralizados
import { productAPI, cartAPI, cartItemAPI, userAPI, SAMPLE_PRODUCTS } from '@/services/api';

// Creamos un contexto para el carrito
const CartContext = createContext();

// Proveedor del contexto del carrito
export function CartProvider({ children }) {
  // Estado para los elementos del carrito
  const [cartItems, setCartItems] = useState([]);
  // Estado para mostrar/ocultar el modal del carrito
  const [isCartOpen, setIsCartOpen] = useState(false);
  // Estado para el ID del carrito activo en la API
  const [carritoId, setCarritoId] = useState(null);
  // Estado para el usuario actual
  const [currentUser, setCurrentUser] = useState(null);
  // Estado para productos disponibles
  const [products, setProducts] = useState([]);
  // Estado de carga
  const [loading, setLoading] = useState(false);
  // Estado de error
  const [error, setError] = useState(null);
  
  // Obtener productos de la API usando el servicio centralizado
  const fetchProducts = async () => {
    try {
      // Verificar si ya tenemos productos antes de cargar
      if (products && products.length > 0) {
        console.log('Ya tenemos productos cargados, no necesitamos recargar');
        setLoading(false);
        return true;
      }
      
      setLoading(true);
      setError(null); // Limpiar errores previos
      
      console.log('🔄 Obteniendo productos desde el servicio API deshabilitado (usando muestra)...');
      
      // Cargar productos de muestra directamente
      const productData = await productAPI.getAll();
      setProducts(productData);
      setLoading(false);
      return true;
      
    } catch (error) {
      console.error('❌ Error al obtener productos:', error);
      setError('Error interno al cargar productos de muestra.');
      setLoading(false);
      return false;
    }
  };
  
  // Cargar carrito desde localStorage al inicio
  useEffect(() => {
    const storedCartItems = localStorage.getItem('neotech-cart-items');
    
    if (storedCartItems) {
      try {
        setCartItems(JSON.parse(storedCartItems));
      } catch (error) {
        console.error('Error al cargar el carrito desde localStorage:', error);
      }
    }
    
    const storedCartId = localStorage.getItem('neotech-cart-id');
    if (storedCartId) {
      setCarritoId(storedCartId);
    }
    
    // Obtener productos disponibles
    fetchProducts();
  }, []);
  
  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('neotech-cart-items', JSON.stringify(cartItems));
  }, [cartItems]);
  
  // Cargar usuario si existe
  useEffect(() => {
    const storedUser = localStorage.getItem('neotech-user');
    
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error al cargar usuario desde localStorage:', error);
      }
    }
  }, []);
  
  // Guardar ID del carrito cuando cambia
  useEffect(() => {
    if (carritoId) {
      localStorage.setItem('neotech-cart-id', carritoId);
    }
  }, [carritoId]);
  
  // Añadir un producto al carrito usando la API simulada y verificando stock disponible
  const addToCart = async (product, quantity = 1) => {
    console.log("Añadiendo producto al carrito:", product);
    
    // Verificar stock disponible
    const stockDisponible = product.stock || 0;
    
    if (typeof stockDisponible === 'number' && stockDisponible <= 0) {
      setError('Lo sentimos, este producto está agotado');
      return false;
    }
    
    // Verificar que la cantidad no exceda el stock disponible
    const currentQuantityInCart = getProductQuantityInCart(product.id);
    
    if (typeof stockDisponible === 'number' && currentQuantityInCart + quantity > stockDisponible) {
      setError(`Solo hay ${stockDisponible} unidades disponibles de este producto y ya tienes ${currentQuantityInCart} en tu carrito`);
      return false;
    }
    
    // Preparar el producto con la estructura correcta para el carrito
    const cartProduct = {
      id: product.id,
      name: product.nombre || product.name,
      price: product.precio || product.price,
      quantity: quantity,
      description: product.descripcion || product.description,
      stock: stockDisponible, // Guardar el stock actual para referencia
    };
    
    // Actualizar carrito en memoria
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === cartProduct.id);
      
      if (existingItem) {
        return prevItems.map(item => 
          item.id === cartProduct.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, cartProduct];
      }
    });
    
    // Actualizar el stock en productos (solo en memoria)
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === product.id
          ? { ...p, stock: p.stock - quantity }
          : p
      )
    );
    
    // Mostrar el carrito
    setIsCartOpen(true);
    return true;
  };
  
  // Obtener la cantidad actual de un producto en el carrito
  const getProductQuantityInCart = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };
  
  // Eliminar un producto del carrito y restaurar stock
  const removeFromCart = async (productId) => {
    console.log(`Eliminando producto ${productId} del carrito`);
    
    // Buscar el item en el carrito para saber cuánto stock restaurar
    const itemToRemove = cartItems.find(item => item.id === productId);
    
    if (!itemToRemove) {
      console.error(`Producto con ID ${productId} no encontrado en el carrito`);
      return false;
    }
    
    // Guardar la cantidad para restaurar stock
    const quantityToRestore = itemToRemove.quantity || 0;
    
    // Eliminar del carrito en memoria
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    
    // Restaurar el stock
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === productId
          ? { ...p, stock: (p.stock || 0) + quantityToRestore }
          : p
      )
    );
    
    return true;
  };
  
  // Actualizar la cantidad de un producto
  const updateQuantity = async (productId, quantity) => {
    console.log(`Actualizando cantidad de producto ${productId} a ${quantity}`);
    
    if (quantity <= 0) {
      await removeFromCart(productId);
      return true;
    }
    
    // Obtener el producto para verificar el stock
    const product = products.find(p => p.id === productId);
    const currentItem = cartItems.find(item => item.id === productId);
    
    if (product && typeof product.stock === 'number') {
      // Calcular el stock real disponible
      // Stock actual + cantidad en carrito (porque ya la "reservamos")
      const currentQuantity = currentItem ? currentItem.quantity : 0;
      const stockDisponibleTotal = product.stock + currentQuantity;
      
      if (quantity > stockDisponibleTotal) {
        setError(`Solo hay ${stockDisponibleTotal} unidades disponibles de este producto`);
        return false;
      }
    }
    
    // Guardar la cantidad antigua para calcular la diferencia
    const oldQuantity = getProductQuantityInCart(productId);
    const quantityDiff = quantity - oldQuantity;
    
    // Actualizar carrito en memoria
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === productId 
          ? { ...item, quantity }
          : item
      )
    );
    
    // Actualizar el stock en productos
    if (product && typeof product.stock === 'number') {
      setProducts(prevProducts => 
        prevProducts.map(p => 
          p.id === productId
            ? { ...p, stock: p.stock - quantityDiff }
            : p
        )
      );
    }
    
    return true;
  };
  
  // Finalizar el carrito (simulando checkout)
  const checkoutCart = async () => {
    // Verificar que todos los productos tengan suficiente stock
    for (const item of cartItems) {
      const product = products.find(p => p.id === item.id);
      if (product && typeof product.stock === 'number' && product.stock < 0) {
        setError(`Lo sentimos, no hay suficiente stock de ${product.nombre || product.name}`);
        return false;
      }
    }
    
    // Limpiar el carrito actual
    setCartItems([]);
    setCarritoId(null);
    localStorage.removeItem('neotech-cart-id');
    
    return true;
  };
  
  // Limpiar el carrito y devolver productos al inventario
  const clearCart = async () => {
    // Restaurar el stock de todos los productos en el carrito
    const itemsToRestore = [...cartItems]; // Hacer una copia porque vamos a modificar cartItems
    
    // Restaurar stock para cada producto
    itemsToRestore.forEach(item => {
      const quantityToRestore = item.quantity || 0;
      setProducts(prevProducts => 
        prevProducts.map(p => 
          p.id === item.id
            ? { ...p, stock: (p.stock || 0) + quantityToRestore }
            : p
        )
      );
    });
    
    setCartItems([]);
    return true;
  };
  
  // Iniciar sesión con un usuario (simulado)
  const loginUser = async (correo) => {
    try {
      const userData = await userAPI.getByEmail(correo);
      
      if (userData) {
        setCurrentUser(userData);
        localStorage.setItem('neotech-user', JSON.stringify(userData));
        return true;
      } else {
        setError('Usuario no encontrado');
        return false;
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setError('Error de conexión al iniciar sesión');
      return false;
    }
  };
  
  // Crear un nuevo usuario (simulado)
  const createUser = async (nombre, correo) => {
    try {
      const userData = await userAPI.create(nombre, correo);
      
      if (userData) {
        setCurrentUser(userData);
        localStorage.setItem('neotech-user', JSON.stringify(userData));
        return true;
      } else {
        setError('Error al crear usuario');
        return false;
      }
    } catch (error) {
      console.error('Error al crear usuario:', error);
      setError('Error al crear usuario');
      return false;
    }
  };
  
  // Calcular el subtotal del carrito
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  // Obtener el número total de items en el carrito
  const getItemsCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };
  
  // Abrir el carrito
  const openCart = () => setIsCartOpen(true);
  
  // Cerrar el carrito
  const closeCart = () => setIsCartOpen(false);
  
  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      getSubtotal,
      getItemsCount,
      getProductQuantityInCart,
      clearCart,
      checkoutCart,
      products,
      loading,
      error,
      setError,
      currentUser,
      createUser,
      loginUser,
      fetchProducts
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Hook personalizado para usar el contexto del carrito
export function useCart() {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart debe usarse dentro de un CartProvider');
  }
  
  return context;
}