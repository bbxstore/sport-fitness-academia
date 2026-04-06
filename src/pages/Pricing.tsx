import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, CheckCircle2, Zap, ChevronRight, Info, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UNITS } from '../data';

const Pricing = () => {
  const defaultPricing = [
    {
      name: 'Plano Mensal',
      price: 'R$ 99,90',
      features: ['Musculação', 'Cardio', 'Sem fidelidade', 'Acesso à unidade de origem'],
    },
    {
      name: 'Plano Anual',
      price: 'R$ 79,90',
      features: ['Musculação', 'Cardio', 'Cross Training', 'Fidelidade 12 meses', 'Acesso à unidade de origem'],
      isPopular: true,
    },
    {
      name: 'Plano VIP',
      price: 'R$ 129,90',
      features: ['Todas as modalidades', 'Acesso a todas as unidades', 'Avaliação física mensal', 'Sem fidelidade'],
    }
  ];

  return (
    <div className="pt-16 md:pt-18 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl mb-6 uppercase font-black tracking-tighter"
          >
            VALORES E <span className="text-red-600">PLANOS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            Escolha o plano que melhor se adapta aos seus objetivos e comece sua transformação hoje mesmo na rede Sport Fitness.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          {defaultPricing.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[3rem] border-2 ${plan.isPopular ? 'border-red-600 bg-red-600/10 shadow-red-600/20' : 'border-white/10 bg-white/5'} relative flex flex-col shadow-2xl overflow-hidden group transition-all duration-500`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest z-20">
                  Mais Procurado
                </div>
              )}
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <CreditCard size={200} />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black text-red-600">{plan.price}</span>
                <span className="text-gray-500 text-sm">/mês</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={18} className="text-red-600 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Link 
                to="/unidades" 
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] text-center transition-all ${plan.isPopular ? 'bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-600/30' : 'bg-white text-black hover:bg-gray-200'}`}
              >
                Escolher Unidade
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-16 border-2 border-red-600/10 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter">Planos por <span className="text-red-600">Unidade</span></h2>
            <Link to="/unidades" className="bg-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-red-600/20">
              Ver todas as unidades <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNITS.map((unit, idx) => (
              <Link 
                key={unit.id} 
                to={`/unidades/${unit.id}`}
                className="group p-6 bg-white border-2 border-red-600/10 rounded-3xl hover:border-red-600 hover:bg-white transition-all shadow-sm hover:shadow-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-600/10 p-2 rounded-xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <CreditCard size={20} />
                  </div>
                  <h4 className="font-black text-gray-900 uppercase tracking-tight">{unit.name}</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">A partir de:</span>
                    <span className="font-black text-red-600">{unit.pricing[1].price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gray-900 border border-white/10 p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 text-white">
          <div className="bg-red-600 p-5 rounded-2xl text-white">
            <AlertCircle size={32} />
          </div>
          <div>
            <h4 className="text-xl font-black uppercase mb-2 tracking-tight">Observações sobre os Planos</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Taxa de matrícula e manutenção anual podem ser aplicadas conforme o plano escolhido. Os valores e condições podem variar entre as unidades da rede. Recomendamos confirmar as informações atualizadas diretamente com a recepção da unidade via WhatsApp ou presencialmente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
