'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import Image from 'next/image';

export default function ProductModal({ product, isOpen, onClose }) {
  const { addToCart, loading } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [animateClose, setAnimateClose] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  
  // Normalizar las propiedades del producto
  const nombre = product?.nombre || product?.name || '';
  const precio = product?.precio || product?.price || 0;
  const descripcion = product?.descripcion || product?.description || '';
  const stock = product?.stock || 0;
  const imagen_url = product?.imagen_url || '';
  const categoria = product?.categoria || product?.category || '';
  
  // Determinar el ícono basado en la categoría
  let icon = '📱'; // Ícono predeterminado
  if (categoria === 'laptops') icon = '💻';
  else if (categoria === 'componentes') icon = '🔧';
  else if (categoria === 'accesorios') icon = '🎧';
  else if (categoria === 'almacenamiento') icon = '💾';
  
  // Función mejorada para obtener la imagen del producto con múltiples fallbacks
  const getProductImage = () => {
    // Primera opción: usar la URL directa si existe
    if (imagen_url) {
      return imagen_url;
    }
    
    // Segunda opción: intentar con el nombre del producto en la carpeta imgref
    if (nombre) {
      const formattedName = nombre.replace(/ /g, '_');
      return `/imgref/${formattedName}.jpg`;
    }
    
    return null;
  };
  
  // Variable para controlar si ha fallado la carga de la imagen principal
  const [imageFailed, setImageFailed] = useState(false);
  
  // Resetear el estado cuando se abre el modal
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setAnimateClose(false);
      setShowSuccessMessage(false);
    }
  }, [isOpen]);
  
  // Manejar la animación de cierre
  useEffect(() => {
    if (animateClose) {
      const timer = setTimeout(() => {
        onClose();
        setAnimateClose(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [animateClose, onClose]);
  
  // Incrementar cantidad
  const incrementQuantity = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };
  
  // Decrementar cantidad
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  
  // Cerrar modal con animación
  const handleCloseModal = () => {
    setAnimateClose(true);
  };
  
  // Agregar al carrito con la cantidad seleccionada
  const handleAddToCart = () => {
    if (product && quantity > 0) {
      addToCart(product, quantity);
      setShowSuccessMessage(true);
      
      // Ocultar mensaje después de 2 segundos
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 2000);
    }
  };
  
  if (!isOpen || !product) return null;
  
  return (
    <div className={`product-modal-overlay ${animateClose ? 'closing' : ''}`}>
      <div className={`product-modal ${animateClose ? 'slide-out' : 'slide-in'}`}>
        <div className="modal-header">
          <h2 className="modal-title">{nombre}</h2>
          <button onClick={handleCloseModal} className="close-button">
            <span className="close-icon">×</span>
          </button>
        </div>
        
        <div className="modal-content">
          <div className="product-image-container">
            {getProductImage() && !imageFailed ? (
              <>
                <img 
                  src={getProductImage()} 
                  alt={nombre}
                  className="product-image-img"
                  onError={(e) => {
                    console.log('Error cargando imagen en modal:', getProductImage());
                    setImageFailed(true);
                  }}
                />
              </>
            ) : (
              <div className="product-image product-placeholder">
                <div className="icon-placeholder">{icon}</div>
              </div>
            )}
            
            <div className="product-category">
              <span className="category-tag">{categoria}</span>
            </div>
          </div>
          
          <div className="product-details">
            <div className="price-stock-container">
              <div className="product-price">Q {typeof precio === 'number' ? precio.toFixed(2) : precio}</div>
              <div className={`product-stock ${stock < 10 ? 'low-stock' : ''}`}>
                En stock: <span className="stock-count">{stock}</span> {stock === 1 ? 'unidad' : 'unidades'}
              </div>
            </div>
            
            <div className="product-description">
              <h3>Descripción:</h3>
              <p>{descripcion}</p>
            </div>
            
            <div className="product-actions">
              <div className="quantity-selector">
                <span className="quantity-label">Cantidad:</span>
                <div className="quantity-controls">
                  <button 
                    onClick={decrementQuantity}
                    className="quantity-btn"
                    disabled={quantity <= 1 || loading}
                  >
                    <span>−</span>
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button 
                    onClick={incrementQuantity}
                    className="quantity-btn"
                    disabled={quantity >= stock || loading}
                  >
                    <span>+</span>
                  </button>
                </div>
              </div>
              
              <div className="cart-actions">
                <button
                  onClick={handleAddToCart}
                  className="add-to-cart-btn"
                  disabled={stock === 0 || loading}
                >
                  <span className="cart-icon">🛒</span>
                  {stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
                </button>
                
                {showSuccessMessage && (
                  <div className="success-message">
                    <span className="success-icon">✓</span> ¡Producto agregado al carrito!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          {product?.especificaciones && (
            <div className="product-specs">
              <h3>Especificaciones:</h3>
              <ul className="specs-list">
                {Object.entries(product.especificaciones).map(([key, value]) => (
                  <li key={key} className="spec-item">
                    <span className="spec-key">{key}:</span> 
                    <span className="spec-value">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      
      <style jsx>{`
        .product-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(5, 12, 44, 0.85);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1200;
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
          padding: var(--spacing-md);
        }
        
        .product-modal-overlay.closing {
          opacity: 0;
        }
        
        .product-modal {
          background: linear-gradient(145deg, rgba(10, 25, 47, 0.95), rgba(15, 34, 75, 0.98));
          border-radius: 16px;
          overflow: hidden;
          width: 90%;
          max-width: 900px;
          max-height: 90vh;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 225, 255, 0.2);
          border: 1px solid rgba(0, 225, 255, 0.2);
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }
        
        .slide-out {
          animation: slideOut 0.3s ease-in forwards;
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          to {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-lg) var(--spacing-lg) var(--spacing-md);
          border-bottom: 1px solid rgba(0, 225, 255, 0.1);
        }
        
        .modal-title {
          font-size: var(--font-size-2xl);
          color: var(--white);
          margin: 0;
          font-weight: 700;
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 1px;
          text-shadow: 0 0 10px rgba(0, 225, 255, 0.3);
        }
        
        .close-button {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 50%;
          color: var(--white);
          font-size: 24px;
          cursor: pointer;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        
        .close-button:hover {
          background: rgba(0, 225, 255, 0.2);
          transform: rotate(90deg);
        }
        
        .close-icon {
          line-height: 0.8;
        }
        
        .modal-content {
          display: flex;
          flex-direction: row;
          padding: var(--spacing-lg);
          gap: var(--spacing-lg);
          flex: 1;
          overflow-y: auto;
        }
        
        .product-image-container {
          flex: 0 0 40%;
          max-width: 40%;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        
        .product-image {
          width: 100%;
          height: 350px;
          background-color: rgba(0, 0, 0, 0.4);
          transition: transform 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        
        .product-image-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        
        .product-image:hover .product-image-img,
        .product-image:hover {
          transform: scale(1.05);
        }
        
        .product-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(145deg, rgba(15, 34, 75, 0.8), rgba(10, 25, 47, 0.9));
          background-image: none !important;
        }
        
        .icon-placeholder {
          font-size: 8rem;
          color: var(--neon-blue);
          text-shadow: 0 0 20px rgba(0, 225, 255, 0.8);
        }
        
        .product-category {
          position: absolute;
          top: var(--spacing-md);
          right: var(--spacing-md);
        }
        
        .category-tag {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: var(--font-size-sm);
          font-weight: 700;
          text-transform: uppercase;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          letter-spacing: 0.5px;
        }
        
        .product-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }
        
        .price-stock-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
        }
        
        .product-price {
          font-size: var(--font-size-3xl);
          font-weight: 700;
          color: var(--mostaza);
        }
        
        .product-stock {
          font-size: var(--font-size-md);
          color: var(--neon-blue);
          padding: 6px 16px;
          background-color: rgba(0, 225, 255, 0.1);
          border-radius: 30px;
          border: 1px solid rgba(0, 225, 255, 0.2);
        }
        
        .product-stock.low-stock {
          color: #ff6347;
          background-color: rgba(255, 99, 71, 0.1);
          border-color: rgba(255, 99, 71, 0.3);
        }
        
        .stock-count {
          font-weight: 700;
        }
        
        .product-description {
          margin-bottom: var(--spacing-lg);
        }
        
        .product-description h3 {
          font-size: var(--font-size-lg);
          color: var(--white);
          margin: 0 0 var(--spacing-sm) 0;
          font-weight: 600;
          position: relative;
          display: inline-block;
        }
        
        .product-description h3::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 50%;
          height: 2px;
          background: linear-gradient(to right, var(--neon-blue), transparent);
        }
        
        .product-description p {
          font-size: var(--font-size-md);
          color: var(--gray-medium);
          line-height: 1.6;
        }
        
        .product-actions {
          margin-top: auto;
          border-top: 1px solid rgba(0, 225, 255, 0.1);
          padding-top: var(--spacing-md);
        }
        
        .quantity-selector {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-md);
        }
        
        .quantity-label {
          font-size: var(--font-size-md);
          color: var(--white);
          min-width: 80px;
        }
        
        .quantity-controls {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          background-color: rgba(0, 0, 0, 0.2);
          padding: 4px 12px;
          border-radius: 30px;
          border: 1px solid rgba(0, 225, 255, 0.1);
        }
        
        .quantity-btn {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: none;
          background-color: var(--mostaza);
          color: var(--navy-blue);
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        
        .quantity-btn:hover:not(:disabled) {
          transform: scale(1.1);
          background-color: #d99611;
        }
        
        .quantity-btn:disabled {
          background-color: #8a7339;
          cursor: not-allowed;
          opacity: 0.6;
        }
        
        .quantity-value {
          font-size: var(--font-size-lg);
          color: var(--white);
          min-width: 40px;
          text-align: center;
          font-weight: 600;
        }
        
        .cart-actions {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }
        
        .add-to-cart-btn {
          width: 100%;
          background-color: var(--mostaza);
          color: var(--navy-blue);
          border: none;
          padding: var(--spacing-md);
          border-radius: 12px;
          font-weight: 700;
          font-size: var(--font-size-lg);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-sm);
          transition: all 0.2s ease;
          box-shadow: 0 4px 10px rgba(230, 168, 23, 0.3);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .add-to-cart-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          background-color: #d99611;
          box-shadow: 0 6px 12px rgba(230, 168, 23, 0.5);
        }
        
        .add-to-cart-btn:disabled {
          background-color: #8a7339;
          cursor: not-allowed;
          opacity: 0.7;
        }
        
        .cart-icon {
          font-size: 1.2em;
        }
        
        .success-message {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-sm);
          background-color: rgba(46, 213, 115, 0.15);
          border: 1px solid rgba(46, 213, 115, 0.3);
          border-radius: 8px;
          color: #2ed573;
          margin-top: var(--spacing-sm);
          animation: fadeIn 0.3s ease-out;
        }
        
        .success-icon {
          font-weight: bold;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .modal-footer {
          padding: 0 var(--spacing-lg) var(--spacing-lg);
        }
        
        .product-specs {
          border-top: 1px solid rgba(0, 225, 255, 0.1);
          padding-top: var(--spacing-md);
        }
        
        .product-specs h3 {
          font-size: var(--font-size-lg);
          color: var(--white);
          margin: 0 0 var(--spacing-md) 0;
          position: relative;
          display: inline-block;
        }
        
        .product-specs h3::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 50%;
          height: 2px;
          background: linear-gradient(to right, var(--neon-blue), transparent);
        }
        
        .specs-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-sm);
        }
        
        .spec-item {
          padding: 8px 12px;
          background-color: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
          border: 1px solid rgba(0, 225, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .spec-key {
          font-weight: 600;
          color: var(--gray-medium);
          font-size: var(--font-size-sm);
        }
        
        .spec-value {
          color: var(--white);
          font-size: var(--font-size-sm);
          text-align: right;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .modal-content {
            flex-direction: column;
            padding: var(--spacing-md);
          }
          
          .product-image-container {
            flex: 0 0 100%;
            max-width: 100%;
          }
          
          .product-image {
            height: 250px;
          }
          
          .specs-list {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 480px) {
          .product-modal {
            width: 100%;
            max-width: 100%;
            max-height: 95vh;
            border-radius: 12px;
          }
          
          .modal-header {
            padding: var(--spacing-md);
          }
          
          .modal-title {
            font-size: var(--font-size-xl);
          }
          
          .price-stock-container {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-sm);
          }
          
          .product-stock {
            align-self: flex-start;
          }
          
          .product-image {
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
}