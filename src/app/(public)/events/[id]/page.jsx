"use client";

import React, { use } from "react";
import Link from "next/link";
import { 
  Calendar, 
  MapPin, 
  Users, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck,
  User,
  BookOpen
} from "lucide-react";

// Style inline réutilisable pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

// Dictionnaire de couleurs statique pour Tailwind
const colorMaps = {
  "google-blue": {
    text: "text-google-blue",
    bg: "bg-google-blue",
    bgLight: "bg-google-blue/10",
    ring: "ring-google-blue/20",
    border: "border-google-blue",
    badge: "bg-blue-50 text-blue-700 border-blue-100",
  },
  "google-red": {
    text: "text-google-red",
    bg: "bg-google-red",
    bgLight: "bg-google-red/10",
    ring: "ring-google-red/20",
    border: "border-google-red",
    badge: "bg-red-50 text-red-700 border-red-100",
  },
  "google-yellow": {
    text: "text-google-yellow",
    bg: "bg-google-yellow",
    bgLight: "bg-google-yellow/10",
    ring: "ring-google-yellow/20",
    border: "border-google-yellow",
    badge: "bg-yellow-50 text-yellow-700 border-yellow-100",
  },
  "google-green": {
    text: "text-google-green",
    bg: "bg-google-green",
    bgLight: "bg-google-green/10",
    ring: "ring-google-green/20",
    border: "border-google-green",
    badge: "bg-green-50 text-green-700 border-green-100",
  },
};

const eventsData = {
  "1": {
    title: "Atelier d'Initiation au Développement Web",
    date: "15 Juin 2026",
    time: "14:00 - 18:00",
    category: "Technologie",
    color: "google-blue",
    location: "Salle de Conférence A & En ligne",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
    spotsLeft: 12,
    totalSpots: 30,
    isOpen: true,
    speaker: "Sarah Chen (Tech Lead)",
    speakerBio: "Développeuse Full Stack avec 6 ans d'expérience. Spécialisée en React et Node.js, elle anime les ateliers techniques du club depuis 2 ans.",
    description: "Cet atelier intensif de 4 heures est spécialement conçu pour les débutants complets qui souhaitent comprendre comment fonctionne le web. Nous aborderons les concepts essentiels sans jargon complexe afin de vous donner les clés de votre autonomie numérique.",
    syllabus: [
      "Comprendre la relation Client-Serveur et le protocole HTTP",
      "Écrire et structurer du contenu sémantique avec HTML5",
      "Mettre en page et styliser une interface moderne avec CSS3",
      "Ajouter des interactions dynamiques simples à l'aide de JavaScript"
    ]
  },
  "2": {
    title: "Hackathon de Printemps : Innovation Locale",
    date: "28 Juin 2026",
    time: "Début Vendredi 18:00 - Fin Dimanche 18:00",
    category: "Compétition",
    color: "google-red",
    location: "Hub d'Innovation GDG",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
    spotsLeft: 5,
    totalSpots: 40,
    isOpen: true,
    speaker: "L'équipe d'administration GDG",
    speakerBio: "Le Bureau Directeur et ses mentors techniques encadreront les équipes tout au long du week-end de compétition.",
    description: "Relevez le défi ! 48 heures de prototypage intensif en équipe pour concevoir un produit numérique innovant répondant aux problématiques de transport et de logistique locale. Émulation, pizza et apprentissage garantis.",
    syllabus: [
      "Constitution des équipes et brainstorming guidé",
      "Idéation rapide et validation d'un concept produit",
      "Développement d'un prototype fonctionnel MVP",
      "Pitch et démonstration finale devant un jury professionnel"
    ]
  },
  "3": {
    title: "Table Ronde : L'avenir du design & IA",
    date: "05 Juillet 2026",
    category: "Conférence",
    color: "google-green",
    location: "En ligne (Google Meet)",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
    spotsLeft: 45,
    isOpen: true,
    speaker: "Thomas Dubois & Invités",
    speakerBio: "Thomas est designer produit chez GDG, accompagné pour l'occasion par deux chercheurs spécialistes de la génération d'images par IA.",
    description: "Une discussion ouverte pour analyser de quelle manière l'intelligence artificielle générative (comme Midjourney et Figma AI) transforme les workflows quotidiens des concepteurs d'interfaces.",
    syllabus: [
      "État de l'art : Les outils IA actuels du designer",
      "Opportunités : Accélération de l'idéation et maquettage",
      "Défis éthiques : Propriété intellectuelle et standardisation",
      "Session de Questions/Réponses ouverte au public"
    ]
  }
};

