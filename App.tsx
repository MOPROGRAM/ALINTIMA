
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  FlameKindling, 
  Cylinder as ExtinguisherIcon, 
  Zap, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  Globe, 
  CheckCircle2, 
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  ArrowUpRight,
  ChevronUp,
  Award,
  Construction,
  Settings,
  Info
} from 'lucide-react';
import { TRANSLATIONS } from './constants';
import { Language, Service } from './types';

// الشعار "ES" المطور
const LogoES = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 220 120" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 20H100V40H45V55H90V75H45V90H100V110H20V20Z" fill="#ED1C24" />
    <path d="M110 20H190V45H145V55H190V110H110V85H155V75H110V20Z" fill="#008B45" />
    <circle cx="205" cy="100" r="10" fill="#ED1C24" />
  </svg>
);

const Logo = ({ lang, inverted = false }: { lang: Language, inverted?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group cursor-pointer no-underline">
    <div className={`p-1.5 rounded-xl transition-all group-hover:bg-red-50 ${inverted ? 'bg-white shadow-md' : ''}`}>
      <LogoES className="w-12 h-7 md:w-16 md:h-9" />
    </div>
    <div className="flex flex-col border-r-2 border-slate-200 pr-3 mr-1">
      <span className={`text-[13px] md:text-[16px] font-black tracking-tight leading-none ${inverted ? 'text-white' : 'text-slate-900'}`}>
        ALINTIMAA FOR SAFETY
      </span>
      <span className={`text-[10px] md:text-[12px] font-bold leading-tight mt-0.5 ${inverted ? 'text-red-200' : 'text-red-600'}`}>
        الانتماء للسلامة
      </span>
    </div>
  </a>
);

// طفاية حريق احترافية وواقعية (Realistic 3D look)
const RealisticExtinguisher = ({ scrollProgress, isRtl }: { scrollProgress: number, isRtl: boolean }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const checkSize = () => setShow(window.innerWidth > 1200);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  if (!show) return null;

  // تحديد الموقع العمودي بناءً على نسبة التمرير لتبدو وكأنها تهبط مع المستخدم
  const topPos = 150 + (scrollProgress * 0.75) * (window.innerHeight * 0.01);

  return (
    <>
      <div className="extinguisher-track" />
      <div 
        className={`fixed z-[45] pointer-events-none transition-all duration-300 ease-out flex flex-col items-center ${isRtl ? 'right-[5px]' : 'left-[5px]'}`}
        style={{ top: `${topPos}px` }}
      >
        <div className="relative flex flex-col items-center extinguisher-active">
          {/* Valve & Lever Details */}
          <div className="w-6 h-8 bg-zinc-800 rounded-t-md relative mb-[-1px] shadow-lg">
             <div className="absolute top-[-4px] left-[-8px] w-12 h-2 bg-zinc-700 rounded-full rotate-6 shadow-md border-b border-black/20"></div>
             <div className="absolute top-2 right-[-14px] w-10 h-3 border-2 border-zinc-800 rounded-full bg-zinc-900/10"></div>
          </div>

          {/* Cylinder Body (Realistic Gradients) */}
          <div className="w-16 h-48 bg-gradient-to-br from-red-600 via-red-500 to-red-800 rounded-2xl border-2 border-red-900 shadow-2xl relative overflow-hidden flex flex-col items-center py-6 animate-fire-glow">
            {/* Realistic Light Refractions */}
            <div className="absolute left-2 top-0 w-3 h-full bg-white/20 skew-x-12 blur-[1px]"></div>
            <div className="absolute right-2 top-0 w-1 h-full bg-black/10"></div>
            
            {/* Label with Logo */}
            <div className="bg-white/95 w-12 h-24 rounded-lg flex flex-col items-center justify-between p-2 border border-red-100 shadow-xl relative z-10">
               <LogoES className="w-full h-5" />
               <div className="w-full h-[1px] bg-slate-200 my-1"></div>
               <div className="text-[5px] font-black text-slate-800 text-center uppercase tracking-tighter">
                 ALINTIMAA SAFETY
               </div>
               <div className="text-[5px] font-bold text-red-600 text-center mt-0.5">
                 CERTIFIED SYSTEM
               </div>
               <div className="mt-2 w-full flex flex-col gap-0.5 items-center">
                  <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
                  <div className="w-6 h-1 bg-black rounded-full"></div>
               </div>
            </div>

            {/* Realistic Pressure Gauge */}
            <div className="mt-4 w-5 h-5 rounded-full bg-slate-50 border border-slate-900 flex items-center justify-center relative shadow-inner">
               <div className="w-0.5 h-2 bg-green-600 rounded-full rotate-45 origin-bottom"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/50 rounded-full pointer-events-none"></div>
            </div>
          </div>

          {/* Rubber Hose Detail */}
          <div className="absolute top-8 left-[-12px] w-5 h-32 border-l-4 border-b-4 border-zinc-900 rounded-bl-[40px] opacity-90 shadow-lg"></div>
          
          {/* Floating Branding */}
          <div className={`absolute top-1/2 whitespace-nowrap bg-red-600 text-white text-[9px] font-black px-2 py-1 rounded shadow-2xl ${isRtl ? 'right-20' : 'left-20'}`}>
            AL INTIMAA SAFETY
          </div>
        </div>
      </div>
    </>
  );
};

// مكون النافذة المنبثقة للخدمات
const ServiceModal = ({ service, onClose, isRtl }: { service: Service | null, onClose: () => void, isRtl: boolean }) => {
  if (!service) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950/70 backdrop-blur-md" onClick={onClose}>
      <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden animate-modal shadow-2xl border border-white/20" onClick={e => e.stopPropagation()}>
        <div className="p-10 md:p-16">
          <div className="flex justify-between items-start mb-10">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-600 shadow-sm">
               <ShieldCheck size={40} />
            </div>
            <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-900">
              <X size={28} />
            </button>
          </div>
          <h3 className="text-4xl font-black text-slate-900 mb-8 leading-tight">{service.title}</h3>
          <div className="flex items-center gap-3 text-red-600 font-bold mb-6">
             <Info size={20} />
             <span>{isRtl ? 'تفاصيل الخدمة الهندسية' : 'Engineering Service Details'}</span>
          </div>
          <p className="text-xl text-slate-500 leading-relaxed mb-12">
            {service.description}
            <br /><br />
            {isRtl 
              ? 'تشمل خدماتنا توريد أجود أنواع الأجهزة المعتمدة، التركيب الاحترافي بإشراف مهندسين متخصصين، وتقديم شهادة سلامة معتمدة لتقديمها للدفاع المدني.' 
              : 'Our services include supplying top-tier certified equipment, professional installation supervised by specialized engineers, and providing a certified safety certificate for Civil Defense submission.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" onClick={onClose} className="flex-grow bg-red-600 text-white text-center py-5 rounded-2xl font-black text-xl hover:bg-slate-900 transition-all shadow-xl shadow-red-200 no-underline">
              {isRtl ? 'طلب تسعير لهذا المشروع' : 'Request Quote for this Project'}
            </a>
            <button onClick={onClose} className="bg-slate-50 text-slate-600 px-10 py-5 rounded-2xl font-bold hover:bg-slate-100 transition-all">
              {isRtl ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuccessModal = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => (
  <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-emerald-950/50 backdrop-blur-md" onClick={onClose}>
    <div className="bg-white rounded-[40px] w-full max-w-md p-12 text-center animate-modal shadow-2xl">
      <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
        <ShieldCheck size={56} />
      </div>
      <h3 className="text-3xl font-black text-slate-900 mb-6">{isRtl ? 'تم الإرسال بنجاح' : 'Sent Successfully'}</h3>
      <p className="text-xl text-slate-500 mb-12 leading-relaxed">{isRtl ? 'شكراً لثقتكم بالانتماء للسلامة. سنقوم بالرد على طلبكم خلال ساعات قليلة.' : 'Thank you for choosing Al Intimaa Safety. we will respond within a few hours.'}</p>
      <button onClick={onClose} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-emerald-700 transition-all shadow-lg">
        {isRtl ? 'تم' : 'Done'}
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPercent = (winScroll / height) * 100;
      setScrollProgress(scrolledPercent);
      setScrolled(winScroll > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-white text-slate-900 selection:bg-red-50 selection:text-red-600 ${isRtl ? 'font-tajawal' : 'font-jakarta'}`}>
      
      {/* الطفاية الواقعية - تتحرك في الهامش الجانبي */}
      <RealisticExtinguisher scrollProgress={scrollProgress} isRtl={isRtl} />

      {/* النوافذ المنبثقة */}
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} isRtl={isRtl} />
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} isRtl={isRtl} />}

      {/* Navbar - إصلاح القائمة والروابط */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Logo lang={lang} />

          {/* القائمة العلوية للاجهزة المكتبية */}
          <div className="hidden lg:flex items-center gap-10">
            {Object.entries(t.nav).map(([key, label]) => (
              <a 
                key={key} 
                href={`#${key === 'home' ? 'home' : key}`} 
                className="text-xs font-black uppercase tracking-widest text-slate-700 hover:text-red-600 transition-all relative group no-underline"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full hover:bg-red-600 transition-all text-[11px] font-black tracking-widest flex items-center gap-2 shadow-lg"
            >
              <Globe size={16} />
              {lang === 'ar' ? 'ENGLISH' : 'العربية'}
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-3 text-slate-900 bg-slate-50 rounded-2xl">
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* القائمة الجانبية للجوال */}
        <div className={`fixed inset-0 bg-white z-[150] flex flex-col items-center justify-center gap-10 transition-all duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 p-4 bg-slate-100 rounded-full">
            <X size={32} />
          </button>
          {Object.entries(t.nav).map(([key, label]) => (
            <a 
              key={key} 
              href={`#${key === 'home' ? 'home' : key}`} 
              onClick={() => setIsMenuOpen(false)}
              className="text-4xl font-black text-slate-900 hover:text-red-600 no-underline"
            >
              {label}
            </a>
          ))}
          <button 
            onClick={() => { setLang(lang === 'ar' ? 'en' : 'ar'); setIsMenuOpen(false); }}
            className="mt-8 flex items-center gap-4 text-2xl font-bold text-red-600"
          >
            <Globe size={32} /> {lang === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-grid">
        <div className="container mx-auto px-6 md:px-12 relative z-10 lg:px-[140px]">
          <div className="max-w-4xl">
            <div className={`inline-flex items-center gap-3 bg-white border border-slate-100 text-red-600 px-6 py-3 rounded-full text-sm font-black mb-12 shadow-md ${isRtl ? 'float-right' : 'float-left'}`}>
              <ShieldCheck className="w-5 h-5" />
              {isRtl ? 'بوابة سلامة: معتمدون لإصدار شهادات الدفاع المدني' : 'SALAMA PORTAL: CERTIFIED FOR CIVIL DEFENSE'}
            </div>
            <div className="clear-both"></div>
            <h1 className="text-6xl md:text-9xl font-black mb-10 leading-[0.9] tracking-tighter text-slate-900">
              {t.hero.title.split('..').map((part, idx) => (
                <span key={idx} className={idx === 1 ? 'text-red-600 block' : 'block'}>{part}</span>
              ))}
            </h1>
            <p className="text-xl md:text-3xl text-slate-500 mb-14 max-w-3xl leading-relaxed font-medium">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#contact" className="group bg-red-600 hover:bg-slate-900 text-white px-14 py-7 rounded-3xl font-black text-2xl transition-all shadow-2xl shadow-red-200 flex items-center justify-center gap-4 no-underline">
                {t.hero.cta}
                <ArrowRight className={`w-7 h-7 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
              </a>
              <a href="#services" className="bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-100 px-14 py-7 rounded-3xl font-black text-2xl transition-all text-center no-underline">
                {t.nav.services}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-slate-50 relative">
        <div className="container mx-auto px-6 lg:px-[140px]">
          <div className="mb-24">
             <span className="text-red-600 font-black tracking-[0.3em] text-sm mb-4 block uppercase">{isRtl ? 'خدماتنا الهندسية' : 'OUR EXPERTISE'}</span>
             <h2 className="text-5xl md:text-8xl font-black text-slate-900">{t.services.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.services.items.map((service, idx) => (
              <div 
                key={service.id} 
                className="bento-card p-12 rounded-[50px] flex flex-col h-full group cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-600 mb-12 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-sm">
                   {idx === 0 && <ShieldAlert size={40} />}
                   {idx === 1 && <FlameKindling size={40} />}
                   {idx === 2 && <ExtinguisherIcon size={40} />}
                   {idx === 3 && <Zap size={40} />}
                </div>
                <h3 className="text-3xl font-black mb-6 text-slate-900 leading-tight">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-12 text-lg flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center gap-3 text-red-600 font-black text-sm uppercase tracking-widest group-hover:gap