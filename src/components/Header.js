'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NAVIGATION, COMPANY_INFO } from '@/utils/constants';
import { useCart } from '@/hooks/useCart';
import CartModal from '@/components/ui/CartModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getItemsCount, openCart } = useCart();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (href) => {
    // Si el href comienza con /, es una ruta externa y no necesitamos hacer scrollIntoView
    if (href.startsWith('/')) {
      // Manejar con navegación de Next.js
      closeMenu();
      return;
    }
    
    // Verificar si estamos en la página de tienda
    const isStorePage = window.location.pathname.includes('/tienda');
    if (isStorePage) {
      // Si se trata de una navegación a categorías en la página de tienda
      if (href === '#categorias' || href === '#productos') {
        // Buscar el selector de categorías y hacer scroll suave
        const categoriesElement = document.querySelector('.category-selector');
        if (categoriesElement) {
          // Mostrar las categorías si no están visibles
          const isCategoryListOpen = document.querySelector('.categories-dropdown');
          if (!isCategoryListOpen) {
            document.querySelector('.category-dropdown-trigger')?.dispatchEvent(
              new MouseEvent('mouseenter', { bubbles: true })
            );
          }
          // Hacer scroll suave hasta el elemento
          categoriesElement.scrollIntoView({ behavior: 'smooth' });
          // Añadir una clase para destacar temporalmente la sección
          categoriesElement.classList.add('highlight-section');
          setTimeout(() => categoriesElement.classList.remove('highlight-section'), 2000);
          closeMenu();
          return;
        }
      }
      
      // Si no es una categoría o no se encuentra, redirigir a la página principal con el hash
      window.location.href = '/' + href;
      return;
    }
    
    // Si estamos en la página principal, hacer scroll
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      closeMenu();
    }
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-container">
          {/* Logo */}
          <div className="logo-container">
            <Image
              src="/logo/NeoTech.png"
              alt={COMPANY_INFO.name}
              width={180}
              height={90}
              className="logo-image"
              priority
              quality={100}
            />
          </div>

          {/* Navegación Desktop */}
          <ul className="nav-menu">
            {NAVIGATION.map((item) => {
              // Verificar si estamos en la página de tienda y si este es el ítem de tienda
              const isCurrentPage = item.href === '/tienda' && 
                                   typeof window !== 'undefined' && 
                                   window.location.pathname.includes('/tienda');
              
              return (
                <li key={item.id} className="nav-item">
                  {item.href.startsWith('/') ? (
                    <button
                      onClick={() => window.location.href = item.href}
                      className="nav-link"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="nav-link"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Carrito de compras */}
          <div className="cart-container">
            <button className="cart-button" onClick={openCart}>
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{getItemsCount()}</span>
            </button>
          </div>
          
          {/* Modal del carrito */}
          <CartModal />

          {/* Menú hamburguesa para móvil */}
          <button 
            className="mobile-menu-button"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
        </div>

        {/* Menú móvil */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="mobile-nav-menu">
            {NAVIGATION.map((item) => {
              // Verificar si estamos en la página de tienda y si este es el ítem de tienda
              const isCurrentPage = item.href === '/tienda' && 
                                   typeof window !== 'undefined' && 
                                   window.location.pathname.includes('/tienda');
              
              return (
                <li key={item.id} className="mobile-nav-item">
                  {item.href.startsWith('/') ? (
                    <button
                      onClick={() => {
                        window.location.href = item.href;
                        closeMenu();
                      }}
                      className="mobile-nav-link"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="mobile-nav-link"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              );
            })}
            <li className="mobile-nav-item">
              <button 
                className="mobile-nav-link cart-mobile"
                onClick={() => {
                  openCart();
                  closeMenu();
                }}
              >
                <span className="cart-icon-mobile">🛒 Ver carrito</span>
                <span className="cart-count-mobile">{getItemsCount()}</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: var(--gradient-navy-to-medium);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0, 225, 255, 0.15);
          z-index: 1000;
          transition: all var(--transition-normal);
        }

        .nav {
          width: 100%;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 var(--spacing-md);
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 100px; /* Aumentamos la altura del header */
        }

        .logo-container {
          display: flex;
          align-items: center;
          margin-right: var(--spacing-lg);
        }

        .logo-image {
          height: auto;
          width: auto;
          max-height: 75px; /* Aumentamos el tamaño del logo */
          object-fit: contain;
          transition: transform var(--transition-normal);
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.5));
        }

        .logo-image:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 0 12px rgba(0, 225, 255, 0.7));
        }

        .nav-menu {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: var(--spacing-lg);
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          background: none;
          border: none;
          color: var(--white);
          font-weight: 600; /* Más negrita */
          font-size: var(--font-size-lg); /* Más grande */
          cursor: pointer;
          padding: var(--spacing-sm) var(--spacing-md); /* Más padding */
          border-radius: 6px;
          transition: all var(--transition-normal);
          position: relative;
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 0.8px; /* Más espaciado entre letras */
          text-shadow: 0 0 2px rgba(255, 255, 255, 0.3); /* Sombra sutil por defecto */
        }

        .nav-link:hover {
          color: var(--mostaza); /* Cambiamos al color mostaza en hover */
          background-color: rgba(0, 225, 255, 0.15);
          text-shadow: 0 0 8px rgba(0, 225, 255, 0.7);
          transform: translateY(-2px); /* Efecto de elevación sutil */
        }

        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 3px; /* Más gruesa */
          bottom: -3px;
          left: 50%;
          background-color: var(--mostaza); /* Cambiamos al color mostaza */
          transition: all var(--transition-normal);
          box-shadow: 0 0 10px var(--neon-blue);
        }

        .nav-link:hover::after {
          width: 100%;
          left: 0;
        }

        /* Estilos para el carrito de compras */
        .cart-container {
          margin-left: var(--spacing-md);
          position: relative;
          display: flex;
          align-items: center;
        }

        .cart-button {
          background: none;
          border: none;
          position: relative;
          cursor: pointer;
          padding: var(--spacing-xs) var(--spacing-sm);
          border-radius: 50%;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-button:hover {
          background-color: rgba(0, 225, 255, 0.15);
          transform: scale(1.1);
        }

        .cart-icon {
          font-size: 1.8rem;
          color: var(--white);
          text-shadow: 0 0 5px rgba(0, 225, 255, 0.7);
        }

        .cart-count {
          position: absolute;
          top: -5px;
          right: -5px;
          background-color: var(--mostaza);
          color: var(--navy-blue);
          font-size: 0.75rem;
          font-weight: 700;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
        }

        /* Eliminado botón de contacto */

        .mobile-menu-button {
          display: none;
          flex-direction: column;
          justify-content: space-around;
          width: 30px;
          height: 25px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        .hamburger-line {
          width: 100%;
          height: 3px;
          background-color: var(--white);
          transition: all var(--transition-normal);
          border-radius: 2px;
          box-shadow: 0 0 5px rgba(0, 225, 255, 0.5);
        }

        .hamburger-line.active {
          background-color: var(--neon-blue);
        }

        .hamburger-line.active:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger-line.active:nth-child(2) {
          opacity: 0;
        }

        .hamburger-line.active:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -6px);
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background-color: rgba(10, 25, 47, 0.95);
          box-shadow: 0 5px 15px rgba(0, 225, 255, 0.2);
          transform: translateY(-100%);
          opacity: 0;
          visibility: hidden;
          transition: all var(--transition-normal);
        }

        .mobile-menu.active {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav-menu {
          list-style: none;
          margin: 0;
          padding: var(--spacing-sm);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .mobile-nav-item {
          width: 100%;
        }

        .mobile-nav-link {
          display: block;
          width: 100%;
          background: none;
          border: none;
          color: var(--white);
          font-weight: 500;
          font-size: var(--font-size-lg);
          cursor: pointer;
          padding: var(--spacing-md);
          text-align: left;
          border-radius: 8px;
          transition: all var(--transition-normal);
          font-family: 'Orbitron', sans-serif;
          border-left: 2px solid transparent;
        }

        .mobile-nav-link:hover {
          background-color: rgba(0, 225, 255, 0.1);
          color: var(--neon-blue);
          border-left: 2px solid var(--neon-blue);
          text-shadow: 0 0 5px rgba(0, 225, 255, 0.5);
        }
        
        .mobile-nav-link.active {
          background-color: rgba(0, 225, 255, 0.15);
          color: var(--mostaza);
          border-left: 2px solid var(--mostaza);
          text-shadow: 0 0 5px rgba(255, 215, 0, 0.5);
          font-weight: 700;
        }
        
        .cart-mobile {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: rgba(0, 225, 255, 0.05) !important;
        }
        
        .cart-icon-mobile {
          display: flex;
          align-items: center;
          font-weight: 600;
        }
        
        .cart-count-mobile {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          font-size: 0.8rem;
          font-weight: 700;
          min-width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-menu {
            display: none;
          }

          .mobile-menu-button {
            display: flex;
          }

          .nav-container {
            padding: 0 var(--spacing-md);
            height: 90px; /* Un poco más pequeño en móvil, pero aún grande */
          }
          
          .cart-container {
            margin-left: auto;
            margin-right: var(--spacing-md);
          }
        }

        @media (max-width: 480px) {
          .nav-container {
            height: 80px; /* Un poco más pequeño en móviles muy pequeños */
            padding: 0 var(--spacing-sm);
          }

          .logo-image {
            max-height: 60px; /* Aún mantenemos un logo bastante grande */
          }
          
          .cart-icon {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </header>
  );
}