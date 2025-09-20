'use client';
import { useState, useEffect, useCallback } from 'react';

/**
 * Hook personalizado para manejar la lógica del slider
 * @param {Array} slides - Array de objetos slide
 * @param {number} interval - Intervalo de cambio en milisegundos (default: 5000)
 * @returns {Object} - Estado y funciones para controlar el slider
 */
export function useSlider(slides = [], interval = 5000) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  
  // Total de slides
  const totalSlides = slides.length;

  // Función para ir al siguiente slide
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  // Función para ir al slide anterior
  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Función para ir a un slide específico
  const goToSlide = useCallback((index) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlide(index);
    }
  }, [totalSlides]);

  // Pausar/reanudar autoplay
  const toggleAutoplay = useCallback(() => {
    setIsAutoplay((prev) => !prev);
  }, []);

  // Pausar temporalmente el autoplay (por ejemplo, al interactuar con controles)
  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    
    // Reanudar después de un tiempo
    setTimeout(() => {
      setIsPaused(false);
    }, interval * 2); // Pausamos por el doble del intervalo normal
  }, [interval]);

  // Efecto para el cambio automático de slides
  useEffect(() => {
    if (!isAutoplay || isPaused || totalSlides <= 1) return;
    
    const autoplayInterval = setInterval(() => {
      nextSlide();
    }, interval);
    
    return () => clearInterval(autoplayInterval);
  }, [isAutoplay, isPaused, nextSlide, interval, totalSlides]);

  return {
    currentSlide,
    isAutoplay,
    nextSlide,
    prevSlide,
    goToSlide,
    toggleAutoplay,
    pauseTemporarily
  };
}