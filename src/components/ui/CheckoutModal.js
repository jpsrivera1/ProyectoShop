'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import dynamic from 'next/dynamic';

// Importamos el CheckoutForm dinámicamente
const CheckoutForm = dynamic(() => import('./CheckoutForm'), { ssr: false });

export default function CheckoutModal({ isOpen, onClose, onSuccess }) {
  const { getSubtotal } = useCart();
  
  // Estado para la animación de cierre
  const [animateClose, setAnimateClose] = useState(false);
  
  // Estado para indicar que el procesamiento del pago fue exitoso
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  
  // Estado para guardar los datos del formulario
  const [checkoutData, setCheckoutData] = useState(null);
  
  // Efecto para gestionar la animación de cierre
  useEffect(() => {
    if (animateClose) {
      const timer = setTimeout(() => {
        onClose();
        setAnimateClose(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [animateClose, onClose]);
  
  // Función para cerrar el modal
  const handleClose = () => {
    setAnimateClose(true);
  };
  
  // Función para manejar el pago exitoso
  const handleCheckoutSuccess = (formData) => {
    setCheckoutData(formData);
    setCheckoutSuccess(true);
    
    // Cerrar después de algunos segundos
    setTimeout(() => {
      onSuccess(formData);
      handleClose();
    }, 5000);
  };
  
  // Si el modal no está abierto, no renderizar nada
  if (!isOpen) return null;
  
  return (
    <div className={`checkout-modal-overlay ${animateClose ? 'closing' : ''}`}>
      <div className={`checkout-modal-container ${animateClose ? 'scale-out' : 'scale-in'}`}>
        {/* Navegación de migas de pan */}
        <div className="checkout-breadcrumb">
          <span className="breadcrumb-item"><i className="fas fa-home"></i></span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item">Tienda</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item">Carrito</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item active">Checkout</span>
        </div>
        
        <button className="close-button" onClick={handleClose}>
          <span className="close-icon">×</span>
        </button>
        
        {checkoutSuccess ? (
          <div className="checkout-success">
            <div className="success-icon">✓</div>
            <h2>¡Compra finalizada con éxito!</h2>
            {checkoutData && (
              <div className="success-details">
                <p>Gracias por tu compra, {checkoutData.nombre}.</p>
                <p>Hemos enviado una confirmación a: {checkoutData.correo}</p>
                <p>Tu pedido será enviado a: {checkoutData.direccionEntrega}</p>
                <p>Pago realizado con tarjeta: {checkoutData.tarjeta.tipo.toUpperCase()} terminada en {checkoutData.tarjeta.ultimos4}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="checkout-content">
            <div className="checkout-title-container">
              <h1 className="checkout-main-title">FINALIZAR <span className="text-highlight">COMPRA</span></h1>
              <p className="checkout-subtitle">Completa tus datos de envío y finaliza tu pedido. Procesamos tu orden de forma rápida y segura.</p>
            </div>
            
            <div className="checkout-form-wrapper">
              <CheckoutForm 
                onCancel={handleClose} 
                onSuccess={handleCheckoutSuccess}
              />
            </div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        .checkout-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(5, 12, 44, 0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1200;
          backdrop-filter: blur(15px);
          transition: all 0.3s ease;
          animation: fadeIn 0.3s ease-out;
        }
        
        .checkout-modal-overlay.closing {
          opacity: 0;
        }
        
        .checkout-modal-container {
          background: linear-gradient(145deg, rgba(16, 33, 65, 0.95), rgba(10, 25, 47, 0.98));
          padding: 30px;
          width: 95%;
          max-width: 1000px;
          max-height: 85vh;
          overflow-y: auto;
          border-radius: 16px;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 194, 255, 0.25);
          border: 1px solid rgba(0, 225, 255, 0.3);
          position: relative;
          transition: all 0.3s ease;
          scrollbar-width: thin;
          scrollbar-color: var(--neon-blue) rgba(10, 25, 47, 0.5);
          margin: auto;
        }
        
        .checkout-modal-container::-webkit-scrollbar {
          width: 6px;
        }
        
        .checkout-modal-container::-webkit-scrollbar-track {
          background: rgba(10, 25, 47, 0.5);
          border-radius: 10px;
        }
        
        .checkout-modal-container::-webkit-scrollbar-thumb {
          background: var(--neon-blue);
          border-radius: 10px;
        }
        
        .checkout-breadcrumb {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }
        
        .breadcrumb-item {
          padding: 0 5px;
        }
        
        .breadcrumb-separator {
          color: rgba(255, 255, 255, 0.3);
          margin: 0 3px;
        }
        
        .breadcrumb-item.active {
          color: var(--neon-blue);
          font-weight: 600;
        }
        
        .scale-in {
          animation: scaleIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .scale-out {
          transform: scale(0.9);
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
        
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .close-button {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(0, 225, 255, 0.3);
          border-radius: 50%;
          color: var(--white);
          font-size: 28px;
          cursor: pointer;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 5;
        }
        
        .close-button:hover {
          background: rgba(0, 225, 255, 0.3);
          transform: rotate(90deg);
          box-shadow: 0 0 15px rgba(0, 225, 255, 0.5);
        }
        
        .close-icon {
          line-height: 0.8;
        }
        
        .checkout-content {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }
        
        .checkout-title-container {
          text-align: center;
          margin-bottom: 15px;
        }
        
        .checkout-main-title {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--white);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 2px;
        }
        
        .text-highlight {
          color: var(--neon-blue);
          text-shadow: 0 0 10px rgba(0, 195, 255, 0.5);
        }
        
        .checkout-subtitle {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.7);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .checkout-form-wrapper {
          width: 100%;
        }
        
        .checkout-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 30px;
          text-align: center;
        }
        
        .success-icon {
          font-size: 84px;
          color: #2ed573;
          margin-bottom: 30px;
          background: rgba(46, 213, 115, 0.15);
          width: 140px;
          height: 140px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid rgba(46, 213, 115, 0.6);
          animation: pulse 2s infinite;
          box-shadow: 0 0 30px rgba(46, 213, 115, 0.3);
        }
        
        .checkout-success h2 {
          color: #2ed573;
          margin-bottom: 30px;
          font-family: 'Orbitron', sans-serif;
          font-size: 32px;
          letter-spacing: 1px;
          text-shadow: 0 0 10px rgba(46, 213, 115, 0.5);
        }
        
        .success-details {
          margin-top: 30px;
          color: var(--white);
          text-align: left;
          background: rgba(0, 0, 0, 0.3);
          padding: 25px;
          border-radius: 12px;
          width: 100%;
          border: 1px solid rgba(46, 213, 115, 0.3);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        }
        
        .success-details p {
          margin: 15px 0;
          line-height: 1.6;
          font-size: 18px;
        }
        
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(46, 213, 115, 0.6);
          }
          70% {
            box-shadow: 0 0 0 20px rgba(46, 213, 115, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(46, 213, 115, 0);
          }
        }
        
        @media (max-width: 768px) {
          .checkout-modal-container {
            width: 95%;
            padding: 25px;
            max-height: 85vh;
          }
          
          .checkout-main-title {
            font-size: 24px;
          }
          
          .checkout-subtitle {
            font-size: 14px;
          }
        }
        
        @media (max-width: 480px) {
          .checkout-modal-container {
            width: 95%;
            height: auto;
            max-height: 90vh;
            border-radius: 15px;
            padding: 20px;
          }
          
          .checkout-success {
            padding: 20px 10px;
          }
          
          .success-icon {
            width: 80px;
            height: 80px;
            font-size: 48px;
          }
        }
      `}</style>
    </div>
  );
}