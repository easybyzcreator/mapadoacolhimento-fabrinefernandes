import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { MAPA_CONTACT, buildFabrineWhatsAppUrl } from '../../data/mapaData';

const PROFILE_OPTIONS = [
  'Escola / Coordenação / AEE',
  'Clínica / Consultório / Terapeuta',
  'Espaço Recreativo / Academia / Rede de Apoio',
  'Profissional Liberal / Outro',
];

const VERSION_OPTIONS = [
  'M.A.P.A. Kids & Teens',
  'M.A.P.A. Adultos',
  'M.A.P.A. Híbrido (Crianças, Adolescentes e Adultos)',
  'Quero ajuda da Fabrine para escolher a melhor versão',
];

export const MapaContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const [profile, setProfile] = useState(PROFILE_OPTIONS[0]);
  const [version, setVersion] = useState(VERSION_OPTIONS[2]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const directWhatsappHref = buildFabrineWhatsAppUrl(
    'Olá Fabrine! Quero saber como adquirir o M.A.P.A. do Acolhimento®.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor, informe seu nome para iniciarmos o atendimento.');
      return;
    }
    setError('');

    const lines = [
      `Olá Fabrine! Meu nome é ${name.trim()}.`,
      institution.trim() ? `Instituição / Consultório: ${institution.trim()}` : null,
      `Perfil: ${profile}`,
      `Versão de interesse: ${version}`,
      notes.trim() ? `Observações: ${notes.trim()}` : null,
      'Gostaria de saber como adquirir e configurar o M.A.P.A. do Acolhimento®!',
    ].filter(Boolean);

    const url = buildFabrineWhatsAppUrl(lines.join('\n'));
    setSubmittedHref(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contato"
      className="relative w-full py-16 sm:py-24 bg-white px-4 sm:px-6 text-[#2c1810]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: How to Acquire + Direct WhatsApp */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-stone-900 text-stone-100 rounded-2xl p-7 sm:p-10 shadow-xl border border-white/10">
            <div>
              <span className="font-brand font-black text-xs uppercase tracking-wider text-[#56C45F]">
                Como Adquirir o Sistema
              </span>
              <h2 className="font-script text-4xl sm:text-5xl text-white leading-tight mt-2">
                Fale direto com a Fabrine Fernandes
              </h2>
              <div className="mt-3 mb-6 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-8 rounded-full bg-[#56C45F]" />
                <span className="h-1.5 w-8 rounded-full bg-[#68C9EA]" />
                <span className="h-1.5 w-8 rounded-full bg-[#F9DC3F]" />
                <span className="h-1.5 w-8 rounded-full bg-[#FA4E74]" />
              </div>

              <p className="text-stone-300 text-sm leading-relaxed mb-7">
                Leve previsibilidade, segurança e acolhimento real para sua escola, clínica ou
                atendimento particular. Nosso atendimento é humano e direto pelo WhatsApp.
              </p>

              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#68C9EA] text-white font-brand font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    1
                  </span>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                    <strong className="text-white">Escolha sua versão:</strong> Kids &amp; Teens,
                    Adultos ou Híbrido conforme o público que você atende.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#F9DC3F] text-stone-950 font-brand font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    2
                  </span>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                    <strong className="text-white">Tire dúvidas no WhatsApp:</strong> alinhe a
                    quantidade de cadastros e detalhes do contrato anual.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#FA4E74] text-white font-brand font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    3
                  </span>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                    <strong className="text-white">Configuração personalizada:</strong> receba seu
                    M.A.P.A. pronto para enviar às famílias e usar com sua equipe.
                  </p>
                </li>
              </ol>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="font-brand font-bold text-[11px] uppercase tracking-wider text-[#56C45F] mb-2">
                WhatsApp Oficial · Fabrine Fernandes
              </p>
              <a
                href={directWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-[#2E8B3A] hover:bg-[#257430] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{MAPA_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Guided Inquiry Form -> WhatsApp */}
          <div className="lg:col-span-7 bg-[#F7FBF8] rounded-2xl border border-[#56C45F]/35 p-7 sm:p-10 shadow-xl flex flex-col justify-center">
            <h3 className="font-brand font-black text-xl sm:text-2xl text-[#412213] mb-1.5">
              Solicitar aquisição do M.A.P.A. do Acolhimento®
            </h3>
            <p className="text-[#606060] text-xs sm:text-sm mb-6 leading-relaxed">
              Preencha os campos abaixo para iniciar o atendimento já com todas as informações
              organizadas no WhatsApp da Fabrine.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-brand font-bold text-xs text-[#412213] mb-1.5"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ex: Maria Clara Silva"
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#2c1810] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#56C45F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-institution"
                    className="block font-brand font-bold text-xs text-[#412213] mb-1.5"
                  >
                    Escola, clínica ou espaço (opcional)
                  </label>
                  <input
                    id="contact-institution"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Ex: Clínica Integrar"
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#2c1810] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#56C45F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-profile"
                    className="block font-brand font-bold text-xs text-[#412213] mb-1.5"
                  >
                    Qual é o seu perfil?
                  </label>
                  <select
                    id="contact-profile"
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#2c1810] focus:outline-none focus:ring-2 focus:ring-[#56C45F] cursor-pointer"
                  >
                    {PROFILE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-version"
                    className="block font-brand font-bold text-xs text-[#412213] mb-1.5"
                  >
                    Versão de interesse
                  </label>
                  <select
                    id="contact-version"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#2c1810] focus:outline-none focus:ring-2 focus:ring-[#56C45F] cursor-pointer"
                  >
                    {VERSION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block font-brand font-bold text-xs text-[#412213] mb-1.5"
                >
                  Dúvida ou quantidade estimada de cadastros (opcional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Conte brevemente sobre sua rotina ou quantos alunos/pacientes você atende..."
                  className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-[#2c1810] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#56C45F] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-[#D9365B]">
                  {error}
                </p>
              )}

              {submittedHref && (
                <div className="p-4 rounded-xl bg-[#56C45F]/15 border border-[#56C45F]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2c1810]">
                    <CheckCircle2 className="w-4 h-4 text-[#2E8B3A] shrink-0" />
                    <span>Mensagem pronta para envio no WhatsApp da Fabrine!</span>
                  </div>
                  <a
                    href={submittedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-brand font-black text-xs uppercase tracking-wider text-[#2E8B3A] hover:text-[#21662A] whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Abrir WhatsApp</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-3.5 sm:px-6 rounded-full bg-[#FA4E74] hover:bg-[#E1385E] text-white font-brand font-black text-[10px] sm:text-sm uppercase tracking-normal sm:tracking-wider leading-tight text-center shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Enviar para o WhatsApp da Fabrine</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
