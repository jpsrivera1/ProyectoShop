'use client';

import { SERVICES_INFO, ABOUT_INFO } from '@/utils/constants';

export default function Nosotros() {
  // Crear un array de estadísticas a partir de ABOUT_INFO
  const stats = [
    { number: ABOUT_INFO.experience, label: 'Experiencia' },
    { number: ABOUT_INFO.clients, label: 'Clientes Satisfechos' }
  ];

  return (
    <section id="nosotros" className="nosotros">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-white">NUESTROS</span>{' '}
            <span className="title-accent">SERVICIOS</span>
          </h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Ofrecemos servicios especializados para garantizar el mejor rendimiento de tu tecnología
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_INFO.map((service) => (
            <div 
              key={service.id} 
              className={`service-card ${service.id === 'mantenimiento' ? 'highlighted' : ''}`}
            >
              <div className="service-icon">
                <span>{service.icon}</span>
              </div>
              
              <h3 className="service-title">{service.title}</h3>
              
              <p className="service-description">
                {service.description}
              </p>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index} className="service-feature">
                    <span className="feature-dot"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a href="#contacto" className="service-action">
                {service.actionText} <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>

        {/* Estadísticas */}
        <div className="stats-container">
          <div className="stats-row">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .nosotros {
          padding: var(--spacing-2xl) 0;
          background: var(--gradient-navy-to-medium);
          position: relative;
          overflow: hidden;
        }
        
        .nosotros::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at left bottom, rgba(41, 233, 255, 0.1), transparent 70%);
          pointer-events: none;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-2xl);
        }

        .section-title {
          font-size: var(--font-size-4xl);
          margin-bottom: var(--spacing-md);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .title-white {
          color: var(--white);
        }

        .title-accent {
          color: var(--mostaza);
        }

        .title-underline {
          width: 100px;
          height: 4px;
          background-color: var(--mostaza);
          margin: 0 auto var(--spacing-lg);
        }

        .section-subtitle {
          font-size: var(--font-size-lg);
          color: var(--light-blue);
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.5;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl);
          position: relative;
          z-index: 2;
          overflow-x: auto;
        }

        .service-card {
          background: var(--navy-blue);
          padding: var(--spacing-xl);
          border-radius: 8px;
          text-align: left;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          transition: all var(--transition-normal);
          border: 1px solid rgba(0, 225, 255, 0.1);
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .service-card.highlighted {
          border: 1px solid var(--mostaza);
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 225, 255, 0.2);
          border-color: var(--mostaza);
        }

        .service-icon {
          width: 70px;
          height: 70px;
          background-color: var(--mostaza);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-md);
        }

        .service-icon span {
          font-size: 2rem;
        }

        .service-title {
          font-size: var(--font-size-xl);
          color: var(--white);
          margin-bottom: var(--spacing-md);
          font-family: 'Orbitron', sans-serif;
          font-weight: 600;
        }

        .service-description {
          color: var(--light-blue);
          margin-bottom: var(--spacing-md);
          line-height: 1.6;
        }

        .service-features {
          list-style: none;
          padding: 0;
          margin: 0 0 var(--spacing-lg);
          flex-grow: 1;
        }

        .service-feature {
          margin-bottom: var(--spacing-sm);
          display: flex;
          align-items: center;
          color: var(--white);
        }

        .feature-dot {
          width: 8px;
          height: 8px;
          background-color: var(--mostaza);
          border-radius: 50%;
          margin-right: var(--spacing-xs);
          display: inline-block;
        }

        .service-action {
          color: var(--mostaza);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          font-weight: 600;
          transition: all var(--transition-normal);
          margin-top: auto;
          font-family: 'Orbitron', sans-serif;
          font-size: var(--font-size-sm);
        }

        .service-action:hover {
          color: var(--white);
          transform: translateX(5px);
        }

        .arrow {
          margin-left: var(--spacing-xs);
          transition: transform var(--transition-normal);
        }

        .service-action:hover .arrow {
          transform: translateX(3px);
        }

        .stats-container {
          max-width: 1000px;
          margin: var(--spacing-xl) auto 0;
          position: relative;
          z-index: 2;
        }

        .stats-row {
          display: flex;
          justify-content: center;
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-lg);
        }

        .stat-card {
          text-align: center;
          padding: var(--spacing-lg) var(--spacing-xl);
          background: rgba(16, 33, 65, 0.9);
          border-radius: 8px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          width: 100%;
          max-width: 400px;
          transition: all var(--transition-normal);
          border: 1px solid rgba(0, 225, 255, 0.1);
          backdrop-filter: blur(10px);
        }
        
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 225, 255, 0.2);
          border-color: var(--mostaza);
        }

        .stat-number {
          font-size: var(--font-size-4xl);
          font-weight: 700;
          color: var(--mostaza);
          margin-bottom: var(--spacing-xs);
          font-family: 'Orbitron', sans-serif;
        }

        .stat-label {
          font-size: var(--font-size-base);
          color: var(--white);
          font-weight: 500;
          margin-top: var(--spacing-xs);
        }

        @media (max-width: 1200px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
            padding-bottom: var(--spacing-md);
          }
          
          .service-card {
            min-width: 250px;
          }
        }
        
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          
          .stats-row {
            flex-direction: column;
            align-items: center;
          }
          
          .stat-card {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}