import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  Phone, Mail, MapPin, Globe, CheckCircle, Users, 
  TrendingUp, ShieldCheck, Facebook, Twitter, Instagram, Linkedin,
  Menu, X, ChevronRight, Clock, MessageCircle, ChevronDown, ArrowLeft, ChevronLeft, LayoutGrid
} from 'lucide-react';

const services = [
  {
    id: 'rh',
    title: "Recursos humanos",
    desc: "Contratação de nacionais e estrangeiros e gestão de pessoal.",
    img: "/images/serv-1.png"
  },
  {
    id: 'traducao',
    title: "Interpretacao e traducao",
    desc: "Serviço de tradução e interpretação oficial.",
    img: "/images/serv-2.png"
  },
  {
    id: 'contabilidade',
    title: "Contabilidade e auditoria",
    desc: "Controle de suas obrigações contábeis e auditoria financeira.",
    img: "/images/serv-3.png"
  },
  {
    id: 'criacao',
    title: "Criacao de empresas",
    desc: "Garantir a viabilidade do projecto pretendido e constituição legal.",
    img: "/images/serv-4.jpeg"
  },
  {
    id: 'imoveis',
    title: "Gestao de imoveis",
    desc: "Soluções de seguro e gestão imobiliária.",
    img: "/images/serv-5.png"
  },
  {
    id: 'ambiental',
    title: "Consultoria ambiental",
    desc: "Realizamos estudos de Impacto Ambiental e licenciamento.",
    img: "/images/serv-6.png"
  }
];

