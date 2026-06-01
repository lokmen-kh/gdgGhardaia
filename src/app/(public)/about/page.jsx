"use client";

import React from "react";
import Link from "next/link"; // ou "next/link" selon configuration, on garde next/link
import LinkNext from "next/link";
import { 
  ArrowRight, 
  Sparkles, 
  Handshake, 
  Lightbulb, 
  Globe, 
  Zap, 
  CalendarDays, 
  Users, 
  Code2, 
  Trophy,
  Activity,
  Presentation,
  Check,
  MessageSquare,
  HelpCircle,
  Network
} from "lucide-react";

// Style inline réutilisable pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

// Dictionnaire de couleurs statiques pour Tailwind
const colorMaps = {
  "google-blue": {
    text: "text-google-blue",
    border: "border-google-blue",
    bg: "bg-google-blue",
    bgLight: "bg-google-blue/10",
    ring: "ring-google-blue/20",
    shadowHover: "hover:shadow-blue-500/15 hover:border-blue-500/30",
  },
  "google-red": {
    text: "text-google-red",
    border: "border-google-red",
    bg: "bg-google-red",
    bgLight: "bg-google-red/10",
    ring: "ring-google-red/20",
    shadowHover: "hover:shadow-red-500/15 hover:border-red-500/30",
  },
  "google-yellow": {
    text: "text-google-yellow",
    border: "border-google-yellow",
    bg: "bg-google-yellow",
    bgLight: "bg-google-yellow/10",
    ring: "ring-google-yellow/20",
    shadowHover: "hover:shadow-yellow-500/15 hover:border-yellow-500/30",
  },
  "google-green": {
    text: "text-google-green",
    border: "border-google-green",
    bg: "bg-google-green",
    bgLight: "bg-google-green/10",
    ring: "ring-google-green/20",
    shadowHover: "hover:shadow-green-500/15 hover:border-green-500/30",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50/30 min-h-screen space-y-16 pb-12">
      
      {/* ==================== 1. EN-TÊTE ÉDITORIAL AVEC PINCEAU SURLIGNÉ ==================== */}
      <section 
        style={notebookGridStyle}
        className="relative py-20 bg-white border-b border-slate-100 flex flex-col justify-center items-center text-center"
      >
        <div className="container mx-auto px-6 max-w-3xl space-y-4">
          {/* Titre "Get to Know Us" avec effet de coup de pinceau ondulé bicolore Google */}
          <div className="relative inline-block">
            <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight leading-none">
              Get to Know Us
            </h1>
            {/* SVG générant le coup de pinceau bicolore de votre maquette */}
            <svg className="w-full h-5 mt-3 px-2" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none">
              <path 
                d="M5 12 Q 75 2, 150 12 T 295 12" 
                stroke="url(#paint_brush_gradient)" 
                strokeWidth="8" 
                strokeLinecap="round" 
                fill="none"
              />
              <defs>
                <linearGradient id="paint_brush_gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4285F4" /> {/* Google Blue */}
                  <stop offset="50%" stopColor="#FBBC05" /> {/* Google Yellow */}
                  <stop offset="100%" stopColor="#34A853" /> {/* Google Green */}
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="pt-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-700">Google Developer Groups</h2>
            <p className="text-lg text-google-blue font-extrabold mt-1">Ghardaia</p>
          </div>

          <div className="w-32 h-1 bg-slate-200 mx-auto rounded-full mt-4" />
        </div>
      </section>

      {/* Ligne séparatrice Google multicolore */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 2. "WHO ARE WE ?" SECTION (Texte + Diagramme Triangulaire) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-16 bg-white border-y border-slate-100"
      >
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Colonne Gauche : Présentation textuelle */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl font-black text-google-yellow">Who Are We ?</h2>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  Together We are —
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Le Google Developer Group de Ghardaia rassemble des étudiants de divers horizons, des ingénieurs réseau, des concepteurs d'interfaces et des professionnels aguerris. Nous unissons nos compétences pour créer un environnement propice à l'apprentissage pratique, au partage de projets et à la montée en compétences logicielles.
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Notre structure favorise les connexions directes en valorisant trois rôles complémentaires : les apprenants, les facilitateurs techniques et les conférenciers invités d'envergure.
                </p>
              </div>
            </div>

            {/* Colonne Droite : Diagramme triangulaire interactif en HTML/CSS */}
            <div className="lg:col-span-6 flex items-center justify-center relative h-80">
              
              {/* Tracés de raccordement SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                {/* Lignes de liaison en pointillés gris */}
                <line x1="200" y1="70" x2="110" y2="210" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="200" y1="70" x2="290" y2="210" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="110" y1="210" x2="290" y2="210" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
              </svg>

              {/* Nœud 1 : Member (Haut Centre - Blue) */}
              <div className="absolute top-[10%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-google-blue shadow-md flex items-center justify-center text-google-blue ring-4 ring-google-blue/10">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-slate-600 mt-2 bg-slate-50 px-2 py-1 rounded border">Member</span>
              </div>

              {/* Nœud 2 : Organizer (Bas Gauche - Green) */}
              <div className="absolute bottom-[15%] left-[20%] flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-google-green shadow-md flex items-center justify-center text-google-green ring-4 ring-google-green/10">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-slate-600 mt-2 bg-slate-50 px-2 py-1 rounded border">Organizer</span>
              </div>

              {/* Nœud 3 : Speaker (Bas Droite - Yellow) */}
              <div className="absolute bottom-[15%] right-[20%] flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-google-yellow shadow-md flex items-center justify-center text-google-yellow ring-4 ring-google-yellow/10">
                  <Presentation className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-slate-600 mt-2 bg-slate-50 px-2 py-1 rounded border">Speaker</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Ligne séparatrice Google multicolore */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 3. "MISSION & VISION" SECTION (Frise verticale stylisée) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-16 bg-white border-y border-slate-100"
      >
        <div className="container mx-auto px-6 max-w-3xl space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-google-yellow">What is our Mission & Vision ?</h2>
            <div className="w-20 h-1 bg-slate-100 mx-auto rounded-full" />
          </div>

          {/* Frise Chronologique Verticale Connectée */}
          <div className="relative border-l-2 border-slate-200 ml-6 md:ml-24 py-8 space-y-12">
            {[
              { 
                num: "01", 
                title: "Connect", 
                color: "google-red", 
                tagline: "We unite creators to build and inspire.", 
                icon: <Network className="w-6 h-6 text-slate-300" />
              },
              { 
                num: "02", 
                title: "Learn", 
                color: "google-yellow", 
                tagline: "Always learning, always evolving.", 
                icon: <Globe className="w-6 h-6 text-slate-300" />
              },
              { 
                num: "03", 
                title: "Create", 
                color: "google-green", 
                tagline: "Every great journey starts with creation.", 
                icon: <Sparkles className="w-6 h-6 text-slate-300" />
              },
              { 
                num: "04", 
                title: "Grow", 
                color: "google-blue", 
                tagline: "We grow through every challenge.", 
                icon: <ArrowRight className="w-6 h-6 text-slate-300" />
              },
            ].map((step, index) => {
              const mapped = colorMaps[step.color];
              return (
                <div key={index} className="relative pl-10 md:pl-20 group">
                  
                  {/* Pastille de couleur sur l'axe vertical */}
                  <div className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-white border-4 ${mapped.border} transition-transform group-hover:scale-125 duration-300`} />

                  {/* Ligne équerre de liaison (Border CSS) */}
                  <div className="absolute left-[7px] top-[14px] w-8 md:w-16 h-14 border-l-2 border-b-2 border-dashed border-slate-200 pointer-events-none rounded-bl-xl" />

                  {/* Fiche Pilier de Mission */}
                  <div className={`bg-white border border-slate-100 rounded-3xl p-6 ml-6 md:ml-12 shadow-sm ${mapped.shadowHover} transition-all duration-300 flex items-center justify-between gap-4 relative overflow-hidden`}>
                    <div className="space-y-2 relative z-10">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-black ${mapped.text}`}>{step.num}</span>
                        <h3 className={`font-black text-lg ${mapped.text}`}>{step.title}</h3>
                      </div>
                      
                      {/* Tagline avec icône Check */}
                      <div className="flex items-center gap-2 text-slate-500">
                        <Check className={`w-4 h-4 shrink-0 ${mapped.text}`} />
                        <span className="text-xs md:text-sm font-medium">{step.tagline}</span>
                      </div>
                    </div>

                    {/* Bloc Icône d'illustration gris à droite */}
                    <div className="h-14 w-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shrink-0 z-10 shadow-inner">
                      {step.icon}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Ligne séparatrice Google multicolore */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 4. "WHAT DO WE DO ?" SECTION (Grille 2x2 avec Macaron central) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-16 bg-white border-y border-slate-100"
      >
        <div className="container mx-auto px-6 max-w-4xl space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-google-yellow">What do we do ?</h2>
            <div className="w-20 h-1 bg-slate-100 mx-auto rounded-full" />
          </div>

          {/* Grille 2x2 avec macaron flottant central */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto pt-8">
            
            {/* Macaron Central Flottant (GDG Ghardaia) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-xl border border-slate-100 z-20 w-24 h-24 hidden md:flex flex-col items-center justify-center text-center select-none">
              <div className="flex gap-0.5 font-black text-[10px]">
                <span className="text-google-blue">G</span>
                <span className="text-google-red">D</span>
                <span className="text-google-yellow">G</span>
              </div>
              <span className="text-[7px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Ghardaia</span>
            </div>

            {/* Carte 1 : Workshops (Haut Gauche - Orange) */}
            <div className="bg-white border-l-4 border-l-google-yellow border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-800">Workshops</h3>
                <div className="h-10 w-10 rounded-xl bg-google-yellow/10 text-google-yellow flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Des ateliers techniques d'apprentissage intensifs de 2 à 4 heures pour coder vos premières applications et manipuler des frameworks modernes.
              </p>
            </div>

            {/* Carte 2 : Tech Talks (Haut Droite - Teal/Blue) */}
            <div className="bg-white border-l-4 border-l-google-blue border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-800">Tech Talks</h3>
                <div className="h-10 w-10 rounded-xl bg-google-blue/10 text-google-blue flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Des conférences inspirantes menées par des conférenciers et développeurs expérimentés abordant des thématiques industrielles concrètes.
              </p>
            </div>

            {/* Carte 3 : DevFest (Bas Gauche - Blue/Red) */}
            <div className="bg-white border-l-4 border-l-google-red border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-800">DevFest</h3>
                <div className="h-10 w-10 rounded-xl bg-google-red/10 text-google-red flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Notre grand festival annuel des développeurs, réunissant des centaines de passionnés pour un week-end de conférences et de hackathons.
              </p>
            </div>

            {/* Carte 4 : Networking (Bas Droite - Green) */}
            <div className="bg-white border-l-4 border-l-google-green border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-800">Networking</h3>
                <div className="h-10 w-10 rounded-xl bg-google-green/10 text-google-green flex items-center justify-center">
                  <Network className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Des sessions d'échange détendues pour connecter les étudiants avec des mentors de premier plan et des entreprises à la recherche de talents.
              </p>
            </div>

          </div>

          {/* Mention de bas de section */}
          <p className="text-center text-xs text-slate-400 italic">
            And many more activities...
          </p>

        </div>
      </section>

      {/* Ligne séparatrice Google multicolore finale */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 5. LE FOOTER OFFICIEL (Curly Braces `{ }` Design) ==================== */}
      

      {/* Styles utilitaires et animations globales */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slide-in {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}