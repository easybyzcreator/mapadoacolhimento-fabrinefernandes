import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { MAPA_CONTACT, MAPA_MEDIA, buildFabrineWhatsAppUrl } from '../../data/mapaData';

interface MapaHeaderNavProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero-carousel', label: 'Início' },
  { id: 'o-que-e', label: 'O que é' },
  { id: 'na-pratica', label: 'Na Prática' },
  { id: 'videos', label: 'Vídeos' },
  { id: 'planos', label: 'Versões & Planos' },
  { id: 'sobre-fabrine', label: 'Quem Criou' },
  { id: 'contato', label: 'Adquirir' },
];

export const MapaHeaderNav: React.FC<MapaHeaderNavProps> = ({
  activeSection,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  const whatsappHref = buildFabrineWhatsAppUrl(
    'Olá Fabrine! Estava na página do M.A.P.A. do Acolhimento® e gostaria de saber mais para adquirir o sistema.'
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur-md shadow-lg py-2'
          : 'bg-gradient-to-b from-black/80 via-black/45 to-transparent pt-3 pb-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center relative">
        {/* Top bar row: Direct WhatsApp CTA on the right (matching Easy Byz header structure) */}
        <div className="w-full flex items-center justify-end gap-2.5 pointer-events-auto">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F9DC3F] hover:bg-[#ebd030] text-[#2c1810] font-brand font-extrabold text-[11px] sm:text-xs shadow-md transition select-none cursor-pointer tracking-wider whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#2c1810] shrink-0" />
            <span>Falar com Fabrine</span>
          </a>
        </div>

        {/* Center: M.A.P.A. do Acolhimento Brand Logo (+30% larger & lower on mobile only) */}
        <div className={`${scrolled ? 'my-1 mb-2' : 'mt-9 sm:mt-1 mb-2'} lg:mb-3`}>
          <button
            type="button"
            onClick={() => handleLinkClick('hero-carousel')}
            className={`inline-flex items-center justify-center cursor-pointer select-none group transition-all duration-300 hover:scale-105 active:scale-95 ${
              scrolled
                ? 'h-[94px] sm:h-[84px] md:h-[96px]'
                : 'h-[128px] sm:h-[114px] md:h-[140px]'
            }`}
            aria-label="M.A.P.A. do Acolhimento® - Voltar ao topo"
          >
            {!logoError ? (
              <img
                src={MAPA_MEDIA.logoMapa}
                alt={MAPA_CONTACT.brandName}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-auto max-h-full object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
              />
            ) : (
              <span className="font-script text-2xl sm:text-3xl text-white drop-shadow-md whitespace-nowrap">
                {MAPA_CONTACT.brandName}
              </span>
            )}
          </button>
        </div>

        {/* Desktop Single-Page Anchor Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 mt-2 lg:mt-3 pb-1 max-w-full"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`font-brand font-black text-[11px] xl:text-[13px] tracking-wider uppercase transition-all duration-200 cursor-pointer relative py-1 drop-shadow-md whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F9DC3F]'
                    : 'text-white hover:text-[#F9DC3F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F9DC3F] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="lg:hidden absolute top-2.5 left-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-black/40 text-white hover:bg-black/60 transition cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950/95 border-b border-stone-800 px-6 py-5 backdrop-blur-lg">
          <div className="flex flex-col space-y-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left font-brand font-black text-sm tracking-wider uppercase py-2 transition border-b border-white/5 cursor-pointer ${
                    isActive ? 'text-[#F9DC3F]' : 'text-white hover:text-[#F9DC3F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
