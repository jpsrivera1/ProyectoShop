'use client';

import { SAMPLE_PRODUCTS } from '@/services/api';
import Link from 'next/link';
import { useState } from 'react';

export default function Productos() {
  return (
    <section id="productos" className="productos">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-white">NUESTROS</span>{' '}
            <span className="title-accent">PRODUCTOS</span>
          </h2>
          <p className="section-subtitle">
            Descubre nuestra amplia gama de productos de tecnología de las mejores marcas internacionales
          </p>
        </div>

        {/* Productos destacados */}
        <div className="products-grid">
          {/* Seleccionamos 4 productos específicos para mostrar en la página de inicio */}
          {SAMPLE_PRODUCTS.slice(8, 12).map((product) => {
            // Asegurar que tenemos las propiedades correctas
            const nombre = product.nombre || product.name;
            const precio = product.precio || product.price;
            const stock = product.stock || 0;
            const categoria = product.categoria || product.category;
            
            // Función para obtener la imagen del producto
            const getProductImage = () => {
              if (product.imagen_url) {
                return product.imagen_url;
              }
              
              // Fallback por si la imagen no está disponible
              if (nombre) {
                return `/imgref/${nombre.replace(/ /g, '_')}.jpg`;
              }
              
              return null;
            };
            
            return (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {getProductImage() ? (
                    <img 
                      src={getProductImage()}
                      alt={nombre}
                      className="product-img"
                      loading="lazy"
                      onError={(e) => {
                        console.log('Error cargando imagen:', getProductImage());
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="image-placeholder" style={{display: getProductImage() ? 'none' : 'flex'}}>
                    {categoria === 'laptops' ? <i className="fas fa-laptop"></i> : 
                     categoria === 'componentes' ? <i className="fas fa-microchip"></i> : 
                     categoria === 'accesorios' ? <i className="fas fa-headphones"></i> : 
                     categoria === 'almacenamiento' ? <i className="fas fa-hdd"></i> : <i className="fas fa-mobile-alt"></i>}
                  </div>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{nombre}</h3>
                  <div className="product-price">Q {typeof precio === 'number' ? precio.toFixed(2) : precio}</div>
                  <div className="product-stock">En stock ({stock})</div>
                  <div className="product-actions">
                    <Link href={`/tienda?producto=${product.id}`} className="btn-details">
                      <span className="icon"><i className="fas fa-eye"></i></span> Ver detalles
                    </Link>
                    <button className="btn-add-cart">
                      <span className="icon"><i className="fas fa-shopping-cart"></i></span> Agregar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="view-all-container">
          <Link href="/tienda" className="view-all-button">
            <span className="icon">📋</span> VER TODOS LOS PRODUCTOS
          </Link>
          <a href="https://wa.me/50250509724" className="whatsapp-button">
            <span className="icon">💬</span> ¡CONSULTA POR WHATSAPP!
          </a>
        </div>
      </div>

      <style jsx>{`
        .productos {
          padding: var(--spacing-2xl) 0;
          background: var(--gradient-navy-to-medium); /* Fondo con degradado azul en lugar de negro */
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

        .title-accent {
          color: var(--mostaza); /* Color mostaza que ya usamos en el sitio */
          position: relative;
        }

        .title-accent::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: var(--mostaza);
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
          position: relative;
          overflow: hidden;
        }
        
        .product-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        
        .product-image:hover .product-img {
          transform: scale(1.05);
        }

        .image-placeholder {
          font-size: 5rem;
          color: var(--neon-blue);
          text-shadow: 0 0 15px rgba(0, 225, 255, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .image-placeholder i {
          font-size: 5rem;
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
          color: var(--mostaza); /* Color mostaza para los precios */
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
          text-decoration: none;
        }

        .btn-details {
          background-color: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: var(--white);
        }

        .btn-add-cart {
          background-color: var(--mostaza); /* Color mostaza para botones */
          border: none;
          color: #000;
          font-weight: 600;
        }

        .btn-details:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .btn-add-cart:hover {
          background-color: #d99611; /* Mostaza más oscuro al pasar el cursor */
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
          border-radius: 30px;
          font-size: var(--font-size-base);
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
          text-decoration: none;
          text-transform: uppercase;
          position: relative;
          overflow: hidden;
        }

        .view-all-button {
          background-color: var(--mostaza); /* Color mostaza */
          color: var(--navy-blue);
          box-shadow: 0 4px 10px rgba(230, 168, 23, 0.4);
          border: none;
        }

        .whatsapp-button {
          background-color: transparent;
          border: 2px solid var(--mostaza);
          color: var(--mostaza);
        }

        .view-all-button:hover {
          background-color: #d99611; /* Mostaza más oscuro */
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(230, 168, 23, 0.5);
        }
        
        .view-all-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: 0.5s;
          z-index: -1;
        }

        .view-all-button:hover::before {
          left: 100%;
        }

        .whatsapp-button:hover {
          background-color: rgba(230, 168, 23, 0.1);
          transform: translateY(-3px);
          box-shadow: 0 3px 10px rgba(230, 168, 23, 0.2);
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
            margin-bottom: var(--spacing-md);
          }
        }
      `}</style>
    </section>
  );
}