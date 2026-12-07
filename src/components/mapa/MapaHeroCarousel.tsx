import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MAPA_HERO_SLIDES } from '../../data/mapaData';

interface MapaHeroCarouselProps {
  onScrollToSection: (sectionId: string) => void;
}

export const MapaHeroCarousel: React.FC<MapaHeroCarouselProps> = ({
  onScrollToSection,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = MAPA_HERO_SLIDES;
  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      id="hero-carousel"
      className="relative w-full h-[680px] sm:h-[740px] md:h-[820px] lg:h-[880px] overflow-hidden bg-stone-900 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Destaques M.A.P.A. do Acolhimento"
    >
      {/* Background Slides with preserved fumê overlay */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlideIndex;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Photography */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-7000 ease-out transform scale-105"
              style={{
                backgroundImage: `url(${slide.bgImage})`,
              }}
            />

            {/* Exact dark & warm ambient fumê overlays preserved from Easy Byz Creator */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/70" />
            <div className="absolute inset-0 bg-amber-950/20 mix-blend-multiply" />

            {/* Slide Content Layout */}
            <div className="relative z-20 w-full h-full max-w-5xl mx-auto px-5 sm:px-12 flex flex-col items-center justify-center text-center pt-52 sm:pt-56 md:pt-64 lg:pt-72 pb-14 sm:pb-16">
              {index === 0 ? (
                <h1 className="font-script text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] leading-[1.22] tracking-wide mt-4 sm:mt-6 mb-3 sm:mb-5 px-2 whitespace-pre-line text-balance">
                  {slide.scriptHeading}
                </h1>
              ) : (
                <h2 className="font-script text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] leading-[1.22] tracking-wide mt-4 sm:mt-6 mb-3 sm:mb-5 px-2 whitespace-pre-line text-balance">
                  {slide.scriptHeading}
                </h2>
              )}

              <p className="max-w-3xl text-xs sm:text-base md:text-xl lg:text-[21px] font-brand font-medium text-amber-50/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-3 leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onScrollToSection(slide.targetSection)}
                  className="px-7 sm:px-9 py-3 sm:py-3.5 rounded-full bg-[#F9DC3F] hover:bg-[#ebd030] text-[#2c1810] font-brand font-black text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left Chevron Button */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-1.5 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-3 text-white/80 hover:text-white hover:bg-black/30 rounded-full transition-colors backdrop-blur-xs cursor-pointer"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-6 h-6 sm:w-10 sm:h-10" />
      </button>

      {/* Right Chevron Button */}
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-1.5 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-3 text-white/80 hover:text-white hover:bg-black/30 rounded-full transition-colors backdrop-blur-xs cursor-pointer"
        aria-label="Próximo slide"
      >
        <ChevronRight className="w-6 h-6 sm:w-10 sm:h-10" />
      </button>

      {/* Dots Indicator */}
      <div
        className="absolute bottom-4 sm:bottom-auto sm:top-1/2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 -translate-y-0 sm:-translate-y-1/2 z-30 flex flex-row sm:flex-col items-center gap-2 sm:gap-2.5"
        role="tablist"
        aria-label="Controle de slides"
      >
        {slides.map((slide, dotIdx) => {
          const isActive = currentSlideIndex === dotIdx;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlideIndex(dotIdx)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 cursor-pointer border ${
                isActive
                  ? 'bg-[#F9DC3F] border-[#F9DC3F] scale-125 shadow-[0_0_8px_rgba(249,220,63,0.8)]'
                  : 'bg-transparent border-[#F9DC3F]/70 hover:border-[#F9DC3F] hover:bg-[#F9DC3F]/40'
              }`}
              title={`Ir para destaque ${dotIdx + 1}`}
              aria-label={`Slide ${dotIdx + 1}`}
              aria-selected={isActive}
            />
          );
        })}
      </div>
    </section>
  );
};
