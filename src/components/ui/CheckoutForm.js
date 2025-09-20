'use client';

import { useState } from 'react';
import { useCart } from '@/hooks/useCart';

export default function CheckoutForm({ onCancel, onSuccess }) {
  const { getSubtotal } = useCart();
  
  // Estados para los campos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    nit: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVC: '',
    direccionEntrega: ''
  });
  
  // Estado para los errores de validación
  const [errors, setErrors] = useState({});
  
  // Estado para el tipo de tarjeta detectado
  const [cardType, setCardType] = useState(null);
  
  // Estado para indicar que el pago está procesando
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Función para actualizar los datos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Formatear el número de tarjeta mientras se escribe
    if (name === 'cardNumber') {
      // Eliminar todos los espacios y caracteres no numéricos
      const cleaned = value.replace(/\D/g, '');
      // Limitar a 16 dígitos
      const limited = cleaned.slice(0, 16);
      // Añadir espacios cada 4 dígitos
      const formatted = limited.replace(/(\d{4})(?=\d)/g, '$1 ');
      
      // Detectar tipo de tarjeta
      detectCardType(cleaned);
      
      setFormData({ ...formData, [name]: formatted });
    } 
    // Formatear la fecha de expiración mientras se escribe (MM/AA)
    else if (name === 'cardExpiry') {
      // Eliminar caracteres no numéricos
      const cleaned = value.replace(/\D/g, '');
      // Limitar a 4 dígitos
      const limited = cleaned.slice(0, 4);
      // Añadir barra después de los primeros 2 dígitos
      const formatted = limited.length > 2 
        ? `${limited.slice(0, 2)}/${limited.slice(2)}` 
        : limited;
      
      setFormData({ ...formData, [name]: formatted });
    }
    // Formatear el CVC (3 o 4 dígitos)
    else if (name === 'cardCVC') {
      const cleaned = value.replace(/\D/g, '');
      setFormData({ ...formData, [name]: cleaned.slice(0, 4) });
    }
    // Formatear el NIT
    else if (name === 'nit') {
      // Permitir solo dígitos y guiones
      const formatted = value.replace(/[^\d-]/g, '');
      setFormData({ ...formData, [name]: formatted });
    }
    else {
      setFormData({ ...formData, [name]: value });
    }
  };
  
  // Función para detectar el tipo de tarjeta basado en los primeros dígitos
  const detectCardType = (cardNumber) => {
    // Eliminar espacios y no numéricos
    const clean = cardNumber.replace(/\D/g, '');
    
    if (!clean) {
      setCardType(null);
      return;
    }
    
    // Visa comienza con 4
    if (/^4/.test(clean)) {
      setCardType('visa');
    } 
    // Mastercard comienza con 51-55 o 22-27
    else if (/^(5[1-5]|2[2-7])/.test(clean)) {
      setCardType('mastercard');
    }
    // Si no coincide con ninguna, no establecer tipo
    else {
      setCardType(null);
    }
  };
  
  // Implementa el algoritmo de Luhn para validar tarjetas de crédito
  const isValidCreditCard = (cardNumber) => {
    // Eliminar todos los espacios y caracteres no numéricos
    const value = cardNumber.replace(/\D/g, '');
    
    if (!value) return false;
    
    // Implementación del algoritmo de Luhn
    let sum = 0;
    let shouldDouble = false;
    
    // Empezar desde el último dígito y trabajar hacia atrás
    for (let i = value.length - 1; i >= 0; i--) {
      let digit = parseInt(value.charAt(i));
      
      if (shouldDouble) {
        // Duplicar el dígito
        digit *= 2;
        // Si el resultado es mayor que 9, restar 9
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    // La tarjeta es válida si la suma es divisible por 10
    return (sum % 10) === 0;
  };
  
  // Función para validar todos los campos antes de enviar
  const validateForm = () => {
    const newErrors = {};
    
    // Validar nombre
    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio";
    }
    
    // Validar correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.correo.trim() || !emailRegex.test(formData.correo)) {
      newErrors.correo = "Ingresa un correo electrónico válido";
    }
    
    // Validar NIT
    if (!formData.nit.trim()) {
      newErrors.nit = "El NIT es obligatorio";
    } else if (!/^[0-9-]+$/.test(formData.nit)) {
      newErrors.nit = "El NIT solo puede contener números y guiones";
    }
    
    // Validar número de tarjeta
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "El número de tarjeta es obligatorio";
    } else if (!isValidCreditCard(formData.cardNumber)) {
      newErrors.cardNumber = "Número de tarjeta inválido";
    } else if (!cardType) {
      newErrors.cardNumber = "Solo se aceptan tarjetas Visa o MasterCard";
    }
    
    // Validar nombre en la tarjeta
    if (!formData.cardName.trim()) {
      newErrors.cardName = "El nombre en la tarjeta es obligatorio";
    }
    
    // Validar fecha de expiración
    if (!formData.cardExpiry.trim() || formData.cardExpiry.length < 5) {
      newErrors.cardExpiry = "Fecha de expiración inválida";
    } else {
      // Verificar que la fecha no esté expirada
      const [month, yearShort] = formData.cardExpiry.split('/');
      const year = `20${yearShort}`;
      
      const expiryDate = new Date(parseInt(year), parseInt(month) - 1, 1);
      const currentDate = new Date();
      
      if (expiryDate < currentDate) {
        newErrors.cardExpiry = "La tarjeta está expirada";
      }
    }
    
    // Validar CVC
    if (!formData.cardCVC.trim() || formData.cardCVC.length < 3) {
      newErrors.cardCVC = "El código de seguridad es inválido";
    }
    
    // Validar dirección de entrega
    if (!formData.direccionEntrega.trim()) {
      newErrors.direccionEntrega = "La dirección de entrega es obligatoria";
    }
    
    setErrors(newErrors);
    
    // Si no hay errores, devolver true
    return Object.keys(newErrors).length === 0;
  };
  
  // Función para manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validar formulario
    if (!validateForm()) {
      return;
    }
    
    try {
      setIsProcessing(true);
      
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Llamar a la función de éxito que se pasó como prop
      onSuccess({
        nombre: formData.nombre,
        correo: formData.correo,
        nit: formData.nit,
        tarjeta: {
          ultimos4: formData.cardNumber.slice(-4),
          tipo: cardType
        },
        direccionEntrega: formData.direccionEntrega
      });
      
    } catch (error) {
      console.error('Error al procesar el pago:', error);
      setErrors({
        submit: "Ocurrió un error al procesar el pago. Inténtalo nuevamente."
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <div className="checkout-form-container">
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="checkout-layout">
          <div className="form-column">
            <div className="form-section">
              <h3>Información Personal</h3>
              
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className={errors.nombre ? 'form-input error' : 'form-input'}
                  placeholder="Ej: Juan Pérez"
                />
                {errors.nombre && <span className="error-message">{errors.nombre}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="correo">Correo Electrónico *</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  className={errors.correo ? 'form-input error' : 'form-input'}
                  placeholder="Ej: juan@ejemplo.com"
                />
                {errors.correo && <span className="error-message">{errors.correo}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="nit">NIT *</label>
                <input
                  type="text"
                  id="nit"
                  name="nit"
                  value={formData.nit}
                  onChange={handleChange}
                  className={errors.nit ? 'form-input error' : 'form-input'}
                  placeholder="Ej: 12345678"
                />
                {errors.nit && <span className="error-message">{errors.nit}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="direccionEntrega">Dirección de Entrega *</label>
                <textarea
                  id="direccionEntrega"
                  name="direccionEntrega"
                  value={formData.direccionEntrega}
                  onChange={handleChange}
                  className={errors.direccionEntrega ? 'form-input error' : 'form-input'}
                  placeholder="Ingresa tu dirección completa"
                  rows="3"
                ></textarea>
                {errors.direccionEntrega && <span className="error-message">{errors.direccionEntrega}</span>}
              </div>
            </div>
          </div>
          
          <div className="form-column">
            <div className="form-section payment-section">
              <h3>Información de Pago</h3>
              <div className="card-types">
                <span className={`card-type-icon ${cardType === 'visa' ? 'active' : ''}`}>
                  <i className="fab fa-cc-visa"></i>
                </span>
                <span className={`card-type-icon ${cardType === 'mastercard' ? 'active' : ''}`}>
                  <i className="fab fa-cc-mastercard"></i>
                </span>
              </div>
              
              <div className="form-group">
                <label htmlFor="cardNumber">Número de Tarjeta *</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className={errors.cardNumber ? 'form-input error' : 'form-input'}
                  placeholder="Ej: 4111 1111 1111 1111"
                />
                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="cardName">Nombre en la Tarjeta *</label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  className={errors.cardName ? 'form-input error' : 'form-input'}
                  placeholder="Tal como aparece en la tarjeta"
                />
                {errors.cardName && <span className="error-message">{errors.cardName}</span>}
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cardExpiry">Fecha de Expiración *</label>
                  <input
                    type="text"
                    id="cardExpiry"
                    name="cardExpiry"
                    value={formData.cardExpiry}
                    onChange={handleChange}
                    className={errors.cardExpiry ? 'form-input error' : 'form-input'}
                    placeholder="MM/AA"
                  />
                  {errors.cardExpiry && <span className="error-message">{errors.cardExpiry}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="cardCVC">Código de Seguridad *</label>
                  <input
                    type="text"
                    id="cardCVC"
                    name="cardCVC"
                    value={formData.cardCVC}
                    onChange={handleChange}
                    className={errors.cardCVC ? 'form-input error' : 'form-input'}
                    placeholder="CVC"
                  />
                  {errors.cardCVC && <span className="error-message">{errors.cardCVC}</span>}
                </div>
              </div>
              
              <div className="checkout-summary">
                <div className="total-amount">
                  <span>Total a Pagar:</span>
                  <span className="amount">Q {getSubtotal().toFixed(2)}</span>
                </div>
              </div>
              
              {errors.submit && <div className="error-alert">{errors.submit}</div>}
              
              <div className="form-actions">
                <button 
                  type="button" 
                  className="cancel-btn" 
                  onClick={onCancel}
                  disabled={isProcessing}
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner"></span>
                      Procesando...
                    </>
                  ) : (
                    'Confirmar Pago'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
      
      <style jsx>{`
        .checkout-form-container {
          width: 100%;
        }
        
        .checkout-form {
          width: 100%;
        }
        
        .checkout-layout {
          display: flex;
          gap: 25px;
        }
        
        .form-column {
          flex: 1;
          min-width: 0; /* Evita desbordamiento */
        }
        
        .form-section {
          background: rgba(16, 33, 65, 0.6);
          border-radius: 12px;
          padding: 25px;
          height: 100%;
          border: 1px solid rgba(0, 225, 255, 0.2);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
        
        .form-section h3 {
          margin-top: 0;
          margin-bottom: 20px;
          color: var(--neon-blue);
          font-size: 20px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-family: 'Orbitron', sans-serif;
          text-align: center;
          position: relative;
        }
        
        .form-section h3::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 2px;
          background: var(--mostaza);
        }
        
        .form-group {
          margin-bottom: 18px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 6px;
          color: var(--gray-medium);
          font-size: 14px;
        }
        
        .form-input {
          width: 100%;
          padding: 14px 18px;
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 8px;
          background-color: rgba(0, 0, 0, 0.2);
          color: var(--white);
          font-family: inherit;
          font-size: 15px;
          transition: all 0.2s ease;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--neon-blue);
          box-shadow: 0 0 12px rgba(41, 233, 255, 0.3), inset 0 1px 3px rgba(0, 0, 0, 0.1);
          background-color: rgba(0, 0, 0, 0.3);
        }
        
        .form-input.error {
          border-color: #ff6347;
        }
        
        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }
        
        .error-message {
          color: #ff6347;
          font-size: 12px;
          margin-top: 4px;
          display: block;
        }
        
        .form-row {
          display: flex;
          gap: 15px;
        }
        
        .form-row .form-group {
          flex: 1;
        }
        
        .error-alert {
          background-color: rgba(255, 99, 71, 0.2);
          border: 1px solid rgba(255, 99, 71, 0.6);
          color: #ff6347;
          padding: 12px;
          border-radius: 6px;
          margin-bottom: 15px;
          text-align: center;
        }
        
        .payment-section {
          position: relative;
        }
        
        .card-types {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .card-type-icon {
          font-size: 32px;
          opacity: 0.5;
          transition: all 0.2s ease;
          filter: grayscale(1);
        }
        
        .card-type-icon.active {
          opacity: 1;
          filter: grayscale(0);
          transform: scale(1.1);
        }
        
        .card-type-icon .fa-cc-visa {
          color: #1a1f71;
          text-shadow: 0 0 10px rgba(26, 31, 113, 0.5);
        }
        
        .card-type-icon .fa-cc-mastercard {
          color: #eb001b;
          text-shadow: 0 0 10px rgba(235, 0, 27, 0.5);
        }
        
        .checkout-summary {
          margin: 20px 0;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          padding: 20px;
          border: 1px solid rgba(0, 225, 255, 0.3);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .total-amount {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          color: var(--white);
          font-size: 18px;
        }
        
        .amount {
          color: var(--mostaza);
          font-size: 24px;
          text-shadow: 0 0 10px rgba(230, 168, 23, 0.5);
        }
        
        .form-actions {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: 20px;
        }
        
        .cancel-btn, .submit-btn {
          padding: 14px 28px;
          border-radius: 30px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          font-size: 15px;
          flex: 1;
        }
        
        .cancel-btn {
          background-color: rgba(0, 0, 0, 0.4);
          color: var(--white);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .submit-btn {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          box-shadow: 0 6px 15px rgba(230, 168, 23, 0.4);
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          font-weight: 700;
        }
        
        .cancel-btn:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }
        
        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 12px rgba(230, 168, 23, 0.4);
          background-color: #d99611;
        }
        
        .submit-btn:disabled, .cancel-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        
        .spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(0, 0, 0, 0.3);
          border-radius: 50%;
          border-top-color: var(--navy-blue);
          animation: spin 1s infinite linear;
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        @media (max-width: 768px) {
          .checkout-layout {
            flex-direction: column;
            gap: 20px;
          }
        }
        
        @media (max-width: 480px) {
          .form-row {
            flex-direction: column;
            gap: 15px;
          }
          
          .form-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}