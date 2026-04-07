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
import bullLogo from './assets/bull.png';

// --- Components ---

const BrandLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg'; expanded?: boolean }> = ({ className = "", size = 'md', expanded = false }) => {
  const sizes = {
    sm: {
      wrapper: "gap-2.5",
      image: "h-8 w-auto",
      title: "text-base",
      subtext: "text-[6px] tracking-[0.35em]"
    },
    md: {
      wrapper: "gap-3",
      image: "h-11 md:h-12 w-auto",
      title: "text-xl md:text-2xl",
      subtext: "text-[7px] md:text-[8px] tracking-[0.42em]"
    },
    lg: {
      wrapper: "gap-4",
      image: "h-14 md:h-16 w-auto",
      title: "text-3xl md:text-4xl",
      subtext: "text-[9px] md:text-[10px] tracking-[0.42em]"
    }
  };

  const current = sizes[size];

  const imageClass = expanded
    ? "h-16 md:h-24 w-auto object-contain flex-shrink-0 drop-shadow-[0_0_22px_rgba(225,29,72,0.32)] translate-y-2 md:translate-y-4 transition-all duration-500"
    : `${current.image} object-contain flex-shrink-0 drop-shadow-[0_0_18px_rgba(225,29,72,0.18)] transition-all duration-500`;

  return (
    <div className={`flex items-center ${current.wrapper} ${className}`}>
      <div className={`relative flex-shrink-0 overflow-visible ${expanded ? 'mr-1 md:mr-2' : ''}`}>
        <img
          src={bullLogo}
          alt="Sport Fitness"
          className={imageClass}
        />
      </div>

      <div className="flex flex-col justify-center min-w-0 transition-all duration-500">
        <span className={`${current.title} font-display font-black tracking-tighter uppercase leading-none whitespace-nowrap`}>
          Sport <span className="text-primary">Fitness</span>
        </span>
        <span className={`${current.subtext} font-black uppercase text-white/30 leading-none mt-1 hidden sm:block whitespace-nowrap`}>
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
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header className={`fixed top-0 left-0 right-0 z-50 bg-dark/85 backdrop-blur-xl border-b border-white/5 transition-all duration-500 overflow-visible ${isScrolled ? 'shadow-lg shadow-black/20' : ''}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-5 flex items-center justify-between gap-4 transition-all duration-500 ${isScrolled ? 'h-18 md:h-20' : 'h-20 md:h-24'}`}>
        <Link to="/" className="group flex-shrink-0 transition-transform duration-300 active:scale-95 min-w-0 overflow-visible">
          <BrandLogo size="md" expanded={!isScrolled} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 flex-shrink-0">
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
