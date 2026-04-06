import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, ChevronRight, Info, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UNITS } from '../data';

const Schedules = () => {
  return (
    <div className="pt-16 md:pt-18 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl mb-6 uppercase font-black tracking-tighter"
          >
            HORÁRIOS DE <span className="text-red-600">FUNCIONAMENTO</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            Confira os horários gerais da rede e as especificidades de cada unidade.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-surface p-10 rounded-[3rem] border border-white/5 text-center shadow-2xl"
          >
            <div className="bg-red-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Segunda a Sexta</h3>
            <p className="text-3xl font-black text-white">06:00 - 22:00</p>
            <p className="text-white/30 text-xs mt-4 uppercase tracking-widest font-bold">Horário Padrão</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-surface p-10 rounded-[3rem] border border-white/5 text-center shadow-2xl"
          >
            <div className="bg-red-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Sábados</h3>
            <p className="text-3xl font-black text-white">08:00 - 14:00</p>
            <p className="text-white/30 text-xs mt-4 uppercase tracking-widest font-bold">Horário Padrão</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-surface p-10 rounded-[3rem] border border-white/5 text-center shadow-2xl"
          >
            <div className="bg-red-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Dom. e Feriados</h3>
            <p className="text-3xl font-black text-white">Fechado</p>
            <p className="text-white/30 text-xs mt-4 uppercase tracking-widest font-bold">Consulte sua unidade</p>
          </motion.div>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter">Horários por <span className="text-red-600">Unidade</span></h2>
            <Link to="/unidades" className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-red-600 transition-all uppercase tracking-widest text-xs flex items-center gap-2">
              Ver todas as unidades <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNITS.map((unit, idx) => (
              <Link 
                key={unit.id} 
                to={`/unidades/${unit.id}`}
                className="group p-6 bg-gray-50 border border-gray-100 rounded-3xl hover:border-red-600 hover:bg-white transition-all shadow-sm hover:shadow-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-600/10 p-2 rounded-xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <MapPin size={20} />
                  </div>
                  <h4 className="font-black text-gray-900 uppercase tracking-tight">{unit.name}</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Seg-Sex:</span>
                    <span className="font-bold text-gray-900">{unit.schedules[0].hours}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Sáb:</span>
                    <span className="font-bold text-gray-900">{unit.schedules[1].hours}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-red-600/10 border border-red-600/20 p-8 rounded-[2rem] flex items-start gap-4 text-sm text-red-500 leading-relaxed">
          <AlertCircle size={24} className="flex-shrink-0" />
          <p>Atenção: Os horários podem sofrer alterações em datas especiais, feriados municipais ou eventos internos. Recomendamos sempre confirmar o funcionamento através do WhatsApp da unidade desejada antes de se deslocar.</p>
        </div>
      </div>
    </div>
  );
};

export default Schedules;
