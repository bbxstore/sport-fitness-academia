export interface Schedule {
  day: string;
  hours: string;
}

export interface PricePlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

import { unitImages } from './assets';

export interface Unit {
  id: string;
  name: string;
  address: string;
  whatsapp: string;
  instagram?: string;
  description: string;
  image: string;
  schedules: Schedule[];
  pricing: PricePlan[];
  modalities: string[]; // IDs of modalities offered
}

export interface Modality {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'main-training' | 'group-classes' | 'martial-arts' | 'kids' | 'special' | 'aquatic';
  units: string[]; // IDs of units that offer this
  status?: 'confirmar' | 'active';
}

const DEFAULT_PRICING: PricePlan[] = [
  {
    name: 'Plano Mensal',
    price: 'R$ 99,90',
    features: ['Musculação', 'Cardio', 'Sem fidelidade'],
  },
  {
    name: 'Plano Anual',
    price: 'R$ 79,90',
    features: ['Musculação', 'Cardio', 'Cross Training', 'Fidelidade 12 meses'],
    isPopular: true,
  },
  {
    name: 'Plano VIP',
    price: 'R$ 129,90',
    features: ['Todas as modalidades', 'Acesso a todas as unidades', 'Avaliação física mensal'],
  }
];

const DEFAULT_SCHEDULES: Schedule[] = [
  { day: 'Segunda a Sexta', hours: '06:00 - 22:00' },
  { day: 'Sábado', hours: '08:00 - 14:00' },
  { day: 'Domingo e Feriados', hours: 'Fechado (Confirmar)' },
];

export const UNITS: Unit[] = [
  {
    id: 'engenho-de-dentro',
    name: 'Engenho de Dentro',
    address: 'Rua Gustavo Riedel, 230 - Engenho de Dentro',
    whatsapp: '5521980323306',
    description: 'Nossa unidade no coração do Engenho de Dentro, com amplo espaço e equipamentos de última geração.',
    image: unitImages['engenho-de-dentro'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'funcional', 'cross-training', 'ritmos', 'fitdance', 'hiit', 'jiu-jitsu', 'grappling', 'jiu-jitsu-infantil', 'pilates', 'natacao', 'hidroginastica']
  },
  {
    id: 'engenho-da-rainha',
    name: 'Engenho da Rainha',
    address: 'Estrada Adhemar Bebiano, 4801 - Engenho da Rainha',
    whatsapp: '5521992396934',
    description: 'Unidade estratégica no Engenho da Rainha, focada em resultados e bem-estar.',
    image: unitImages['engenho-da-rainha'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'jump', 'zumba', 'step-gap']
  },
  {
    id: 'caju',
    name: 'Caju',
    address: 'Rua General Sampaio, 58, Sobreloja 101 e 201 - Caju',
    whatsapp: '5521959356393',
    description: 'A Sport Fitness Caju oferece o melhor custo-benefício da região com infraestrutura completa.',
    image: unitImages['caju'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'zumba', 'localizada', 'muay-thai']
  },
  {
    id: 'maria-da-graca',
    name: 'Maria da Graça',
    address: 'Travessa Mendes da Silva, 60 - Maria da Graça',
    whatsapp: '5521994893942',
    description: 'Treine com os melhores profissionais em Maria da Graça. Ambiente motivador e seguro.',
    image: unitImages['maria-da-graca'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'funcional', 'ritmos', 'hiit', 'step-gap', 'muay-thai', 'judo-infantil']
  },
  {
    id: 'pilares',
    name: 'Pilares',
    address: 'Av. João Ribeiro, 369 - Pilares, Rio de Janeiro',
    whatsapp: '5521976601341',
    description: 'Unidade Pilares: sua dose diária de saúde e performance perto de casa.',
    image: unitImages['pilares'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'jump', 'zumba', 'localizada', 'kickboxing']
  },
  {
    id: 'todos-os-santos',
    name: 'Todos os Santos',
    address: 'Rua Piauí, 67 - Todos os Santos',
    whatsapp: '5521993731378',
    description: 'Excelência em atendimento e equipamentos modernos em Todos os Santos.',
    image: unitImages['todos-os-santos'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'fitdance', 'alongamento', 'cross-training', 'muay-thai']
  },
  {
    id: 'grajau',
    name: 'Grajaú',
    address: 'Rua Barão do Bom Retiro, 1610',
    whatsapp: '5521991089715',
    description: 'A unidade Grajaú traz o conceito Sport Fitness para um dos bairros mais tradicionais do Rio.',
    image: unitImages['grajau'],
    schedules: DEFAULT_SCHEDULES,
    pricing: DEFAULT_PRICING,
    modalities: ['musculacao', 'funcional', 'ritmos', 'alongamento', 'cross-training', 'jiu-jitsu', 'jiu-jitsu-infantil', 'judo-infantil', 'pilates', 'pole-dance', 'stiletto']
  }
];

