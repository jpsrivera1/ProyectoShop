'use client';

import { useCart } from '@/hooks/useCart';
import { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import ProductModal from '@/components/ui/ProductModal';
import { SAMPLE_PRODUCTS } from '@/services/api';

export default function TiendaPage() {
  const { products, loading, error, addToCart, fetchProducts } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCategoryListOpen, setIsCategoryListOpen] = useState(true);
  
  // Lista completa de categorías definidas en el sistema
  const categories = [
    { id: 'todos', name: 'Todas las categorías', icon: <i className="fas fa-list"></i> },
    { id: 'laptops', name: 'Laptops', icon: <i className="fas fa-laptop"></i> },
    { id: 'componentes', name: 'Componentes', icon: <i className="fas fa-microchip"></i> },
    { id: 'accesorios', name: 'Accesorios', icon: <i className="fas fa-headphones"></i> },
    { id: 'almacenamiento', name: 'Almacenamiento', icon: <i className="fas fa-hdd"></i> }
  ];
  
  // Controlar el hover para el menú de categorías
  const handleCategoryMouseEnter = () => {
    setIsCategoryListOpen(true);
  };
  
  const handleCategoryMouseLeave = () => {
    setIsCategoryListOpen(false);
  };
  
  // Obtener todos los productos al cargar - Sin múltiples llamadas a API
  useEffect(() => {
    console.log('Obteniendo productos al cargar la página de tienda');
    
    // Establecer datos de muestra inmediatamente para una carga rápida
    if (SAMPLE_PRODUCTS && SAMPLE_PRODUCTS.length > 0) {
      setFilteredProducts(SAMPLE_PRODUCTS);
    }
    
    // Obtener los productos de manera sencilla - solo datos locales, sin API
    fetchProducts().then(() => {
      if (products && products.length > 0) {
        setFilteredProducts(products);
      }
    });
  }, []);
  
  // Filtrar productos por categoría y término de búsqueda
  useEffect(() => {
    // Asegurarnos de que products exista y tenga elementos
    let productsToFilter = products && products.length > 0 ? products : SAMPLE_PRODUCTS;
    
    // Si aún no hay productos, no continuamos
    if (!productsToFilter || productsToFilter.length === 0) {
      return;
    }
    
    let filtered = [...productsToFilter];
    
    // Filtrar por categoría
    if (selectedCategory !== 'todos') {
      filtered = filtered.filter(product => 
        (product.categoria === selectedCategory || product.category === selectedCategory)
      );
    }
    
    // Filtrar por término de búsqueda
    if (searchTerm.trim() !== '') {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(product => {
        const nombre = (product.nombre || product.name || '').toLowerCase();
        const descripcion = (product.descripcion || product.description || '').toLowerCase();
        return nombre.includes(searchLower) || descripcion.includes(searchLower);
      });
    }
    
    setFilteredProducts(filtered);
  }, [selectedCategory, products, searchTerm]);
  
  // Manejar cambio de categoría
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };
  
  // Manejar búsqueda
  const handleSearch = (e) => {
    e.preventDefault();
    // La búsqueda ya se maneja en useEffect, solo necesitamos evitar que se recargue la página
  };
  
  // Contenido de la página de tienda
  const tiendaContent = (
    <div className="tienda-page">
      <div className="tienda-header">
        <h1 className="tienda-title">Nuestra Tienda</h1>
        <p className="tienda-description">
          Explora nuestra amplia selección de componentes y dispositivos tecnológicos
        </p>
      </div>
      
      {/* Barra superior de búsqueda y filtros */}
      <div id="categorias" className="search-filters-bar">
        <div className="search-filters-container">
          {/* Selector de categorías */}
          <div className="category-selector">
            <div 
              className="category-dropdown-trigger"
              onMouseEnter={handleCategoryMouseEnter}
              onMouseLeave={handleCategoryMouseLeave}
            >
              <span className="category-label">Categoría</span>
              <div className="category-button">
                <i className="fas fa-list"></i> Categorías
                <i className="fas fa-chevron-down"></i>
              </div>
              
              {isCategoryListOpen && (
                <div className="categories-dropdown">
                  <ul className="categories-list">
                    <li 
                      key="todos"
                      className={`category-item ${selectedCategory === 'todos' ? 'active' : ''}`}
                      onClick={() => handleCategoryChange('todos')}
                    >
                      <span className="category-icon"><i className="fas fa-list"></i></span>
                      <span className="category-name">Todas las categorías</span>
                    </li>
                    {categories.filter(cat => cat.id !== 'todos').map(category => (
                      <li 
                        key={category.id}
                        className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category.id)}
                      >
                        <span className="category-icon">{category.icon}</span>
                        <span className="category-name">{category.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          {/* Barra de búsqueda global */}
          <div className="global-search-container">
            <form onSubmit={handleSearch} className="global-search-form">
              <input 
                type="text" 
                placeholder="Buscar en toda la tienda..." 
                className="global-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="search-button">
                <span className="search-icon"><i className="fas fa-search"></i></span>
              </button>
            </form>
          </div>
          
          {/* Contador de productos */}
          <div className="product-count">
            Mostrando {filteredProducts.length} productos
          </div>
        </div>
      </div>
      
      <div className="tienda-layout">        
        {/* Contenido principal */}
        <div className="tienda-main-content">
      
          {loading && (!filteredProducts || filteredProducts.length === 0) && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Cargando productos...</p>
            </div>
          )}
          
          {!loading && filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No hay productos disponibles en esta categoría.</p>
            </div>
          )}
          
          {filteredProducts.length > 0 && (
            <>
              <div className="products-grid">
                {filteredProducts.map((product) => {
                  // Normalizar nombres de propiedades para manejar tanto datos de API como locales
                  const nombre = product.nombre || product.name;
                  const precio = product.precio || product.price;
                  const descripcion = product.descripcion || product.description;
                  const stock = product.stock || 'Disponible';
                  const categoria = product.categoria || product.category;
                  
                  // Determinar el ícono basado en la categoría
                  let icon = <i className="fas fa-mobile-alt"></i>; // Ícono predeterminado
                  if (categoria === 'laptops') icon = <i className="fas fa-laptop"></i>;
                  else if (categoria === 'componentes') icon = <i className="fas fa-microchip"></i>;
                  else if (categoria === 'accesorios') icon = <i className="fas fa-headphones"></i>;
                  else if (categoria === 'almacenamiento') icon = <i className="fas fa-hdd"></i>;
                  
                  // Función mejorada para obtener la imagen del producto
                  const getProductImage = () => {
                    // Primera opción: usar la URL directa si existe
                    if (product.imagen_url) {
                      return product.imagen_url;
                    }
                    
                    // Segunda opción: intentar con el nombre del producto en la carpeta imgref
                    if (nombre) {
                      const formattedName = nombre.replace(/ /g, '_');
                      return `/imgref/${formattedName}.jpg`;
                    }
                    
                    return null;
                  };
                  
                  return (
                    <div key={product.id} className="product-card">
                      <div 
                        className="product-image clickable"
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsModalOpen(true);
                        }}
                      >
                        {getProductImage() ? (
                          <img 
                            src={getProductImage()} 
                            alt={nombre} 
                            loading="lazy"
                            className="product-img"
                            onError={(e) => {
                              console.log('Error cargando imagen:', getProductImage());
                              // Si falla, mostrar el placeholder
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className="image-placeholder" style={{display: getProductImage() ? 'none' : 'flex'}}>
                          {icon}
                        </div>
                        <div className="view-details-overlay">
                          <span className="view-details-text">Ver detalles</span>
                        </div>
                      </div>
                      <div className="product-info">
                        <h3 
                          className="product-name clickable" 
                          onClick={() => {
                            setSelectedProduct(product);
                            setIsModalOpen(true);
                          }}
                        >
                          {nombre}
                        </h3>
                        <div className="product-price">
                          Q {typeof precio === 'number' ? precio.toFixed(2) : precio}
                        </div>
                        <div className={`product-stock ${typeof stock === 'number' && stock < 10 ? 'low-stock' : ''}`}>
                          En stock ({stock})
                        </div>
                        <p className="product-description">{descripcion}</p>
                        <div className="product-actions">
                          <button 
                            className="btn-add-cart" 
                            onClick={() => addToCart(product)}
                            disabled={loading || (typeof stock === 'number' && stock === 0)}
                          >
                            <span className="icon"><i className="fas fa-shopping-cart"></i></span> {typeof stock === 'number' && stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                          </button>
                          <button 
                            className="btn-view-details" 
                            onClick={() => {
                              setSelectedProduct(product);
                              setIsModalOpen(true);
                            }}
                          >
                            Ver detalles
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              

            </>
          )}
        </div>
      </div>
      
      {/* Modal para vista detallada del producto */}
      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      
      <style jsx>{`
        .tienda-page {
          padding: var(--spacing-2xl) 0;
          min-height: calc(100vh - 200px); /* Ajustado para considerar header y footer */
          background: var(--gradient-navy-to-medium);
        }
        
        .tienda-header {
          text-align: center;
          margin-bottom: var(--spacing-2xl);
          padding-top: 120px; /* Aumentado para evitar que el header tape contenido */
        }
        
        .tienda-title {
          font-size: var(--font-size-4xl);
          color: var(--white);
          margin-bottom: var(--spacing-sm);
          font-family: 'Orbitron', sans-serif;
          letter-spacing: 1px;
          position: relative;
          display: inline-block;
        }
        
        .tienda-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: var(--mostaza);
        }
        
        .tienda-description {
          font-size: var(--font-size-lg);
          color: var(--light-blue);
          max-width: 700px;
          margin: var(--spacing-md) auto 0;
        }
        
        /* Barra de búsqueda y filtros */
        .search-filters-bar {
          background-color: var(--navy-blue);
          border-radius: 12px;
          margin: 0 auto var(--spacing-xl);
          padding: var(--spacing-md);
          max-width: 1400px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(0, 225, 255, 0.1);
          position: sticky;
          top: 100px;
          z-index: 100;
        }
        
        .search-filters-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--spacing-md);
        }
        
        /* Selector de categorías */
        .category-selector {
          position: relative;
          min-width: 160px;
          transition: all 0.3s ease;
        }
        
        /* Efecto de destacado cuando se navega a las categorías */
        .category-selector.highlight-section {
          animation: pulse-highlight 2s ease;
        }
        
        @keyframes pulse-highlight {
          0%, 100% { box-shadow: 0 0 0 0 rgba(230, 168, 23, 0); }
          50% { box-shadow: 0 0 15px 5px rgba(230, 168, 23, 0.6); }
        }
        
        .category-dropdown-trigger {
          position: relative;
        }
        
        .category-label {
          display: block;
          color: var(--gray-light);
          font-size: var(--font-size-xs);
          margin-bottom: var(--spacing-xs);
        }
        
        .category-button {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          background-color: rgba(16, 33, 65, 0.8);
          border: 1px solid rgba(0, 225, 255, 0.2);
          border-radius: 6px;
          color: var(--white);
          padding: var(--spacing-sm) var(--spacing-md);
          cursor: pointer;
          transition: all var(--transition-normal);
        }
        
        .category-button:hover {
          border-color: var(--mostaza);
          background-color: rgba(16, 33, 65, 0.9);
        }
        
        .category-button .fa-chevron-down {
          margin-left: auto;
          font-size: 0.8rem;
          color: var(--mostaza);
        }
        
        /* Menú desplegable de categorías */
        .categories-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          width: 220px;
          background-color: var(--navy-blue);
          border-radius: 8px;
          border: 1px solid rgba(0, 225, 255, 0.2);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
          padding: var(--spacing-sm);
          margin-top: var(--spacing-sm);
          z-index: 101;
          animation: fadeIn 0.2s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .categories-list {
          list-style: none;
          padding: 0;
          margin: 0;
          max-height: 300px;
          overflow-y: auto;
        }
        
        .category-item {
          padding: var(--spacing-sm);
          border-radius: 6px;
          margin-bottom: var(--spacing-xs);
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          color: var(--white);
        }
        
        .category-item:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
        
        .category-item.active {
          background-color: var(--mostaza);
          color: var(--navy-blue);
        }
        
        .category-icon {
          margin-right: var(--spacing-sm);
          font-size: 1.2rem;
          width: 20px;
          text-align: center;
        }
        
        .category-name {
          font-size: var(--font-size-sm);
        }
        
        /* Barra de búsqueda global */
        .global-search-container {
          flex: 1;
          max-width: 700px;
        }
        
        .global-search-form {
          display: flex;
          position: relative;
          width: 100%;
        }
        
        .global-search-input {
          width: 100%;
          padding: var(--spacing-sm) var(--spacing-md);
          padding-right: 45px;
          border-radius: 6px;
          border: 1px solid rgba(0, 225, 255, 0.2);
          background-color: rgba(16, 33, 65, 0.8);
          color: var(--white);
          font-size: var(--font-size-base);
          transition: all var(--transition-normal);
        }
        
        .global-search-input:focus {
          outline: none;
          border-color: var(--neon-blue);
          box-shadow: 0 0 10px rgba(0, 225, 255, 0.3);
        }
        
        .global-search-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
        
        .search-button {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--neon-blue);
          font-size: var(--font-size-base);
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
        }
        
        .search-button:hover {
          color: var(--mostaza);
        }
        
        /* Contador de productos */
        .product-count {
          color: var(--neon-blue);
          font-size: var(--font-size-sm);
          font-weight: 500;
          white-space: nowrap;
        }
        
        /* Nuevo layout principal */
        .tienda-layout {
          display: flex;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 var(--spacing-md);
          gap: var(--spacing-xl);
        }
        
        /* Estilos para el contenido principal */
        .tienda-main-content {
          flex: 1;
        }
        
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          color: var(--white);
        }
        
        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid rgba(255, 255, 255, 0.1);
          border-left-color: var(--mostaza);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: var(--spacing-sm);
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .error-container {
          text-align: center;
          padding: var(--spacing-xl);
          color: #ff6b6b;
          background-color: rgba(255, 107, 107, 0.1);
          border-radius: 8px;
          max-width: 600px;
          margin: 0 auto;
          border: 1px solid rgba(255, 107, 107, 0.3);
        }
        
        .error-message {
          margin-bottom: var(--spacing-md);
          font-size: var(--font-size-lg);
          font-weight: 600;
        }
        
        .error-help {
          color: var(--gray-light);
          margin-bottom: var(--spacing-md);
        }
        
        .error-actions {
          display: flex;
          justify-content: center;
          gap: var(--spacing-md);
        }
        
        .retry-button, .sample-data-button {
          background-color: var(--mostaza);
          color: var(--navy-blue);
          border: none;
          padding: var(--spacing-xs) var(--spacing-md);
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
        }
        
        .sample-data-button {
          background-color: transparent;
          color: var(--white);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .retry-button:hover {
          background-color: #d99611;
          transform: translateY(-2px);
        }
        
        .sample-data-button:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
        }
        
        .no-products {
          text-align: center;
          padding: var(--spacing-xl);
          color: var(--white);
        }
        
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: var(--spacing-md);
        }
        
        .product-card {
          background: var(--navy-blue);
          border-radius: 12px;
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
          cursor: pointer;
        }
        
        .product-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
          max-height: 150px;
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
          transition: transform 0.3s ease;
        }
        
        .product-image:hover .image-placeholder {
          transform: scale(1.05);
        }
        
        .view-details-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        
        .product-image:hover .view-details-overlay {
          opacity: 1;
        }
        
        .view-details-text {
          color: var(--white);
          background-color: var(--mostaza);
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: 600;
          text-transform: uppercase;
          font-size: var(--font-size-sm);
          letter-spacing: 0.5px;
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
          transition: color 0.2s ease;
        }
        
        .product-name.clickable {
          cursor: pointer;
        }
        
        .product-name.clickable:hover {
          color: var(--mostaza);
          text-decoration: underline;
        }
        
        .product-price {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--mostaza);
          margin-bottom: var(--spacing-xs);
        }
        
        .product-stock {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: var(--spacing-xs);
          padding: 2px 8px;
          border-radius: 12px;
          display: inline-block;
          background-color: rgba(0, 225, 255, 0.1);
          border: 1px solid rgba(0, 225, 255, 0.2);
        }
        
        .product-stock.low-stock {
          color: #ff6347;
          background-color: rgba(255, 99, 71, 0.1);
          border-color: rgba(255, 99, 71, 0.3);
        }
        
        .product-description {
          font-size: var(--font-size-sm);
          color: var(--gray-medium);
          margin-bottom: var(--spacing-md);
          flex-grow: 1;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
          overflow: hidden;
        }
        
        .product-actions {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }
        
        .btn-add-cart {
          width: 100%;
          background-color: var(--mostaza);
          color: var(--navy-blue);
          border: none;
          padding: var(--spacing-sm);
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-xs);
          transition: all var(--transition-normal);
        }
        
        .btn-add-cart:hover:not(:disabled) {
          background-color: #d99611;
          transform: translateY(-2px);
          box-shadow: 0 5px 10px rgba(230, 168, 23, 0.3);
        }
        
        .btn-add-cart:disabled {
          background-color: #8a7339;
          color: rgba(0, 0, 0, 0.5);
          cursor: not-allowed;
          opacity: 0.7;
        }
        
        .btn-view-details {
          width: 100%;
          background-color: transparent;
          color: var(--neon-blue);
          border: 1px solid rgba(0, 225, 255, 0.3);
          padding: var(--spacing-xs);
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
          font-size: var(--font-size-sm);
        }
        
        .btn-view-details:hover {
          background-color: rgba(0, 225, 255, 0.1);
          transform: translateY(-2px);
          border-color: var(--neon-blue);
        }
        
        /* Responsive */
        @media (max-width: 992px) {
          .tienda-layout {
            flex-direction: column;
          }
          
          .search-filters-container {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .category-selector,
          .global-search-container {
            width: 100%;
            max-width: none;
          }
          
          .search-filters-bar {
            position: static;
            margin-top: var(--spacing-xl);
          }
          
          .product-count {
            margin-top: var(--spacing-xs);
            align-self: flex-end;
          }
          
          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          }
        }
        
        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .categories-dropdown {
            width: 100%;
          }
        }
        


        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          
          .tienda-title {
            font-size: var(--font-size-3xl);
          }
        }
      `}</style>
    </div>
  );
  
  // Envolver el contenido con el layout que incluye Header y Footer
  return <PageLayout>{tiendaContent}</PageLayout>;
}