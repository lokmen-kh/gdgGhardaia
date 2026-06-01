"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  ArrowRight, 
  Laptop, 
  Calendar, 
  MapPin, 
  Users, 
  Trophy, 
  Sparkles,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Style inline pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

// Dictionnaire de couleurs statique pour Tailwind
const colorMaps = {
  "google-blue": {
    text: "text-google-blue",
    border: "border-google-blue",
    bg: "bg-google-blue",
    bgLight: "bg-google-blue/10",
    ring: "ring-google-blue/20",
    shadowHover: "hover:shadow-blue-500/15 hover:border-blue-500/30",
    banner: "from-blue-500/15 to-indigo-500/5",
    badge: "bg-blue-50 text-blue-700 border-blue-100",
  },
  "google-red": {
    text: "text-google-red",
    border: "border-google-red",
    bg: "bg-google-red",
    bgLight: "bg-google-red/10",
    ring: "ring-google-red/20",
    shadowHover: "hover:shadow-red-500/15 hover:border-red-500/30",
    banner: "from-red-500/15 to-orange-500/5",
    badge: "bg-red-50 text-red-700 border-red-100",
  },
  "google-yellow": {
    text: "text-google-yellow",
    border: "border-google-yellow",
    bg: "bg-google-yellow",
    bgLight: "bg-google-yellow/10",
    ring: "ring-google-yellow/20",
    shadowHover: "hover:shadow-yellow-500/15 hover:border-yellow-500/30",
    banner: "from-yellow-500/15 to-amber-500/5",
    badge: "bg-yellow-50 text-yellow-700 border-yellow-100",
  },
  "google-green": {
    text: "text-google-green",
    border: "border-google-green",
    bg: "bg-google-green",
    bgLight: "bg-google-green/10",
    ring: "ring-google-green/20",
    shadowHover: "hover:shadow-green-500/15 hover:border-green-500/30",
    banner: "from-green-500/15 to-emerald-500/5",
    badge: "bg-green-50 text-green-700 border-green-100",
  },
};

// --- BASE DE DONNÉES DE DÉMONSTRATION ---

const partnersList = [
  { name: "YOTTA", sub: "STUDIO", color: "google-red" },
  { name: "CO CREATIVE", sub: "HUB", color: "google-blue" },
  { name: "FALCON", sub: "TECH", color: "google-green" },
  { name: "GDG GLOBAL", sub: "NETWORK", color: "google-yellow" },
  { name: "ALGERIA", sub: "VENTURE", color: "google-blue" },
];

const membersList = [
  { 
    name: "Houssem Eddine", 
    role: "Co-Organizer", 
    tag: "Core Board",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300", 
    color: "google-yellow" 
  },
  { 
    name: "Abderrahmane SAOUDI", 
    role: "GDG Ghardaia Founder", 
    tag: "President",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300", 
    color: "google-blue" 
  },
  { 
    name: "Hadj Driss", 
    role: "Tech Facilitator", 
    tag: "Lead Dev",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300", 
    color: "google-green" 
  },
  {
    name: "Lina Cherif",
    role: "AI Coordinator",
    tag: "Research Lead",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300",
    color: "google-red"
  }
];

const upcomingEvents = [
  {
    id: "1",
    title: "Atelier d'Initiation au Développement Web",
    date: "15 Juin 2026",
    category: "Technologie",
    color: "google-blue",
    icon: <Sparkles className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600",
  },
  {
    id: "2",
    title: "Hackathon de Printemps : Innovation Locale",
    date: "28 Juin 2026",
    category: "Compétition",
    color: "google-red",
    icon: <Trophy className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600",
  },
  {
    id: "3",
    title: "Table Ronde : L'avenir du design & IA",
    date: "05 Juillet 2026",
    category: "Conférence",
    color: "google-green",
    icon: <Sparkles className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600",
  }
];

