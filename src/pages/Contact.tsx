import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Facebook, MessageCircle, MapPin, AlertCircle } from 'lucide-react';
import { UNITS } from '../data';

const ACADEMY_EMAIL = "contatocrieativemarketing@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/redesportfitnessacademia/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61550310595636";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    unitId: '',
    message: ''
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { name, email, unitId, message } = formData;

    // Validation
    if (!name || !email || !unitId || !message) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Por favor, insira um e-mail válido.");
      return;
    }

    const selectedUnit = UNITS.find(u => u.id === unitId);
    if (!selectedUnit) {
      setError("Unidade inválida selecionada.");
      return;
    }

    // Format message
    const messageText = `${name} (email: ${email}) entrou em contato através do site:\n${message}`;
    
    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${selectedUnit.whatsapp}?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-16 md:pt-18 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Coluna Esquerda: Contatos Institucionais */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-8xl mb-8 uppercase font-black tracking-tighter leading-tight">
              FALE <br /><span className="text-red-600">CONOSCO</span>
            </h1>
            <p className="text-xl text-white/50 mb-12 max-w-md">
              Escolha a unidade desejada no formulário ao lado para falar diretamente com nossos consultores via WhatsApp.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
              <a 
                href={INSTAGRAM_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 rounded-[2rem] bg-surface border border-white/5 hover:border-red-600/40 hover:bg-red-600/[0.03] hover:scale-[1.02] transition-all duration-500 group shadow-xl shadow-black/20"
              >
                <div className="bg-red-600/10 p-5 rounded-2xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-red-600/5 group-hover:shadow-red-600/20 group-hover:rotate-6">
                  <Instagram size={32} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-black text-white/20 tracking-[0.3em] mb-1">Instagram</div>
                  <div className="text-lg md:text-xl font-bold group-hover:text-red-600 transition-colors">@redesportfitnessacademia</div>
                </div>
              </a>

              <a 
                href={FACEBOOK_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 rounded-[2rem] bg-surface border border-white/5 hover:border-red-600/40 hover:bg-red-600/[0.03] hover:scale-[1.02] transition-all duration-500 group shadow-xl shadow-black/20"
              >
                <div className="bg-red-600/10 p-5 rounded-2xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-red-600/5 group-hover:shadow-red-600/20 group-hover:rotate-6">
                  <Facebook size={32} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-black text-white/20 tracking-[0.3em] mb-1">Facebook</div>
                  <div className="text-lg md:text-xl font-bold group-hover:text-red-600 transition-colors">Sport Fitness Rede</div>
                </div>
              </a>

              <a 
                href={`mailto:${ACADEMY_EMAIL}`}
                className="flex items-center gap-6 p-6 rounded-[2rem] bg-surface border border-white/5 hover:border-red-600/40 hover:bg-red-600/[0.03] hover:scale-[1.02] transition-all duration-500 group shadow-xl shadow-black/20"
              >
                <div className="bg-red-600/10 p-5 rounded-2xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-red-600/5 group-hover:shadow-red-600/20 group-hover:rotate-6">
                  <Mail size={32} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-black text-white/20 tracking-[0.3em] mb-1">E-mail Institucional</div>
                  <div className="text-lg md:text-xl font-bold group-hover:text-red-600 transition-colors break-all">{ACADEMY_EMAIL}</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita: Formulário Inteligente */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-surface p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <MessageCircle size={200} />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-white/50 ml-1 tracking-widest">Nome Completo</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all placeholder:text-white/10" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-white/50 ml-1 tracking-widest">E-mail</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all placeholder:text-white/10" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-white/50 ml-1 tracking-widest">Unidade Desejada</label>
                <div className="relative">
                  <select 
                    name="unitId"
                    value={formData.unitId}
                    onChange={handleChange}
                    className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none appearance-none transition-all cursor-pointer text-white"
                  >
                    <option value="" disabled>Selecione a unidade</option>
                    {UNITS.map(unit => (
                      <option key={unit.id} value={unit.id}>{unit.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">
                    <MapPin size={18} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-white/50 ml-1 tracking-widest">Mensagem</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4} 
                  placeholder="Como podemos te ajudar?"
                  className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none resize-none transition-all placeholder:text-white/10"
                ></textarea>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-500 text-xs font-bold bg-red-500/10 p-4 rounded-xl border border-red-500/20"
                >
                  <AlertCircle size={16} /> {error}
                </motion.div>
              )}

              <button 
                type="submit" 
                className="bg-red-600 hover:bg-red-700 text-white w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all shadow-lg shadow-red-600/20 group"
              >
                Falar no WhatsApp <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              
              <p className="text-[10px] text-center text-white/20 uppercase font-bold tracking-widest">
                Você será redirecionado para o WhatsApp da unidade escolhida.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