export default function EventDetailPage({ params }) {
  // Déballage moderne du paramètre d'URL asynchrone (React 19 / Next.js 15)
  const { id } = use(params);
  const event = eventsData[id];

  // Si l'événement demandé n'existe pas
  if (!event) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md animate-fade-in-up">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Événement introuvable</h2>
        <p className="text-sm text-slate-500 mb-6">L'activité demandée n'existe pas ou a été retirée du catalogue.</p>
        <Link href="/events" className="inline-flex items-center gap-2 text-sm font-bold bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800 transition-all">
          <ArrowLeft className="w-4 h-4" /> Retour aux événements
        </Link>
      </div>
    );
  }

  const mapped = colorMaps[event.color];

  return (
    <div className="relative pb-24" style={notebookGridStyle}>
      
      {/* 1. BANNIÈRE DE HERO IMAGE (Zoom d'entrée fluide) */}
      <div className="relative h-64 md:h-[400px] w-full overflow-hidden bg-slate-950">
        <img 
          src={event.image} 
          alt={event.title} 
          className="object-cover w-full h-full opacity-55 animate-zoom-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
        
        {/* Bouton de retour en haut */}
        <div className="absolute top-6 left-4 md:left-8 z-10 animate-fade-in">
          <Link 
            href="/events" 
            className="inline-flex items-center gap-2 text-sm font-bold bg-white/90 backdrop-blur-sm text-slate-900 px-4 py-2.5 rounded-xl shadow-md hover:bg-white hover:scale-105 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Catalogue
          </Link>
        </div>
      </div>

      {/* 2. ZONE DE CONTENU PRINCIPALE */}
      <div className="container mx-auto px-4 max-w-6xl -mt-16 md:-mt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Colonne Principale (Gauche - 8/12 - Animation d'entrée) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-sm space-y-10 animate-fade-in-up">
            
            {/* Titre et badge de catégorie */}
            <div className="space-y-4">
              <span className={`inline-flex text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-full border ${mapped.badge}`}>
                {event.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight">
                {event.title}
              </h1>
            </div>

            {/* Description détaillée */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-google-blue" /> Description de l'événement
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {event.description}
              </p>
            </div>

            {/* Syllabus / Programme (Micro-interactions de glissement) */}
            <div className="space-y-4 pt-8 border-t border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Au programme de cette session :</h2>
              <div className="grid grid-cols-1 gap-4">
                {event.syllabus?.map((item, index) => (
                  <div 
                    key={index} 
                    className="group/item flex items-start gap-4 bg-slate-50/50 p-4.5 rounded-2xl border border-slate-100/80 hover:bg-slate-50 hover:translate-x-2 transition-all duration-300"
                  >
                    <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${mapped.text} group-hover/item:scale-110 transition-transform`} />
                    <span className="text-sm text-slate-700 leading-relaxed font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Fiche Intervenant (Hover Zoom) */}
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-google-red" /> Animé par
              </h2>
              <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100 flex flex-col sm:flex-row items-center sm:items-start gap-5 hover:bg-slate-50 transition-colors">
                <div className={`h-16 w-16 rounded-full shrink-0 ring-4 ${mapped.ring} overflow-hidden hover:scale-105 transition-transform duration-300 shadow-sm`}>
                  <img src={event.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop"} alt={event.speaker} className="object-cover w-full h-full" />
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <h3 className="font-extrabold text-slate-900 text-base">{event.speaker}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {event.speakerBio}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Colonne Latérale (Droite - 4/12 - Style Offset Border de la maquette) */}
          <div className="lg:col-span-4 space-y-8 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            
            {/* Carte latérale d'informations pratiques (Offset Border) */}
            <div className="relative group">
              {/* Bordure décalée réactive */}
              <div className={`absolute inset-0 border-2 ${mapped.border} rounded-3xl translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5`} />
              
              {/* Boîtier principal blanc */}
              <div className="relative bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                <h3 className="font-extrabold text-lg text-slate-800">Informations Pratiques</h3>
                
                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-700">Date & Heures</div>
                      <div className="text-xs mt-0.5">{event.date}</div>
                      <div className="text-xs text-slate-500">{event.time || "14:00 - 18:00"}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                    <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-700">Lieu</div>
                      <div className="text-xs text-slate-500 mt-0.5">{event.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                    <Users className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-700">Places Disponibles</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {event.spotsLeft} places restantes / {event.totalSpots} max
                      </div>
                    </div>
                  </div>
                </div>

                {/* Jauge de progression */}
                <div className="space-y-2 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Inscriptions</span>
                    <span>{event.totalSpots - event.spotsLeft} inscrits</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${mapped.bg} transition-all duration-700 ease-out`}
                      style={{ width: `${((event.totalSpots - event.spotsLeft) / event.totalSpots) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Bouton d'action responsive */}
                <div className="pt-4">
                  {event.isOpen && event.spotsLeft > 0 ? (
                    <Link
                      href={`/events/${id}/register`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-google-blue text-white font-bold py-4 rounded-xl hover:bg-google-blue/90 shadow-sm transition-all hover:scale-[1.02] active:scale-95"
                    >
                      Réserver ma place <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full py-4 rounded-xl bg-slate-100 text-slate-400 font-bold cursor-not-allowed text-sm flex items-center justify-center gap-2"
                    >
                      Inscriptions fermées
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Panneau d'assistance / Garantie */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-8 h-8 text-google-green mx-auto animate-pulse" />
              <h4 className="font-extrabold text-sm text-slate-800">Garantie GDG</h4>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                Cet événement est entièrement gratuit. Une attestation de participation numérique nominative vous sera délivrée à l'issue de la session.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Styles globaux d'animations CSS (Fades et Zooms) */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoom-slow {
          from {
            transform: scale(1.06);
            opacity: 0.3;
          }
          to {
            transform: scale(1);
            opacity: 0.55;
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out both;
        }
        .animate-zoom-slow {
          animation: zoom-slow 1.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

    </div>
  );
}