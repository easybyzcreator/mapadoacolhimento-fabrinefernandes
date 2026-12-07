import React from 'react';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import {
  INDISPENSABLE_POINTS,
  MAPA_PILLARS_THREE,
  SAFETY_BENEFITS,
} from '../../data/mapaData';

interface MapaWhatIsSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

const PILLAR_STYLES = [
  {
    bg: 'bg-[#56C45F]/10',
    border: 'border-[#56C45F]/40',
    badgeBg: 'bg-[#56C45F]',
    badgeText: 'text-white',
    accentText: 'text-[#2E8B3A]',
  },
  {
    bg: 'bg-[#68C9EA]/12',
    border: 'border-[#68C9EA]/45',
    badgeBg: 'bg-[#68C9EA]',
    badgeText: 'text-white',
    accentText: 'text-[#1E88B0]',
  },
  {
    bg: 'bg-[#FA4E74]/10',
    border: 'border-[#FA4E74]/40',
    badgeBg: 'bg-[#FA4E74]',
    badgeText: 'text-white',
    accentText: 'text-[#D9365B]',
  },
];

export const MapaWhatIsSection: React.FC<MapaWhatIsSectionProps> = ({
  onScrollToSection,
}) => {
  return (
    <section
      id="o-que-e"
      className="relative w-full py-16 sm:py-24 bg-white px-4 sm:px-6 text-[#2c1810]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Intro Block */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <p className="font-brand font-bold text-[11px] sm:text-xs tracking-wider uppercase text-[#2E8B3A] mb-3">
            Escolas · AEE · Clínicas · Terapeutas · Espaços Recreativos · Academias · Profissionais Liberais
          </p>

          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight text-balance">
            M.A.P.A. do Acolhimento®:{' '}
            <span className="text-[#2E8B3A]">Transforme o Primeiro Contato em Conexão</span>
          </h2>

          {/* Fabrine 4-color accent bar */}
          <div className="my-5 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-[#56C45F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#68C9EA]" />
            <span className="h-1.5 w-10 rounded-full bg-[#F9DC3F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#FA4E74]" />
          </div>

          <div className="space-y-4 text-[#606060] text-sm sm:text-base md:text-[17px] leading-relaxed font-normal mt-2">
            <p>
              O primeiro encontro com uma pessoa neurodivergente pode ser determinante para o sucesso
              do vínculo terapêutico ou pedagógico. Sem as informações certas, profissionais caminham
              no escuro, correndo o risco de provocar reações sensoriais, comportamentais ou
              emocionais de forma não intencional.
            </p>
            <p className="font-brand font-extrabold text-[#2E8B3A] text-base sm:text-lg">
              O M.A.P.A. do Acolhimento® foi criado para mudar essa realidade.
            </p>
            <p>
              Baseado na metodologia de <strong className="text-[#412213]">Fabrine Fernandes</strong>,
              este mapeamento digital estratégico é preenchido pelas famílias ou responsáveis e foi
              desenvolvido com um objetivo claro:{' '}
              <strong className="text-[#412213]">
                eliminar por completo as lacunas de informação no primeiro contato profissional.
              </strong>
            </p>
          </div>
        </div>

        {/* Two-Column Core Value Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-16 items-stretch">
          {/* Left Card: Por que o M.A.P.A. é indispensável (Yellow #F9DC3F accent) */}
          <div className="rounded-2xl bg-[#FFFDF6] border border-[#F9DC3F]/60 p-6 sm:p-8 md:p-9 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#F9DC3F]/30 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#B8860B]" />
                </div>
                <h3 className="font-brand font-black text-lg sm:text-xl text-[#412213] leading-snug">
                  Por que o M.A.P.A. do Acolhimento® é indispensável?
                </h3>
              </div>

              <p className="text-[#606060] text-sm sm:text-[15px] leading-relaxed mb-6">
                Com o M.A.P.A., você decodifica com precisão as especificidades do seu cliente,
                paciente ou aluno antes mesmo do primeiro encontro físico. Em uma única ferramenta
                visual e de rápida leitura, você tem acesso a dados cruciais como:
              </p>

              <ul className="space-y-4">
                {INDISPENSABLE_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2.5 h-2.5 rounded-full bg-[#F9DC3F] ring-2 ring-[#C49312]/30 shrink-0"
                    />
                    <div>
                      <strong className="block font-brand font-extrabold text-sm text-[#412213]">
                        {point.title}:
                      </strong>
                      <span className="text-[#606060] text-xs sm:text-sm leading-relaxed">
                        {point.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: Segurança, Humanização e Previsibilidade (Green #56C45F accent) */}
          <div className="rounded-2xl bg-[#F6FCF7] border border-[#56C45F]/45 p-6 sm:p-8 md:p-9 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#56C45F]/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#2E8B3A]" />
                </div>
                <h3 className="font-brand font-black text-lg sm:text-xl text-[#412213] leading-snug">
                  Segurança, Humanização e Previsibilidade
                </h3>
              </div>

              <p className="text-[#606060] text-sm sm:text-[15px] leading-relaxed mb-6">
                Seja na clínica, no atendimento especializado ou na sala de aula, o M.A.P.A. do
                Acolhimento® permite que você:
              </p>

              <ul className="space-y-5">
                {SAFETY_BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#56C45F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-brand font-extrabold text-sm sm:text-[15px] text-[#412213]">
                        {benefit.title}:
                      </strong>
                      <span className="text-[#606060] text-xs sm:text-sm leading-relaxed">
                        {benefit.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#56C45F]/25">
              <p className="font-serif-vintage italic text-[#606060] text-xs sm:text-sm leading-relaxed">
                “Mais do que uma ficha de informações, o M.A.P.A. é um ato de respeito e uma ponte
                de confiança entre a família, a equipe profissional e a pessoa neurodivergente.”
              </p>
            </div>
          </div>
        </div>

        {/* O que o M.A.P.A. reúne em um só lugar — Green, Blue, Pink */}
        <div className="mt-14 sm:mt-20 pt-12 border-t border-stone-200/80">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-script text-3xl sm:text-4xl md:text-5xl text-[#412213] leading-tight">
              O que o M.A.P.A. reúne em um só lugar
            </h3>
            <div className="mt-3 flex items-center justify-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-14 rounded-full bg-[#56C45F]" />
              <span className="h-1.5 w-14 rounded-full bg-[#FA4E74]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {MAPA_PILLARS_THREE.map((pillar, idx) => {
              const style = PILLAR_STYLES[idx] || PILLAR_STYLES[0];
              return (
                <div
                  key={pillar.number}
                  className={`rounded-2xl ${style.bg} border ${style.border} p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div>
                    <span
                      className={`w-10 h-10 rounded-full ${style.badgeBg} ${style.badgeText} font-brand font-black text-sm tabular-nums inline-flex items-center justify-center mb-4 shadow-sm`}
                    >
                      {pillar.number}
                    </span>
                    <h4 className="font-brand font-black text-base sm:text-lg text-[#412213] mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-[#606060] text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <p className="font-brand font-black text-base sm:text-lg text-[#D9365B] mb-5">
              Menos improviso. Mais preparo para acolher.
            </p>
            <button
              type="button"
              onClick={() => onScrollToSection('videos')}
              className="px-8 sm:px-10 py-3 rounded-full bg-[#2E8B3A] hover:bg-[#257430] text-white font-brand font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              Ver o M.A.P.A. em Vídeo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
