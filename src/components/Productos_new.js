'use client';

import { SAMPLE_PRODUCTS } from '@/utils/constants';
import Link from 'next/link';

export default function Productos() {
  return (
    <section id="productos" className="productos">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-white">NUESTROS</span>{' '}
            <span className="title-green">PRODUCTOS</span>
          </h2>
          <p className="section-subtitle">
            Descubre nuestra amplia gama de productos de tecnología de las mejores marcas internacionales
          </p>
        </div>

        {/* Productos destacados */}
        <div className="products-grid">
          {SAMPLE_PRODUCTS.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                {/* Placeholder para imágenes de productos */}
                <div className="image-placeholder">
                  {product.category === 'laptops' ? '💻' : 
                   product.category === 'componentes' ? '🔧' : 
                   product.category === 'accesorios' ? '🎧' : 
                   product.category === 'almacenamiento' ? '💾' : '📱'}
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">Q {product.price.toFixed(2)}</div>
                <div className="product-stock">En stock ({Math.floor(Math.random() * 50) + 5})</div>
                <div className="product-actions">
                  <button className="btn-details">
                    <span className="icon">👁️</span> Ver detalles
                  </button>
                  <button className="btn-add-cart">
                    <span className="icon">🛒</span> Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <Link href="/tienda" className="view-all-button">
            <span className="icon">📋</span> VER TODOS LOS PRODUCTOS
          </Link>
          <a href="https://wa.me/50278448211" className="whatsapp-button">
            <span className="icon">💬</span> ¡CONSULTA POR WHATSAPP!
          </a>
        </div>
      </div>

      <style jsx>{`
        .productos {
          padding: var(--spacing-2xl) 0;
          background-color: #000; /* Fondo negro como en la imagen */
          position: relative;
          overflow: hidden;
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
          margin-bottom: var(--spacing-md);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .title-white {
          color: var(--white);
        }

        .title-green {
          color: #22c55e; /* Color verde como en la imagen */
          position: relative;
        }

        .title-green::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: #22c55e;
        }

        .section-subtitle {
          font-size: var(--font-size-base);
          color: var(--light-blue);
          max-width: 800px;
          margin: 0 auto;
          opacity: 0.8;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-2xl);
        }

        .product-card {
          background: var(--navy-blue);
          border-radius: 8px;
          overflow: hidden;
          transition: all var(--transition-normal);
          border: 1px solid rgba(0, 225, 255, 0.05);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 225, 255, 0.15);
          border-color: rgba(0, 225, 255, 0.2);
        }

        .product-image {
          padding: var(--spacing-lg);
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(16, 33, 65, 0.8);
        }

        .image-placeholder {
          font-size: 5rem;
          color: var(--neon-blue);
          text-shadow: 0 0 15px rgba(0, 225, 255, 0.8);
        }

        .product-info {
          padding: var(--spacing-md);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-name {
          font-size: var(--font-size-base);
          color: var(--white);
          margin-bottom: var(--spacing-xs);
          font-weight: 600;
          height: 3em;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .product-price {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: #22c55e; /* Verde para los precios */
          margin-bottom: var(--spacing-xs);
        }

        .product-stock {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: var(--spacing-md);
        }

        .product-actions {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          margin-top: auto;
        }

        .btn-details, .btn-add-cart {
          padding: var(--spacing-xs) var(--spacing-sm);
          border-radius: 4px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-xs);
        }

        .btn-details {
          background-color: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: var(--white);
        }

        .btn-add-cart {
          background-color: #22c55e; /* Verde para botones */
          border: none;
          color: #000;
          font-weight: 600;
        }

        .btn-details:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .btn-add-cart:hover {
          background-color: #16a34a; /* Verde más oscuro al pasar el cursor */
        }

        .view-all-container {
          display: flex;
          justify-content: center;
          gap: var(--spacing-lg);
          flex-wrap: wrap;
        }

        .view-all-button, .whatsapp-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-md) var(--spacing-xl);
          border-radius: 4px;
          font-size: var(--font-size-base);
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
          text-decoration: none;
          text-transform: uppercase;
        }

        .view-all-button {
          background-color: #22c55e; /* Verde */
          color: #000;
        }

        .whatsapp-button {
          background-color: transparent;
          border: 2px solid #22c55e;
          color: #22c55e;
        }

        .view-all-button:hover {
          background-color: #16a34a; /* Verde más oscuro */
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(34, 197, 94, 0.3);
        }

        .whatsapp-button:hover {
          background-color: rgba(34, 197, 94, 0.1);
          transform: translateY(-3px);
        }

        .icon {
          font-size: 1.2rem;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          
          .view-all-container {
            flex-direction: column;
            align-items: center;
          }
          
          .view-all-button, .whatsapp-button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}