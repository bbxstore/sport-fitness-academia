import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Activity, 
  Zap, 
  ChevronRight, 
  Music, 
  Target, 
  StretchHorizontal, 
  Shield, 
  Swords, 
  Flame, 
  Baby, 
  UserCheck, 
  Star, 
  Heart, 
  ArrowUpCircle,
  MapPin,
  Search,
  Waves,
  ChevronDown,
  Users,
  Trophy,
  Info,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MODALITIES, UNITS } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  Dumbbell: <Dumbbell size={24} />,
  Activity: <Activity size={24} />,
  Zap: <Zap size={24} />,
  Music: <Music size={24} />,
  Target: <Target size={24} />,
  StretchHorizontal: <StretchHorizontal size={24} />,
  Shield: <Shield size={24} />,
  Swords: <Swords size={24} />,
  Flame: <Flame size={24} />,
  Baby: <Baby size={24} />,
  UserCheck: <UserCheck size={24} />,
  Star: <Star size={24} />,
  Heart: <Heart size={24} />,
  ArrowUpCircle: <ArrowUpCircle size={24} />,
  Waves: <Waves size={24} />,
};

const groupDefinitions = [
  { 
    id: 'main-training', 
    name: 'Treino Principal', 
    description: 'A base do seu treinamento físico com foco em força e hipertrofia.',
    icon: <Dumbbell size={32} />,
    color: 'from-red-600 to-red-900',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: 'group-classes', 
    name: 'Aulas Coletivas', 
    description: 'Energia em grupo, cardio e diversão para queimar calorias.',
    icon: <Users size={32} />,
    color: 'from-orange-600 to-orange-900',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: 'martial-arts', 
    name: 'Lutas', 
    description: 'Disciplina, técnica e defesa pessoal com os melhores mestres.',
    icon: <Swords size={32} />,
    color: 'from-blue-600 to-blue-900',
    image: 'https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: 'kids', 
    name: 'Infantil', 
    description: 'Desenvolvimento físico e social para os pequenos campeões.',
    icon: <Baby size={32} />,
    color: 'from-green-600 to-green-900',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: 'special', 
    name: 'Modalidades Especiais', 
    description: 'Atividades exclusivas para flexibilidade, força e expressão corporal.',
    icon: <Star size={32} />,
    color: 'from-purple-600 to-purple-900',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: 'aquatic', 
    name: 'Aquáticas', 
    description: 'Exercícios de baixo impacto e alta eficiência dentro da água.',
    icon: <Waves size={32} />,
    color: 'from-cyan-600 to-cyan-900',
    image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=1000&auto=format&fit=crop'
  },
];

