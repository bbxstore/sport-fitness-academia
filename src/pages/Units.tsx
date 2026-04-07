import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Search, 
  Dumbbell, 
  Filter,
  ArrowRight,
  Phone,
  Zap,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { UNITS, MODALITIES } from '../data';

const Units = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState('all');

  const filteredUnits = useMemo(() => {
    return UNITS.filter(unit => {
      const matchesSearch = unit.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           unit.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesModality = selectedModality === 'all' || unit.modalities.includes(selectedModality);
      return matchesSearch && matchesModality;
    });
  }, [searchTerm, selectedModality]);

  return (
    <div className="flex flex-col w-full pt-16 md:pt-18">
      {/* 1. HERO DA PÁGINA */}
      <section className="bg-dark py-12 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
          <MapPin size={400} className="rotate-12" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6">
              Nossas <span className="text-red-600">Unidades</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Encontre a Sport Fitness mais próxima de você. Uma rede completa com 7 unidades estrategicamente localizadas no Rio de Janeiro, todas com o mesmo padrão de excelência.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. BUSCA E FILTROS */}
      <section className="bg-white border-b border-gray-100 sticky top-16 md:top-18 z-30 shadow-sm">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Busca */}
            <div className="relative w-full md:flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar por bairro ou endereço..."
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-gray-900 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filtro de Modalidade */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-10 pr-10 focus:outline-none focus:border-red-600 transition-all text-gray-900 font-bold appearance-none cursor-pointer text-xs uppercase tracking-widest"
                  value={selectedModality}
                  onChange={(e) => setSelectedModality(e.target.value)}
                >
                  <option value="all">Todas as Modalidades</option>
                  {MODALITIES.map(mod => (
                    <option key={mod.id} value={mod.id}>{mod.name}</option>
                  ))}
                </select>
                <ChevronRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none rotate-90" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GRID DE UNIDADES */}
      <section className="py-16 bg-gray-50 min-h-[60vh]">
        <div className="container mx-auto px-4">
          {filteredUnits.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredUnits.map((unit, idx) => (
                  <motion.div
                    key={unit.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="bg-white border border-gray-100 rounded-[2.5rem] flex flex-col group overflow-hidden shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-red-600/10 transition-all duration-500"
                  >
                    {/* Espaço para Imagem */}
                    <div className="h-52 overflow-hidden relative">
                      <img 
                        src={`https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop&sig=${unit.id}`} 
                        alt={unit.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                        Unidade Ativa
                      </div>
                    </div>

                    <div className="p-8 flex flex-col flex-grow">
                      {/* Nome e Endereço */}
                      <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight group-hover:text-red-600 transition-colors">{unit.name}</h2>
                      <div className="flex items-start gap-2 text-gray-500 mb-6 min-h-[2.5rem]">
                        <MapPin size={16} className="mt-1 flex-shrink-0 text-red-600" />
                        <span className="text-xs leading-relaxed font-medium">{unit.address}</span>
                      </div>

                      {/* Funcionamento Resumido */}
                      <div className="flex items-center gap-3 text-gray-900 font-black text-[10px] mb-6 bg-gray-50 p-4 rounded-2xl uppercase tracking-widest border border-gray-100">
                        <Clock size={16} className="text-red-600" />
                        <span>{unit.schedules[0].hours} <span className="text-gray-400 font-bold ml-1">(Seg-Sex)</span></span>
                      </div>

                      {/* Modalidades Resumidas */}
                      <div className="flex flex-wrap gap-1.5 mb-8">
                        {unit.modalities.slice(0, 3).map(modId => {
                          const mod = MODALITIES.find(m => m.id === modId);
                          return (
                            <span key={modId} className="bg-white text-gray-500 text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-tight border border-gray-200">
                              {mod?.name}
                            </span>
                          );
                        })}
                        {unit.modalities.length > 3 && (
                          <span className="text-[9px] font-black text-red-600 uppercase tracking-tight flex items-center ml-1">
                            +{unit.modalities.length - 3} mais
                          </span>
                        )}
                      </div>

                      {/* CTAs */}
                      <div className="mt-auto flex flex-col gap-3">
                        <Link 
                          to={`/unidades/${unit.id}`} 
                          className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] hover:bg-red-600 transition-all shadow-lg"
                        >
                          Ver Detalhes <ChevronRight size={16} />
                        </Link>
                        <a 
                          href={`https://wa.me/${unit.whatsapp}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-full border-2 border-green-500 text-green-600 py-4 rounded-2xl font-black hover:bg-green-500 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px]"
                        >
                          <MessageCircle size={18} className="fill-current" /> WhatsApp Direto
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Nenhuma unidade encontrada</h3>
              <p className="text-gray-500">Tente ajustar sua busca ou filtros.</p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedModality('all'); }}
                className="mt-6 text-red-600 font-bold hover:underline"
              >
                Limpar todos os filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. BLOCO FINAL DE APOIO */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-red-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
              <Dumbbell size={300} className="rotate-12" />
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
                Ainda com dúvidas sobre <br />qual unidade escolher?
              </h2>
              <p className="text-xl text-red-100 mb-10">
                Nossa equipe central de atendimento pode te ajudar a encontrar a melhor opção para o seu perfil e localização.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contato" 
                  className="bg-white text-red-600 px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={20} /> Falar com Atendimento
                </Link>
                <Link 
                  to="/modalidades" 
                  className="bg-red-700 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-red-800 transition-all flex items-center justify-center gap-2"
                >
                  Ver Modalidades <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Units;
