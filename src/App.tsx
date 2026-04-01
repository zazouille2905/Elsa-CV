import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Phone, Linkedin, MapPin, 
  GraduationCap, Briefcase, Languages, 
  Heart, Sparkles, ExternalLink,
  ChevronRight, Github, Twitter, Instagram
} from 'lucide-react';
import ChatInterface from './components/ChatInterface';
import LiveConversation from './components/LiveConversation';
import { cn } from './lib/utils';

export default function App() {
  const [isLive, setIsLive] = useState(false);

  return (
    <main className="h-screen w-full bg-[#f8f9fa] flex overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Left Sidebar - Elsa's Profile */}
      <aside className="hidden lg:flex flex-col w-[400px] border-r border-black/5 bg-white overflow-y-auto custom-scrollbar">
        {/* Profile Header */}
        <div className="p-8 space-y-6">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full rounded-[22px] bg-white overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/elsa/400/400" 
                  alt="Elsa Planes" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-black/5">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter text-gray-900 uppercase">Elsa Planes</h1>
            <p className="text-indigo-600 font-semibold tracking-tight uppercase text-sm">Chargée de Marketing & Communication</p>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed font-medium">
            Creative & Analytical mindset. <br />
            Bientôt diplômée d'un Master 2 en Marketing Grande Consommation.
            À la recherche d'un premier défi en CDD ou CDI dès fin 2026. 🚀
          </p>

          {/* Contact Quick Links */}
          <div className="grid grid-cols-2 gap-3">
            <a href="mailto:elsa.planes@free.fr" className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-indigo-50 rounded-xl transition-colors group">
              <Mail className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
              <span className="text-xs font-bold text-gray-600 group-hover:text-indigo-900">Email</span>
            </a>
            <a href="https://linkedin.com/in/elsa-planes" target="_blank" className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors group">
              <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
              <span className="text-xs font-bold text-gray-600 group-hover:text-blue-900">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Profile Sections */}
        <div className="flex-1 px-8 pb-8 space-y-8">
          {/* Experience */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <Briefcase className="w-3 h-3" />
              <span>Expérience Actuelle</span>
            </div>
            <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Polyworks Europa</h3>
              <p className="text-xs text-indigo-600 font-bold">Assistant Marketing & Communication</p>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Stratégie LinkedIn, Analyse SEO, Création de contenu vidéo & Projets RSE.
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <GraduationCap className="w-3 h-3" />
              <span>Formation</span>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-1 h-10 bg-purple-200 rounded-full shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">ESCE Paris</h3>
                  <p className="text-[11px] text-gray-500 font-medium">Master 2 Marketing Grande Consommation (2021-2026)</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-10 bg-pink-200 rounded-full shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Erasmus UEM Madrid</h3>
                  <p className="text-[11px] text-gray-500 font-medium">Échange de 6 mois en Espagne (2023)</p>
                </div>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <Languages className="w-3 h-3" />
              <span>Langues</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Français (Natif)', 'Anglais (Bilingue)', 'Italien (Avancé)', 'Espagnol (Débutant)'].map(lang => (
                <span key={lang} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {lang}
                </span>
              ))}
            </div>
          </section>

          {/* Interests */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <Heart className="w-3 h-3" />
              <span>Centres d'intérêt</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Danse', 'Rugby', 'Motorsport', 'Fashion', 'Events', 'Music'].map(interest => (
                <div key={interest} className="px-3 py-2 border border-black/5 rounded-xl text-[11px] font-bold text-gray-500 flex items-center justify-between group hover:border-indigo-200 hover:text-indigo-600 transition-all">
                  {interest}
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Footer */}
        <div className="p-8 border-t border-black/5 bg-gray-50/50">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">© 2026 Elsa Planes</p>
            <div className="flex gap-3">
              <Instagram className="w-4 h-4 text-gray-400 hover:text-pink-500 cursor-pointer transition-colors" />
              <Twitter className="w-4 h-4 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="flex-1 relative flex flex-col p-4 lg:p-8">
        {/* Mobile Header (only visible on small screens) */}
        <div className="lg:hidden flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tight text-gray-900 uppercase">Elsa Planes</h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Assistant Virtual</p>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-5xl mx-auto relative">
          <AnimatePresence mode="wait">
            {!isLive ? (
              <motion.div
                key="chat"
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                className="h-full"
              >
                <ChatInterface onSwitchToLive={() => setIsLive(true)} />
              </motion.div>
            ) : (
              <motion.div
                key="live"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="h-full rounded-2xl overflow-hidden shadow-2xl"
              >
                <LiveConversation onBack={() => setIsLive(false)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-indigo-500/5 to-transparent -z-10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-purple-500/5 to-transparent -z-10 blur-3xl pointer-events-none" />
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
        .markdown-body p {
          margin-bottom: 0.5rem;
        }
        .markdown-body p:last-child {
          margin-bottom: 0;
        }
        .markdown-body ul {
          list-style-type: disc;
          margin-left: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .markdown-body li {
          margin-bottom: 0.25rem;
        }
      `}} />
    </main>
  );
}