const Modalities = () => {
  const [expandedGroup, setExpandedGroup] = useState<string | null>('main-training');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleGroup = (id: string) => {
    setExpandedGroup(expandedGroup === id ? null : id);
  };

  const filteredGroups = groupDefinitions.map(group => {
    const modalities = MODALITIES.filter(mod => 
      mod.category === group.id && 
      (searchQuery === '' || mod.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    return { ...group, modalities };
  }).filter(group => group.modalities.length > 0);

  return (
    <div className="pt-16 md:pt-18 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl mb-6 uppercase font-black tracking-tighter"
          >
            NOSSAS <span className="text-red-600">MODALIDADES</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            Organizadas para facilitar sua escolha. Explore nossos grupos e encontre a atividade ideal para você.
          </motion.p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-16">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={20} />
            <input 
              type="text" 
              placeholder="O que você quer treinar hoje?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-white/5 rounded-full py-5 pl-16 pr-8 outline-none focus:border-red-600 transition-all text-lg shadow-2xl"
            />
          </div>
        </div>

        {/* Grouped Accordion */}
        <div className="space-y-8">
          {filteredGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              {/* Visual Group Card */}
              <button
                onClick={() => toggleGroup(group.id)}
                className={`relative w-full h-48 md:h-64 rounded-[2.5rem] overflow-hidden text-left transition-all duration-500 shadow-2xl ${
                  expandedGroup === group.id ? 'ring-4 ring-red-600 ring-offset-4 ring-offset-black mb-8' : 'hover:scale-[1.02] hover:shadow-red-600/10'
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={group.image} 
                    alt={group.name} 
                    className={`w-full h-full object-cover transition-transform duration-1000 ${expandedGroup === group.id ? 'scale-110 blur-[2px]' : 'group-hover:scale-110'}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${group.color} opacity-60 mix-blend-multiply`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-2xl group-hover:bg-white/20 transition-all">
                        {React.cloneElement(group.icon as React.ReactElement, { size: 32 })}
                      </div>
                      <div>
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white drop-shadow-2xl leading-none mb-2">
                          {group.name}
                        </h2>
                        <p className="text-white/70 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-red-600"></span>
                          {group.modalities.length} {group.modalities.length === 1 ? 'Modalidade' : 'Modalidades Disponíveis'}
                        </p>
                      </div>
                    </div>
                    <div className={`p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 transition-all duration-500 ${expandedGroup === group.id ? 'rotate-180 bg-red-600 border-red-600 shadow-lg shadow-red-600/50' : 'group-hover:bg-white/20'}`}>
                      <ChevronDown size={24} />
                    </div>
                  </div>
                </div>
              </button>

              {/* Group Content */}
              <AnimatePresence>
                {expandedGroup === group.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12">
                      {group.modalities.map((mod) => (
                        <motion.div
                          key={mod.id}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="bg-surface/40 border border-white/5 rounded-[2rem] p-6 hover:border-red-600/30 transition-all group/item flex flex-col h-full shadow-xl hover:shadow-2xl hover:shadow-red-600/5"
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <div className="bg-red-600/10 p-3 rounded-xl text-red-600 group-hover/item:bg-red-600 group-hover/item:text-white transition-all duration-300">
                              {React.cloneElement(iconMap[mod.icon] as React.ReactElement, { size: 20 })}
                            </div>
                            <div>
                              <h3 className="text-lg font-black uppercase tracking-tight leading-none group-hover/item:text-red-600 transition-colors">{mod.name}</h3>
                              {mod.status === 'confirmar' && (
                                <div className="flex items-center gap-1 text-orange-500 text-[8px] font-black uppercase tracking-widest mt-1 bg-orange-500/10 px-2 py-0.5 rounded-full w-fit">
                                  <AlertCircle size={10} /> Confirmar
                                </div>
                              )}
                            </div>
                          </div>

                          <p className="text-white/40 text-xs leading-relaxed mb-6 flex-grow">
                            {mod.description}
                          </p>

                          <div className="space-y-4 mt-auto">
                            <div>
                              <div className="text-[8px] uppercase font-black text-white/20 tracking-[0.2em] mb-3 flex items-center gap-1.5">
                                <MapPin size={10} className="text-red-600" /> Onde Treinar:
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {mod.units.map(unitId => {
                                  const unit = UNITS.find(u => u.id === unitId);
                                  if (!unit) return null;
                                  return (
                                    <Link 
                                      key={unitId}
                                      to={`/unidades/${unitId}`}
                                      className="bg-white/5 hover:bg-red-600 hover:text-white border border-white/5 px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-tight transition-all"
                                    >
                                      {unit.name}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 flex gap-2">
                              <Link 
                                to="/contato" 
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-black uppercase tracking-widest text-[9px] flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                              >
                                <MessageCircle size={14} /> WhatsApp
                              </Link>
                              <Link 
                                to="/unidades" 
                                className="bg-white/5 hover:bg-white/10 text-white px-3 py-3 rounded-xl font-black uppercase tracking-widest text-[9px] flex items-center justify-center transition-all active:scale-95"
                                title="Ver todas as unidades"
                              >
                                <Info size={16} />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 bg-surface/20 rounded-[3rem] border border-dashed border-white/10"
          >
            <Search className="mx-auto text-white/10 mb-4" size={48} />
            <p className="text-white/30 text-xl font-bold uppercase tracking-widest">Nenhuma modalidade encontrada</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 text-red-600 font-black uppercase tracking-widest text-xs hover:underline"
            >
              Limpar busca
            </button>
          </motion.div>
        )}

        {/* Final CTA Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 bg-red-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-red-600/20"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">
              NÃO ENCONTROU O QUE <br /><span className="text-black">ESTAVA PROCURANDO?</span>
            </h2>
            <p className="text-red-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
              Nossa grade de aulas é atualizada constantemente. Fale com um de nossos consultores e descubra a melhor opção para o seu objetivo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contato" 
                className="bg-white text-red-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-100 transition-all shadow-xl flex items-center justify-center gap-3"
              >
                <MessageCircle size={20} /> Falar com Consultor
              </Link>
              <Link 
                to="/unidades" 
                className="bg-red-800 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-900 transition-all flex items-center justify-center gap-3"
              >
                Ver Unidades <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Modalities;
