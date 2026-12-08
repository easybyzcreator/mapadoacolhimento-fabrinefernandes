import React, { useState } from 'react';
import { BrushStrokeUnderline, SunburstRays } from '../common/Doodles';
import { CheckCircle2, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import {
  ECOSYSTEM_AUDIENCES,
  MAPA_VERSIONS,
  MapaVersionCard,
  buildFabrineWhatsAppUrl,
} from '../../data/mapaData';

const ECOSYSTEM_COLORS = [
  { hex: '#56C45F', hoverBorder: 'group-hover:border-[#56C45F]' },
  { hex: '#68C9EA', hoverBorder: 'group-hover:border-[#68C9EA]' },
  { hex: '#E2B528', hoverBorder: 'group-hover:border-[#F9DC3F]' },
];

const VERSION_THEMES: Record<
  string,
  {
    kickerText: string;
    cardBorder: string;
    toggleBorder: string;
    toggleBg: string;
    checkColor: string;
    buttonBg: string;
    priceBoxBg: string;
    priceBoxBorder: string;
  }
> = {
  'kids-teens': {
    kickerText: 'text-[#1E88B0]',
    cardBorder: 'border border-[#68C9EA]/55 shadow-md hover:shadow-xl',
    toggleBorder: 'border-[#68C9EA]/55',
    toggleBg: 'bg-[#68C9EA]/10 hover:bg-[#68C9EA]/20 text-[#1A6F8E]',
    checkColor: 'text-[#68C9EA]',
    buttonBg: 'bg-[#3AAED8] hover:bg-[#2799C3] text-white',
    priceBoxBg: 'bg-[#F3FBFE]',
    priceBoxBorder: 'border-[#68C9EA]/35',
  },
  adultos: {
    kickerText: 'text-[#B8860B]',
    cardBorder: 'border border-[#F9DC3F]/80 shadow-md hover:shadow-xl',
    toggleBorder: 'border-[#E2B528]/55',
    toggleBg: 'bg-[#F9DC3F]/20 hover:bg-[#F9DC3F]/35 text-[#7A5908]',
    checkColor: 'text-[#D4A617]',
    buttonBg: 'bg-[#D4A617] hover:bg-[#B88D0F] text-white',
    priceBoxBg: 'bg-[#FFFDF3]',
    priceBoxBorder: 'border-[#F9DC3F]/65',
  },
  hibrido: {
    kickerText: 'text-[#D9365B]',
    cardBorder: 'border-2 border-[#FA4E74] shadow-xl',
    toggleBorder: 'border-[#FA4E74]/50',
    toggleBg: 'bg-[#FA4E74]/10 hover:bg-[#FA4E74]/20 text-[#B82849]',
    checkColor: 'text-[#FA4E74]',
    buttonBg: 'bg-[#FA4E74] hover:bg-[#E1385E] text-white',
    priceBoxBg: 'bg-[#FFF5F7]',
    priceBoxBorder: 'border-[#FA4E74]/35',
  },
};

const VersionPlanCard: React.FC<{ version: MapaVersionCard }> = ({ version }) => {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(version.plans[0].id);
  const [imgError, setImgError] = useState(false);

  const theme = VERSION_THEMES[version.id] || VERSION_THEMES['kids-teens'];
  const selectedPlan =
    version.plans.find((p) => p.id === selectedPlanId) || version.plans[0];

  const whatsappHref = buildFabrineWhatsAppUrl(
    [
      `Olá Fabrine! Tenho interesse em adquirir o ${version.title}:`,
      `• Plano selecionado: ${selectedPlan.label}`,
      `• Taxa de configuração: ${selectedPlan.setupFee}`,
      `• Mensalidade: ${selectedPlan.monthlyFee}`,
      `• ${version.contractNote}`,
      '',
      'Gostaria de saber os próximos passos para contratar e configurar o sistema!',
    ].join('\n')
  );

  return (
    <article
      className={`rounded-2xl bg-white flex flex-col justify-between overflow-hidden transition-all duration-300 ${theme.cardBorder}`}
    >
      <div>
        {/* Cover Visual */}
        <div className="relative w-full aspect-[4/3] bg-white border-b border-stone-100 overflow-hidden flex items-center justify-center p-4">
          {!imgError ? (
            <img
              src={version.image}
              alt={version.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-6">
              <span className="font-script text-3xl text-[#412213]">{version.title}</span>
              <span className="text-xs text-[#606060] mt-1">{version.audienceLabel}</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-7">
          {/* Quiet unboxed audience kicker */}
          <p className={`font-brand font-extrabold text-[11px] uppercase tracking-wider mb-1.5 ${theme.kickerText}`}>
            {version.audienceLabel}
            {version.featured ? ' · Solução Completa' : ''}
          </p>

          <h3 className="font-brand font-black text-xl sm:text-2xl text-[#412213] leading-snug mb-3">
            {version.title}
          </h3>

          <p className="text-[#606060] text-xs sm:text-sm leading-relaxed mb-5">
            {version.summary}
          </p>

          {/* Expand / Collapse Details Button */}
          <button
            type="button"
            onClick={() => setDetailsOpen((prev) => !prev)}
            className={`w-full py-2.5 px-4 rounded-xl border font-brand font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${theme.toggleBorder} ${theme.toggleBg}`}
            aria-expanded={detailsOpen}
          >
            <span>{detailsOpen ? 'Ocultar Detalhes' : 'Ver Detalhes'}</span>
            {detailsOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {/* Collapsible Details */}
          {detailsOpen && (
            <div className="mt-5 pt-5 border-t border-stone-200/80 space-y-5">
              <div>
                <h4 className="font-brand font-black text-[11px] uppercase tracking-wider text-stone-500 mb-1.5">
                  Para quem é:
                </h4>
                <p className="text-[#606060] text-xs sm:text-sm leading-relaxed">
                  {version.forWhom}
                </p>
              </div>

              <div>
                <h4 className="font-brand font-black text-[11px] uppercase tracking-wider text-stone-500 mb-3">
                  O que ele entrega na prática:
                </h4>
                <ul className="space-y-3.5">
                  {version.deliverables.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.checkColor}`} />
                      <div>
                        <strong className="block font-brand font-extrabold text-xs sm:text-sm text-[#412213]">
                          {item.title}
                        </strong>
                        <span className="text-[#606060] text-xs leading-relaxed">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Collapsible Investment / Pricing Box + Primary CTA */}
      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
        {!pricingOpen ? (
          <button
            type="button"
            onClick={() => setPricingOpen(true)}
            aria-expanded={false}
            className={`w-full py-3.5 px-5 rounded-full font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${theme.buttonBg}`}
          >
            <span>Ver Investimento</span>
            <ChevronDown className="w-4 h-4 shrink-0" />
          </button>
        ) : (
          <div>
            <div className={`rounded-xl ${theme.priceBoxBg} border ${theme.priceBoxBorder} p-4 sm:p-5 mb-4`}>
              <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-stone-200/80">
                <span className={`font-brand font-black text-[11px] uppercase tracking-wider ${theme.kickerText}`}>
                  Investimento
                </span>
                <button
                  type="button"
                  onClick={() => setPricingOpen(false)}
                  aria-expanded={true}
                  className="inline-flex items-center gap-1 font-brand font-bold text-[11px] uppercase tracking-wider text-stone-500 hover:text-[#412213] transition cursor-pointer"
                >
                  <span>Ocultar</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
              </div>

              <label
                htmlFor={`plan-select-${version.id}`}
                className="block font-brand font-black text-[10px] sm:text-[11px] uppercase tracking-wider text-[#606060] mb-2"
              >
                Selecione o plano ideal para você:
              </label>
              <select
                id={`plan-select-${version.id}`}
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                className="w-full rounded-lg bg-white border border-stone-300 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#412213] focus:outline-none focus:ring-2 focus:ring-[#56C45F] cursor-pointer"
              >
                {version.plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.label}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-stone-200/80">
                <div>
                  <span className="block font-brand font-bold text-[10px] uppercase tracking-wider text-stone-500">
                    Taxa de configuração
                  </span>
                  <span className="block font-brand font-black text-sm sm:text-base text-[#412213] mt-0.5 tabular-nums">
                    {selectedPlan.setupFee}
                  </span>
                </div>
                <div>
                  <span className="block font-brand font-bold text-[10px] uppercase tracking-wider text-stone-500">
                    Mensalidade
                  </span>
                  <span className="block font-brand font-black text-sm sm:text-base text-[#2E8B3A] mt-0.5 tabular-nums">
                    {selectedPlan.monthlyFee}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[11px] font-medium text-[#606060]">
                · {version.contractNote}
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-3.5 px-5 rounded-full font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap ${theme.buttonBg}`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Quero adquirir essa opção</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

export const MapaVersionsSection: React.FC = () => {
  return (
    <div id="planos">
      {/* Part A: Para quem é indicado (3 circular cards with Green, Blue, Yellow Fabrine accents) */}
      <section className="relative w-full py-16 sm:py-24 bg-[#F7FBF8] overflow-hidden px-4 sm:px-6 text-[#2c1810]">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#56C45F 1.5px, transparent 1.5px), radial-gradient(#68C9EA 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
            backgroundPosition: '0 0, 18px 18px',
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="font-brand font-black text-xs uppercase tracking-wider text-[#2E8B3A] mb-2">
              Recomendado Para
            </p>
            <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight text-balance">
              Como o M.A.P.A. apoia diferentes agentes do ecossistema
            </h2>
            <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-[#56C45F]" />
              <span className="h-1.5 w-10 rounded-full bg-[#68C9EA]" />
              <span className="h-1.5 w-10 rounded-full bg-[#F9DC3F]" />
              <span className="h-1.5 w-10 rounded-full bg-[#FA4E74]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 text-center">
            {ECOSYSTEM_AUDIENCES.map((item, index) => {
              const color = ECOSYSTEM_COLORS[index] || ECOSYSTEM_COLORS[0];
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="relative mb-6">
                    {item.doodleRays && (
                      <div
                        className={`absolute -top-4 pointer-events-none ${
                          index === 0 ? '-left-4' : '-right-4'
                        }`}
                      >
                        <SunburstRays className="w-12 h-12" color={color.hex} />
                      </div>
                    )}

                    <div
                      className={`w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-lg border-4 border-white group-hover:shadow-xl transition-all duration-300 ${color.hoverBorder}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <h3 className="font-brand font-black text-lg sm:text-xl text-[#412213] uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <div className="mt-1">
                      <BrushStrokeUnderline className="w-20 sm:w-24 h-2" color={color.hex} />
                    </div>
                  </div>

                  <p className="max-w-xs text-[#606060] text-xs sm:text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part B: As 3 Versões e Planos do M.A.P.A. (Blue, Yellow/Gold, Pink) */}
      <section className="relative w-full py-16 sm:py-24 bg-white px-4 sm:px-6 text-[#2c1810]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="font-brand font-black text-xs uppercase tracking-wider text-[#D9365B] mb-2">
              Escolha a Versão Ideal
            </p>
            <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight text-balance">
              Versões do M.A.P.A. do Acolhimento®
            </h2>
            <div className="mt-4 mb-5 flex items-center justify-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-[#68C9EA]" />
              <span className="h-1.5 w-10 rounded-full bg-[#F9DC3F]" />
              <span className="h-1.5 w-10 rounded-full bg-[#FA4E74]" />
            </div>
            <p className="text-[#606060] text-sm sm:text-base leading-relaxed">
              Escolha a versão que melhor atende a faixa etária e o formato da sua escola, clínica
              ou atendimento individual.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
            {MAPA_VERSIONS.map((version) => (
              <VersionPlanCard key={version.id} version={version} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
