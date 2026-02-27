import React, { useState, useEffect } from 'react';
import { Heart, Wind, ShieldCheck, Users, ChevronRight, Mail, Phone, MapPin, Menu, X, Award, ArrowRight, Sparkles, Quote, Mic2, ExternalLink, Zap, CheckCircle2, GraduationCap } from 'lucide-react';

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const navigation = [
    { name: 'Forsiden', id: 'home' },
    { name: 'Min Reise', id: 'about' },
    { name: 'Faglige Metoder', id: 'methods' },
    { name: 'Hesteterapi & Ledelse', id: 'horses' },
    { name: 'Kontakt', id: 'contact' },
  ];

  const Logo = () => (
    <div className="flex items-center group">
      <img 
        src="logo.png" 
        alt="CTN CORE" 
        className="h-16 md:h-20 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
        onError={(e) => {
          e.target.onerror = null;
          e.target.style.display = 'none';
        }}
      />
    </div>
  );

  const Navbar = () => (
    <nav className="bg-white/95 sticky top-0 z-50 border-b border-slate-100 px-6 py-2 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <button onClick={() => setActivePage('home')} className="flex items-center">
          <Logo />
        </button>
        <div className="hidden md:flex gap-8">
          {navigation.map(item => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`text-sm font-bold transition-all ${
                activePage === item.id ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <button className="md:hidden text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 py-6 flex flex-col items-center gap-5 shadow-2xl">
          {navigation.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setIsMenuOpen(false);
              }}
              className="text-slate-600 font-medium text-lg"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );

  const Home = () => (
    <div className="animate-in fade-in duration-1000">
      <section className="relative min-h-[90vh] flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/40 z-10" />
          <img 
            src="Hero.jpg" 
            alt="Hero bilde for CTN Core" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=2000';
            }}
          />
        </div>
        <div className="relative z-20 max-w-4xl text-left">
          <span className="inline-block px-4 py-1 bg-indigo-600/80 backdrop-blur-md text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Selvregulering • Ledelse • Energi
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1]">
            Hva er egentlig <br />
            <span className="text-indigo-300 italic">medisin?</span>
          </h1>
          <p className="text-xl text-slate-100 mb-10 max-w-2xl leading-relaxed">
            Oppdag kraften i selvregulering gjennom en unik forening av moderne hjertevitenskap, 
            dyp energi-medisin og naturens speiling.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setActivePage('methods')} 
              className="px-10 py-4 bg-white text-slate-900 hover:bg-indigo-50 rounded-full font-bold transition-all shadow-xl"
            >
              Utforsk metodene
            </button>
            <button 
              onClick={() => setActivePage('contact')} 
              className="px-10 py-4 bg-indigo-900/40 hover:bg-indigo-900/60 text-white backdrop-blur-md border border-white/20 rounded-full font-bold transition-all"
            >
              Book konsultasjon
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-indigo-400 shrink-0 shadow-lg">
            <Mic2 size={30} />
          </div>
          <div className="flex-grow">
            <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-1">Gjest på Biohacking Girls</h4>
            <p className="text-slate-800 font-bold text-lg leading-snug">"Selvregulering, gener, hjerte-hjerne-alkymi og høyere bevissthet"</p>
          </div>
          <a 
            href="https://www.podplay.com/no-no/podcasts/biohacking-girls-din-podcast-for-optimal-helse-668806/episodes/202-selvregulering-og-kunstig-intelligens-gener-hjerte-hjerne-alkymi-og-hoyere-bevissthet-276614837" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-indigo-900 text-white rounded-full text-sm font-bold hover:bg-indigo-800 transition-all shadow-md"
          >
            Hør episoden <ExternalLink size={14} />
          </a>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#fafaf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Målgrupper</h2>
            <p className="text-slate-500 italic">Vi tilbyr konsultasjon, kurs og foredrag tilpasset ulike behov.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <Users className="text-indigo-600 mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4">Næringsliv & Ledere</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">Autentisk ledelse gjennom hesteterapi og selvregulering.</p>
            </div>
            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <GraduationCap className="text-emerald-600 mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4">Skoler & Institusjoner</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">Programmer for selvregulering og ro i krevende miljøer.</p>
            </div>
            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <Heart className="text-rose-600 mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4">Privatmarkedet</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">Individuell oppfølging med Enhetsterapi og energimedisin.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const About = () => (
    <div className="animate-in fade-in duration-700 py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <span className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Bakgrunn & Visjon</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900 leading-tight">En reise fra arv til vitenskap.</h2>
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>Jeg er svenskfødt og har gjennom hele livet stilt de dype, eksistensielle spørsmålene.</p>
            <p>Min inspirasjon startet tidlig med min bestefar, som var kjent som Sveriges svar på "Snåsamannen".</p>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] bg-slate-200 rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="ChristerBilde.jpg" 
              alt="Portrett av Christer T. Normann" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const Methods = () => (
    <div className="animate-in slide-in-from-bottom duration-700 py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-4 text-slate-900">Faglig Fundament</h2>
        <p className="text-slate-500 italic max-w-2xl mx-auto">Jeg bygger min praksis på anerkjente metoder og kontinuerlig utdannelse.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="p-10 bg-indigo-50 rounded-[3rem] border border-indigo-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm"><Award /></div>
            <h3 className="text-2xl font-bold text-slate-900">Enhetsterapi & Mestringsmedisin</h3>
          </div>
          <p className="text-slate-700 leading-relaxed mb-6">Utdannelse hos <strong>overlege og forsker PhD Audun Myskja</strong>.</p>
        </div>
        <div className="p-10 bg-rose-50 rounded-[3rem] border border-rose-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-600 shadow-sm"><Heart /></div>
            <h3 className="text-2xl font-bold text-slate-900">HeartMath Institute</h3>
          </div>
          <p className="text-slate-700 leading-relaxed mb-6">Sertifisert fra HeartMath Institute i USA med spesialisering innen <strong>Trauma-Sensitive Certification</strong>.</p>
        </div>
      </div>
    </div>
  );

  const HorseTherapy = () => (
    <div className="animate-in slide-in-from-bottom duration-700">
      <section className="bg-emerald-950 py-24 px-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10"><Wind size={500} /></div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 italic text-emerald-300 leading-tight">Hestene som speil for din ledelse.</h2>
            <p className="text-xl text-emerald-100 mb-10 leading-relaxed">En hest dømmer ikke, den merker bare din autentisitet.</p>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-[4rem] shadow-2xl relative z-10 border-8 border-white/5" 
              alt="Hest og terapeut" 
            />
          </div>
        </div>
      </section>
    </div>
  );

  const Contact = () => (
    <div className="py-24 px-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-[4rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-2/5 bg-indigo-950 p-12 md:p-16 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-bold mb-6">Ta kontakt.</h2>
            <p className="text-indigo-200 mb-12 text-lg italic">Er du klar for å starte din reise?</p>
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-indigo-100"><Mail className="text-indigo-400" /> christer@ctncore.no</div>
              <div className="flex items-center gap-4 text-indigo-100"><Phone className="text-indigo-400" /> +47 999 00 111</div>
            </div>
          </div>
        </div>
        <div className="md:w-3/5 p-12 md:p-16">
          <form className="space-y-8" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" placeholder="Ditt navn" className="w-full border-b border-slate-200 py-3 outline-none focus:border-indigo-600 transition-colors bg-transparent text-lg" />
              <input type="email" placeholder="Din e-post" className="w-full border-b border-slate-200 py-3 outline-none focus:border-indigo-600 transition-colors bg-transparent text-lg" />
            </div>
            <button className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl hover:-translate-y-1">
              Send forespørsel
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafaf9] font-sans text-slate-800">
      <Navbar />
      <main>
        {activePage === 'home' && <Home />}
        {activePage === 'about' && <About />}
        {activePage === 'methods' && <Methods />}
        {activePage === 'horses' && <HorseTherapy />}
        {activePage === 'contact' && <Contact />}
      </main>
      <footer className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4"><Logo /></div>
            <p className="text-slate-400 text-xs text-center md:text-left max-w-[280px]">
              Ekspertise innen selvregulering, hjertevitenskap og naturbasert ledelse.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-semibold">
              © 2026 CTN CORE
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
