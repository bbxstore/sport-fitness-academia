import React from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Dumbbell, 
  Clock, 
  CreditCard, 
  ChevronRight, 
  CheckCircle2, 
  Users, 
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Zap,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { UNITS, MODALITIES } from '../data';

const Home = () => {
  // Get 3 featured units
  const featuredUnits = UNITS.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO PRINCIPAL */}
      <section className="relative min-h-[80vh] md:min-h-screen flex items-start pt-24 md:pt-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Sport Fitness Training" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-r from-black/95 via-black/50 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 py-12 md:py-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/20 text-red-500 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-8 backdrop-blur-sm">
              <Zap size={14} fill="currentColor" /> Rede Sport Fitness
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-[0.95] md:leading-[0.82] mb-8 uppercase tracking-tighter">
              Sua melhor versão <br /><span className="text-red-600">treina aqui.</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-white/50 mb-12 leading-relaxed max-w-2xl font-medium">
              Infraestrutura de ponta, profissionais qualificados e o ambiente ideal para você superar seus limites em qualquer uma de nossas unidades.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                to="/unidades" 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-red-600/20"
              >
                <MapPin size={20} />
                Encontrar Unidade Próxima
              </Link>
              <Link 
                to="/valores" 
                className="bg-transparent border-2 border-white/30 hover:border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all"
              >
                Conhecer Planos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INSTITUCIONAL */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                  alt="Nossa Rede" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 bg-red-600 text-white p-6 rounded-2xl shadow-xl">
                  <div className="text-4xl font-black">7+</div>
                  <div className="text-xs uppercase font-bold tracking-widest">Unidades no RJ</div>
                </div>
              </motion.div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase mb-8 leading-tight">
                Mais que uma academia, <br /><span className="text-red-600">uma rede focada em resultados.</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Com unidades estrategicamente localizadas, levamos saúde e bem-estar para mais perto de você, com o padrão de qualidade que só a Sport Fitness oferece. Nossa missão é transformar vidas através do movimento e da disciplina.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-gray-900 font-bold">
                  <CheckCircle2 className="text-red-600" /> Infraestrutura de Nível Internacional
                </div>
                <div className="flex items-center gap-3 text-gray-900 font-bold">
                  <CheckCircle2 className="text-red-600" /> Professores Altamente Qualificados
                </div>
                <div className="flex items-center gap-3 text-gray-900 font-bold">
                  <CheckCircle2 className="text-red-600" /> Ambiente Motivador e Seguro
                </div>
              </div>
              <Link 
                to="/contato" 
                className="inline-flex items-center gap-2 text-red-600 font-bold hover:gap-4 transition-all group"
              >
                Saiba mais sobre a rede <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UNIDADES EM DESTAQUE */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter">Onde você quer <span className="text-red-600">treinar hoje?</span></h2>
              <p className="text-gray-600 mt-2 text-lg">Escolha a unidade Sport Fitness mais conveniente para sua rotina.</p>
            </div>
            <Link 
              to="/unidades" 
              className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-red-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-red-600/20"
            >
              Ver todas as 7 unidades <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredUnits.map((unit, idx) => (
              <motion.div 
                key={unit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="card-light group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={`https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop&sig=${idx}`} 
                    alt={unit.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    Unidade Ativa
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight">{unit.name}</h3>
                  <div className="flex items-start gap-2 text-gray-500 mb-8 min-h-[3rem]">
                    <MapPin size={18} className="mt-1 flex-shrink-0 text-red-600" />
                    <span className="text-sm leading-relaxed">{unit.address}</span>
                  </div>
                  <Link 
                    to={`/unidades/${unit.id}`} 
                    className="w-full block text-center py-4 border-2 border-red-600 text-red-600 rounded-2xl font-black hover:bg-red-600 hover:text-white transition-all uppercase tracking-widest text-[10px]"
                  >
                    Ver Detalhes
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MODALIDADES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/10 text-red-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            O que você procura?
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase mb-4 tracking-tighter">Nossas <span className="text-red-600">Modalidades</span></h2>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto text-lg">
            Da musculação de alta performance às aulas coletivas mais animadas do Rio. Escolha seu desafio.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {MODALITIES.slice(0, 4).map((item, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -10 }}
                className="p-8 bg-gray-50 border border-gray-100 rounded-[2.5rem] group text-center hover:bg-white hover:shadow-2xl hover:shadow-red-600/10 transition-all duration-500"
              >
                <div className="text-red-600 mb-6 flex justify-center group-hover:scale-110 transition-transform">
                  {item.icon === 'Dumbbell' && <Dumbbell size={40} />}
                  {item.icon === 'Activity' && <Activity size={40} />}
                  {item.icon === 'Zap' && <Zap size={40} />}
                  {!['Dumbbell', 'Activity', 'Zap'].includes(item.icon) && <Activity size={40} />}
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tight">{item.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-6 line-clamp-2">{item.description}</p>
                <Link to="/modalidades" className="text-red-600 font-black text-[9px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:gap-3 transition-all">
                  Ver todas <ArrowRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <Link to="/modalidades" className="inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-5 rounded-full font-black hover:bg-red-600 transition-all uppercase tracking-widest text-xs shadow-xl">
              Explorar Grade Completa <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. DIFERENCIAIS */}
      <section className="py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
          <Dumbbell size={400} className="rotate-12" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'Equipamentos de Ponta', 
                desc: 'Máquinas modernas e manutenção rigorosa para você focar apenas no seu desempenho.',
                icon: <Zap className="text-red-600" size={32} />
              },
              { 
                title: 'Rede Unificada', 
                desc: 'Treine em qualquer uma de nossas 7 unidades com o mesmo padrão de qualidade e atendimento.',
                icon: <MapPin className="text-red-600" size={32} />
              },
              { 
                title: 'Foco no Aluno', 
                desc: 'Profissionais capacitados para orientar seu treino e garantir que seus objetivos sejam alcançados.',
                icon: <Users className="text-red-600" size={32} />
              },
            ].map((diff, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="text-center md:text-left p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center mb-8 mx-auto md:mx-0 border border-red-600/20">
                  {diff.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{diff.title}</h3>
                <p className="text-gray-400 leading-relaxed text-base">{diff.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HORÁRIOS E VALORES */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter">Praticidade para <span className="text-red-600">você</span></h2>
            <p className="text-gray-600 mt-2 text-lg">Transparência total para você começar agora.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gray-900 p-12 rounded-[3rem] text-white flex flex-col items-center text-center shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Clock size={200} />
              </div>
              <div className="bg-red-600/20 p-6 rounded-3xl mb-8">
                <Clock size={48} className="text-red-600" />
              </div>
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tight">Horários</h3>
              <p className="text-gray-400 mb-10 leading-relaxed">Consulte o funcionamento detalhado de cada unidade da rede Sport Fitness.</p>
              <Link to="/horarios" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-red-600 hover:text-white transition-all uppercase tracking-widest text-sm">
                Ver Horários
              </Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="card-light p-12 text-gray-900 flex flex-col items-center text-center relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <CreditCard size={200} />
              </div>
              <div className="bg-red-600/10 p-6 rounded-3xl mb-8">
                <CreditCard size={48} className="text-red-600" />
              </div>
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tight">Valores e Planos</h3>
              <p className="text-gray-600 mb-10 leading-relaxed">Escolha o plano que melhor se adapta aos seus objetivos e comece hoje.</p>
              <Link to="/valores" className="btn-primary">
                Ver Valores
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. REGULAMENTO */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-gray-100 p-4 rounded-2xl">
              <ShieldCheck size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-600 font-bold text-lg">Treine com segurança e respeito. Conheça as normas de utilização da nossa rede.</p>
          </div>
          <Link to="/regulamento" className="text-gray-900 font-black border-b-4 border-red-600 hover:text-red-600 transition-all uppercase tracking-widest text-sm pb-1">
            Ler Regulamento Completo
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
