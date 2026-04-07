import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Dumbbell, 
  CreditCard, 
  Info, 
  Calendar,
  CheckCircle2,
  Zap,
  Activity,
  AlertCircle,
  ArrowRight,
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
  Waves
} from 'lucide-react';
import { UNITS, MODALITIES } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  Dumbbell: <Dumbbell size={20} />,
  Activity: <Activity size={20} />,
  Zap: <Zap size={20} />,
  Music: <Music size={20} />,
  Target: <Target size={20} />,
  StretchHorizontal: <StretchHorizontal size={20} />,
  Shield: <Shield size={20} />,
  Swords: <Swords size={20} />,
  Flame: <Flame size={20} />,
  Baby: <Baby size={20} />,
  UserCheck: <UserCheck size={20} />,
  Star: <Star size={20} />,
  Heart: <Heart size={20} />,
  ArrowUpCircle: <ArrowUpCircle size={20} />,
  Waves: <Waves size={20} />,
};

const UnitDetail = () => {
  const { id } = useParams<{ id: string }>();
  const unit = UNITS.find(u => u.id === id);

  if (!unit) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-black text-white mb-4">UNIDADE NÃO ENCONTRADA</h1>
        <Link to="/unidades" className="text-red-600 font-bold hover:underline">Voltar para todas as unidades</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pt-16 md:pt-18">
      {/* 1. BANNER DA UNIDADE */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop&sig=${unit.id}`} 
            alt={unit.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/unidades" className="inline-flex items-center gap-2 text-red-500 font-bold mb-4 hover:gap-3 transition-all uppercase tracking-widest text-xs">
              <ChevronRight size={16} className="rotate-180" /> Voltar para Unidades
            </Link>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-2">
              Sport Fitness <span className="text-red-600">{unit.name}</span>
            </h1>
            <div className="flex items-center gap-2 text-gray-300 font-medium">
              <MapPin size={18} className="text-red-600" />
              <span>{unit.address}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. APRESENTAÇÃO RÁPIDA + CONTATO */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-2/3">
              <h2 className="text-3xl font-black text-gray-900 uppercase mb-6 tracking-tight">Sobre a Unidade</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {unit.description} Aqui você encontra um ambiente focado no seu desenvolvimento, com equipamentos de alta performance e uma equipe pronta para te guiar em cada etapa do seu treino.
              </p>
              
              {/* 3. ENDEREÇO COMPLETO */}
              <div className="card-light p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600/10 p-3 rounded-xl text-red-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 uppercase text-sm tracking-widest mb-1">Localização</h4>
                    <p className="text-gray-600 text-sm">{unit.address}</p>
                  </div>
                </div>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.address)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gray-900 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-all text-center"
                >
                  Ver no Google Maps
                </a>
              </div>
            </div>

            {/* 4. BOTÃO DE CONTATO / WHATSAPP */}
            <div className="w-full md:w-1/3 sticky top-32">
              <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
                <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Matricule-se Agora</h3>
                <p className="text-gray-400 text-sm mb-8">Tire suas dúvidas ou agende uma visita experimental diretamente com nossos consultores.</p>
                <a 
                  href={`https://wa.me/${unit.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs mb-4"
                >
                  <MessageCircle size={20} /> WhatsApp da Unidade
                </a>
                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                  <Clock size={12} /> Resposta em poucos minutos
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HORÁRIO DE FUNCIONAMENTO */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-4 mb-10">
                <div className="bg-red-600 text-white p-4 rounded-2xl">
                  <Clock size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter">Horários de <br /><span className="text-red-600">Funcionamento</span></h2>
              </div>
              <div className="space-y-3">
                {unit.schedules.map((s, i) => (
                  <div key={i} className="flex justify-between items-center p-5 bg-white border-2 border-red-600/10 rounded-2xl shadow-sm hover:border-red-600 transition-all">
                    <span className="font-black text-gray-900 uppercase tracking-tight text-sm">{s.day}</span>
                    <span className="text-red-600 font-black">{s.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. MODALIDADES DISPONÍVEIS */}
            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-4 mb-10">
                <div className="bg-gray-900 text-white p-4 rounded-2xl">
                  <Dumbbell size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter">O que oferecemos <br /><span className="text-red-600">nesta unidade</span></h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {unit.modalities.map(modId => {
                  const mod = MODALITIES.find(m => m.id === modId);
                  return (
                    <div key={modId} className="flex items-center gap-2.5 p-3 bg-white border border-red-600/10 rounded-xl shadow-sm group hover:border-red-600 transition-all">
                      <div className="text-red-600">
                        {mod?.icon && React.cloneElement(iconMap[mod.icon] as React.ReactElement, { size: 16 })}
                      </div>
                      <span className="font-black text-gray-800 text-[9px] uppercase tracking-widest leading-none">{mod?.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GRADE DE AULAS / LUTAS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
              <Calendar size={14} /> Cronograma Semanal
            </div>
            <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Grade de <span className="text-red-600">Aulas Coletivas</span></h2>
            <p className="text-gray-500 mt-2">Consulte os horários das nossas aulas e lutas nesta unidade.</p>
          </div>

          <div className="overflow-x-auto pb-4">
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="p-5 text-left rounded-tl-2xl uppercase tracking-widest text-xs font-black">Horário</th>
                  <th className="p-5 text-left uppercase tracking-widest text-xs font-black">Segunda</th>
                  <th className="p-5 text-left uppercase tracking-widest text-xs font-black">Terça</th>
                  <th className="p-5 text-left uppercase tracking-widest text-xs font-black">Quarta</th>
                  <th className="p-5 text-left uppercase tracking-widest text-xs font-black">Quinta</th>
                  <th className="p-5 text-left rounded-tr-2xl uppercase tracking-widest text-xs font-black">Sexta</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { time: '07:00', mon: 'Cross Training', tue: 'Funcional', wed: 'Cross Training', thu: 'Funcional', fri: 'Cross Training' },
                  { time: '08:30', mon: 'Alongamento', tue: 'Zumba', wed: 'Alongamento', thu: 'Zumba', fri: 'Alongamento' },
                  { time: '18:00', mon: 'Muay Thai', tue: 'Jiu Jitsu', wed: 'Muay Thai', thu: 'Jiu Jitsu', fri: 'Muay Thai' },
                  { time: '19:30', mon: 'Cross Training', tue: 'Cross Training', wed: 'Cross Training', thu: 'Cross Training', fri: 'Cross Training' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-5 font-black text-gray-900 border-b border-gray-100">{row.time}</td>
                    <td className="p-5 text-gray-600 border-b border-gray-100 font-medium">{row.mon}</td>
                    <td className="p-5 text-gray-600 border-b border-gray-100 font-medium">{row.tue}</td>
                    <td className="p-5 text-gray-600 border-b border-gray-100 font-medium">{row.wed}</td>
                    <td className="p-5 text-gray-600 border-b border-gray-100 font-medium">{row.thu}</td>
                    <td className="p-5 text-gray-600 border-b border-gray-100 font-medium">{row.fri}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest text-center">
            * A grade de aulas pode sofrer alterações sem aviso prévio. Consulte a recepção.
          </p>
        </div>
      </section>

      {/* 8. VALORES E PLANOS */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-red-600/30">
              Escolha seu plano
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Planos <span className="text-red-600">Exclusivos</span></h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Valores válidos para a unidade {unit.name}. Escolha a melhor opção para você.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {unit.pricing.map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className={`p-10 rounded-[3rem] border-2 flex flex-col transition-all duration-500 relative ${
                  plan.isPopular 
                    ? 'border-red-600 bg-red-600/10 shadow-2xl shadow-red-600/20 scale-105 z-10' 
                    : 'border-white/5 bg-white/5 hover:border-white/20'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] z-20 shadow-xl">
                    Mais Procurado
                  </div>
                )}
                <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-10">
                  <span className="text-5xl font-black text-white">{plan.price.split(' ')[0]}</span>
                  <span className="text-5xl font-black text-red-600">{plan.price.split(' ')[1]}</span>
                  <span className="text-gray-500 text-sm font-bold ml-1">/mês</span>
                </div>
                <ul className="space-y-5 mb-12 flex-grow">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-300 font-medium">
                      <CheckCircle2 size={18} className="text-red-600 flex-shrink-0 mt-0.5" /> {feat}
                    </li>
                  ))}
                </ul>
                <a 
                  href={`https://wa.me/${unit.whatsapp}?text=Olá! Gostaria de saber mais sobre o ${plan.name} da unidade ${unit.name}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] text-center transition-all ${
                    plan.isPopular 
                      ? 'bg-red-600 text-white hover:bg-red-500 shadow-xl shadow-red-600/40' 
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  Garantir minha vaga
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. OBSERVAÇÕES IMPORTANTES + 10. AVISO DE ATUALIZAÇÃO */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="card-light p-10">
            <div className="flex items-center gap-3 mb-6 text-gray-900">
              <AlertCircle className="text-red-600" />
              <h3 className="text-xl font-black uppercase tracking-tight">Observações Importantes</h3>
            </div>
            <ul className="space-y-4 text-gray-600 text-sm leading-relaxed mb-8">
              <li className="flex gap-3"><span className="text-red-600 font-bold">•</span> Taxa de matrícula e manutenção anual podem ser aplicadas conforme o plano escolhido.</li>
              <li className="flex gap-3"><span className="text-red-600 font-bold">•</span> O uso de toalha individual e vestimenta adequada é obrigatório em todas as áreas da academia.</li>
              <li className="flex gap-3"><span className="text-red-600 font-bold">•</span> Avaliação física é recomendada antes do início das atividades de alta intensidade.</li>
            </ul>
            
            <div className="pt-6 border-t border-gray-200 flex items-start gap-3 text-[10px] text-gray-400 uppercase font-bold tracking-widest leading-normal">
              <Info size={14} className="flex-shrink-0" />
              <p>Aviso: Os horários de funcionamento, grade de aulas e valores dos planos podem sofrer alterações sem aviso prévio. Recomendamos confirmar as informações diretamente com a recepção da unidade via WhatsApp ou presencialmente.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CTA FINAL */}
      <section className="py-20 bg-red-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">Pronto para começar?</h2>
          <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
            Não deixe para amanhã o treino que você pode fazer hoje. Venha conhecer a Sport Fitness {unit.name} e transforme sua vida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`https://wa.me/${unit.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-red-600 px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} /> Iniciar Matrícula
            </a>
            <Link 
              to="/unidades" 
              className="bg-red-800 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-red-900 transition-all flex items-center justify-center gap-2"
            >
              Ver Outras Unidades <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UnitDetail;
