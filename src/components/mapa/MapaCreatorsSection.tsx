import React, { useState } from 'react';
import { BrushStrokeUnderline, EasyByzLightbulbIcon } from '../common/Doodles';
import { Award, ShieldCheck, Users } from 'lucide-react';
import { FABRINE_BIO, MAPA_MEDIA, PATI_BIO } from '../../data/mapaData';

export const MapaCreatorsSection: React.FC = () => {
  const [fabrineImgError, setFabrineImgError] = useState(false);
  const [patiImgError, setPatiImgError] = useState(false);

  return (
    <section
      id="sobre-fabrine"
      className="relative w-full py-16 sm:py-24 bg-[#F7FBF8] px-4 sm:px-6 text-[#2c1810]"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-brand font-black text-xs uppercase tracking-wider text-[#2E8B3A] mb-2">
            Metodologia &amp; Tecnologia
          </p>
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight text-balance">
            Quem está por trás do M.A.P.A. do Acolhimento®
          </h2>
          <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-[#56C45F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#68C9EA]" />
            <span className="h-1.5 w-10 rounded-full bg-[#F9DC3F]" />
            <span className="h-1.5 w-10 rounded-full bg-[#FA4E74]" />
          </div>
        </div>

        {/* CARD 1: Fabrine Fernandes */}
        <article className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl bg-white border border-stone-200/80 flex flex-col lg:flex-row items-stretch">
          {/* Left: Fabrine Portrait */}
          <div className="relative w-full lg:w-[40%] min-h-[420px] lg:min-h-[580px] bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950 flex flex-col justify-end overflow-hidden">
            {!fabrineImgError ? (
              <img
                src={MAPA_MEDIA.fabrinePhoto}
                alt={FABRINE_BIO.name}
                referrerPolicy="no-referrer"
                onError={() => setFabrineImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                <span className="font-script text-4xl text-white">{FABRINE_BIO.name}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

            {/* Credential Card on photo bottom */}
            <div className="relative z-10 m-5 sm:m-6 p-4 rounded-xl bg-white/95 backdrop-blur-sm border border-[#F9DC3F]/60 shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F9DC3F]/25 border border-[#E2B528]/50 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#B8860B]" />
              </div>
              <div>
                <p className="font-brand font-extrabold text-xs sm:text-sm text-[#412213]">
                  {FABRINE_BIO.credentialTitle}
                </p>
                <p className="text-[11px] text-[#606060] leading-snug mt-0.5">
                  {FABRINE_BIO.credentialSub}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Fabrine Bio */}
          <div className="w-full lg:w-[60%] bg-white p-6 sm:p-10 md:p-12 flex flex-col justify-center">
            <span className="inline-block text-xs sm:text-sm font-brand font-black text-[#D9365B] uppercase tracking-wider mb-1">
              {FABRINE_BIO.eyebrow}
            </span>

            <h3 className="font-script text-3xl sm:text-4xl md:text-[44px] text-[#412213] leading-tight">
              {FABRINE_BIO.title}
            </h3>

            <div className="mt-3 mb-6 flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full bg-[#56C45F]" />
              <span className="h-1.5 w-12 rounded-full bg-[#68C9EA]" />
              <span className="h-1.5 w-12 rounded-full bg-[#F9DC3F]" />
              <span className="h-1.5 w-12 rounded-full bg-[#FA4E74]" />
            </div>

            <div className="space-y-4 text-[#606060] text-xs sm:text-sm md:text-[15px] leading-relaxed font-normal">
              <p>{FABRINE_BIO.p1}</p>
              <p>{FABRINE_BIO.p2}</p>
            </div>

            {/* 2 Pillar Highlights (Yellow & Blue matching Fabrine's bio card) */}
            <div className="mt-7 pt-6 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FFFDF4] border border-[#F9DC3F]/60 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F9DC3F]/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#B8860B]" />
                </div>
                <div>
                  <h4 className="font-brand font-extrabold text-xs sm:text-sm text-[#412213]">
                    {FABRINE_BIO.highlights[0].title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#606060] leading-snug mt-0.5">
                    {FABRINE_BIO.highlights[0].description}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F4FBFE] border border-[#68C9EA]/50 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#68C9EA]/25 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-[#1E88B0]" />
                </div>
                <div>
                  <h4 className="font-brand font-extrabold text-xs sm:text-sm text-[#412213]">
                    {FABRINE_BIO.highlights[1].title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#606060] leading-snug mt-0.5">
                    {FABRINE_BIO.highlights[1].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* CARD 2: Compact Box da Pati (~40% height, Easy Byz Creator — Desenvolvedora do Sistema) */}
        <article
          id="sobre-easybyz"
          className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-white border border-amber-900/12 flex flex-col sm:flex-row items-stretch"
        >
          {/* Left: Compact Pati Portrait */}
          <div className="relative w-full sm:w-[26%] min-h-[210px] sm:min-h-[235px] bg-gradient-to-br from-[#2d160c] via-[#412213] to-[#201009] flex flex-col justify-between overflow-hidden shrink-0">
            {!patiImgError ? (
              <>
                <img
                  src={MAPA_MEDIA.patiPhoto}
                  alt={PATI_BIO.name}
                  referrerPolicy="no-referrer"
                  onError={() => setPatiImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="relative z-10 p-3.5 self-start">
                  <EasyByzLightbulbIcon
                    className="w-5 h-7 drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]"
                    color="#ffffff"
                  />
                </div>
                <div className="relative z-10 mt-auto p-4 text-white">
                  <span className="block font-script text-xl sm:text-2xl text-amber-300 leading-none drop-shadow">
                    {PATI_BIO.name}
                  </span>
                  <p className="font-brand font-bold text-[10px] text-stone-200 uppercase tracking-wider mt-1 drop-shadow">
                    {PATI_BIO.role}
                  </p>
                </div>
              </>
            ) : (
              <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-5 text-center">
                <EasyByzLightbulbIcon className="w-6 h-9 mb-2" color="#ffffff" />
                <span className="font-script text-2xl text-amber-300">{PATI_BIO.name}</span>
                <span className="text-[11px] text-stone-200 mt-0.5">{PATI_BIO.role}</span>
              </div>
            )}
          </div>

          {/* Right: Concise, focused expertise & M.A.P.A. engineering copy */}
          <div className="w-full sm:w-[74%] bg-white p-5 sm:p-7 flex flex-col justify-center">
            <span className="inline-block text-[11px] font-brand font-black text-[#de8a27] uppercase tracking-wider mb-0.5">
              {PATI_BIO.eyebrow}
            </span>

            <h3 className="font-script text-2xl sm:text-3xl text-[#412213] leading-snug">
              {PATI_BIO.title}
            </h3>

            <div className="mt-1.5 mb-3">
              <BrushStrokeUnderline className="w-20 h-2" color="#412213" />
            </div>

            <div className="space-y-2.5 text-[#606060] text-xs sm:text-[13px] leading-relaxed font-normal">
              <p>{PATI_BIO.p1}</p>
              <p>{PATI_BIO.p2}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
