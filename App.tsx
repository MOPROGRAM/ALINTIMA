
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
      <LogoES className="w-12 h-7 md:w-14 md:h-8" />
    </div>
    <div className="flex flex-col border-r-2 border-slate-200 pr-3 mr-1">
      <span className={`text-[13px] md:text-[15px] font-black tracking-tight leading-none ${inverted ? 'text-white' : 'text-slate-900'}`}>
        ALINTIMAA FOR SAFETY
      </span>
      <span className={`text-[10px] md:text-[11px] font-bold leading-tight mt-0.5 ${inverted ? 'text-red-200' : 'text-red-600'}`}>
        الانتماء للسلامة
      </span>
    </div>
  </a>
);

// طفاية حريق احترافية وواقعية (Realistic 3D look) تظهر في الهامش
const RealisticExtinguisher = ({ scrollProgress, isRtl }: { scrollProgress: number, isRtl: boolean }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const checkSize = () => setShow(window.innerWidth > 1024);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  if (!show) return null;

  // تحديد الموقع العمودي بناءً على نسبة التمرير
  const topPos = 120 + (scrollProgress * 0.8) * (window.innerHeight * 0.01);

  return (
    <>
      <div className="extinguisher-track" />
      <div 
        className={`fixed z-[45] pointer-events-none transition-all duration-300 ease-out flex flex-col items-center ${isRtl ? 'right-[10px]' : 'left-[10px]'}`}
        style={{ top: `${topPos}px` }}
      >
        <div className="relative flex flex-col items-center extinguisher-active">
          {/* Valve System */}
          <div className="w-5 h-7 bg-zinc-800 rounded-t-md relative mb-[-1px] shadow-lg">
             <div className="absolute top-[-3px] left-[-7px] w-10 h-1.5 bg-zinc-700 rounded-full rotate-6 shadow-md"></div>
             <div className="absolute top-1 right-[-12px] w-9 h-3 border-2 border-zinc-800 rounded-full bg-zinc-900/10"></div>
          </div>

          {/* Cylinder Body */}
          <div className="w-14 h-40 bg-gradient-to-br from-red-600 via-red-500 to-red-800 rounded-2xl border-2 border-red-900 shadow-2xl relative overflow-hidden flex flex-col items-center py-5 animate-fire-glow">
            <div className="absolute left-1.5 top-0 w-2.5 h-full bg-white/20 skew-x-12 blur-[1px]"></div>
            
            {/* Label */}
            <div className="bg-white/95 w-10 h-20 rounded-lg flex flex-col items-center justify-between p-1.5 border border-red-50 shadow-md relative z-10">
               <LogoES className="w-full h-4" />
               <div className="w-full h-[0.5px] bg-slate-200 my-0.5"></div>
               <div className="text-[4px] font-black text-slate-800 text-center uppercase leading-tight">
                 ALINTIMAA SAFETY
               </div>
               <div className="text-[4px] font-bold text-red-600 text-center mt-0.5">
                 CERTIFIED
               </div>
               <div className="mt-1 w-full flex flex-col gap-0.5 items-center">
                  <div className="w-4 h-1 bg-blue-600 rounded-full"></div>
                  <div className="w-4 h-1 bg-black rounded-full"></div>
               </div>
            </div>

            {/* Gauge */}
            <div className="mt-3 w-4 h-4 rounded-full bg-slate-50 border border-slate-900 flex items-center justify-center relative shadow-inner">
               <div className="w-0.5 h-1.5 bg-green-600 rounded-full rotate-45 origin-bottom"></div>
            </div>
          </div>

          {/* Hose */}
          <div className="absolute top-6 left-[-10px] w-4 h-28 border-l-2 border-b-2 border-zinc-900 rounded-bl-3xl opacity-80"></div>
          
          {/* Floating Tag */}
          <div className={`absolute top-1/2 whitespace-nowrap bg-red-600 text-white text-[8px] font-black px-2 py-1 rounded shadow-xl ${isRtl ? 'right-20' : 'left-20'}`}>
            SAFETY UNIT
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
      <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden animate-modal shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-10 md:p-14">
          <div className="flex justify-between items-start mb-8">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-600 shadow-sm">
               <ShieldCheck size={40} />
            </div>
            <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full transition-all text-slate-400">
              <X size={28} />
            </button>
          </div>
          <h3 className="text-4xl font-black text-slate-900 mb-6 leading-tight">{service.title}</h3>
          <p className="text-xl text-slate-500 leading-relaxed mb-10">
            {service.description}
            <br /><br />
            {isRtl 
              ? 'نحن نلتزم بتوريد وتركيب أحدث الأنظمة العالمية المعتمدة من المديرية العامة للدفاع المدني، مع تقديم شهادات سلامة معتمدة وعقود صيانة دورية لضمان كفاءة النظام على مدار الساعة.' 
              : 'We are committed to supplying and installing the latest global systems approved by the Civil Defense, providing certified safety certificates and periodic maintenance contracts to ensure 24/7 system efficiency.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" onClick={onClose} className="flex-grow bg-red-600 text-white text-center py-5 rounded-2xl font-black text-xl hover:bg-slate-900 transition-all shadow-xl shadow-red-200 no-underline">
              {isRtl ? 'طلب تسعير المشروع' : 'Request Project Quote'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuccessModal = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => (
  <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-emerald-950/50 backdrop-blur-md" onClick={onClose}>
    <div className="bg-white rounded-[40px] w-full max-w-md p-12 text-center animate-modal shadow-2xl">
      <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10">
        <ShieldCheck size={56} />
      </div>
      <h3 className="text-3xl font-black text-slate-900 mb-4">{isRtl ? 'تم الإرسال بنجاح' : 'Sent Successfully'}</h3>
      <p className="text-lg text-slate-500 mb-10">{isRtl ? 'شكراً لثقتكم بالانتماء للسلامة. سيقوم مهندسونا بالتواصل معكم فوراً.' : 'Thank you for choosing Al Intimaa Safety. Our engineers will contact you soon.'}</p>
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
      
      {/* الطفاية الواقعية الجانبية */}
      <RealisticExtinguisher scrollProgress={scrollProgress} isRtl={isRtl} />

      {/* النوافذ المنبثقة */}
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} isRtl={isRtl} />
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} isRtl={isRtl} />}

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center lg:px-[100px]">
          <Logo lang={lang} />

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

        {/* Mobile Nav Overlay */}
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
        <div className="container mx-auto px-6 md:px-12 relative z-10 lg:px-[120px]">
          <div className="max-w-4xl">
            <div className={`inline-flex items-center gap-3 bg-white border border-slate-100 text-red-600 px-5 py-2.5 rounded-full text-xs font-black mb-10 shadow-sm ${isRtl ? 'float-right' : 'float-left'}`}>
              <ShieldCheck className="w-5 h-5" />
              {isRtl ? 'رخصة الدفاع المدني معتمدة - بوابة سلامة' : 'CIVIL DEFENSE APPROVED - SALAMA PORTAL'}
            </div>
            <div className="clear-both"></div>
            <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[1.05] tracking-tighter text-slate-900">
              {t.hero.title.split('..').map((part, idx) => (
                <span key={idx} className={idx === 1 ? 'text-red-600 block' : 'block'}>{part}</span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 mb-14 max-w-3xl leading-relaxed font-medium">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#contact" className="group bg-red-600 hover:bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-xl shadow-red-200 flex items-center justify-center gap-4 no-underline">
                {t.hero.cta}
                <ArrowRight className={`w-6 h-6 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
              </a>
              <a href="#services" className="bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-100 px-12 py-6 rounded-2xl font-black text-xl transition-all text-center no-underline">
                {t.nav.services}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-6 lg:px-[120px]">
          <div className="mb-20">
             <span className="text-red-600 font-black tracking-widest text-xs mb-4 block uppercase">{isRtl ? 'لماذا تختارنا؟' : 'OUR EXPERTISE'}</span>
             <h2 className="text-4xl md:text-7xl font-black text-slate-900">{t.services.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.services.items.map((service, idx) => (
              <div 
                key={service.id} 
                className="bento-card p-10 rounded-[40px] flex flex-col h-full group cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-10 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                   {idx === 0 && <ShieldAlert size={32} />}
                   {idx === 1 && <FlameKindling size={32} />}
                   {idx === 2 && <ExtinguisherIcon size={32} />}
                   {idx === 3 && <Zap size={32} />}
                </div>
                <h3 className="text-2xl font-black mb-5 text-slate-900 leading-tight">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-10 text-base flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center gap-3 text-red-600 font-black text-sm uppercase tracking-wider group-hover:gap-5 transition-all">
                   {isRtl ? 'تفاصيل الخدمة' : 'DETAILS'}
                   <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الاعتمادات الرسمية */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6 lg:px-[120px]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <div className="flex flex-col items-center gap-4 text-center">
               <Award size={48} className="text-red-600" />
               <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">NFPA Certified</span>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
               <ShieldCheck size={48} className="text-green-600" />
               <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">Civil Defense</span>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
               <Construction size={48} className="text-slate-900" />
               <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">SASO Standards</span>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
               <Settings size={48} className="text-red-600" />
               <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">Quality ISO</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="order-2 lg:order-1 relative">
                <div className="p-12 md:p-16 bg-slate-900 rounded-[60px] text-white shadow-2xl relative z-10">
                   <h3 className="text-3xl md:text-5xl font-black mb-10 leading-tight">{t.about.title}</h3>
                   <p className="text-xl text-slate-300 leading-relaxed mb-12">
                     {t.about.description}
                   </p>
                   <div className="flex items-center gap-6">
                      <div className="bg-red-600 p-5 rounded-3xl shadow-xl shadow-red-900/40">
                         <ShieldCheck size={40} />
                      </div>
                      <div>
                         <div className="text-3xl font-black">15+</div>
                         <div className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">{t.about.experience}</div>
                      </div>
                   </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-full h-full bg-red-600 rounded-[60px] -z-10 rotate-3 opacity-10"></div>
             </div>

             <div className="order-1 lg:order-2 space-y-10">
                <div className="bg-slate-50 p-10 rounded-[40px] border border-slate-100">
                   <h4 className="text-2xl font-black mb-4 text-slate-900">{isRtl ? 'رؤيتنا' : 'Our Vision'}</h4>
                   <p className="text-slate-500 text-lg leading-relaxed">
                     {isRtl ? 'أن نكون الخيار الأول في المملكة العربية السعودية لحماية الأرواح والممتلكات من خلال الابتكار الهندسي والالتزام بأعلى معايير السلامة العالمية.' : 'To be the first choice in Saudi Arabia for protecting lives and property through engineering innovation and commitment to the highest international safety standards.'}
                   </p>
                </div>
                <div className="flex items-center gap-6 p-8 border-2 border-red-600/10 rounded-3xl bg-red-50/20">
                   <div className="w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-red-200">
                      <Award size={32} />
                   </div>
                   <h4 className="text-xl font-black text-slate-900">{isRtl ? 'فريق هندسي وفني معتمد من الدفاع المدني' : 'Civil Defense Certified Engineering Team'}</h4>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-[120px]">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20">
             <div className="w-full lg:w-2/5">
                <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter">{t.contact.title}</h2>
                <div className="space-y-10 mt-16">
                   <div className="flex items-center gap-8 group">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-red-600 transition-all border border-white/10 shadow-lg">
                         <Phone size={28} />
                      </div>
                      <div>
                         <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{isRtl ? 'الرقم الموحد' : 'TOLL FREE'}</div>
                         <div className="text-2xl font-black" dir="ltr">920000000</div>
                      </div>
                   </div>
                   <div className="flex items-center gap-8 group">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-red-600 transition-all border border-white/10 shadow-lg">
                         <Mail size={28} />
                      </div>
                      <div>
                         <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{isRtl ? 'البريد الرسمي' : 'OFFICIAL EMAIL'}</div>
                         <div className="text-2xl font-black">info@alintimaasafety.com</div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="w-full lg:w-3/5">
                <div className="bg-white/5 p-12 md:p-16 rounded-[60px] border border-white/10 shadow-2xl backdrop-blur-md">
                   <form className="space-y-10" onSubmit={handleContactSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         <input required placeholder={t.contact.name} className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl outline-none focus:border-red-600 transition-colors font-bold" />
                         <input required type="email" placeholder={t.contact.email} className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl outline-none focus:border-red-600 transition-colors font-bold" />
                      </div>
                      <textarea required rows={3} placeholder={t.contact.message} className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl outline-none focus:border-red-600 transition-colors font-bold resize-none"></textarea>
                      <button type="submit" className="w-full bg-red-600 hover:bg-white hover:text-red-600 py-7 rounded-[28px] text-2xl font-black transition-all shadow-2xl shadow-red-900/40 active:scale-95">
                         {t.contact.send}
                      </button>
                   </form>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12">
        <div className="container mx-auto px-6 lg:px-[120px]">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-24">
            <div className="max-w-md">
              <Logo lang={lang} />
              <p className="mt-10 text-slate-400 text-lg leading-relaxed font-bold">
                {isRtl 
                  ? 'شريككم الهندسي المعتمد لتوفير أعلى مستويات الأمان والحماية في كافة المشاريع الإنشائية والتجارية.'
                  : 'Your certified engineering partner for providing the highest levels of safety and protection in all construction and commercial projects.'}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-20">
              <div>
                <h4 className="text-[10px] font-black mb-10 text-red-600 uppercase tracking-widest">{t.nav.services}</h4>
                <ul className="space-y-6">
                  {t.services.items.map(s => (
                    <li key={s.id}><a href="#services" className="text-slate-600 hover:text-red-600 transition-colors font-black text-xs uppercase no-underline">{s.title}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-black mb-10 text-red-600 uppercase tracking-widest">{isRtl ? 'روابط هامة' : 'USEFUL LINKS'}</h4>
                <ul className="space-y-6">
                  {Object.entries(t.nav).map(([k,v]) => (
                    <li key={k}><a href={`#${k === 'home' ? 'home' : k}`} className="text-slate-600 hover:text-red-600 transition-colors font-black text-xs uppercase no-underline">{v}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-slate-100 text-slate-300 font-black uppercase tracking-widest text-[10px]">
            <p>{t.footer.rights}</p>
            <div className="flex gap-12 mt-8 md:mt-0">
               <a href="#" className="hover:text-red-600 transition-colors no-underline">LinkedIn</a>
               <a href="#" className="hover:text-red-600 transition-colors no-underline">Twitter</a>
               <a href="#" className="hover:text-red-600 transition-colors no-underline">WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-10 right-10 z-[100] flex flex-col gap-5">
          <a 
            href="https://wa.me/966920000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-16 h-16 bg-emerald-500 text-white rounded-[24px] flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all shadow-emerald-200"
          >
              <MessageCircle size={32} />
          </a>
          <button 
            onClick={scrollToTop}
            className={`w-16 h-16 bg-white text-slate-900 rounded-[24px] flex items-center justify-center shadow-2xl border border-slate-50 transition-all hover:bg-slate-50 active:scale-90 ${scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
          >
              <ChevronUp size={32} />
          </button>
      </div>
    </div>
  );
};

export default App;
