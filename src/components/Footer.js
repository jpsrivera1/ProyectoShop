'use client';

import { COMPANY_INFO, NAVIGATION } from '@/utils/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Logo y descripción */}
          <div className="footer-brand">
            <h2 className="footer-logo">{COMPANY_INFO.name}</h2>
            <p>{COMPANY_INFO.description}</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h3>Enlaces Rápidos</h3>
            <ul>
              {NAVIGATION.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="footer-contact">
            <h3>Contacto</h3>
            <ul>
              <li>
                <span>📍</span> {COMPANY_INFO.contact.address}
              </li>
              <li>
                <span>📱</span> {COMPANY_INFO.contact.phone}
              </li>
              <li>
                <span>✉️</span> {COMPANY_INFO.contact.email}
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} {COMPANY_INFO.name}. Todos los derechos reservados.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--gradient-navy-to-medium);
          color: var(--white);
          padding-top: var(--spacing-2xl);
          position: relative;
          overflow: hidden;
        }
        
        .footer::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(0, 225, 255, 0.3) 20%, 
            rgba(0, 225, 255, 0.5) 50%,
            rgba(0, 225, 255, 0.3) 80%, 
            transparent 100%);
        }
        
        .footer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at bottom left, rgba(0, 225, 255, 0.05), transparent 60%);
          pointer-events: none;
        }
        
        .container {
          position: relative;
          z-index: 2;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: var(--spacing-xl);
          padding-bottom: var(--spacing-xl);
        }

        .footer-brand h2 {
          font-size: var(--font-size-2xl);
          margin-bottom: var(--spacing-sm);
          color: var(--neon-blue);
          font-family: 'Orbitron', sans-serif;
          text-shadow: 0 0 10px rgba(0, 225, 255, 0.5);
          letter-spacing: 1px;
        }

        .footer-brand p {
          color: var(--light-blue);
          max-width: 400px;
          line-height: 1.6;
        }

        .footer-links h3,
        .footer-contact h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-md);
          color: var(--neon-blue);
          font-family: 'Orbitron', sans-serif;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .footer-links ul,
        .footer-contact ul {
          list-style: none;
        }

        .footer-links li,
        .footer-contact li {
          margin-bottom: var(--spacing-sm);
        }

        .footer-links a {
          color: var(--light-blue);
          text-decoration: none;
          transition: all var(--transition-normal);
          position: relative;
          padding-left: 15px;
        }
        
        .footer-links a::before {
          content: '>';
          position: absolute;
          left: 0;
          color: var(--neon-blue);
          opacity: 0.7;
          transition: all var(--transition-normal);
        }

        .footer-links a:hover {
          color: var(--neon-blue);
          text-shadow: 0 0 5px rgba(0, 225, 255, 0.5);
          padding-left: 20px;
        }
        
        .footer-links a:hover::before {
          opacity: 1;
        }

        .footer-contact li {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          transition: all var(--transition-normal);
          padding: 5px 0;
        }
        
        .footer-contact li:hover {
          transform: translateX(5px);
        }

        .footer-contact span {
          display: inline-block;
          width: 20px;
          color: var(--neon-blue);
        }

        .footer-bottom {
          text-align: center;
          padding: var(--spacing-md) 0;
          border-top: 1px solid rgba(0, 225, 255, 0.1);
          font-size: var(--font-size-sm);
          color: var(--light-blue);
          position: relative;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }
        }
      `}</style>
    </footer>
  );
}