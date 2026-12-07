/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { MapaHeaderNav } from './components/mapa/MapaHeaderNav';
import { MapaHeroCarousel } from './components/mapa/MapaHeroCarousel';
import { MapaWhatIsSection } from './components/mapa/MapaWhatIsSection';
import { MapaSignalsSection } from './components/mapa/MapaSignalsSection';
import { MapaVideosSection } from './components/mapa/MapaVideosSection';
import { MapaVersionsSection } from './components/mapa/MapaVersionsSection';
import { MapaCreatorsSection } from './components/mapa/MapaCreatorsSection';
import { MapaContactSection } from './components/mapa/MapaContactSection';
import { MapaFooter } from './components/mapa/MapaFooter';

const SECTION_IDS = [
  'hero-carousel',
  'o-que-e',
  'na-pratica',
  'videos',
  'planos',
  'sobre-fabrine',
  'contato',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero-carousel');

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero-carousel') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 140;
      const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 240;
      let current = 'hero-carousel';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-stone-900 text-stone-100 font-sans selection:bg-amber-400 selection:text-amber-950">
      {/* Fixed Header with preserved fumê gradient over hero imagery */}
      <MapaHeaderNav
        activeSection={activeSection}
        onScrollToSection={scrollToSection}
      />

      {/* Single-Page Sales Flow */}
      <main className="flex-1 w-full">
        {/* 1. Hero Carousel with fumê overlay */}
        <MapaHeroCarousel onScrollToSection={scrollToSection} />

        {/* 2. O que é o M.A.P.A. do Acolhimento + Por que é indispensável + 3 Pilares */}
        <MapaWhatIsSection onScrollToSection={scrollToSection} />

        {/* 3. Antes da crise: Na sala de aula, Iceberg, 3 Sinais e O que fazer na prática */}
        <MapaSignalsSection onScrollToSection={scrollToSection} />

        {/* 4. Vídeos: YouTube + Demonstração do Sistema (Google Drive) */}
        <MapaVideosSection onScrollToSection={scrollToSection} />

        {/* 5. Para quem é indicado (Ecossistema) + 3 Versões & Planos */}
        <MapaVersionsSection />

        {/* 6. Quem Criou: Fabrine Fernandes + Box da Pati (Easy Byz Creator) */}
        <MapaCreatorsSection />

        {/* 7. Como Adquirir & Contato direto com Fabrine */}
        <MapaContactSection />
      </main>

      {/* Footer with M.A.P.A. logo + "Desenvolvido por" white Easy Byz logo */}
      <MapaFooter onScrollToSection={scrollToSection} />
    </div>
  );
}