export const MODALITIES: Modality[] = [
  // 1. Treino principal
  {
    id: 'musculacao',
    name: 'Musculação',
    description: 'Treinamento de força com equipamentos modernos para hipertrofia, definição e saúde.',
    icon: 'Dumbbell',
    category: 'main-training',
    units: ['engenho-de-dentro', 'engenho-da-rainha', 'caju', 'maria-da-graca', 'pilares', 'todos-os-santos', 'grajau']
  },

  // 2. Aulas coletivas
  {
    id: 'funcional',
    name: 'Funcional',
    description: 'Exercícios que simulam movimentos do dia a dia, focando em força, equilíbrio e flexibilidade.',
    icon: 'Activity',
    category: 'group-classes',
    units: ['engenho-de-dentro', 'maria-da-graca', 'grajau']
  },
  {
    id: 'jump',
    name: 'Jump',
    description: 'Aula aeróbica sobre minitrampolins que melhora o condicionamento e queima muitas calorias.',
    icon: 'ArrowUpCircle',
    category: 'group-classes',
    units: ['engenho-da-rainha', 'pilares']
  },
  {
    id: 'ritmos',
    name: 'Ritmos',
    description: 'Aulas de dança coreografadas com diversos estilos musicais para se divertir enquanto treina.',
    icon: 'Music',
    category: 'group-classes',
    units: ['engenho-de-dentro', 'grajau', 'maria-da-graca']
  },
  {
    id: 'zumba',
    name: 'Zumba',
    description: 'Mistura de ritmos latinos e internacionais em uma aula de dança energética e divertida.',
    icon: 'Music',
    category: 'group-classes',
    units: ['engenho-da-rainha', 'caju', 'pilares']
  },
  {
    id: 'fitdance',
    name: 'Fitdance',
    description: 'Aulas de dança com coreografias dos hits do momento para queimar calorias dançando.',
    icon: 'Music',
    category: 'group-classes',
    units: ['engenho-de-dentro', 'todos-os-santos']
  },
  {
    id: 'localizada',
    name: 'Localizada',
    description: 'Exercícios focados em grupos musculares específicos para tonificação e resistência.',
    icon: 'Target',
    category: 'group-classes',
    units: ['caju', 'pilares']
  },
  {
    id: 'alongamento',
    name: 'Alongamento',
    description: 'Exercícios para melhorar a flexibilidade, postura e relaxamento muscular.',
    icon: 'StretchHorizontal',
    category: 'group-classes',
    units: ['todos-os-santos', 'grajau']
  },
  {
    id: 'hiit',
    name: 'HIIT',
    description: 'Treino intervalado de alta intensidade para máxima queima calórica em pouco tempo.',
    icon: 'Zap',
    category: 'group-classes',
    units: ['engenho-de-dentro', 'maria-da-graca']
  },
  {
    id: 'cross-training',
    name: 'Cross Training',
    description: 'Treino de alta intensidade que combina força, cardio e agilidade em um circuito dinâmico.',
    icon: 'Zap',
    category: 'group-classes',
    units: ['engenho-de-dentro', 'todos-os-santos', 'grajau']
  },
  {
    id: 'step-gap',
    name: 'Step / GAP',
    description: 'Aula que utiliza o step para cardio e exercícios focados em Glúteos, Abdômen e Pernas.',
    icon: 'Target',
    category: 'group-classes',
    units: ['engenho-da-rainha', 'maria-da-graca']
  },

  // 3. Lutas
  {
    id: 'jiu-jitsu',
    name: 'Jiu-Jítsu',
    description: 'Arte marcial de contato focada em técnicas de imobilização e defesa pessoal.',
    icon: 'Shield',
    category: 'martial-arts',
    units: ['engenho-de-dentro', 'grajau']
  },
  {
    id: 'muay-thai',
    name: 'Muay Thai',
    description: 'Conhecido como a arte das oito armas, foca em socos, chutes, cotoveladas e joelhadas.',
    icon: 'Swords',
    category: 'martial-arts',
    units: ['caju', 'maria-da-graca', 'todos-os-santos']
  },
  {
    id: 'kickboxing',
    name: 'Kickboxing',
    description: 'Combinação de técnicas de boxe com chutes, excelente para queima calórica e defesa.',
    icon: 'Flame',
    category: 'martial-arts',
    units: ['pilares']
  },
  {
    id: 'grappling',
    name: 'Grappling',
    description: 'Luta agarrada que foca em técnicas de controle e submissão sem o uso de quimono.',
    icon: 'Shield',
    category: 'martial-arts',
    units: ['engenho-de-dentro']
  },

  // 4. Infantil
  {
    id: 'jiu-jitsu-infantil',
    name: 'Jiu-Jítsu Infantil',
    description: 'Ensino do Jiu-Jítsu para crianças, focando em disciplina, respeito e coordenação motora.',
    icon: 'Baby',
    category: 'kids',
    units: ['engenho-de-dentro', 'grajau']
  },
  {
    id: 'judo-infantil',
    name: 'Judô Infantil',
    description: 'Iniciação ao Judô para crianças, desenvolvendo valores morais e habilidades físicas.',
    icon: 'Baby',
    category: 'kids',
    units: ['grajau', 'maria-da-graca']
  },

  // 5. Modalidades especiais
  {
    id: 'pilates',
    name: 'Pilates',
    description: 'Método que busca o controle total do corpo, focando no core, respiração e postura.',
    icon: 'UserCheck',
    category: 'special',
    units: ['engenho-de-dentro', 'grajau']
  },
  {
    id: 'pole-dance',
    name: 'Pole Dance',
    description: 'Atividade que une dança e acrobacias no mastro, trabalhando força e autoconfiança.',
    icon: 'Star',
    category: 'special',
    units: ['grajau'],
    status: 'confirmar'
  },
  {
    id: 'stiletto',
    name: 'Stiletto',
    description: 'Dança sobre salto alto que trabalha postura, equilíbrio e sensualidade.',
    icon: 'Heart',
    category: 'special',
    units: ['grajau'],
    status: 'confirmar'
  },

  // 6. Aquáticas
  {
    id: 'natacao',
    name: 'Natação',
    description: 'Esporte completo que trabalha todos os grupos musculares e melhora o sistema cardiorrespiratório.',
    icon: 'Waves',
    category: 'aquatic',
    units: ['engenho-de-dentro'],
    status: 'confirmar'
  },
  {
    id: 'hidroginastica',
    name: 'Hidroginástica',
    description: 'Exercícios aeróbicos realizados na água, ideais para quem busca baixo impacto nas articulações.',
    icon: 'Waves',
    category: 'aquatic',
    units: ['engenho-de-dentro'],
    status: 'confirmar'
  }
];
