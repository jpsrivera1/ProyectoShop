'use client';

import { COMPANY_INFO } from '@/utils/constants';

export default function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient-primary">Contáctanos</h2>
          <p className="section-subtitle">
            Estamos ubicados en {COMPANY_INFO.contact.address}
          </p>
        </div>

        <div className="contacto-content">
          {/* Información de contacto */}
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Ubicación</h3>
              <p>{COMPANY_INFO.contact.address}</p>
              <div className="map-container">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15424.327222245124!2d-90.82834367834625!3d14.71671417714922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8589d93efc43ed3f%3A0x1c6ec08e3be6acb0!2sSan%20Mart%C3%ADn%20Jilotepeque%2C%20Guatemala!5e0!3m2!1ses!2sgt!4v1700671624555!5m2!1ses!2sgt" 
                  width="100%" 
                  height="200" 
                  style={{ border: 0 }}
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h3>Email</h3>
              <p>{COMPANY_INFO.contact.email}</p>
              <a href={`mailto:${COMPANY_INFO.contact.email}`} className="btn-secondary">
                Enviar Email
              </a>
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="contact-form">
            <h3>Envíanos un mensaje</h3>
            <form>
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" name="nombre" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input type="tel" id="telefono" name="telefono" />
              </div>
              
              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" rows="5" required></textarea>
              </div>
              
              <button type="submit" className="btn-primary">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contacto {
          padding: var(--spacing-2xl) 0;
          background: var(--gradient-navy-to-medium);
          position: relative;
          overflow: hidden;
        }
        
        .contacto::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at top right, rgba(0, 225, 255, 0.05), transparent 60%);
          z-index: 1;
        }
        
        .container {
          position: relative;
          z-index: 2;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-2xl);
        }

        .section-title {
          font-size: var(--font-size-4xl);
          margin-bottom: var(--spacing-sm);
          color: var(--white);
          font-family: 'Orbitron', sans-serif;
          text-shadow: 0 0 10px rgba(0, 225, 255, 0.5);
        }

        .section-subtitle {
          font-size: var(--font-size-lg);
          color: var(--light-blue);
        }

        .contacto-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          align-items: start;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .contact-card {
          background: rgba(16, 33, 65, 0.8);
          padding: var(--spacing-lg);
          border-radius: 8px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          transition: all var(--transition-normal);
          border: 1px solid rgba(0, 225, 255, 0.1);
          backdrop-filter: blur(10px);
        }
        
        .contact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 225, 255, 0.2);
          border-color: var(--neon-blue);
        }

        .contact-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-sm);
          background: -webkit-linear-gradient(var(--neon-blue), var(--light-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 15px rgba(0, 225, 255, 0.5);
        }

        .contact-card h3 {
          font-size: var(--font-size-xl);
          color: var(--neon-blue);
          margin-bottom: var(--spacing-sm);
          font-family: 'Orbitron', sans-serif;
        }

        .contact-card p {
          color: var(--white);
          margin-bottom: var(--spacing-sm);
        }
        
        .map-container {
          margin-top: var(--spacing-md);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 0 15px rgba(0, 225, 255, 0.2);
          border: 1px solid rgba(0, 225, 255, 0.3);
        }

        .contact-form {
          background: rgba(16, 33, 65, 0.8);
          padding: var(--spacing-2xl);
          border-radius: 8px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(0, 225, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all var(--transition-normal);
        }
        
        .contact-form:hover {
          box-shadow: 0 8px 30px rgba(0, 225, 255, 0.2);
          border-color: var(--neon-blue);
        }

        .contact-form h3 {
          font-size: var(--font-size-2xl);
          color: var(--neon-blue);
          margin-bottom: var(--spacing-lg);
          text-align: center;
          font-family: 'Orbitron', sans-serif;
          text-shadow: 0 0 5px rgba(0, 225, 255, 0.5);
        }

        .form-group {
          margin-bottom: var(--spacing-md);
        }

        .form-group label {
          display: block;
          margin-bottom: var(--spacing-xs);
          font-weight: 500;
          color: var(--white);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 0.5px;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: var(--spacing-sm);
          background-color: rgba(10, 25, 47, 0.7);
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 6px;
          font-size: var(--font-size-base);
          color: var(--white);
          transition: all var(--transition-normal);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--neon-blue);
          box-shadow: 0 0 10px rgba(0, 225, 255, 0.3);
          background-color: rgba(10, 25, 47, 0.9);
        }
        
        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 768px) {
          .contacto-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}