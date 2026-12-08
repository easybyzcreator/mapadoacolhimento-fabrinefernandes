import heroEscolaImg from '../assets/images/hero_mapa_acolhimento_escola_1796669596205.jpg';
import heroClinicaImg from '../assets/images/hero_mapa_clinica_familia_1796669597115.jpg';
import heroSensorialImg from '../assets/images/hero_mapa_espaco_sensorial_1796669596298.jpg';
import logoMapaTransparentImg from '../assets/images/logo_mapa_acolhimento_transparent.png';

export const FABRINE_PALETTE = {
  pink: '#FA4E74',
  pinkDark: '#D9365B',
  yellow: '#F9DC3F',
  yellowDark: '#C49312',
  blue: '#68C9EA',
  blueDark: '#1E88B0',
  green: '#56C45F',
  greenDark: '#2E8B3A',
  gray: '#606060',
  white: '#FFFFFF',
};

export const MAPA_MEDIA = {
  logoMapa: logoMapaTransparentImg,
  logoEasyByz: 'https://raw.githubusercontent.com/easybyzcreator/imagens/3906a52a605b219753779f3a02d08db05c3b1164/logo%20easy%20byz%20-%20fundo%20transparente.png',
  pwaIcon: 'https://raw.githubusercontent.com/easybyzcreator/imagens/229ca1b0c4f25d43e8b53910aa6946a780bd7437/capa%20hibrido.png',
  fabrinePhoto: 'https://raw.githubusercontent.com/easybyzcreator/imagens/70e071ad3f13a724028b3514563ce0c77a46a7db/fabrine.png',
  patiPhoto: 'https://raw.githubusercontent.com/easybyzcreator/imagens/8a7890242a8d8be320ebb181a2cdbdc53086b479/pati%20ebc.png',
  mapaKids: 'https://raw.githubusercontent.com/easybyzcreator/imagens/70e071ad3f13a724028b3514563ce0c77a46a7db/mapa%20kids.png',
  mapaAdulto: 'https://raw.githubusercontent.com/easybyzcreator/imagens/70e071ad3f13a724028b3514563ce0c77a46a7db/mapa%20adulto.png',
  mapaHibrido: 'https://raw.githubusercontent.com/easybyzcreator/imagens/229ca1b0c4f25d43e8b53910aa6946a780bd7437/capa%20hibrido.png',
  heroEscola: heroEscolaImg,
  heroClinica: heroClinicaImg,
  heroSensorial: heroSensorialImg,
};

export const MAPA_CONTACT = {
  brandName: 'M.A.P.A. do Acolhimento®',
  authorName: 'Fabrine Fernandes',
  authorRole: 'Neuropsicopedagoga Clínica e Institucional · ABPp 1242',
  whatsappNumber: '5519971242720',
  whatsappDisplay: '+55 19 97124-2720',
  whatsappBaseUrl: 'https://wa.me/5519971242720',
  instagramUrl: 'https://www.instagram.com/psicofabrinefernandes/',
  easyByzUrl: 'https://www.easybyzcreator.com',
  youtubeVideoId: 'kkZLmdGEXe8',
  youtubeUrl: 'https://www.youtube.com/watch?v=kkZLmdGEXe8',
  driveVideoId: '1864g20K_hwYGkYaXKGHOVcjol1g2uaFo',
  drivePreviewUrl: 'https://drive.google.com/file/d/1864g20K_hwYGkYaXKGHOVcjol1g2uaFo/preview',
  driveViewUrl: 'https://drive.google.com/file/d/1864g20K_hwYGkYaXKGHOVcjol1g2uaFo/view',
  liveLaunchVideoId: '1RWoTam4Ibg79Zqw1rluC7UAjm_ilRMiW',
  liveLaunchPreviewUrl: 'https://drive.google.com/file/d/1RWoTam4Ibg79Zqw1rluC7UAjm_ilRMiW/preview',
  liveLaunchViewUrl: 'https://drive.google.com/file/d/1RWoTam4Ibg79Zqw1rluC7UAjm_ilRMiW/view',
};

