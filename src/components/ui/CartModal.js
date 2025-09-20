'use client';

import { useCart } from '@/hooks/useCart';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Importamos el CheckoutModal dinámicamente
const CheckoutModal = dynamic(() => import('./CheckoutModal'), { ssr: false });

export default function CartModal() {
  const { 
    cartItems, 
    isCartOpen, 
    closeCart, 
    removeFromCart, 
    updateQuantity, 
    getSubtotal,
    clearCart,
    checkoutCart,
    loading,
    error,
    currentUser,
    products
  } = useCart();
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);
  const [animateClose, setAnimateClose] = useState(false);
  
  // Efecto para manejar la animación de cierre
  useEffect(() => {
    if (animateClose) {
      const timer = setTimeout(() => {
        closeCart();
        setAnimateClose(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [animateClose, closeCart]);
  
  // Función para cerrar el modal con animación
  const handleCloseModal = () => {
    setAnimateClose(true);
  };
  
  // Manejar el checkout
  const handleCheckout = async () => {
    setIsCheckingOut(true);
  };
  
  // Cancelar el checkout
  const handleCancelCheckout = () => {
    setIsCheckingOut(false);
  };
  
  // Procesar el pago exitoso
  const handleCheckoutSuccess = async (formData) => {
    setCheckoutData(formData);
    
    const success = await checkoutCart();
    if (success) {
      setCheckoutSuccess(true);
      setIsCheckingOut(false);
      setTimeout(() => {
        setCheckoutSuccess(false);
      }, 5000);
    }
  };
  
  // Función mejorada para encontrar la imagen del producto con múltiples fallbacks
  const getProductImage = (productId, productName) => {
    // Primero buscar en los productos disponibles
    const product = products?.find(p => p.id === productId);
    
    if (product?.imagen_url) {
      return product.imagen_url;
    }
    
    // Si no se encuentra, intentar con el nombre del producto en la carpeta imgref
    if (productName) {
      const formattedName = productName.replace(/ /g, '_');
      return `/imgref/${formattedName}.jpg`;
    }
    
    return null;
  };
  
  // Objeto para controlar qué imágenes han fallado
  const [failedImages, setFailedImages] = useState({});
  
  if (!isCartOpen) return null;
  
  return (
    <div className={`cart-modal-overlay ${animateClose ? 'closing' : ''}`}>
      <div className={`cart-modal ${animateClose ? 'scale-out' : 'scale-in'}`}>
        <div className="cart-header">
          <h2 className="cart-title">Tu Carrito</h2>
          <button onClick={handleCloseModal} className="close-button">
            <span className="close-icon">×</span>
          </button>
        </div>
        
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Cargando...</p>
          </div>
        )}
        
        {error && <div className="error-message">{error}</div>}
        
        {checkoutSuccess && (
          <div className="checkout-success">
            <div className="success-icon">✓</div>
            <p>¡Compra finalizada con éxito!</p>
            {checkoutData && (
              <div className="success-details">
                <p>Gracias por tu compra, {checkoutData.nombre}.</p>
                <p>Hemos enviado una confirmación a: {checkoutData.correo}</p>
                <p>Tu pedido será enviado a: {checkoutData.direccionEntrega}</p>
              </div>
            )}
          </div>
        )}
        
        {!loading && !checkoutSuccess && cartItems.length === 0 && (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <p>Tu carrito está vacío</p>
            <div className="empty-cart-actions">
              <button onClick={handleCloseModal} className="continue-shopping-btn">
                Continuar Comprando
              </button>
            </div>
          </div>
        )}
        
        {!loading && !checkoutSuccess && cartItems.length > 0 && (
          <>
            <div className="cart-items">
              {cartItems.map((item) => {
                // Normalizar para asegurar que tenemos los campos correctos
                const name = item.name || item.nombre || "Producto";
                const price = item.price || item.precio || 0;
                const quantity = item.quantity || item.cantidad || 1;
                const imageUrl = getProductImage(item.id, name);
                
                return (
                  <div key={item.id} className="cart-item">
                    <div className="item-image-container">
                      <div className="item-image">
                        {imageUrl && !failedImages[item.id] ? (
                          <img 
                            src={imageUrl}
                            alt={name}
                            className="cart-item-img"
                            onError={() => {
                              console.log('Error cargando imagen en carrito:', imageUrl);
                              setFailedImages(prev => ({...prev, [item.id]: true}));
                            }}
                          />
                        ) : (
                          <div className="cart-item-icon">
                            {(() => {
                              const product = products?.find(p => p.id === item.id);
                              const category = product?.categoria || product?.category || '';
                              let iconClass = 'fas fa-box';
                              
                              if (category === 'laptops') iconClass = 'fas fa-laptop';
                              else if (category === 'componentes') iconClass = 'fas fa-microchip';
                              else if (category === 'accesorios') iconClass = 'fas fa-headphones';
                              else if (category === 'almacenamiento') iconClass = 'fas fa-hdd';
                              
                              return <i className={iconClass}></i>;
                            })()}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="item-info">
                      <h3 className="item-title">{name}</h3>
                      <p className="item-price">Q {price.toFixed(2)}</p>
                      {item.description && (
                        <p className="item-description">{item.description}</p>
                      )}
                    </div>
                    
                    <div className="item-actions">
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, quantity - 1)}
                          className="quantity-btn"
                          disabled={loading}
                          aria-label="Disminuir cantidad"
                        >
                          <span className="quantity-icon">−</span>
                        </button>
                        <span className="quantity-value">{quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, quantity + 1)}
                          className="quantity-btn"
                          disabled={loading}
                          aria-label="Aumentar cantidad"
                        >
                          <span className="quantity-icon">+</span>
                        </button>
                      </div>
                      
                      <p className="item-subtotal">
                        Q {(price * quantity).toFixed(2)}
                      </p>
                      
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="remove-btn"
                        disabled={loading}
                        aria-label="Quitar producto"
                      >
                        <span className="remove-icon">×</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="cart-summary">
              <div className="cart-total">
                <span className="total-label">Total:</span>
                <span className="total-amount">Q {getSubtotal().toFixed(2)}</span>
              </div>
              
              <div className="cart-actions">
                <button onClick={clearCart} className="clear-btn">
                  Vaciar Carrito
                </button>
                <button onClick={handleCheckout} className="checkout-btn">
                  Finalizar Compra
                </button>
              </div>
            </div>
          </>
        )}
        
        {isCheckingOut && (
          <CheckoutModal 
            isOpen={isCheckingOut}
            onClose={handleCancelCheckout}
            onSuccess={handleCheckoutSuccess}
          />
        )}
      </div>
      
      <style jsx>{`
        .cart-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(5, 12, 44, 0.75);
          display: flex;
          justify-content: flex-end; /* Alineado a la derecha */
          align-items: stretch; /* Estira para ocupar toda la altura */
          z-index: 1100;
          backdrop-filter: blur(10px);
          transition: all var(--transition-normal);
          animation: slideInFromRight 0.3s ease-out;
        }
        
        .cart-modal-overlay.closing {
          opacity: 0;
        }
        
        .cart-modal {
          background: linear-gradient(145deg, var(--navy-blue), rgba(10, 25, 47, 0.95));
          padding: var(--spacing-lg);
          width: 400px; /* Ancho fijo para el panel lateral */
          max-width: 90%; /* Responsive para móviles */
          height: 100vh; /* Ocupa toda la altura */
          overflow-y: auto;
          box-shadow: -5px 0 20px rgba(0, 0, 0, 0.4), -2px 0 10px rgba(0, 194, 255, 0.15);
          border-left: 1px solid rgba(0, 225, 255, 0.2);
          position: relative;
          transition: all var(--transition-normal);
          scrollbar-width: thin;
          scrollbar-color: var(--neon-blue) rgba(10, 25, 47, 0.5);
        }
        
        .cart-modal::-webkit-scrollbar {
          width: 6px;
        }
        
        .cart-modal::-webkit-scrollbar-track {
          background: rgba(10, 25, 47, 0.5);
          border-radius: 10px;
        }
        
        .cart-modal::-webkit-scrollbar-thumb {
          background: var(--neon-blue);
          border-radius: 10px;
        }
        
        .scale-in {
          animation: slideInRight 0.3s ease-out;
        }
        
        .scale-out {
          transform: translateX(100%);
          opacity: 0;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
          position: relative;
        }
        
        .close-button {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 50%;
          color: var(--white);
          font-size: 24px;
          cursor: pointer;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-normal);
          z-index: 5;
        }
        
        .close-button:hover {
          background: rgba(0, 225, 255, 0.2);
          transform: rotate(90deg);
        }
        
        .close-icon {
          line-height: 0.8;
        }
        
        .shopping-icon {
          font-size: var(--font-size-base);
        }
        
        .cart-title {
          font-size: var(--font-size-xl);
          color: var(--white);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 1px;
          position: relative;
          display: inline-block;
          text-transform: uppercase;
          margin: 0;
        }
        
        .cart-title:after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 60%;
          height: 3px;
          background: linear-gradient(to right, var(--mostaza), transparent);
        }
        
        /* Estilos para el spinner de carga */
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl);
        }
        
        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(0, 225, 255, 0.2);
          border-radius: 50%;
          border-top-color: var(--neon-blue);
          animation: spin 1s linear infinite;
          margin-bottom: var(--spacing-sm);
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .loading-text {
          color: var(--neon-blue);
          font-size: var(--font-size-base);
        }
        
        /* Estilos para mensajes de error */
        .error-message {
          background-color: rgba(255, 99, 71, 0.2);
          border: 1px solid rgba(255, 99, 71, 0.6);
          border-radius: 8px;
          padding: var(--spacing-md);
          color: #ff6347;
          margin: var(--spacing-md) 0;
          text-align: center;
        }
        
        /* Estilos para el mensaje de éxito */
        .checkout-success {
          background-color: rgba(46, 213, 115, 0.15);
          border: 1px solid rgba(46, 213, 115, 0.6);
          border-radius: 12px;
          padding: var(--spacing-lg);
          text-align: center;
          color: #2ed573;
          margin: var(--spacing-md) 0;
          animation: pulse 2s infinite;
        }
        
        .success-icon {
          font-size: 48px;
          margin-bottom: var(--spacing-sm);
        }
        
        .success-details {
          margin-top: var(--spacing-md);
          color: var(--white);
          text-align: left;
          background: rgba(0, 0, 0, 0.2);
          padding: var(--spacing-md);
          border-radius: 8px;
        }
        
        .success-details p {
          margin: 8px 0;
        }
        
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(46, 213, 115, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(46, 213, 115, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(46, 213, 115, 0);
          }
        }
        
        /* Estilos para carrito vacío */
        .empty-cart {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl);
          color: var(--gray-medium);
          text-align: center;
          height: 60vh;
          margin-top: var(--spacing-lg);
        }
        
        .empty-cart-icon {
          font-size: 64px;
          margin-bottom: var(--spacing-md);
          opacity: 0.7;
          color: var(--neon-blue);
          animation: bounce 1.5s infinite ease-in-out;
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .empty-cart p {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-lg);
        }
        
        .empty-cart-actions {
          width: 100%;
          display: flex;
          justify-content: center;
        }
        
        .continue-shopping-btn {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          font-weight: 600;
          padding: 12px 28px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          transition: all var(--transition-normal);
          box-shadow: 0 4px 10px rgba(230, 168, 23, 0.3);
          font-family: 'Orbitron', sans-serif;
          text-transform: uppercase;
          font-size: var(--font-size-sm);
          letter-spacing: 0.5px;
        }
        
        .continue-shopping-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(230, 168, 23, 0.4);
          background-color: #d99611;
        }
        
        /* Estilos para la lista de items */
        .cart-items {
          margin-bottom: var(--spacing-lg);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }
        
        .cart-item {
          display: grid;
          grid-template-columns: 80px 1fr auto;
          gap: var(--spacing-md);
          align-items: center;
          padding: var(--spacing-md);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all var(--transition-normal);
          position: relative;
        }
        
        .cart-item:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .item-image-container {
          width: 80px;
          height: 80px;
          overflow: hidden;
          border-radius: 8px;
          position: relative;
        }
        
        .item-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(145deg, rgba(10, 25, 47, 0.7), rgba(25, 83, 160, 0.3));
          border: 1px solid rgba(0, 225, 255, 0.1);
          overflow: hidden;
          border-radius: 6px;
          transition: transform 0.3s ease;
        }
        
        .item-image:hover {
          transform: scale(1.05);
        }
        
        .cart-item-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 6px;
          transition: transform 0.3s ease;
        }
        
        .cart-item-icon {
          font-size: 2rem;
          color: var(--neon-blue);
          text-shadow: 0 0 10px rgba(0, 225, 255, 0.5);
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .item-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .item-title {
          font-size: var(--font-size-lg);
          color: var(--white);
          margin: 0;
          font-weight: 600;
        }
        
        .item-price {
          font-size: var(--font-size-base);
          color: var(--neon-blue);
          margin: 0;
        }
        
        .item-description {
          font-size: var(--font-size-sm);
          color: var(--gray-medium);
          margin: 4px 0 0;
          opacity: 0.8;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        
        .item-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--spacing-sm);
        }
        
        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 20px;
          padding: 4px 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .quantity-btn {
          width: 25px;
          height: 25px;
          border-radius: 50%;
          border: none;
          background-color: var(--mostaza);
          color: var(--navy-blue);
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-normal);
          font-size: 16px;
        }
        
        .quantity-btn:hover {
          transform: scale(1.1);
          background-color: #d99611;
        }
        
        .quantity-value {
          font-size: var(--font-size-base);
          color: var(--white);
          width: 24px;
          text-align: center;
        }
        
        .item-subtotal {
          font-weight: 600;
          color: var(--mostaza);
          margin: 0;
          font-size: var(--font-size-lg);
        }
        
        .remove-btn {
          background: rgba(255, 99, 71, 0.2);
          border: 1px solid rgba(255, 99, 71, 0.4);
          border-radius: 50%;
          color: #ff6347;
          width: 25px;
          height: 25px;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-normal);
        }
        
        .remove-btn:hover {
          background-color: rgba(255, 99, 71, 0.4);
          transform: rotate(90deg);
        }
        
        /* Estilos para el resumen del carrito */
        .cart-summary {
          margin-top: var(--spacing-lg);
          border-top: 2px solid rgba(0, 225, 255, 0.1);
          padding-top: var(--spacing-md);
        }
        
        .cart-total {
          display: flex;
          justify-content: space-between;
          font-size: var(--font-size-xl);
          color: var(--white);
          margin-bottom: var(--spacing-md);
          padding: var(--spacing-sm) var(--spacing-md);
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
          border: 1px solid rgba(0, 225, 255, 0.1);
        }
        
        .total-label {
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: var(--font-size-lg);
        }
        
        .total-amount {
          font-weight: 700;
          color: var(--mostaza);
          font-size: var(--font-size-xl);
        }
        
        .cart-actions {
          display: flex;
          justify-content: space-between;
          gap: var(--spacing-md);
          margin-top: var(--spacing-md);
        }
        
        .clear-btn, .checkout-btn, .cancel-btn, .submit-btn {
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: 30px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          font-size: var(--font-size-sm);
          flex: 1;
        }
        
        .clear-btn, .cancel-btn {
          background-color: rgba(0, 0, 0, 0.3);
          color: var(--white);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .checkout-btn, .submit-btn {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          box-shadow: 0 4px 10px rgba(230, 168, 23, 0.3);
        }
        
        .clear-btn:hover, .cancel-btn:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }
        
        .checkout-btn:hover, .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 12px rgba(230, 168, 23, 0.4);
          background-color: #d99611;
        }
        
        /* Estilos para el formulario de checkout */
        .checkout-form {
          margin-top: var(--spacing-lg);
          border-top: 2px solid rgba(0, 225, 255, 0.1);
          padding-top: var(--spacing-md);
        }
        
        .form-title {
          font-size: var(--font-size-lg);
          color: var(--white);
          margin-bottom: var(--spacing-md);
          position: relative;
          display: inline-block;
        }
        
        .form-title:after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 50%;
          height: 2px;
          background: linear-gradient(to right, var(--neon-blue), transparent);
        }
        
        .form-group {
          margin-bottom: var(--spacing-md);
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: var(--gray-medium);
          font-size: var(--font-size-sm);
        }
        
        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 8px;
          background-color: rgba(0, 0, 0, 0.2);
          color: var(--white);
          font-family: inherit;
          font-size: var(--font-size-base);
          transition: all var(--transition-normal);
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--neon-blue);
          box-shadow: 0 0 8px rgba(41, 233, 255, 0.3);
          background-color: rgba(0, 0, 0, 0.3);
        }
        
        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--spacing-md);
          margin-top: var(--spacing-lg);
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .cart-modal-overlay {
            justify-content: flex-end;
          }
          
          .cart-modal {
            width: 400px;
            max-width: 90%;
            height: 100vh;
            padding: var(--spacing-md);
            border-radius: 0;
          }
          
          .cart-item {
            grid-template-columns: 60px 1fr;
            grid-template-rows: auto auto;
            gap: var(--spacing-sm);
          }
          
          .item-actions {
            grid-column: 1 / -1;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            margin-top: var(--spacing-sm);
          }
          
          .cart-actions {
            flex-direction: column;
          }
          
          .clear-btn, .checkout-btn {
            width: 100%;
          }
        }
        
        @media (max-width: 480px) {
          .cart-modal-overlay {
            justify-content: center;
          }
          
          .cart-modal {
            width: 100%;
            max-width: 100%;
            height: 100vh;
            padding: var(--spacing-sm);
            border-radius: 0;
            border-left: none;
          }
          
          .item-image-container {
            width: 50px;
            height: 50px;
          }
          
          .item-title {
            font-size: var(--font-size-base);
          }
          
          .quantity-controls {
            padding: 2px 6px;
          }
          
          .quantity-btn {
            width: 22px;
            height: 22px;
            font-size: 14px;
          }
          
          .form-actions {
            flex-direction: column;
          }
          
          .cancel-btn, .submit-btn {
            width: 100%;
          }
          
          .cart-header {
            margin-bottom: var(--spacing-sm);
          }
          
          .cart-title {
            font-size: var(--font-size-lg);
          }
        }
      `}</style>
    </div>
  );
}