export default function HomePage() {
  // États de défilement interactifs
  const [memberIndex, setMemberIndex] = useState(1); // Index central actif
  const [partnerOffset, setPartnerOffset] = useState(0); // Offset rotatif pour les partenaires

  // Rotation des membres (Center Large / Sides Small)
  const handlePrevMember = () => {
    setMemberIndex((prev) => (prev - 1 + membersList.length) % membersList.length);
  };
  const handleNextMember = () => {
    setMemberIndex((prev) => (prev + 1) % membersList.length);
  };

  // Rotation des partenaires le long du demi-cercle
  const handlePrevPartner = () => {
    setPartnerOffset((prev) => (prev - 1 + partnersList.length) % partnersList.length);
  };
  const handleNextPartner = () => {
    setPartnerOffset((prev) => (prev + 1) % partnersList.length);
  };

  // Calcul des trois partenaires actuellement affichés sur le demi-cercle [1]
  const displayedPartners = [
    partnersList[partnerOffset],
    partnersList[(partnerOffset + 1) % partnersList.length],
    partnersList[(partnerOffset + 2) % partnersList.length],
  ];

  // Calcul des trois membres actuellement affichés (Gauche, Centre Actif, Droite)
  const leftMember = membersList[(memberIndex - 1 + membersList.length) % membersList.length];
  const centerMember = membersList[memberIndex];
  const rightMember = membersList[(memberIndex + 1) % membersList.length];

  return (
    <div className="bg-slate-50/30 min-h-screen space-y-16 pb-12">
      
      {/* ==================== 1. HERO SECTION (Notebook Style) ==================== */}
      <section 
        style={notebookGridStyle}
        className="relative min-h-[85vh] flex flex-col justify-center border-b border-slate-100 bg-white"
      >
        <div className="container mx-auto px-6 py-16 text-center max-w-4xl space-y-12">
          
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-800">
              GDG <span className="text-google-red bg-gradient-to-r from-google-red to-google-yellow bg-clip-text text-transparent">Ghardaia</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-slate-500 tracking-wide mt-2">
              Together we{" "}
              <span className="text-google-red font-bold">Connect</span> /{" "}
              <span className="text-google-green font-bold">Grow</span> /{" "}
              <span className="text-google-blue font-bold">Learn</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left pt-12 border-t border-dashed border-slate-200">
            <div className="md:col-span-8 space-y-4">
              <h2 className="text-2xl font-bold text-google-blue">About Us</h2>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
                Le Google Developer Group Ghardaia est une communauté locale ouverte à tous les passionnés de technologies Google et de développement de logiciels. Notre mission est d'offrir un espace d'apprentissage, d'échange et de collaboration pratique à travers des ateliers, des conférences et des hackathons réguliers.
              </p>
            </div>
            
            <div className="md:col-span-4 flex justify-center">
              <svg viewBox="0 0 24 24" className="w-24 h-24 md:w-32 md:h-32 drop-shadow-sm hover:scale-105 transition-transform duration-300">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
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

      {/* ==================== 2. PARTNERS SECTION (Our Partners + Arc Graphique Tournant) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-20 bg-white border-y border-slate-100 overflow-hidden"
      >
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-6">
          <h2 className="text-4xl font-black text-slate-800">
            Our <span className="text-google-blue">Partners</span>
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            Faites défiler le carrousel pour découvrir nos partenaires technologiques et institutionnels qui nous soutiennent dans chaque projet.
          </p>

          {/* Graphique interactif de l'arche des Partenaires */}
          <div className="relative w-full max-w-2xl mx-auto h-80 mt-16 flex items-center justify-between">
            
            {/* Bouton Gauche de Rotation */}
            <button 
              onClick={handlePrevPartner}
              className="absolute left-0 z-20 w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-md hover:bg-slate-50 active:scale-90 transition-all text-slate-600 font-bold"
              aria-label="Partenaire précédent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Tracé SVG de l'arche semi-circulaire */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 200" fill="none">
              <line x1="50" y1="180" x2="550" y2="180" stroke="#94A3B8" strokeWidth="2" />
              <path d="M 75 180 A 225 225 0 0 1 525 180" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="75" cy="180" r="6" fill="#EA4335" />
              <circle cx="525" cy="180" r="6" fill="#4285F4" />
            </svg>

            {/* --- BULLLES DE PARTENAIRES ROTATIVES EN TEMPS RÉEL --- */}
            
            {/* Bulle Gauche (Slot 1) */}
            <div className="absolute left-[20%] bottom-[15%] -translate-x-1/2 w-16 h-16 rounded-full bg-white border border-slate-200 shadow-md flex flex-col items-center justify-center text-center opacity-80 scale-95 transition-all duration-500">
              <span className="text-[9px] font-black text-slate-500 tracking-wider">
                {displayedPartners[0].name}
              </span>
              <span className="text-[7px] text-slate-400 font-medium">
                {displayedPartners[0].sub}
              </span>
            </div>

            {/* Bulle Centre Actif / Grand Peak (Slot 2) */}
            <div className="absolute left-[50%] top-[10%] -translate-x-1/2 w-24 h-24 rounded-full bg-white border-2 border-google-blue shadow-xl flex flex-col items-center justify-center text-center transition-all duration-500 scale-110 z-10">
              <div className="h-1 w-8 bg-google-blue rounded-full mb-1" />
              <span className="text-[11px] font-black text-slate-800 tracking-wider">
                {displayedPartners[1].name}
              </span>
              <span className="text-[8px] text-google-blue font-bold mt-1">
                {displayedPartners[1].sub}
              </span>
            </div>

            {/* Bulle Droite (Slot 3) */}
            <div className="absolute left-[80%] bottom-[15%] -translate-x-1/2 w-16 h-16 rounded-full bg-white border border-slate-200 shadow-md flex flex-col items-center justify-center text-center opacity-80 scale-95 transition-all duration-500">
              <span className="text-[9px] font-black text-slate-500 tracking-wider">
                {displayedPartners[2].name}
              </span>
              <span className="text-[7px] text-slate-400 font-medium">
                {displayedPartners[2].sub}
              </span>
            </div>

            {/* Bouton Droit de Rotation */}
            <button 
              onClick={handleNextPartner}
              className="absolute right-0 z-20 w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-md hover:bg-slate-50 active:scale-90 transition-all text-slate-600 font-bold"
              aria-label="Partenaire suivant"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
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

      {/* ==================== 3. MEMBERS SECTION (Interactive Carousel - Center Large, Sides Small) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-20 bg-white border-y border-slate-100"
      >
        <div className="container mx-auto px-6 max-w-6xl space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-4">
            <h2 className="text-4xl font-black text-slate-800">
              GDG <span className="text-google-green">Members</span>
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Rencontrez les organisateurs dévoués qui structurent l'écosystème au quotidien.
            </p>
          </div>

          {/* Carrousel 3D interactif des membres */}
          <div className="relative flex items-center justify-center max-w-4xl mx-auto px-10">
            {/* Bouton Gauche */}
            <button 
              onClick={handlePrevMember}
              className="absolute left-0 z-20 w-11 h-11 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-md hover:bg-slate-50 active:scale-95 transition-all text-slate-600 font-black"
              aria-label="Membre précédent"
            >
              &larr;
            </button>

            {/* Zone d'affichage des 3 cartes (Gauche, Centre Actif, Droite) */}
            <div className="flex items-center justify-center gap-6 md:gap-8 w-full py-8 overflow-hidden select-none">
              
              {/* 1. Carte de GAUCHE (Plus petite, légèrement transparente) */}
              <div className="hidden sm:block opacity-45 scale-90 transition-all duration-500 filter blur-[0.5px]">
                <div className="relative w-56">
                  <div className={`absolute inset-0 border-2 ${colorMaps[leftMember.color].border} rounded-3xl translate-x-2 translate-y-2`} />
                  <div className="relative bg-white border border-slate-100 rounded-3xl p-5 text-center shadow-sm flex flex-col items-center justify-between h-64">
                    <div className="flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full p-0.5 mb-3 ring-2 ring-slate-100 overflow-hidden">
                        <img src={leftMember.avatar} alt={leftMember.name} className="object-cover w-full h-full rounded-full" />
                      </div>
                      <h3 className="font-bold text-slate-700 text-sm">{leftMember.name}</h3>
                      <p className="text-[10px] text-slate-400">{leftMember.role}</p>
                    </div>
                    <span className={`text-[9px] font-bold ${colorMaps[leftMember.color].text} ${colorMaps[leftMember.color].bgLight} px-2.5 py-1 rounded-full border`}>
                      {leftMember.tag}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Carte CENTRALE (Principale et Grande) */}
              <div className="relative z-10 scale-105 transition-all duration-500 shrink-0">
                <div className="w-68 relative group">
                  <div className={`absolute inset-0 border-2 ${colorMaps[centerMember.color].border} rounded-3xl translate-x-3 translate-y-3 transition-transform group-hover:translate-x-4 group-hover:translate-y-4`} />
                  <div className="relative bg-white border border-slate-100 rounded-3xl p-6 text-center shadow-lg flex flex-col items-center justify-between h-76">
                    <div className="flex flex-col items-center">
                      <div className={`relative h-24 w-24 rounded-full p-0.5 mb-4 ring-4 ${colorMaps[centerMember.color].ring} overflow-hidden`}>
                        <img src={centerMember.avatar} alt={centerMember.name} className="object-cover w-full h-full rounded-full" />
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900 leading-tight">{centerMember.name}</h3>
                      <p className="text-xs text-google-blue font-bold mt-1.5">{centerMember.role}</p>
                    </div>
                    <span className={`text-[10px] font-black bg-google-blue/15 text-google-blue px-4 py-2 rounded-full border border-google-blue/30 uppercase tracking-wide`}>
                      {centerMember.tag}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Carte de DROITE (Plus petite, légèrement transparente) */}
              <div className="hidden sm:block opacity-45 scale-90 transition-all duration-500 filter blur-[0.5px]">
                <div className="relative w-56">
                  <div className={`absolute inset-0 border-2 ${colorMaps[rightMember.color].border} rounded-3xl translate-x-2 translate-y-2`} />
                  <div className="relative bg-white border border-slate-100 rounded-3xl p-5 text-center shadow-sm flex flex-col items-center justify-between h-64">
                    <div className="flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full p-0.5 mb-3 ring-2 ring-slate-100 overflow-hidden">
                        <img src={rightMember.avatar} alt={rightMember.name} className="object-cover w-full h-full rounded-full" />
                      </div>
                      <h3 className="font-bold text-slate-700 text-sm">{rightMember.name}</h3>
                      <p className="text-[10px] text-slate-400">{rightMember.role}</p>
                    </div>
                    <span className={`text-[9px] font-bold ${colorMaps[rightMember.color].text} ${colorMaps[rightMember.color].bgLight} px-2.5 py-1 rounded-full border`}>
                      {rightMember.tag}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bouton Droit */}
            <button 
              onClick={handleNextMember}
              className="absolute right-0 z-10 w-11 h-11 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-md hover:bg-slate-50 active:scale-95 transition-all text-slate-600 font-black"
              aria-label="Membre suivant"
            >
              &rarr;
            </button>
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

      {/* ==================== 4. EVENTS SECTION (Perspective Polaroid Stack) ==================== */}
      <section 
        style={notebookGridStyle}
        className="py-20 bg-white border-y border-slate-100 animate-fade-in"
      >
        <div className="container mx-auto px-6 max-w-6xl space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <h2 className="text-4xl font-black text-slate-800">
              Our <span className="text-google-green">Events</span>
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Découvrez la chronologie de nos dernières sessions d'apprentissage collectif et conférences.
            </p>
          </div>

          <div className="relative flex flex-wrap justify-center items-center gap-6 md:gap-4 py-8 md:h-[400px] overflow-hidden max-w-5xl mx-auto">
            
            {/* Polaroid 1 (Tilted Left) */}
            <div className="md:absolute left-[4%] md:-rotate-12 md:translate-y-8 bg-white border border-slate-200 rounded-2xl p-4 shadow-md w-48 shrink-0 hover:scale-105 hover:-rotate-6 hover:z-20 transition-all duration-300">
              <div className="h-32 w-full bg-slate-100 rounded-lg overflow-hidden mb-3">
                <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=300" alt="UX Workshop" className="object-cover h-full w-full" />
              </div>
              <span className="text-[9px] font-bold text-google-blue bg-blue-50 px-2 py-1 rounded">UX Design</span>
              <h3 className="font-bold text-xs text-slate-800 mt-2 line-clamp-1">Atelier Figma</h3>
              <p className="text-[10px] text-slate-400 mt-1">10 Mars 2026</p>
            </div>

            {/* Polaroid 2 (Slightly Tilted Left) */}
            <div className="md:absolute left-[24%] md:-rotate-6 md:translate-y-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-lg w-48 shrink-0 hover:scale-105 hover:-rotate-2 hover:z-20 transition-all duration-300">
              <div className="h-32 w-full bg-slate-100 rounded-lg overflow-hidden mb-3">
                <img src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=300" alt="I/O Extended" className="object-cover h-full w-full" />
              </div>
              <span className="text-[9px] font-bold text-google-red bg-red-50 px-2 py-1 rounded">DevFest</span>
              <h3 className="font-bold text-xs text-slate-800 mt-2 line-clamp-1">DevFest Extended</h3>
              <p className="text-[10px] text-slate-400 mt-1">22 Avril 2026</p>
            </div>

            {/* Polaroid 3 (Center Active - MASSARY - Flat) */}
            <div className="md:absolute left-[1/2] md:left-[41%] md:-translate-y-3 z-10 bg-white border-2 border-google-green rounded-3xl p-5 shadow-2xl w-52 shrink-0 hover:scale-110 transition-all duration-300">
              <div className="h-36 w-full bg-slate-100 rounded-xl overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=300" alt="Massary" className="object-cover h-full w-full" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-google-green bg-green-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Massary</span>
                <span className="text-[9px] font-bold text-google-green">LIVE</span>
              </div>
              <h3 className="font-extrabold text-sm text-slate-900 mt-2">MASSARY ROAD</h3>
              <p className="text-[11px] text-slate-500 mt-1">15 Juin 2026 - Ghardaia</p>
            </div>

            {/* Polaroid 4 (Slightly Tilted Right) */}
            <div className="md:absolute right-[24%] md:rotate-6 md:translate-y-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-lg w-48 shrink-0 hover:scale-105 hover:rotate-2 hover:z-20 transition-all duration-300">
              <div className="h-32 w-full bg-slate-100 rounded-lg overflow-hidden mb-3">
                <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=300" alt="WTM Roundtable" className="object-cover h-full w-full" />
              </div>
              <span className="text-[9px] font-bold text-google-yellow bg-yellow-50 px-2 py-1 rounded">WTM Talk</span>
              <h3 className="font-bold text-xs text-slate-800 mt-2 line-clamp-1">Women Techmakers</h3>
              <p className="text-[10px] text-slate-400 mt-1">05 Juillet 2026</p>
            </div>

            {/* Polaroid 5 (Tilted Right) */}
            <div className="md:absolute right-[4%] md:rotate-12 md:translate-y-8 bg-white border border-slate-200 rounded-2xl p-4 shadow-md w-48 shrink-0 hover:scale-105 hover:rotate-6 hover:z-20 transition-all duration-300">
              <div className="h-32 w-full bg-slate-100 rounded-lg overflow-hidden mb-3">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300" alt="Cloud Intro" className="object-cover h-full w-full" />
              </div>
              <span className="text-[9px] font-bold text-google-blue bg-blue-50 px-2 py-1 rounded">Cloud Systems</span>
              <h3 className="font-bold text-xs text-slate-800 mt-2 line-clamp-1">Introduction Cloud</h3>
              <p className="text-[10px] text-slate-400 mt-1">12 Juillet 2026</p>
            </div>

          </div>

          <div className="text-center pt-8">
            <Link 
              href="/events" 
              className="inline-flex items-center justify-center border-2 border-google-green bg-white rounded-2xl px-10 py-4 text-google-green font-bold text-base hover:bg-google-green hover:text-white transition-all duration-300 shadow-sm"
            >
              Google Developer Groups - GDG Ghardaia
            </Link>
          </div>
        </div>
      </section>

      {/* Ligne séparatrice Google multicolore finale */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 5. LE NOUVEAU FOOTER OFFICIEL (Curly Braces `{ }` Design) ==================== */}
     

      {/* Styles d'animations et de configurations CSS utilitaires */}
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