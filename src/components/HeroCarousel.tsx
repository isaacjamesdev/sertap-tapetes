"use client";

import { useState, useEffect, useCallback } from "react";
import AutoImage from "./AutoImage";

const carouselImages = [
  {
    baseName: "1",
    alt: "Tapete personalizado para fachada de loja - Sertap",
  },
  {
    baseName: "2",
    alt: "Grama sintética instalada - Sertap",
  },
  {
    baseName: "3",
    alt: "Wind banner personalizado - Sertap",
  },
  {
    baseName: "4",
    alt: "Tapete emborrachado Rubber Cap - Sertap",
  },
  {
    baseName: "5",
    alt: "Piso tátil para acessibilidade - Sertap",
  },
  {
    baseName: "6",
    alt: "Tapete para área molhada - Sertap",
  },
  {
    baseName: "7",
    alt: "Projeto personalizado - Sertap",
  },
  {
    baseName: "8",
    alt: "Instalação profissional - Sertap",
  },
  {
    baseName: "9",
    alt: "Trabalho de qualidade - Sertap",
  },
  {
    baseName: "10",
    alt: "Solução sob medida - Sertap",
  },
  {
    baseName: "11",
    alt: "Tapete personalizado para entrada - Sertap",
  },
  {
    baseName: "12",
    alt: "Grama sintética para área externa - Sertap",
  },
  {
    baseName: "13",
    alt: "Wind banner resistente - Sertap",
  },
  {
    baseName: "14",
    alt: "Tapete emborrachado antiderrapante - Sertap",
  },
  {
    baseName: "15",
    alt: "Piso tátil para acessibilidade - Sertap",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  // Touch support
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <div className="relative w-full h-full max-w-lg mx-auto">
      {/* Carousel Container */}
      <div 
        className="relative h-96 md:h-[500px] overflow-hidden rounded-2xl shadow-2xl cursor-grab active:cursor-grabbing bg-brand-gray"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-500 ease-in-out flex items-center justify-center ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-full"
            }`}
          >
            <div className="relative w-full h-full flex items-center justify-center p-4">
              <AutoImage
                baseName={image.baseName}
                alt={image.alt}
                width={800}
                height={600}
                className="max-w-full max-h-full object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
              />
            </div>
            {/* Subtle overlay for better visual appeal */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-brand-darkGray p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10 hover:shadow-xl"
          aria-label="Slide anterior"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-brand-darkGray p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10 hover:shadow-xl"
          aria-label="Próximo slide"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 hover:scale-125 ${
                index === currentSlide
                  ? "bg-brand-red scale-125 shadow-lg"
                  : "bg-white/80 hover:bg-white hover:scale-110"
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
