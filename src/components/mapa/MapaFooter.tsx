import React, { useState } from 'react';
import { Instagram, MessageCircle, Youtube } from 'lucide-react';
import { MAPA_CONTACT, MAPA_MEDIA, buildFabrineWhatsAppUrl } from '../../data/mapaData';

interface MapaFooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export const MapaFooter: React.FC<MapaFooterProps> = ({ onScrollToSection }) => {
  const [mapaLogoError, setMapaLogoError] = useState(false);
  const [easyByzLogoError, setEasyByzLogoError] = useState(false);

  const whatsappHref = buildFabrineWhatsAppUrl(
    'Olá Fabrine! Estava vendo a página do M.A.P.A. do Acolhimento® e gostaria de mais informações.'
  );

  return (
    <footer className="w-full bg-stone-950 text-stone-300 pt-12 pb-8 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 items-center md:items-start text-center md:text-left">
          {/* Column 1: M.A.P.A. do Acolhimento Logo & Slogan */}
          <div className="flex flex-col items-center md:items-start">
            <button
              type="button"
              onClick={() => onScrollToSection('hero-carousel')}
              className="h-16 sm:h-20 inline-flex items-center cursor-pointer transition-transform hover:scale-105"
              aria-label="Voltar ao topo"
            >
              {!mapaLogoError ? (
                <img
                  src={MAPA_MEDIA.logoMapa}
                  alt={MAPA_CONTACT.brandName}
                  referrerPolicy="no-referrer"
                  onError={() => setMapaLogoError(true)}
                  className="h-full w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
                />
              ) : (
                <span className="font-script text-2xl text-white">{MAPA_CONTACT.brandName}</span>
              )}
            </button>
            <div className="mt-3 text-xs leading-relaxed max-w-xs text-stone-300">
              <p className="font-brand font-bold text-amber-200/90 mb-1">
                M.A.P.A. do Acolhimento® · Fabrine Fernandes
              </p>
              <p className="text-stone-400">
                Transforme o primeiro contato com pessoas neurodivergentes em conexão,
                previsibilidade e segurança.
              </p>
            </div>
          </div>

          {/* Column 2: Single-Page Navigation */}
          <div>
            <h4 className="font-brand font-black text-xs uppercase tracking-wider text-[#68C9EA] mb-3">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('hero-carousel')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  INÍCIO
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('o-que-e')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  O QUE É O M.A.P.A.
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('na-pratica')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  ANTES DA CRISE
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('videos')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  VÍDEOS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('planos')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  VERSÕES &amp; PLANOS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('sobre-fabrine')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  SOBRE FABRINE — METODOLOGIA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('sobre-easybyz')}
                  className="hover:text-[#56C45F] transition cursor-pointer"
                >
                  SOBRE EASYBYZ — DESENVOLVEDORA DO SISTEMA
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Icon-only Social & Contact Links (WhatsApp, Instagram, YouTube) */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-brand font-black text-xs uppercase tracking-wider text-[#FA4E74] mb-3">
              Conexões
            </h4>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-900 border border-white/10 text-stone-200 hover:text-white hover:bg-[#56C45F] hover:border-[#56C45F] flex items-center justify-center transition-all hover:scale-105"
                aria-label="WhatsApp Fabrine Fernandes"
                title="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={MAPA_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-900 border border-white/10 text-stone-200 hover:text-white hover:bg-[#FA4E74] hover:border-[#FA4E74] flex items-center justify-center transition-all hover:scale-105"
                aria-label="Instagram Fabrine Fernandes"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={MAPA_CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-900 border border-white/10 text-stone-200 hover:text-white hover:bg-[#68C9EA] hover:border-[#68C9EA] flex items-center justify-center transition-all hover:scale-105"
                aria-label="YouTube M.A.P.A. do Acolhimento"
                title="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <div className="text-[11px] text-stone-400 space-y-0.5">
              <p className="font-semibold text-stone-200">{MAPA_CONTACT.authorName}</p>
              <p>{MAPA_CONTACT.authorRole}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar ("rodapé do rodapé") with "Desenvolvido por" + white Easy Byz logo linking to www.easybyzcreator.com */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-4">
          <p>
            © {new Date().getFullYear()} {MAPA_CONTACT.brandName} · {MAPA_CONTACT.authorName}. Todos
            os direitos reservados.
          </p>

          <a
            href={MAPA_CONTACT.easyByzUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 group hover:text-white transition"
            aria-label="Desenvolvido por Easy Byz Creator - visitar www.easybyzcreator.com"
          >
            <span className="font-brand font-semibold text-xs text-stone-400 group-hover:text-stone-200 transition">
              Desenvolvido por
            </span>
            {!easyByzLogoError ? (
              <img
                src={MAPA_MEDIA.logoEasyByz}
                alt="Easy Byz Creator"
                referrerPolicy="no-referrer"
                onError={() => setEasyByzLogoError(true)}
                className="h-11 sm:h-12 w-auto object-contain brightness-0 invert drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform"
              />
            ) : (
              <span className="font-brand font-black text-xs text-white uppercase tracking-wider">
                Easy Byz Creator
              </span>
            )}
          </a>
        </div>
      </div>
    </footer>
  );
};
