import React from 'react';
import { ExternalLink, PlayCircle, Smartphone, MonitorPlay, CheckCircle2, Radio } from 'lucide-react';
import { MAPA_CONTACT } from '../../data/mapaData';

interface MapaVideosSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

export const MapaVideosSection: React.FC<MapaVideosSectionProps> = ({
  onScrollToSection,
}) => {
  return (
    <section
      id="videos"
      className="relative w-full py-16 sm:py-24 bg-stone-950 text-stone-100 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-14">
          <span className="font-brand font-black text-xs uppercase tracking-wider text-[#68C9EA] mb-2">
            Demonstração, Apresentação &amp; Live de Lançamento
          </span>
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-white leading-tight text-balance">
            Veja o M.A.P.A. do Acolhimento® na Prática
          </h2>

          {/* 4-color Fabrine palette accent bar */}
          <div className="mt-4 mb-5 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-[#56C45F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#68C9EA]" />
            <span className="h-1.5 w-10 rounded-full bg-[#F9DC3F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#FA4E74]" />
          </div>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Descubra como funciona a plataforma nas versões Kids &amp; Teens, Adultos e Híbrido — e
            veja como ela transforma a rotina de acolhimento de gestores escolares, professores,
            terapeutas e profissionais da saúde.
          </p>
        </div>

        {/* Row 1: Video 01 — Featured Horizontal 16:9 YouTube Presentation */}
        <div className="rounded-2xl bg-stone-900 border border-white/10 overflow-hidden shadow-2xl mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 bg-black flex items-center">
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${MAPA_CONTACT.youtubeVideoId}?rel=0`}
                  title="Apresentação M.A.P.A. do Acolhimento® - YouTube"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[#56C45F] mb-2">
                  <MonitorPlay className="w-4 h-4 shrink-0" />
                  <span className="font-brand font-black text-xs uppercase tracking-wider">
                    Vídeo 01 · Apresentação Oficial
                  </span>
                </div>
                <h3 className="font-brand font-black text-lg sm:text-2xl text-white mb-3">
                  Por que o M.A.P.A. transforma o primeiro contato
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-5">
                  Entenda a metodologia criada por Fabrine Fernandes, como evitar dúvidas no
                  atendimento inicial de neurodivergentes e como preparar sua equipe antes mesmo da
                  chegada do aluno ou paciente.
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs sm:text-sm text-stone-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#56C45F] shrink-0 mt-0.5" />
                    <span>Como famílias preenchem o mapeamento antes do primeiro encontro</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#68C9EA] shrink-0 mt-0.5" />
                    <span>Leitura visual rápida de sensibilidades, gatilhos e hiperfocos</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F9DC3F] shrink-0 mt-0.5" />
                    <span>Previsibilidade real para escolas, AEE, clínicas e redes de apoio</span>
                  </li>
                </ul>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-4 flex items-center justify-between border-t border-white/10">
                <span className="text-xs text-stone-400 font-medium">Formato Widescreen · YouTube</span>
                <a
                  href={MAPA_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-brand font-bold text-xs uppercase tracking-wider text-[#68C9EA] hover:text-white transition whitespace-nowrap"
                >
                  <span>Abrir no YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Video 02 & Video 03 — Side-by-Side 9:16 Vertical Reels Smartphone Frames */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Video 02: Sistema por Dentro (Reels 9:16) */}
          <div className="rounded-2xl bg-stone-900 border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div className="flex flex-col items-center flex-1">
              <div className="w-full text-center md:text-left mb-6">
                <div className="inline-flex md:flex items-center gap-2 text-[#FA4E74] mb-1.5">
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span className="font-brand font-black text-xs uppercase tracking-wider">
                    Vídeo 02 · Sistema por Dentro (Reels)
                  </span>
                </div>
                <h3 className="font-brand font-black text-lg sm:text-xl text-white">
                  Veja o M.A.P.A. rodando na tela
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm mt-2 leading-relaxed">
                  Navegue pelo painel de controle, fichas recebidas e protocolo anticrise em formato
                  vertical direto do celular, com leitura visual clara e rápida para toda a equipe.
                </p>
              </div>

              {/* Sleek 9:16 Vertical Phone Player Frame */}
              <div className="w-full max-w-[290px] sm:max-w-[310px] mx-auto mt-auto rounded-[28px] p-2 bg-stone-800 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-center pb-1.5">
                  <span className="w-12 h-1 rounded-full bg-stone-700" aria-hidden="true" />
                </div>
                <div className="relative w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <iframe
                    src={MAPA_CONTACT.drivePreviewUrl}
                    title="Demonstração vertical (Reels) do Sistema M.A.P.A. do Acolhimento®"
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 flex items-center justify-between border-t border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-400 font-medium">
                <PlayCircle className="w-3.5 h-3.5 text-[#FA4E74]" />
                <span>Formato Vertical · 9:16</span>
              </span>
              <a
                href={MAPA_CONTACT.driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-brand font-bold text-xs uppercase tracking-wider text-[#FA4E74] hover:text-white transition whitespace-nowrap"
              >
                <span>Tela cheia</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Video 03: Live de Lançamento do M.A.P.A. do Acolhimento (Reels 9:16) */}
          <div className="rounded-2xl bg-stone-900 border border-[#F9DC3F]/25 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div className="flex flex-col items-center flex-1">
              <div className="w-full text-center md:text-left mb-6">
                <div className="inline-flex md:flex items-center gap-2 text-[#F9DC3F] mb-1.5">
                  <Radio className="w-4 h-4 shrink-0" />
                  <span className="font-brand font-black text-xs uppercase tracking-wider">
                    Vídeo 03 · Live de Lançamento (Reels)
                  </span>
                </div>
                <h3 className="font-brand font-black text-lg sm:text-xl text-white">
                  Live de Lançamento do M.A.P.A. do Acolhimento®
                </h3>
                <div className="text-stone-300 text-xs sm:text-sm mt-2 leading-relaxed space-y-2">
                  <p>
                    Na nossa live, mostramos na prática como funciona essa plataforma (nas versões
                    Kids &amp; Teens, Adultos e Híbrido) e como ela transforma a rotina de
                    acolhimento.
                  </p>
                  <p className="text-stone-400">
                    Se você é gestor escolar, professor, terapeuta ou profissional da saúde que
                    atende pessoas neurodivergentes, esse encontro é para você.
                  </p>
                </div>
              </div>

              {/* Sleek 9:16 Vertical Phone Player Frame */}
              <div className="w-full max-w-[290px] sm:max-w-[310px] mx-auto mt-auto rounded-[28px] p-2 bg-stone-800 border border-[#F9DC3F]/30 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-center pb-1.5">
                  <span className="w-12 h-1 rounded-full bg-stone-700" aria-hidden="true" />
                </div>
                <div className="relative w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <iframe
                    src={MAPA_CONTACT.liveLaunchPreviewUrl}
                    title="Live de Lançamento do M.A.P.A. do Acolhimento® (Reels)"
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 flex items-center justify-between border-t border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-400 font-medium">
                <PlayCircle className="w-3.5 h-3.5 text-[#F9DC3F]" />
                <span>Live Gravada · Vertical 9:16</span>
              </span>
              <a
                href={MAPA_CONTACT.liveLaunchViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-brand font-bold text-xs uppercase tracking-wider text-[#F9DC3F] hover:text-white transition whitespace-nowrap"
              >
                <span>Tela cheia</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onScrollToSection('planos')}
            className="px-9 sm:px-12 py-3.5 rounded-full bg-[#FA4E74] hover:bg-[#e13b60] text-white font-brand font-black text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            Conhecer as 3 Versões e Planos
          </button>
        </div>
      </div>
    </section>
  );
};
