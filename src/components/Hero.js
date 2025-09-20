'use client';
import { useState, useEffect } from 'react';
import { HERO_SLIDES, ANIMATION_SETTINGS } from '@/utils/constants';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-rotate slider cada 5 segundos
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, ANIMATION_SETTINGS.sliderInterval);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000); // Reanudar auto-play después de 10s
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-container">
        {/* Slider de imágenes */}
        <div className="slider-wrapper">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              {/* Imagen de fondo */}
              <div 
                className="slide-background"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="slide-overlay"></div>
              </div>
              
              {/* Contenido del slide */}
              <div className="slide-content">
                <div className="slide-text">
                  <h1 className="slide-title">{slide.title}</h1>
                  <h2 className="slide-subtitle">{slide.subtitle}</h2>
                  <p className="slide-description">{slide.description}</p>
                  
                  <div className="slide-actions">
                    <a href={slide.ctaLink} className="btn-primary">
                      {slide.cta}
                    </a>
                    <a href="#contacto" className="btn-outline">
                      Contactar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controles del slider */}
        <div className="slider-controls">
          {/* Botones anterior/siguiente */}
          <button 
            className="slider-btn prev-btn"
            onClick={prevSlide}
            aria-label="Slide anterior"
          >
            &#8249;
          </button>
          
          <button 
            className="slider-btn next-btn"
            onClick={nextSlide}
            aria-label="Slide siguiente"
          >
            &#8250;
          </button>

          {/* Indicadores de puntos */}
          <div className="slider-indicators">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Ir al slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Indicador de auto-play */}
        <div className="autoplay-indicator">
          <button
            className={`autoplay-btn ${isAutoPlay ? 'playing' : 'paused'}`}
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            aria-label={isAutoPlay ? 'Pausar auto-play' : 'Reproducir auto-play'}
          >
            {isAutoPlay ? '⏸️' : '▶️'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          margin-top: 80px; /* Espacio para el header fijo */
        }

        .hero-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .slider-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity ${ANIMATION_SETTINGS.slideTransition}ms ease-in-out;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .slide.active {
          opacity: 1;
        }

        .slide-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transition: transform ${ANIMATION_SETTINGS.slideTransition}ms ease-in-out;
        }

        .slide.active .slide-background {
          transform: scale(1.05);
        }

        .slide-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            45deg,
            rgba(5, 12, 44, 0.7) 0%,
            rgba(0, 112, 243, 0.6) 50%,
            rgba(0, 194, 255, 0.4) 100%
          );
          backdrop-filter: blur(2px);
        }

        .slide-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 var(--spacing-sm);
          text-align: center;
          color: var(--white);
        }

        .slide-text {
          max-width: 800px;
          margin: 0 auto;
        }

        .slide-title {
          font-size: var(--font-size-5xl);
          font-weight: 700;
          margin-bottom: var(--spacing-sm);
          line-height: 1.2;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          animation: slideUp 1s ease-out;
        }

        .slide-subtitle {
          font-size: var(--font-size-2xl);
          font-weight: 500;
          margin-bottom: var(--spacing-md);
          color: var(--mostaza);
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          animation: slideUp 1s ease-out 0.2s both;
          font-family: 'Orbitron', sans-serif;
        }

        .slide-description {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-xl);
          line-height: 1.6;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          animation: slideUp 1s ease-out 0.4s both;
        }

        .slide-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
          animation: slideUp 1s ease-out 0.6s both;
        }

        .slider-controls {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 3;
          pointer-events: none;
        }

        .slider-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: var(--mostaza);
          border: 1px solid rgba(255, 255, 255, 0.5);
          color: var(--white);
          font-size: 2rem;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          transition: all var(--transition-normal);
          pointer-events: auto;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 10px rgba(230, 168, 23, 0.3);
        }

        .slider-btn:hover {
          background-color: rgba(247, 185, 36, 1);
          border-color: var(--white);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 6px 15px rgba(230, 168, 23, 0.5);
        }

        .prev-btn {
          left: var(--spacing-lg);
        }

        .next-btn {
          right: var(--spacing-lg);
        }

        .slider-indicators {
          position: absolute;
          bottom: var(--spacing-lg);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: var(--spacing-xs);
          pointer-events: auto;
        }

        .indicator {
          width: 30px;
          height: 4px;
          border-radius: 2px;
          border: none;
          background-color: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all var(--transition-normal);
          margin: 0 3px;
        }

        .indicator.active {
          background-color: var(--mostaza);
          box-shadow: 0 0 10px rgba(230, 168, 23, 0.7);
          width: 40px;
        }

        .indicator:hover {
          background-color: rgba(230, 168, 23, 0.5);
        }

        .autoplay-indicator {
          position: absolute;
          top: var(--spacing-lg);
          right: var(--spacing-lg);
          z-index: 4;
        }

        .autoplay-btn {
          background-color: rgba(0, 0, 0, 0.3);
          border: none;
          color: var(--white);
          padding: var(--spacing-xs);
          border-radius: 4px;
          cursor: pointer;
          transition: all var(--transition-normal);
          backdrop-filter: blur(10px);
        }

        .autoplay-btn:hover {
          background-color: rgba(0, 0, 0, 0.5);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero {
            margin-top: 70px;
          }

          .slide-title {
            font-size: var(--font-size-4xl);
          }

          .slide-subtitle {
            font-size: var(--font-size-xl);
          }

          .slide-description {
            font-size: var(--font-size-base);
          }

          .slide-actions {
            flex-direction: column;
            align-items: center;
          }

          .slider-btn {
            width: 40px;
            height: 40px;
            font-size: 1.5rem;
          }

          .prev-btn {
            left: var(--spacing-sm);
          }

          .next-btn {
            right: var(--spacing-sm);
          }
        }

        @media (max-width: 480px) {
          .slide-title {
            font-size: var(--font-size-3xl);
          }

          .slide-content {
            padding: 0 var(--spacing-xs);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}