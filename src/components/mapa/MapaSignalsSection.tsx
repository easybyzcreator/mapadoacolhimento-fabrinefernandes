import React from 'react';
import { Quote } from 'lucide-react';
import { ICEBERG_SIGNALS, PRACTICAL_ACTIONS } from '../../data/mapaData';

interface MapaSignalsSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

const SIGNAL_STYLES = [
  {
    bg: 'bg-[#F9DC3F]/15',
    border: 'border-[#F9DC3F]/75',
    badgeBg: 'bg-[#E2B528]',
    badgeText: 'text-white',
  },
  {
    bg: 'bg-[#68C9EA]/15',
    border: 'border-[#68C9EA]/65',
    badgeBg: 'bg-[#68C9EA]',
    badgeText: 'text-white',
  },
  {
    bg: 'bg-[#FA4E74]/12',
    border: 'border-[#FA4E74]/55',
    badgeBg: 'bg-[#FA4E74]',
    badgeText: 'text-white',
  },
];

const ACTION_STYLES = [
  {
    bg: 'bg-[#56C45F]/12',
    border: 'border-[#56C45F]/55',
    badgeBg: 'bg-[#56C45F]',
    badgeText: 'text-white',
  },
  {
    bg: 'bg-[#68C9EA]/15',
    border: 'border-[#68C9EA]/65',
    badgeBg: 'bg-[#68C9EA]',
    badgeText: 'text-white',
  },
  {
    bg: 'bg-[#FA4E74]/12',
    border: 'border-[#FA4E74]/55',
    badgeBg: 'bg-[#FA4E74]',
    badgeText: 'text-white',
  },
];

