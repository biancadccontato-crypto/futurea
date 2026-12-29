export type ServiceOption =
  | 'IA e automações'
  | 'Site ou página de vendas'
  | 'App ou sistema'
  | 'Ainda não sei';

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  buttonLabel: string;
  formServiceValue: ServiceOption;
  featured?: boolean;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'futurea',
  whatsappNumber: '5554999558923',
  instagramUrl: 'https://www.instagram.com/futureatech',
  portfolioUrl: 'https://futureatech.ai.studio',

  meta: {
    title: 'futurea | IA, automações, sites e sistemas para empresas',
    description:
      'Automatize tarefas repetitivas e tenha site ou sistema sob medida. Peça um diagnóstico gratuito.',
  },

  nav: {
    links: [
      { label: 'Serviços', href: '#servicos' },
      { label: 'Como funciona', href: '#como-funciona' },
      { label: 'Dúvidas', href: '#duvidas' },
    ],
    ctaLabel: 'Diagnóstico gratuito',
    openMenuLabel: 'Abrir menu',
    closeMenuLabel: 'Fechar menu',
  },

  hero: {
    title: 'Sua empresa não pode depender de tarefa *manual*',
    description:
      'Criamos automações com IA, sites e sistemas sob medida para o trabalho repetitivo andar sozinho e a sua equipe cuidar do que importa.',
    primaryCta: 'Quero meu diagnóstico gratuito',
    secondaryCta: 'Ver serviços',
    flowSteps: [
      { id: 'pedido', label: 'Pedido recebido' },
      { id: 'ia', label: 'IA organiza os dados' },
      { id: 'planilha', label: 'Planilha atualizada' },
      { id: 'cliente', label: 'Cliente avisado' },
    ],
  },

  problems: {
    title: 'Isso acontece *aí*?',
    items: [
      {
        number: '01',
        title: 'Tarefas repetitivas tomam horas',
        description:
          'Copiar dados, preencher planilhas e responder sempre a mesma coisa.',
      },
      {
        number: '02',
        title: 'Demandas ficam de lado',
        description: 'O urgente passa na frente e o resto se acumula.',
      },
      {
        number: '03',
        title: 'Entregas atrasam',
        description: 'O trabalho para à espera de uma etapa manual.',
      },
      {
        number: '04',
        title: 'Se alguém falta, tudo para',
        description: 'Só uma pessoa sabe fazer, e ninguém consegue cobrir.',
      },
    ] as ProblemItem[],
    closingLine: 'Se você marcou pelo menos um, dá para melhorar.',
  },

  services: {
    title: 'O que a futurea faz por *você*',
    items: [
      {
        id: 'ia-automacoes',
        title: 'IA e automações',
        description:
          'Para tarefas operacionais que se repetem, tomam tempo e não podem depender de uma pessoa só.',
        bullets: [
          'Atendimento e respostas frequentes',
          'Planilhas, relatórios e cadastros',
          'Avisos, prazos e cobranças',
          'Integração entre as ferramentas que você já usa',
        ],
        buttonLabel: 'Quero automatizar',
        formServiceValue: 'IA e automações',
        featured: true,
      },
      {
        id: 'site-vendas',
        title: 'Site profissional e página de vendas',
        description:
          'Para sua empresa ser encontrada, passar confiança e transformar visita em contato.',
        bullets: [
          'Visual com a cara da sua marca',
          'Feito para celular',
          'Botão direto para o WhatsApp',
        ],
        buttonLabel: 'Quero meu site',
        formServiceValue: 'Site ou página de vendas',
      },
      {
        id: 'app-sistema',
        title: 'Seu próprio app ou sistema',
        description:
          'Para quando a planilha não dá mais conta e nenhum programa pronto serve.',
        bullets: [
          'Feito para o jeito que você trabalha',
          'Acesso para a equipe',
          'Informações em um só lugar',
        ],
        buttonLabel: 'Quero meu sistema',
        formServiceValue: 'App ou sistema',
      },
    ] as ServiceCardItem[],
  },

  beforeAfter: {
    title: 'O mesmo trabalho, com menos *esforço*',
    toggleLabels: {
      before: 'Hoje',
      after: 'Com automação',
    },
    beforeSteps: [
      'Alguém lê cada mensagem',
      'Copia os dados para a planilha',
      'Lembra de avisar o cliente',
      'Se essa pessoa falta, tudo espera',
    ],
    afterSteps: [
      'A mensagem é lida e organizada',
      'A planilha se atualiza',
      'O cliente recebe o aviso',
      'A equipe só confere e decide',
    ],
    caption: 'Exemplo ilustrativo.',
  },

  howItWorks: {
    title: 'Do problema à solução em quatro *passos*',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico gratuito',
        description: 'Você conta o que toma tempo na sua empresa.',
      },
      {
        number: '02',
        title: 'Proposta',
        description: 'Você recebe a solução, o prazo e o valor antes de decidir.',
      },
      {
        number: '03',
        title: 'Criação',
        description: 'Construímos e você testa antes de usar no dia a dia.',
      },
      {
        number: '04',
        title: 'Entrega',
        description: 'Você e sua equipe aprendem a usar.',
      },
    ] as ProcessStepItem[],
  },

  about: {
    title: 'Tecnologia com gente por *perto*',
    text: 'Sou Bianca De Carvalho, estudante de Ciência da Computação. Criei a futurea para levar IA e tecnologia a empresas que precisam de soluções simples, que funcionem na rotina.',
    portfolioLinkLabel: 'Conheça meu portfólio',
  },

  faq: {
    title: 'Dúvidas',
    items: [
      {
        id: 'entender-tecnologia',
        question: 'Preciso entender de tecnologia?',
        answer:
          'Não. Você explica como trabalha hoje e nós cuidamos da parte técnica.',
      },
      {
        id: 'substituir-equipe',
        question: 'A automação vai substituir minha equipe?',
        answer:
          'A ideia é tirar o trabalho repetitivo das pessoas. As decisões continuam com a sua equipe.',
      },
      {
        id: 'quanto-custa',
        question: 'Quanto custa?',
        answer:
          'Depende do que você precisa. O diagnóstico é gratuito e você recebe o valor antes de decidir.',
      },
      {
        id: 'quanto-tempo',
        question: 'Quanto tempo leva?',
        answer: 'Varia com o projeto. O prazo vai na proposta.',
      },
      {
        id: 'ferramentas-atuais',
        question: 'Funciona com as ferramentas que já uso?',
        answer: 'Em muitos casos, sim. Verificamos isso no diagnóstico.',
      },
    ] as FaqItem[],
  },

  diagnosis: {
    title: 'O que está tomando o seu *tempo*?',
    fields: {
      name: {
        label: 'Nome',
        placeholder: 'Seu nome',
        error: 'Informe seu nome.',
      },
      company: {
        label: 'Empresa (opcional)',
        placeholder: 'Nome da empresa',
      },
      service: {
        label: 'Serviço',
        error: 'Escolha um serviço.',
        options: [
          'IA e automações',
          'Site ou página de vendas',
          'App ou sistema',
          'Ainda não sei',
        ] as ServiceOption[],
      },
      description: {
        label: 'O que você quer resolver?',
        placeholder: 'Conte em poucas linhas o que hoje toma mais tempo.',
        error: 'Conte o que você quer resolver.',
      },
    },
    submitLabel: 'Enviar pelo WhatsApp',
    privacyNote:
      'O WhatsApp abre com a mensagem pronta. Este site não guarda seus dados.',
  },

  mobileBar: {
    ctaLabel: 'Diagnóstico gratuito',
  },

  footer: {
    instagramLabel: 'Instagram',
    whatsappLabel: 'WhatsApp',
    copyright: '© 2026 futurea',
  },
} as const;

export function buildWhatsAppMessage(params: {
  name: string;
  company?: string;
  service: string;
  description: string;
}): string {
  const cleanName = params.name.trim();
  const cleanCompany = params.company?.trim() ?? '';
  const cleanService = params.service.trim();
  const cleanDescription = params.description.trim();

  const intro = cleanCompany
    ? `Oi! Sou ${cleanName}, da empresa ${cleanCompany}.`
    : `Oi! Sou ${cleanName}.`;

  return `${intro} Tenho interesse em ${cleanService}. Quero resolver: ${cleanDescription}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const rawNumber = SITE_CONFIG.whatsappNumber.trim();
  const normalizedNumber = /\d/.test(rawNumber)
    ? rawNumber.replace(/\D/g, '')
    : rawNumber;

  const base = `https://wa.me/${normalizedNumber}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