export function buildFabrineWhatsAppUrl(message: string): string {
  return `${MAPA_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface MapaHeroSlide {
  id: number;
  scriptHeading: string;
  subtitle: string;
  bgImage: string;
  buttonText: string;
  targetSection: string;
}

export const MAPA_HERO_SLIDES: MapaHeroSlide[] = [
  {
    id: 1,
    scriptHeading: 'Transforme o Primeiro Contato em Conexão',
    subtitle:
      'M.A.P.A. do Acolhimento® por Fabrine Fernandes: o mapeamento digital estratégico para eliminar lacunas de informação e acolher pessoas neurodivergentes com segurança desde o primeiro minuto.',
    bgImage: MAPA_MEDIA.heroEscola,
    buttonText: 'CONHECER O M.A.P.A.',
    targetSection: 'o-que-e',
  },
  {
    id: 2,
    scriptHeading: 'Antes da Crise, Existe um Sinal que Quase Ninguém Vê',
    subtitle:
      'A crise não começa quando o aluno ou paciente explode. Antecipe gatilhos sensoriais, prepare o ambiente e promova intervenções preventivas e respeitosas.',
    bgImage: MAPA_MEDIA.heroClinica,
    buttonText: 'ASSISTIR AOS VÍDEOS',
    targetSection: 'videos',
  },
  {
    id: 3,
    scriptHeading: 'Menos Improviso.\nMais Preparo para Acolher.',
    subtitle:
      'Versões Kids & Teens, Adultos e Híbrido para escolas, AEE, clínicas, terapeutas, espaços recreativos, academias e redes de apoio.',
    bgImage: MAPA_MEDIA.heroSensorial,
    buttonText: 'VER VERSÕES E PLANOS',
    targetSection: 'planos',
  },
];

export const ICEBERG_SIGNALS = [
  {
    number: '1',
    title: 'Mudança no tônus',
    description: 'O corpo fica mole e caído, ou duro e tenso.',
  },
  {
    number: '2',
    title: 'Fuga do olhar e isolamento',
    description: 'Se afasta do grupo, evita contato, "desliga".',
  },
  {
    number: '3',
    title: 'Aumento de estereotipias',
    description: 'Balançar, bater as mãos, repetir sons ou movimentos com mais intensidade.',
  },
];

export const PRACTICAL_ACTIONS = [
  {
    step: '01',
    title: 'Antecipe',
    description: 'Mostre o que vem a seguir: agenda visual, relógio, aviso antes da transição.',
  },
  {
    step: '02',
    title: 'Reduza estímulos',
    description: 'Menos barulho, luz e movimento por perto. Ofereça um canto tranquilo.',
  },
  {
    step: '03',
    title: 'Ofereça regulação',
    description: 'Pausa combinada, respiração, objeto sensorial ou tarefa de movimento.',
  },
];

export const MAPA_PILLARS_THREE = [
  {
    number: '01',
    title: 'Instrumento de observação',
    description:
      'Mapeamento estruturado de sensibilidades, gatilhos e comunicação para observar e acolher de forma organizada.',
  },
  {
    number: '02',
    title: 'Ficha de conhecimento individual',
    description: 'O perfil de cada aluno ou paciente, registrado e acessível.',
  },
  {
    number: '03',
    title: 'Roteiro de fechamento',
    description: 'Um caminho claro para encerrar o atendimento com segurança.',
  },
];

export const INDISPENSABLE_POINTS = [
  {
    title: 'Sensibilidades Sensoriais',
    description: 'Sons, luzes, texturas e estressores ambientais.',
  },
  {
    title: 'Seletividade Alimentar e Preferências',
    description: 'O que traz conforto e o que gera aversão.',
  },
  {
    title: 'Canais de Comunicação',
    description: 'Como a pessoa se expressa e compreende o ambiente ao seu redor.',
  },
  {
    title: 'Gatilhos e Sinais de Sobrecarga',
    description: 'Previsibilidade de itens que podem provocar crises ou desorganização.',
  },
  {
    title: 'Interesses e Hiperfocos',
    description: 'Elementos reguladores que facilitam a criação de um vínculo afetivo e seguro desde o primeiro minuto.',
  },
];

export const SAFETY_BENEFITS = [
  {
    title: 'Antecipe-se aos gatilhos',
    description: 'Antecipe-se aos gatilhos de crise e promova intervenções preventivas e respeitosas.',
  },
  {
    title: 'Preparo do ambiente',
    description: 'Prepare o ambiente com antecedência, removendo distratores e incluindo elementos reguladores.',
  },
  {
    title: 'Construa um vínculo inabalável',
    description: 'Ofereça um acolhimento genuinamente humanizado e focado na singularidade de cada indivíduo.',
  },
];

export const ECOSYSTEM_AUDIENCES = [
  {
    id: 'escolas',
    title: 'Escolas & AEE',
    description:
      'Ofereça um primeiro passo para organizar a adaptação escolar de forma humanizada, segura e preparada antes mesmo do sininho tocar.',
    image: MAPA_MEDIA.heroEscola,
    doodleRays: true,
  },
  {
    id: 'clinicas',
    title: 'Clínicas & Terapeutas',
    description:
      'Garanta atendimentos mais previsíveis, acelere a criação do vínculo e elimine os pontos cegos do primeiro contato.',
    image: MAPA_MEDIA.heroClinica,
    doodleRays: false,
  },
  {
    id: 'espacos',
    title: 'Espaços & Redes de Apoio',
    description:
      'Espaços recreativos, academias, profissionais liberais e redes de apoio: a ponte perfeita para garantir que as necessidades do seu filho ou acolhido sejam respeitadas em qualquer ambiente.',
    image: MAPA_MEDIA.heroSensorial,
    doodleRays: true,
  },
];

export interface MapaPlanOption {
  id: string;
  label: string;
  setupFee: string;
  monthlyFee: string;
}

export interface MapaVersionCard {
  id: string;
  audienceLabel: string;
  title: string;
  image: string;
  summary: string;
  forWhom: string;
  deliverables: {
    title: string;
    description: string;
  }[];
  plans: MapaPlanOption[];
  contractNote: string;
  featured?: boolean;
}

const STANDARD_PLANS: MapaPlanOption[] = [
  { id: 'ate-30', label: 'Até 30 cadastros', setupFee: '3 x R$ 138,00', monthlyFee: 'R$ 69,90' },
  { id: '31-50', label: '31 a 50 cadastros', setupFee: '3 x R$ 221,00', monthlyFee: 'R$ 74,90' },
  { id: '51-100', label: '51 a 100 cadastros', setupFee: '3 x R$ 261,00', monthlyFee: 'R$ 97,00' },
  { id: '101-300', label: '101 a 300 cadastros', setupFee: '3 x R$ 433,00', monthlyFee: 'R$ 263,00' },
  { id: '301-500', label: '301 a 500 cadastros', setupFee: '3 x R$ 653,00', monthlyFee: 'R$ 476,00' },
  { id: '501-1000', label: '501 a 1000 cadastros', setupFee: '4 x R$ 673,50', monthlyFee: 'R$ 897,00' },
  { id: '1001-2500', label: '1001 a 2500 cadastros', setupFee: '5 x R$ 898,20', monthlyFee: 'R$ 1.998,00' },
];

const HYBRID_PLANS: MapaPlanOption[] = [
  { id: 'ate-30', label: 'Até 30 cadastros', setupFee: '3 x R$ 223,00', monthlyFee: 'R$ 99,90' },
  { id: '31-50', label: '31 a 50 cadastros', setupFee: '3 x R$ 306,00', monthlyFee: 'R$ 118,90' },
  { id: '51-100', label: '51 a 100 cadastros', setupFee: '3 x R$ 348,00', monthlyFee: 'R$ 149,80' },
  { id: '101-300', label: '101 a 300 cadastros', setupFee: '3 x R$ 523,00', monthlyFee: 'R$ 331,00' },
  { id: '301-500', label: '301 a 500 cadastros', setupFee: '3 x R$ 743,00', monthlyFee: 'R$ 527,00' },
  { id: '501-1000', label: '501 a 1000 cadastros', setupFee: '3 x R$ 988,00', monthlyFee: 'R$ 987,00' },
  { id: '1001-2500', label: '1001 a 2500 cadastros', setupFee: '5 x R$ 952,20', monthlyFee: 'R$ 2.238,00' },
];

export const MAPA_VERSIONS: MapaVersionCard[] = [
  {
    id: 'kids-teens',
    audienceLabel: 'Crianças e Adolescentes',
    title: 'M.A.P.A. Kids & Teens',
    image: MAPA_MEDIA.mapaKids,
    summary:
      'Perfeito para profissionais e instituições que lidam com o neurodesenvolvimento infanto-juvenil e precisam de um protocolo claro e seguro de acolhimento e manejo diário.',
    forWhom:
      'Clínicas de Psicopedagogia, Psicologia, Terapia Ocupacional, Fonoaudiologia, Escolas (Sala de aula comum e AEE), Professores e Profissionais de Apoio.',
    deliverables: [
      {
        title: 'Eliminação de Gatilhos',
        description:
          'Saiba exatamente o que a criança abomina (sons, luzes, toques específicos) antes mesmo de ela entrar pela porta.',
      },
      {
        title: 'Uso Estratégico de Hiperfocos',
        description:
          'Descubra os interesses específicos (ex: dinossauros, carros) para engajar e conectar com o paciente imediatamente.',
      },
      {
        title: 'Protocolo de Segurança Anticrise',
        description:
          'Mapeia os sinais sutis de alerta (como agitar as mãos ou cobrir ouvidos) e define estratégias de autorregulação imediata, evitando abordagens inadequadas.',
      },
    ],
    plans: STANDARD_PLANS,
    contractNote: 'Contrato anual com renovação automática',
  },
  {
    id: 'adultos',
    audienceLabel: 'Somente Adultos',
    title: 'M.A.P.A. Adultos',
    image: MAPA_MEDIA.mapaAdulto,
    summary:
      'Estruturação estratégica e mapeamento de perfil para o público adulto. Focado em autonomia, regulação sensorial e respeito à individualidade, otimizando o tempo de consulta e direcionando a conduta profissional com máxima precisão.',
    forWhom:
      'Terapeutas, Psicólogos, Psiquiatras, Neurologistas e Profissionais de Saúde e Desenvolvimento Humano que atendem adultos neurodivergentes (TEA, TDAH, TPS).',
    deliverables: [
      {
        title: 'Otimização de Tempo',
        description:
          'Substitui anamneses longas por um painel visual de leitura rápida com o que realmente importa para a conduta diária.',
      },
      {
        title: 'Mapeamento de Sensibilidades',
        description:
          'Identifica fatores ambientais e corporais (hiper ou hiposensibilidade) que afetam o foco e a regulação emocional do adulto no ambiente.',
      },
      {
        title: 'Comunicação Eficaz',
        description:
          'Ajusta os canais preferenciais de interação desde a primeira sessão, diminuindo a ansiedade do cliente.',
      },
    ],
    plans: STANDARD_PLANS,
    contractNote: 'Contrato anual com renovação automática',
  },
  {
    id: 'hibrido',
    audienceLabel: 'Crianças, Adolescentes e Adultos',
    title: 'M.A.P.A. Híbrido',
    image: MAPA_MEDIA.mapaHibrido,
    summary:
      'A solução completa para profissionais e clínicas que atendem todas as faixas etárias. Flexibilidade total para alternar entre perfis infanto-juvenis e adultos dentro de uma única plataforma centralizada.',
    forWhom:
      'Centros de Atendimento Multidisciplinar, Clínicas Integradas, Escolas em geral, profissionais autônomos com esteira de atendimento mista.',
    deliverables: [
      {
        title: 'Centralização Absoluta',
        description:
          'Reúne as ferramentas de segurança infanto-juvenil e os critérios de regulação e autonomia adulta em uma única interface.',
      },
      {
        title: 'Fim da Desorganização Visual',
        description:
          'Toda a sua equipe alinhada. Qualquer profissional consegue ler e compreender o histórico de qualquer paciente em menos de 3 minutos.',
      },
      {
        title: 'Escalabilidade do Negócio',
        description:
          'Permite expandir o escopo da sua clínica sem a necessidade de assinar múltiplos sistemas diferentes.',
      },
    ],
    plans: HYBRID_PLANS,
    contractNote: 'Contrato anual com renovação automática',
    featured: true,
  },
];

export const FABRINE_BIO = {
  eyebrow: 'Sobre Fabrine · Metodologia',
  title: 'Uma trajetória dedicada ao desenvolvimento humano e à aprendizagem',
  name: 'Fabrine Fernandes',
  credentialTitle: 'Fabrine Fernandes · Neuropsicopedagoga',
  credentialSub: 'Registro Ativo na Associação Nacional de Psicopedagogia – ABPp 1242',
  p1: 'Sou mãe coruja da Júlia e do Júlio, líder de projetos com crianças, apaixonada por música, Palestrante e Neuropsicopedagoga Clínica e Institucional com mais de 24 anos de experiência em educação. Minha atuação foca na área da aprendizagem, área em que sou dedicada, criteriosa e intensa, acredito que mais do que rótulos ou diagnósticos, minha missão é com pessoas, gosto de olhar para o que está por trás do diagnóstico.',
  p2: 'Possuo uma ampla formação nas áreas de Educação Inclusiva, Neuropsicopedagogia/Psicopedagogia, AEE - Atendimento Educacional Especializado, com certificações em TDAH, Dislexia, Alfabetização, capacitação em ABA (AT, ABA na prática, Manejo de comportamentos), Sistema de Avaliação/Rastreio Padronizado do TEA (Autismo) e em constante capacitação, pois acredito que devemos sempre buscar aprimoramento e atendimento de excelência em tudo que fazemos.',
  highlights: [
    {
      title: 'Ciência e Evidências',
      description: 'Intervenções baseadas em evidências trazidas pela neurociência.',
    },
    {
      title: 'Olhar Multidisciplinar',
      description: 'Intermediação constante com a escola e terapeutas da criança.',
    },
  ],
};

export const PATI_BIO = {
  eyebrow: 'Sobre Easy Byz · Desenvolvedora do Sistema',
  title: 'A tecnologia que dá vida à metodologia do M.A.P.A.',
  name: 'Patrícia Guimarães (Pati)',
  role: 'Fundadora · Easy Byz Creator',
  p1: 'À frente da Easy Byz Creator, Pati une mais de 20 anos de experiência em operações complexas no turismo pedagógico, formação em Psicanálise e desenvolvimento de software sob medida para transformar rotinas sensíveis em plataformas simples e intuitivas.',
  p2: 'No M.A.P.A. do Acolhimento®, toda essa bagagem foi colocada a serviço da metodologia clínica e institucional de Fabrine Fernandes — criando um sistema leve, seguro e de leitura rápida para famílias, escolas, clínicas e terapeutas.',
};