// Navbar
const Navbar = ({ onSelectService, onGoHome }: { onSelectService: (s: any) => void, onGoHome: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const sections = ['home', 'servicos', 'sobre', 'contacto'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    onGoHome();
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  const navLink = (id: string, label: string) => {
    const isActive =
      activeSection === id ||
      (id === 'sobre' && activeSection === 'porqueescolhernos');
    return (
      <a
        href={`#${id}`}
        onClick={(e) => handleNavClick(e, id)}
        className={`transition-colors flex items-center h-full border-b-2 ${isActive ? 'text-brand-orange border-brand-orange' : 'border-transparent hover:text-brand-orange'}`}
      >
        {label}
      </a>
    );
  };

  return (
    <nav className="fixed w-full z-50 bg-brand-blue text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer h-full py-1" onClick={onGoHome} style={{marginLeft: '-36px', marginTop: '17px'}}>
            <img src="/images/logotipo/PR-1.png" alt="Pro Service Logo" className="h-full max-h-14 w-auto object-contain" style={{transform: 'scale(3.74)', transformOrigin: 'left center'}} />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLink('home', t('nav.home'))}

            {/* Dropdown Servicos */}
            <div className="relative group">
              <button className={`transition-colors flex items-center gap-1 h-full border-b-2 ${activeSection === 'servicos' ? 'text-brand-orange border-brand-orange' : 'border-transparent hover:text-brand-orange'}`}>
                {t('nav.services')} <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-0 mt-0 w-64 bg-white text-gray-800 shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col overflow-hidden border border-gray-100">
                {services.map(s => (
                  <button
                    key={s.id}
                    onClick={() => onSelectService(s)}
                    className="text-left px-4 py-3 hover:bg-gray-50 hover:text-brand-orange border-b border-gray-100 last:border-0 transition-colors text-sm font-medium"
                  >
                    {t(`services.items.${s.id}.title`)}
                  </button>
                ))}
              </div>
            </div>

            {navLink('sobre', t('nav.about'))}
            {navLink('contacto', t('nav.contact'))}

            <button onClick={toggleLanguage} className="flex items-center gap-2 border-l border-white/20 pl-8 hover:text-brand-orange transition-colors">
              <Globe size={18} />
              <span className="text-sm">{t('nav.language')}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLanguage} className="text-white hover:text-brand-orange transition-colors">
              <Globe size={20} />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-blue border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={`block px-3 py-2 rounded-md ${activeSection === 'home' ? 'text-brand-orange font-semibold' : 'hover:bg-brand-blue-light'}`}>{t('nav.home')}</a>

            <button
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${activeSection === 'servicos' ? 'text-brand-orange font-semibold' : 'hover:bg-brand-blue-light'}`}
            >
              {t('nav.services')}
              <ChevronDown size={16} className={`transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>

            <a href="#sobre" onClick={(e) => handleNavClick(e, 'sobre')} className={`block px-3 py-2 rounded-md ${activeSection === 'sobre' ? 'text-brand-orange font-semibold' : 'hover:bg-brand-blue-light'}`}>{t('nav.about')}</a>
            <a href="#contacto" onClick={(e) => handleNavClick(e, 'contacto')} className={`block px-3 py-2 rounded-md ${activeSection === 'contacto' ? 'text-brand-orange font-semibold' : 'hover:bg-brand-blue-light'}`}>{t('nav.contact')}</a>
            
            <AnimatePresence>
              {isMobileServicesOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pl-6 space-y-1 pb-2">
                    {services.map(s => (
                      <button 
                        key={s.id} 
                        onClick={() => { onSelectService(s); setIsOpen(false); setIsMobileServicesOpen(false); }} 
                        className="w-full text-left block px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-brand-blue-light rounded-md"
                      >
                        {t(`services.items.${s.id}.title`)}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero
const Hero = ({ onGoHome }: { onGoHome: () => void }) => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const { t } = useTranslation();
  const heroPhrases = t('hero.phrases', { returnObjects: true }) as string[];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % heroPhrases.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroPhrases.length]);

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    onGoHome();
    setTimeout(() => {
      document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const renderPhrase = (phrase: string) => {
    if (!phrase) return null;
    const words = phrase.split(' ');
    const lastWord = words.pop();
    return (
      <>
        {words.join(' ')} <span className="text-brand-orange">{lastWord}</span>
      </>
    );
  };

  return (
    <section id="home" className="relative pt-20 h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/IT/IT-1.jpg" 
          alt="Business Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full flex flex-col items-center justify-center gap-8">
        <div className="h-32 md:h-40 relative flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.h1 
              key={currentPhrase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-bold text-white absolute w-full"
            >
              {renderPhrase(heroPhrases[currentPhrase])}
            </motion.h1>
          </AnimatePresence>
        </div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-200 mt-8"
        >
          {t('hero.subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4"
        >
          <a href="#servicos" onClick={scrollToServices} className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all inline-flex items-center gap-2">
            {t('hero.cta')} <ChevronRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// Services
const Services = ({ onSelectService }: { onSelectService: (s: any) => void }) => {
  const { t } = useTranslation();
  return (
    <section id="servicos" className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-3xl font-bold text-brand-blue mb-4">{t('services.title')}</h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto mb-4"></div>
          <p className="text-gray-600">
            {t('services.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg flex flex-col cursor-pointer"
            >
              <div className="h-48 overflow-hidden shrink-0">
                <motion.img 
                  src={srv.img} 
                  alt={t(`services.items.${srv.id}.title`)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 bg-brand-blue text-white text-center flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3">{t(`services.items.${srv.id}.title`)}</h3>
                <p className="text-gray-300 mb-6 text-sm flex-1">{t(`services.items.${srv.id}.desc`)}</p>
                <motion.button 
                  onClick={() => onSelectService(srv)}
                  whileHover={{ backgroundColor: '#2563eb' }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-service-btn text-white px-6 py-2 rounded transition-colors w-full mt-auto"
                >
                  {t('services.moreDetails')}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us
const WhyChooseUs = () => {
  const { t } = useTranslation();
  return (
    <section className="py-8 bg-brand-blue text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h2 className="text-3xl font-bold mb-4">{t('whyChooseUs.title')}</h2>
          <p className="text-gray-300">
            {t('whyChooseUs.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="relative transition-all duration-700 ease-out group-hover:-translate-y-3 group-hover:translate-x-3">
              {/* Moldura decorativa */}
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-brand-orange rounded-lg z-0"></div>
              <img 
                src="/images/PE/PE-1.jpg" 
                alt="Consultant" 
                className="rounded-lg shadow-2xl relative z-10 w-full object-cover h-[380px] group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-shadow duration-700"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: <CheckCircle size={32} />, title: t('whyChooseUs.items.experience') },
              { icon: <Users size={32} />, title: t('whyChooseUs.items.assistance'), highlight: true },
              { icon: <TrendingUp size={32} />, title: t('whyChooseUs.items.results') },
              { icon: <ShieldCheck size={32} />, title: t('whyChooseUs.items.management') }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,140,0,0.25)' }}
                whileTap={{ scale: 0.97 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-brand-blue-light p-6 rounded-xl border border-white/10 flex flex-col items-center text-center gap-4 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/0 via-transparent to-white/0 pointer-events-none"></div>
                <div className="text-white">
                  {item.icon}
                </div>
                <h3 className={`font-semibold text-lg ${item.highlight ? 'text-white' : 'text-white'}`}>
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// About
const About = () => {
  const { t } = useTranslation();
  const values = [
    { key: 'integrity', icon: <ShieldCheck size={20} /> },
    { key: 'honesty', icon: <CheckCircle size={20} /> },
    { key: 'efficiency', icon: <TrendingUp size={20} /> },
    { key: 'quality', icon: <Users size={20} /> },
    { key: 'creativity', icon: <Globe size={20} /> },
  ];
  return (
    <section id="sobre" className="py-8 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Título */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-brand-blue mb-3">{t('about.title')}</h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">{t('about.desc')}</p>
        </div>

        {/* Missão + Visão */}
        <div className="space-y-3 mb-4">
          {[
            { num: '1', title: t('about.mission.title'), desc: t('about.mission.desc'), border: 'border-brand-blue', numBg: 'bg-brand-blue', hover: 'hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(17,64,88,0.12)]' },
            { num: '2', title: t('about.vision.title'), desc: t('about.vision.desc'), border: 'border-brand-orange', numBg: 'bg-brand-orange', hover: 'hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(242,111,33,0.12)]' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
              className={`group flex items-start gap-5 bg-gray-50 rounded-2xl p-5 border-l-4 ${item.border} shadow-sm transition-all duration-300 cursor-default ${item.hover}`}
            >
              <span className={`${item.numBg} text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300`}>{item.num}</span>
              <div>
                <h3 className="text-lg font-bold text-brand-blue mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="group bg-gray-50 rounded-2xl p-5 border-l-4 border-blue-500 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(59,130,246,0.12)] transition-all duration-300 cursor-default"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-blue-500 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 group-hover:scale-110 transition-transform duration-300">3</span>
            <div>
              <h3 className="text-lg font-bold text-brand-blue group-hover:text-brand-blue transition-colors duration-300">{t('about.values.title')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mt-0.5">{t('about.values.desc')}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {values.map(({ key, icon }) => {
              const parts = t(`about.values.items.${key}`).split(':');
              return (
                <div key={key} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:border-brand-orange hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center">
                  <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mx-auto mb-2 hover:bg-brand-orange hover:text-white transition-all duration-300">
                    {icon}
                  </div>
                  <p className="font-bold text-brand-blue text-xs mb-1">{parts[0]}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{parts[1]}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// History
const History = () => {
  const { t } = useTranslation();
  const timeline = [
    { year: "2015", text: t('history.items.y2015') },
    { year: "2016", text: t('history.items.y2016') },
    { year: "2017", text: t('history.items.y2017') },
    { year: "2018", text: t('history.items.y2018') },
    { year: "2019", text: t('history.items.y2019') }
  ];

  return (
    <section className="py-8 bg-brand-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">{t('history.title')}</h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            {t('history.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, boxShadow: '0 8px 30px rgba(0,0,0,0.3)', borderColor: '#ffffff' }}
              whileTap={{ scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-blue-light p-6 rounded-lg border-t-4 border-brand-orange cursor-pointer"
            >
              <h4 className="text-2xl font-bold text-white mb-4">{item.year}</h4>
              <p className="text-sm text-gray-300">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Partners Data
const partnersData = [
  {
    id: 'p1',
    content: (
      <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 mx-auto cursor-pointer border border-gray-100 overflow-hidden p-3">
        <img src="/images/parceiros/P-1.webp" alt="Parceiro 1" className="w-full h-full object-contain" />
      </div>
    )
  },
  {
    id: 'p2',
    content: (
      <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 mx-auto cursor-pointer border border-gray-100 overflow-hidden p-3">
        <img src="/images/parceiros/P-2.png" alt="Parceiro 2" className="w-full h-full object-contain" />
      </div>
    )
  },
  {
    id: 'p3',
    content: (
      <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 mx-auto cursor-pointer border border-gray-100 overflow-hidden p-4">
        <img src="/images/parceiros/pp-3.png" alt="Parceiro 3" className="w-full h-full object-contain object-center" />
      </div>
    )
  },
  {
    id: 'p4',
    content: (
      <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 mx-auto cursor-pointer border border-gray-100 overflow-hidden p-3">
        <img src="/images/parceiros/P-4.webp" alt="Parceiro 4" className="w-full h-full object-contain" />
      </div>
    )
  }
];

// Partners
const Partners = ({ onViewAll }: { onViewAll: () => void }) => {
  const { t } = useTranslation();
  // Duplicamos os parceiros várias vezes para garantir o loop infinito suave (360 graus)
  const displayPartners = [...partnersData, ...partnersData, ...partnersData, ...partnersData, ...partnersData, ...partnersData];

  return (
    <section className="bg-white py-6 relative overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-blue">{t('partners.title')}</h2>
          </div>
          <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
        </div>
      </div>
      
      <div className="w-full relative overflow-hidden py-4">
        {/* Carousel Track */}
        <div className="animate-marquee gap-6 md:gap-10 px-4">
          {displayPartners.map((partner, idx) => (
            <div key={`${partner.id}-${idx}`} className="shrink-0">
              {partner.content}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-2 mb-2">
        <button 
          onClick={onViewAll}
          className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 rounded-full text-brand-blue hover:text-brand-orange hover:border-brand-orange transition-all shadow-sm font-medium text-sm group"
        >
          <LayoutGrid size={18} className="text-gray-400 group-hover:text-brand-orange transition-colors" />
          {t('partners.viewAll')}
        </button>
      </div>
    </section>
  );
};

// Contact
const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contacto" className="bg-gray-50">
      {/* Topo: título + mapa com bg-brand-blue */}
      <div className="bg-brand-blue text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-4">{t('contact.title')}</h2>
            <div className="w-0 h-0"></div>
          </div>

          {/* Map */}
          <a
            href="https://www.google.com/maps/place/Pro-Service,+Lda/data=!4m7!3m6!1s0x1f21cffd8e0d6f5f:0x36d5c2267c6b9895!8m2!3d-23.8649801!4d35.3833467!16s%2Fg%2F11c5hzkfx8!19sChIJX28Njv3PIR8RlZhrfCbC1TY?authuser=0&hl=pt-PT&rclk=1"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-2xl overflow-hidden shadow-lg border border-white/20 group relative"
          >
            <iframe
              title="Pro Service Localização"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.4!2d35.3833467!3d-23.8649801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1f21cffd8e0d6f5f%3A0x36d5c2267c6b9895!2sPro-Service%2C%20Lda!5e0!3m2!1spt!2smz!4v1"
              width="100%"
              height="420"
              style={{ border: 0, display: 'block', pointerEvents: 'none' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 flex items-end justify-center pb-6 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="bg-brand-orange text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 shadow-lg">
                <MapPin size={18} /> Ver no Google Maps
              </span>
            </div>
          </a>
        </div>
      </div>

      {/* Sucursais + Formulário */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Branches */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-center text-brand-blue mb-2">{t('contact.branches')}</h3>
            <div className="w-24 h-1 bg-brand-orange mx-auto mb-6"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { id: 1, city: "Vilanculos", address: "AV. Eduardo Mondlane, Business Center, 1º andar" },
                { id: 2, city: "Inhassoro", address: "Rua 241, próximo a Car Wash" },
                { id: 3, city: "Pemba", address: "EN -106, Pemba Industrial Park, Muxara" },
                { id: 4, city: "Maputo", address: "Av. 25 de Setembro 1123, 12º Andar Prédio Cardoso" }
              ].map((branch) => (
                <motion.div
                  key={branch.id}
                  whileHover={{ y: -10, boxShadow: '0 20px_60px rgba(0,82,155,0.18)', borderColor: '#F26F21' }}
                  whileTap={{ scale: 0.97 }}
                  className="group bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/0 to-brand-orange/0 group-hover:from-brand-blue/5 group-hover:to-brand-orange/5 transition-all duration-500"></div>
                  <div className="text-2xl font-black text-gray-300 mb-1 group-hover:text-brand-orange transition-colors duration-300">{branch.id}</div>
                  <h4 className="text-base font-bold text-brand-blue mb-1 group-hover:text-brand-orange transition-colors duration-300">{branch.city}</h4>
                  <p className="text-sm text-gray-500 flex items-start justify-center gap-2">
                    <MapPin size={16} className="shrink-0 mt-0.5 text-brand-orange" />
                    <span>{branch.address}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Info & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div>
              <h3 className="text-xl font-bold text-brand-blue mb-4">{t('contact.headquarters')}</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Phone size={18} />
                  </div>
                  <span className="font-semibold">+258 843 400 407</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Mail size={18} />
                  </div>
                  <span>admin@proservice.co.mz</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Clock size={18} />
                  </div>
                  <span>{t('footer.workingHours')}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <MapPin size={18} />
                  </div>
                  <span>AV. Eduardo Mondlane, Business Center, 1º andar</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-brand-blue mb-3">{t('contact.social')}</h3>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/people/Pro-Service-Lda/100063530471284" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="https://mz.linkedin.com/company/pro-servicelda" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="https://www.instagram.com/proservicelda/profilecard/igsh=MTJxYW8wdzhlZ3ZqMg==" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            <div className="pt-6 lg:pt-0 lg:pl-8">
              <h3 className="text-xl font-bold text-brand-blue mb-4">{t('contact.formTitle')}</h3>
              <form className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.name')}</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.email')}</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.phone')}</label>
                  <input type="tel" placeholder="+258 8xxxxx" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.service')}</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all bg-white text-gray-400">
                    <option value="" disabled selected hidden className="text-gray-400">{t('contact.form.servicePlaceholder')}</option>
                    {services.map(s => (
                      <option key={s.id} value={s.id} className="text-gray-800">{t(`services.items.${s.id}.title`)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.details')}</label>
                  <textarea rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all"></textarea>
                </div>
                <button type="button" className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded-lg transition-colors">
                  {t('contact.form.submit')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = ({ onGoHome }: { onGoHome: () => void }) => {
  const { t } = useTranslation();
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    onGoHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-blue text-gray-300 py-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

          {/* Coluna 1: Logo + desc + redes alinhadas com Contacto */}
          <div className="flex flex-col">
            <div className="cursor-pointer overflow-hidden" onClick={scrollToTop}>
              <img src="/images/logotipo/PR-2.png" alt="Pro Service Logo" className="h-9 w-auto object-contain" />
            </div>
            <p className="text-sm text-gray-300 mt-4 mb-3">{t('footer.desc')}</p>
            <div className="flex gap-3 mt-auto pt-1">
              <a href="https://www.facebook.com/people/Pro-Service-Lda/100063530471284" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="https://mz.linkedin.com/company/pro-servicelda" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="https://www.instagram.com/proservicelda/profilecard/igsh=MTJxYW8wdzhlZ3ZqMg==" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h4 className="text-gray-300 font-bold mb-4 uppercase tracking-wider text-sm">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#home" onClick={scrollToTop} className="hover:text-brand-orange transition-colors">{t('nav.home')}</a></li>
              <li><a href="#sobre" className="hover:text-brand-orange transition-colors">{t('nav.about')}</a></li>
              <li><a href="#servicos" className="hover:text-brand-orange transition-colors">{t('nav.services')}</a></li>
              <li><a href="#contacto" className="hover:text-brand-orange transition-colors">{t('nav.contact')}</a></li>
            </ul>
          </div>

          {/* Coluna 3: Endereço — alinhado ao topo com a logo */}
          <div>
            <h4 className="text-gray-300 font-bold mb-4 uppercase tracking-wider text-sm">{t('footer.address')}</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>(+258) 843 400 407</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>admin@proservice.co.mz</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>Rua da vigilância, cidade de Inhambane</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-xs text-center text-gray-300 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>{t('footer.rights')}</p>
          <p>{t('footer.devBy')} <a href="https://www.bluevisiontech.site" target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-brand-orange transition-colors">bluevisiontech</a></p>
        </div>
      </div>
    </footer>
  );
};

// Service Details View
const ServiceDetails = ({ service, onBack }: { service: typeof services[0], onBack: () => void }) => {
  const { t, i18n } = useTranslation();
  if (!service) return null;
  
  const renderList = (keyPath: string) => {
    if (!i18n.exists(keyPath)) return null;
    const list = t(keyPath, { returnObjects: true }) as string[];
    if (!Array.isArray(list)) return null;
    return (
      <ul className="list-disc pl-6 space-y-3 mb-8 text-gray-700">
        {list.map((item, idx) => (
          <li key={idx} className="flex items-start">
            <span className="text-brand-orange mr-2 mt-1.5 text-lg leading-none">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  };

  const renderText = (keyPath: string, className = "mb-6 text-gray-700 leading-relaxed") => {
    if (!i18n.exists(keyPath)) return null;
    return <p className={className}>{t(keyPath)}</p>;
  };

  const renderTitle = (keyPath: string, className = "text-2xl font-bold text-brand-blue mb-4 mt-10") => {
    if (!i18n.exists(keyPath)) return null;
    return <h3 className={className}>{t(keyPath)}</h3>;
  };

  const id = service.id;

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={onBack} className="flex items-center gap-2 text-brand-blue hover:text-brand-orange mb-8 transition-colors font-medium">
          <ArrowLeft size={20} /> {t('common.back')}
        </button>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
        >
          <div className="h-64 md:h-80 w-full relative">
            <img 
              src={service.img} 
              alt={t(`services.items.${service.id}.title`)} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-blue/60 mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-brand-blue/90 to-transparent">
              <h1 className="text-3xl md:text-5xl font-bold text-white">{t(`services.items.${service.id}.title`)}</h1>
            </div>
          </div>
          <div className="p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              {renderText(`services.items.${id}.details.intro`, "text-xl text-gray-600 mb-8 leading-relaxed font-medium")}
              
              {/* RH */}
              {renderText(`services.items.${id}.details.team`)}
              {renderTitle(`services.items.${id}.details.overviewTitle`)}
              {renderText(`services.items.${id}.details.overview`)}

              {/* Traducao */}
              {renderTitle(`services.items.${id}.details.interpretationTitle`)}
              {renderText(`services.items.${id}.details.interpretation`)}
              {renderTitle(`services.items.${id}.details.translationTitle`)}
              {renderText(`services.items.${id}.details.translation`)}
              {renderText(`services.items.${id}.details.examples`, "mt-6 italic text-gray-600 bg-gray-50 p-6 rounded-lg border border-gray-100")}

              {/* Contabilidade */}
              {renderTitle(`services.items.${id}.details.listTitle`, "text-xl font-bold text-brand-blue mb-4 mt-8")}
              {renderList(`services.items.${id}.details.list`)}

              {/* Criacao */}
              {renderTitle(`services.items.${id}.details.areasTitle`, "text-xl font-bold text-brand-blue mb-4 mt-8")}
              {renderList(`services.items.${id}.details.areas`)}

              {/* Imoveis */}
              {renderList(`services.items.${id}.details.insuranceList`)}
              {renderTitle(`services.items.${id}.details.propertyTitle`)}
              {renderText(`services.items.${id}.details.propertyIntro`)}
              {renderList(`services.items.${id}.details.propertyList`)}

              {/* Ambiental */}
              {renderTitle(`services.items.${id}.details.regulationsTitle`)}
              {renderText(`services.items.${id}.details.regulationsIntro`)}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// All Partners View
const AllPartners = ({ onBack }: { onBack: () => void }) => {
  const { t } = useTranslation();
  return (
    <div className="pt-28 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={onBack} className="flex items-center gap-2 text-brand-blue hover:text-brand-orange mb-8 transition-colors font-medium">
          <ArrowLeft size={20} /> {t('common.back')}
        </button>
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-blue mb-4">{t('partners.allPartnersTitle')}</h1>
          <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {partnersData.map((partner, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex justify-center"
            >
              {partner.content}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | 'service' | 'partners'>('home');
  const [activeService, setActiveService] = useState<typeof services[0] | null>(null);

  const handleSelectService = (service: typeof services[0]) => {
    setActiveService(service);
    setView('service');
    window.scrollTo(0, 0);
  };

  const handleViewPartners = () => {
    setView('partners');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50">
      <Navbar onSelectService={handleSelectService} onGoHome={handleGoHome} />
      
      {view === 'home' ? (
        <>
          <Hero onGoHome={handleGoHome} />
          <Services onSelectService={handleSelectService} />
          <WhyChooseUs />
          <About />
          <History />
          <Partners onViewAll={handleViewPartners} />
          <Contact />
        </>
      ) : view === 'service' ? (
        <ServiceDetails service={activeService!} onBack={handleGoHome} />
      ) : (
        <AllPartners onBack={handleGoHome} />
      )}
      
      <Footer onGoHome={handleGoHome} />
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/258843400407" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-16 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-colors z-50 flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
