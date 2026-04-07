import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Activity, 
  Zap, 
  Instagram, 
  Menu, 
  X,
  FileText,
  Info,
  CreditCard,
  Phone,
  Mail,
  Search
} from 'lucide-react';
import Home from './pages/Home';
import Units from './pages/Units';
import UnitDetail from './pages/UnitDetail';
import Modalities from './pages/Modalities';
import Rules from './pages/Rules';
import Contact from './pages/Contact';
import Schedules from './pages/Schedules';
import Pricing from './pages/Pricing';
import { UNITS, MODALITIES, Unit, Modality } from './data';

// --- Components ---

const BrandLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({ className = "", size = 'md' }) => {
  const sizes = {
    sm: {
      container: "h-8 md:h-9",
      icon: "p-1.5 rounded-lg",
      iconSize: "w-4 h-4",
      text: "text-base",
      subtext: "text-[6px]"
    },
    md: {
      container: "h-10 md:h-11",
      icon: "p-2 md:p-2.5 rounded-xl",
      iconSize: "w-5 h-5 md:w-6 md:h-6",
      text: "text-lg md:text-xl",
      subtext: "text-[7px] md:text-[8px]"
    },
    lg: {
      container: "h-12 md:h-14",
      icon: "p-3 rounded-2xl",
      iconSize: "w-6 h-6 md:w-7 md:h-7",
      text: "text-2xl md:text-3xl",
      subtext: "text-[10px]"
    }
  };

  const current = sizes[size];

  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
      {/* Logo Image/Icon Container */}
      <div className={`flex-shrink-0 flex items-center justify-center ${current.container} w-auto aspect-square md:aspect-auto min-w-[32px] md:min-w-[44px] max-w-[140px] md:max-w-[200px]`}>
        {/* 
            FUTURE REPLACEMENT:
            Replace the div below with:
            <img src="/logo-oficial.png" alt="Sport Fitness" className="h-full w-auto object-contain" />
        */}
        <div className={`bg-primary ${current.icon} shadow-lg shadow-primary/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
          <Dumbbell className={`text-white ${current.iconSize}`} />
        </div>
      </div>

      {/* Brand Text Container */}
      <div className="flex flex-col justify-center border-l border-white/10 pl-3 md:pl-4">
        <span className={`${current.text} font-display font-black tracking-tighter uppercase leading-none`}>
          Sport <span className="text-primary">Fitness</span>
        </span>
        <span className={`${current.subtext} font-black uppercase tracking-[0.4em] text-white/20 leading-none mt-1.5 md:mt-2 hidden sm:block`}>
          Rede de Academias
        </span>
      </div>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/unidades', label: 'Unidades' },
    { path: '/modalidades', label: 'Modalidades' },
    { path: '/valores', label: 'Valores' },
    { path: '/regulamento', label: 'Regulamento' },
    { path: '/contato', label: 'Contato' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-xl border-b border-white/5 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-18 flex items-center justify-between">
        <Link to="/" className="group py-1 transition-transform duration-300 active:scale-95">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] transition-all rounded-lg hover:bg-white/5 ${
                isActive(item.path) ? 'text-primary' : 'text-white/40 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="h-4 w-px bg-white/10 mx-3"></div>
          <Link 
            to="/unidades"
            className="bg-primary hover:bg-red-700 text-white font-black uppercase tracking-widest text-[9px] py-2.5 px-6 rounded-full transition-all shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 ml-2"
          >
            Matricule-se
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-surface border-b border-white/10 p-4"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-left font-bold uppercase py-2 ${
                    isActive(item.path) ? 'text-primary' : 'text-white/70'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link 
                to="/unidades"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary py-3 w-full"
              >
                Matricule-se
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// --- Pages ---

const Footer: React.FC = () => (
  <footer className="bg-dark border-t border-white/10 py-20">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="inline-block mb-8 group">
            <BrandLogo size="lg" />
          </Link>
          <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
            A maior rede de academias da região. Transformando vidas através do esporte e da saúde com infraestrutura de ponta e profissionais qualificados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-white/5 p-4 rounded-2xl hover:bg-primary transition-all">
              <Instagram size={24} />
            </a>
            <a href="#" className="bg-white/5 p-4 rounded-2xl hover:bg-primary transition-all">
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold uppercase text-sm tracking-widest mb-8 text-primary">Navegação</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">Início</Link></li>
            <li><Link to="/unidades" className="hover:text-white transition-colors">Unidades</Link></li>
            <li><Link to="/modalidades" className="hover:text-white transition-colors">Modalidades</Link></li>
            <li><Link to="/valores" className="hover:text-white transition-colors">Valores</Link></li>
            <li><Link to="/regulamento" className="hover:text-white transition-colors">Regulamento</Link></li>
            <li><Link to="/contato" className="hover:text-white transition-colors">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase text-sm tracking-widest mb-8 text-primary">Unidades</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            {UNITS.slice(0, 5).map(u => (
              <li key={u.id}><Link to={`/unidades/${u.id}`} className="hover:text-white transition-colors">{u.name}</Link></li>
            ))}
            <li><Link to="/unidades" className="text-secondary hover:underline">Ver todas as 7 unidades</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/20 text-[10px] uppercase font-bold tracking-widest">
        <div>&copy; {new Date().getFullYear()} Sport Fitness. Todos os direitos reservados.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacidade</a>
          <a href="#" className="hover:text-white">Termos de Uso</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

const FloatingWhatsApp: React.FC = () => (
  <a
    href="https://wa.me/5521999999999"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
    aria-label="Falar no WhatsApp"
  >
    <MessageCircle size={28} className="fill-current" />
    <span className="absolute right-full mr-4 bg-white text-dark px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
      Fale Conosco
    </span>
  </a>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-dark min-h-screen selection:bg-primary selection:text-white">
        <Header />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/unidades" element={<Units />} />
            <Route path="/unidades/:id" element={<UnitDetail />} />
            <Route path="/modalidades" element={<Modalities />} />
            <Route path="/regulamento" element={<Rules />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/horarios" element={<Schedules />} />
            <Route path="/valores" element={<Pricing />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
