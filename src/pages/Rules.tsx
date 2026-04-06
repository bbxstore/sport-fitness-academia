import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Dumbbell, 
  Trash2, 
  Zap, 
  Plug, 
  Layout, 
  Lock, 
  ClipboardList, 
  Camera, 
  Shirt, 
  Baby, 
  Maximize, 
  AlertTriangle, 
  Info,
  ChevronDown,
  MessageCircle
} from 'lucide-react';

const ruleBlocks = [
  {
    id: 'objetivo',
    title: 'Objetivo do Regulamento',
    icon: <ShieldCheck size={24} />,
    content: 'Este regulamento visa estabelecer normas de conduta, segurança e higiene para garantir a melhor experiência possível a todos os alunos, colaboradores e visitantes em qualquer unidade da rede Sport Fitness.'
  },
  {
    id: 'uso-coletivo',
    title: 'Uso Coletivo dos Equipamentos',
    icon: <Users size={24} />,
    content: 'É fundamental o revezamento de aparelhos, especialmente em horários de maior fluxo. Não é permitido ocupar equipamentos para descanso, uso de celular ou conversas prolongadas que impeçam o uso por outros alunos.'
  },
  {
    id: 'melhor-utilizacao',
    title: 'Melhor Utilização dos Equipamentos',
    icon: <Dumbbell size={24} />,
    content: 'Zele pela conservação dos materiais. É obrigatório o uso de toalha individual durante o treino e a higienização dos aparelhos (estofados e pegadas) com o material de limpeza disponibilizado pela academia após cada série.'
  },
  {
    id: 'guarda-pesos',
    title: 'Guarda de Pesos e Anilhas',
    icon: <Trash2 size={24} />,
    content: 'Após a utilização, todos os pesos, halteres, anilhas, colchonetes e acessórios devem ser guardados em seus respectivos suportes. Manter o salão organizado é uma responsabilidade compartilhada por todos.'
  },
  {
    id: 'uso-consciente',
    title: 'Uso Consciente dos Recursos',
    icon: <Zap size={24} />,
    content: 'Pedimos a colaboração no uso racional de água, papel toalha e energia elétrica. Caso seja o último a deixar um ambiente, certifique-se de que luzes e equipamentos foram desligados.'
  },
  {
    id: 'tomadas',
    title: 'Uso das Tomadas',
    icon: <Plug size={24} />,
    content: 'As tomadas da academia são de uso exclusivo para equipamentos da unidade e manutenção. Não é permitido o carregamento de celulares, tablets ou qualquer dispositivo pessoal nas áreas de treino.'
  },
  {
    id: 'salas-coletivas',
    title: 'Utilização das Salas Coletivas',
    icon: <Layout size={24} />,
    content: 'As salas de aulas coletivas destinam-se exclusivamente às atividades programadas na grade. O uso fora desses horários depende de autorização prévia da recepção ou gerência.'
  },
  {
    id: 'itens-pessoais',
    title: 'Responsabilidade sobre Itens Pessoais',
    icon: <Lock size={24} />,
    content: 'A Sport Fitness não se responsabiliza por perdas, danos ou extravios de objetos deixados no salão, recepção ou armários. Utilize cadeados próprios nos armários e esvazie-os ao término do seu treino.'
  },
  {
    id: 'orientacoes',
    title: 'Orientações sobre Séries Individuais',
    icon: <ClipboardList size={24} />,
    content: 'Siga rigorosamente as orientações dos professores da unidade. A atuação de Personal Trainers externos só é permitida mediante cadastro prévio e pagamento de taxa de autorização conforme política da rede.'
  },
  {
    id: 'fotos-videos',
    title: 'Fotos e Vídeos',
    icon: <Camera size={24} />,
    content: 'Registros fotográficos e em vídeo são permitidos, desde que não exponham a imagem de outros alunos sem consentimento e não interfiram na circulação ou execução de exercícios de terceiros.'
  },
  {
    id: 'vestimenta',
    title: 'Vestimenta Adequada',
    icon: <Shirt size={24} />,
    content: 'É obrigatório o uso de vestimenta esportiva completa (tênis, bermuda/calça e camiseta). Por questões de segurança e higiene, é proibido treinar descalço, de chinelos, sandálias ou sem camisa.'
  },
  {
    id: 'criancas',
    title: 'Permanência de Crianças',
    icon: <Baby size={24} />,
    content: 'Por normas de segurança, é estritamente proibida a permanência de crianças ou menores não matriculados nas áreas de musculação, cardio e salas de aula durante o período de treino dos responsáveis.'
  },
  {
    id: 'espelhos',
    title: 'Uso dos Espelhos',
    icon: <Maximize size={24} />,
    content: 'Os espelhos são ferramentas para correção da postura durante o exercício. Evite obstruir a visão de outros alunos ou utilizá-los de forma que prejudique o andamento dos treinos alheios.'
  },
  {
    id: 'penalidades',
    title: 'Penalidades',
    icon: <AlertTriangle size={24} />,
    content: 'O descumprimento de qualquer norma deste regulamento sujeita o aluno a medidas disciplinares, que podem variar de advertência verbal/escrita à suspensão temporária ou cancelamento definitivo da matrícula.'
  },
  {
    id: 'disposicoes',
    title: 'Disposições Gerais',
    icon: <Info size={24} />,
    content: 'Casos não previstos neste regulamento serão analisados e decididos pela diretoria da rede Sport Fitness, sempre visando a segurança e o bom funcionamento das unidades.'
  }
];

const Rules = () => {
  const [openId, setOpenId] = React.useState<string | null>('objetivo');

  return (
    <div className="pt-16 md:pt-18 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl mb-6 uppercase font-black tracking-tighter"
          >
            REGULAMENTO <span className="text-red-600">GERAL</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            Normas de convivência e utilização válidas para todas as unidades da rede Sport Fitness.
          </motion.p>
        </div>

        {/* Rules Accordion */}
        <div className="space-y-4">
          {ruleBlocks.map((block, index) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              key={block.id}
              className={`border rounded-3xl overflow-hidden transition-all duration-300 ${
                openId === block.id 
                  ? 'bg-surface border-red-600/50 shadow-2xl shadow-red-600/10' 
                  : 'bg-surface/50 border-white/5 hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setOpenId(openId === block.id ? null : block.id)}
                className="w-full p-6 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl transition-colors ${
                    openId === block.id ? 'bg-red-600 text-white' : 'bg-white/5 text-white/40 group-hover:text-white'
                  }`}>
                    {block.icon}
                  </div>
                  <span className={`font-bold uppercase tracking-widest text-xs md:text-sm ${
                    openId === block.id ? 'text-white' : 'text-white/60'
                  }`}>
                    {block.title}
                  </span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`text-white/20 transition-transform duration-300 ${openId === block.id ? 'rotate-180 text-red-600' : ''}`} 
                />
              </button>

              <motion.div
                initial={false}
                animate={{ height: openId === block.id ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 border-t border-white/5 mt-2">
                  <p className="text-white/50 text-sm leading-relaxed">
                    {block.content}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Support CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-red-600 rounded-[2.5rem] text-center text-white"
        >
          <h3 className="text-3xl font-black mb-4 uppercase tracking-tight">Ficou com alguma dúvida?</h3>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Nossa equipe está à disposição para esclarecer qualquer ponto do regulamento e garantir que seu treino seja produtivo e seguro.
          </p>
          <button className="bg-white text-red-600 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 mx-auto hover:bg-gray-100 transition-all">
            <MessageCircle size={18} /> Falar com Suporte Geral
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Rules;