export const MapaSignalsSection: React.FC<MapaSignalsSectionProps> = ({
  onScrollToSection,
}) => {
  return (
    <section
      id="na-pratica"
      className="relative w-full py-16 sm:py-24 bg-[#F7FBF8] px-4 sm:px-6 text-[#2c1810]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <p className="font-brand font-black text-xs uppercase tracking-wider text-[#D9365B] mb-2">
            Na Sala de Aula e No Atendimento
          </p>
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight text-balance">
            Antes do aluno{' '}
            <span className="text-[#FA4E74]">“explodir sem motivo”</span>, existe um sinal que quase
            ninguém vê
          </h2>

          {/* Dual green + pink accent line echoing Fabrine slides */}
          <div className="mt-4 mb-6 flex items-center justify-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-16 rounded-full bg-[#56C45F]" />
            <span className="h-1.5 w-16 rounded-full bg-[#FA4E74]" />
          </div>

          <p className="text-[#606060] text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
            A crise não começa quando o aluno ou paciente explode. Os sinais aparecem muito antes —
            mas, sem as informações certas no primeiro contato, escolas e profissionais acabam
            caminhando no escuro.
          </p>
        </div>

        {/* Classroom Quote + Iceberg Illustration Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-stretch">
          {/* Left: Classroom situation & Quote (Yellow accent matching Fabrine slide) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-brand font-black text-xs uppercase tracking-wider text-[#C49312]">
                Na sala de aula...
              </span>
              <div className="mt-4 p-5 sm:p-6 rounded-xl bg-[#F9DC3F]/18 border border-[#F9DC3F]/80">
                <Quote className="w-6 h-6 text-[#C49312] mb-2" />
                <p className="font-serif-vintage text-lg sm:text-xl text-[#412213] leading-relaxed">
                  “Ele estava bem... e do nada se desorganizou, gritou ou se jogou no chão. Sem
                  motivo aparente.”
                </p>
              </div>
              <p className="mt-5 text-[#606060] text-sm sm:text-base leading-relaxed">
                Quando olhamos de perto, no neurodesenvolvimento{' '}
                <strong className="text-[#D9365B]">quase nunca é “do nada”.</strong>
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-200/80">
              <p className="text-xs sm:text-sm text-[#606060] leading-relaxed">
                É por isso que unimos a tecnologia da{' '}
                <strong className="text-[#412213]">Easy Byz Creator</strong> com toda a bagagem
                clínica e institucional da Neuropsicopedagoga{' '}
                <strong className="text-[#412213]">Fabrine Fernandes</strong> para criar o{' '}
                <strong className="text-[#2E8B3A]">M.A.P.A. do Acolhimento®</strong>.
              </p>
            </div>
          </div>

          {/* Right: O que está por trás — Blue Iceberg Diagram with Pink "A CRISE" */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#68C9EA]/45 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div className="text-center mb-3">
              <h3 className="font-brand font-black text-lg sm:text-xl text-[#412213] uppercase tracking-wide">
                O que está por trás...
              </h3>
              <div className="mt-2 flex items-center justify-center gap-1" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-[#56C45F]" />
                <span className="h-1 w-10 rounded-full bg-[#FA4E74]" />
              </div>
            </div>

            {/* Iceberg Visual in Fabrine Blue (#68C9EA) + Pink (#FA4E74) */}
            <div className="relative w-full max-w-xl mx-auto my-2">
              <svg
                viewBox="0 0 600 320"
                className="w-full h-auto"
                role="img"
                aria-label="Iceberg ilustrando que a crise é apenas a ponta e abaixo da linha d'água estão perfil sensorial, limiar de tolerância e carga acumulada"
              >
                {/* Sky area */}
                <rect x="0" y="0" width="600" height="120" rx="14" fill="#F8FDFF" />
                {/* Water area */}
                <rect x="0" y="120" width="600" height="200" rx="14" fill="#DDF3FC" />

                {/* Iceberg Tip (Above water) */}
                <polygon
                  points="300,18 228,120 378,120"
                  fill="#EFF9FD"
                  stroke="#68C9EA"
                  strokeWidth="2.5"
                />
                <polygon points="300,18 320,120 378,120" fill="#FFFFFF" />

                {/* Iceberg Underwater Mass */}
                <polygon
                  points="135,120 468,120 512,188 460,262 315,302 152,268 102,195"
                  fill="#BEE7F7"
                  stroke="#68C9EA"
                  strokeWidth="2"
                />

                {/* Waterline */}
                <line
                  x1="12"
                  y1="120"
                  x2="588"
                  y2="120"
                  stroke="#68C9EA"
                  strokeWidth="3.5"
                />

                {/* Tip Label in Fabrine Pink */}
                <text
                  x="300"
                  y="102"
                  textAnchor="middle"
                  fill="#FA4E74"
                  fontFamily="Montserrat, sans-serif"
                  fontWeight="900"
                  fontSize="17"
                  letterSpacing="1.5"
                >
                  A CRISE
                </text>

                {/* Underwater Labels */}
                <text
                  x="300"
                  y="156"
                  textAnchor="middle"
                  fill="#1E607A"
                  fontFamily="Montserrat, sans-serif"
                  fontWeight="700"
                  fontSize="14"
                >
                  O que ninguém vê:
                </text>
                <text
                  x="300"
                  y="194"
                  textAnchor="middle"
                  fill="#2c1810"
                  fontFamily="Montserrat, sans-serif"
                  fontWeight="800"
                  fontSize="20"
                >
                  Perfil sensorial
                </text>
                <text
                  x="300"
                  y="228"
                  textAnchor="middle"
                  fill="#2c1810"
                  fontFamily="Montserrat, sans-serif"
                  fontWeight="800"
                  fontSize="20"
                >
                  Limiar de tolerância
                </text>
                <text
                  x="300"
                  y="262"
                  textAnchor="middle"
                  fill="#2c1810"
                  fontFamily="Montserrat, sans-serif"
                  fontWeight="800"
                  fontSize="20"
                >
                  Carga acumulada
                </text>
              </svg>
            </div>

            <p className="text-center text-[#606060] text-xs sm:text-sm font-medium mt-3">
              A crise é só a ponta. O que a sustenta fica abaixo da linha d&apos;água.
            </p>
          </div>
        </div>

        {/* Two Columns Below: 3 Sinais (Yellow, Blue, Pink) vs. O que fazer na prática (Green, Blue, Pink) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10 items-stretch">
          {/* 3 sinais de que o copo está quase transbordando */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-brand font-black text-xs uppercase tracking-wider text-[#D9365B]">
                Sinais de Alerta
              </span>
              <h3 className="font-brand font-black text-xl sm:text-2xl text-[#412213] mt-1 mb-6">
                3 sinais de que o copo está quase transbordando
              </h3>

              <div className="space-y-4">
                {ICEBERG_SIGNALS.map((signal, idx) => {
                  const style = SIGNAL_STYLES[idx] || SIGNAL_STYLES[0];
                  return (
                    <div
                      key={signal.number}
                      className={`flex items-start gap-4 p-4 rounded-xl ${style.bg} border ${style.border}`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full ${style.badgeBg} ${style.badgeText} font-brand font-black text-sm flex items-center justify-center shrink-0 tabular-nums shadow-xs`}
                      >
                        {signal.number}
                      </div>
                      <div>
                        <h4 className="font-brand font-extrabold text-sm sm:text-base text-[#412213]">
                          {signal.title}
                        </h4>
                        <p className="text-[#606060] text-xs sm:text-sm mt-0.5 leading-relaxed">
                          {signal.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-stone-200/80 text-xs sm:text-sm font-brand font-bold text-[#D9365B]">
              Compare com o padrão do próprio aluno: o que muda é o que importa.
            </p>
          </div>

          {/* O que fazer na prática */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-brand font-black text-xs uppercase tracking-wider text-[#2E8B3A]">
                Viu esses sinais? Aja antes da crise
              </span>
              <h3 className="font-brand font-black text-xl sm:text-2xl text-[#412213] mt-1 mb-6">
                O que fazer na prática...
              </h3>

              <div className="space-y-4">
                {PRACTICAL_ACTIONS.map((action, idx) => {
                  const style = ACTION_STYLES[idx] || ACTION_STYLES[0];
                  return (
                    <div
                      key={action.step}
                      className={`flex items-start gap-4 p-4 rounded-xl ${style.bg} border ${style.border}`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full ${style.badgeBg} ${style.badgeText} font-brand font-black text-xs flex items-center justify-center shrink-0 tabular-nums shadow-xs`}
                      >
                        {action.step}
                      </div>
                      <div>
                        <h4 className="font-brand font-extrabold text-sm sm:text-base text-[#412213]">
                          {action.title}
                        </h4>
                        <p className="text-[#606060] text-xs sm:text-sm mt-0.5 leading-relaxed">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs sm:text-sm font-medium text-[#606060]">
                Tenha essas respostas registradas antes do primeiro encontro.
              </span>
              <button
                type="button"
                onClick={() => onScrollToSection('planos')}
                className="font-brand font-black text-xs uppercase tracking-wider text-[#1E88B0] hover:text-[#15698A] transition cursor-pointer whitespace-nowrap"
              >
                Ver versões do M.A.P.A. →
              </button>
            </div>
          </div>
        </div>

        {/* Highlight Statement */}
        <div className="mt-14 max-w-3xl mx-auto text-center">
          <p className="font-serif-vintage italic text-lg sm:text-2xl text-[#412213] leading-relaxed">
            “Mais do que uma ficha de informações, o M.A.P.A. é um ato de respeito e uma ponte de
            confiança entre a família, a equipe profissional e a pessoa neurodivergente.”
          </p>
          <p className="mt-4 font-brand font-extrabold text-sm sm:text-base text-[#2E8B3A] uppercase tracking-wider">
            Leve mais previsibilidade e empatia para a sua prática diária!
          </p>
        </div>
      </div>
    </section>
  );
};
