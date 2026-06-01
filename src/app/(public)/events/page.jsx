"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Search, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles,
  Award
} from "lucide-react";

// Style inline réutilisable pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

// Dictionnaire de couleurs statique pour garantir le bon rendu de Tailwind
const colorMaps = {
  "google-blue": {
    text: "text-google-blue",
    bg: "bg-google-blue",
    bgLight: "bg-google-blue/10",
    ring: "ring-google-blue/20",
    shadowHover: "hover:shadow-blue-500/15 hover:border-blue-500/30",
    border: "border-google-blue",
  },
  "google-red": {
    text: "text-google-red",
    bg: "bg-google-red",
    bgLight: "bg-google-red/10",
    ring: "ring-google-red/20",
    shadowHover: "hover:shadow-red-500/15 hover:border-red-500/30",
    border: "border-google-red",
  },
  "google-yellow": {
    text: "text-google-yellow",
    bg: "bg-google-yellow",
    bgLight: "bg-google-yellow/10",
    ring: "ring-google-yellow/20",
    shadowHover: "hover:shadow-yellow-500/15 hover:border-yellow-500/30",
    border: "border-google-yellow",
  },
  "google-green": {
    text: "text-google-green",
    bg: "bg-google-green",
    bgLight: "bg-google-green/10",
    ring: "ring-google-green/20",
    shadowHover: "hover:shadow-green-500/15 hover:border-green-500/30",
    border: "border-google-green",
  },
};

const allEvents = [
  // ÉVÉNEMENTS À VENIR
  {
    id: "1",
    title: "Atelier d'Initiation au Développement Web",
    date: "15 Juin 2026",
    category: "Technologie",
    color: "google-blue",
    location: "Salle de Conférence A",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 12,
    isOpen: true,
    isUpcoming: true,
    description: "Apprenez les bases du HTML, CSS et JavaScript moderne pour créer votre premier site internet de manière autonome."
  },
  {
    id: "2",
    title: "Hackathon de Printemps : Innovation Locale",
    date: "28 Juin 2026",
    category: "Compétition",
    color: "google-red",
    location: "Hub d'Innovation GDG",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 5,
    isOpen: true,
    isUpcoming: true,
    description: "48 heures non-stop pour concevoir une solution numérique répondant à un problème d'intérêt général local."
  },
  {
    id: "3",
    title: "Table Ronde : L'avenir du design & IA",
    date: "05 Juillet 2026",
    category: "Conférence",
    color: "google-green",
    location: "En ligne (Google Meet)",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 45,
    isOpen: true,
    isUpcoming: true,
    description: "Débattez avec des experts sur la façon dont l'intelligence artificielle redéfinit les frontières du design d'interface."
  },
  {
    id: "4",
    title: "Introduction au Cloud & Architectures Modernes",
    date: "12 Juillet 2026",
    category: "Technologie",
    color: "google-yellow",
    location: "Laboratoire 3",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 0, // Complet
    isOpen: false,
    isUpcoming: true,
    description: "Comprenez les fondamentaux des serveurs, des conteneurs (Docker) et de l'hébergement cloud moderne."
  },
  // ÉVÉNEMENTS PASSÉS (ARCHIVES)
  {
    id: "5",
    title: "Atelier UI/UX : Pensez l'expérience utilisateur",
    date: "10 Mai 2026",
    category: "Design",
    color: "google-yellow",
    location: "Salle de conférence B",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600&auto=format&fit=crop",
    isUpcoming: false,
    rating: "4.8/5",
    attendees: 45,
    summary: "Un atelier interactif où les participants ont conçu des maquettes interactives sur Figma en suivant les méthodes du Design Thinking."
  },
  {
    id: "6",
    title: "Conférence Cybersecurity : Menaces & Solutions",
    date: "18 Avril 2026",
    category: "Sécurité",
    color: "google-blue",
    location: "Amphithéâtre Central",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop",
    isUpcoming: false,
    rating: "4.9/5",
    attendees: 120,
    summary: "Présentation des bonnes pratiques de sécurisation des API et démonstrations de pen-testing en direct par des experts certifiés."
  },
  {
    id: "7",
    title: "Atelier Initiation Python pour débutants",
    date: "02 Avril 2026",
    category: "Technologie",
    color: "google-green",
    location: "Laboratoire d'Informatique 1",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
    isUpcoming: false,
    rating: "4.7/5",
    attendees: 30,
    summary: "Premier pas vers la programmation. Les participants ont écrit leurs premiers scripts et manipulé des structures de données simples."
  }
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("upcoming"); // "upcoming" ou "past"
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  // Extraction dynamique des catégories existantes
  const categories = useMemo(() => {
    const list = new Set(allEvents.map(e => e.category));
    return ["Tous", ...Array.from(list)];
  }, []);

  // Filtrage intelligent de la liste des événements en fonction des filtres
  const filteredEvents = useMemo(() => {
    return allEvents.filter((event) => {
      const matchesTab = activeTab === "upcoming" ? event.isUpcoming : !event.isUpcoming;
      const matchesCategory = selectedCategory === "Tous" ? true : event.category === selectedCategory;
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            event.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.summary?.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [activeTab, selectedCategory, searchQuery]);

  return (
    <div className="relative pb-20 space-y-16">
      
      {/* ==================== 1. EN-TÊTE ÉDITORIAL AVEC PINCEAU SURLIGNÉ ==================== */}
      <section 
        style={notebookGridStyle}
        className="relative py-16 bg-white border-b border-slate-100 flex flex-col justify-center items-center text-center"
      >
        <div className="container mx-auto px-6 max-w-3xl space-y-4">
          
          <div className="relative inline-block">
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight leading-none">
              Découvrez nos activités
            </h1>
            {/* SVG générant le coup de pinceau ondulé Google de votre maquette */}
            <svg className="w-full h-5 mt-3 px-2" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none">
              <path 
                d="M5 12 Q 75 2, 150 12 T 295 12" 
                stroke="url(#paint_brush_gradient_events)" 
                strokeWidth="8" 
                strokeLinecap="round" 
                fill="none"
              />
              <defs>
                <linearGradient id="paint_brush_gradient_events" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="50%" stopColor="#FBBC05" />
                  <stop offset="100%" stopColor="#34A853" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="pt-4">
            <p className="text-slate-500 leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
              Participez à des hackathons de programmation, des ateliers intensifs d'apprentissage collectif et des conférences animées par nos mentors [1].
            </p>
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

      {/* ==================== 2. RECHERCHE & FILTRES (BOÎTE FLOTTANTE NOTEBOOK) ==================== */}
      <section 
        style={notebookGridStyle}
        className="container mx-auto px-4 max-w-5xl"
      >
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-md space-y-6 relative overflow-hidden">
          {/* Accent déco dégradé discret */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-google-blue/5 to-transparent rounded-bl-3xl" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            
            {/* Boutons d'onglets À venir / Passés */}
            <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl shrink-0 self-start">
              <button
                onClick={() => { setActiveTab("upcoming"); setSelectedCategory("Tous"); }}
                className={`px-5 py-2.5 text-xs font-black rounded-xl transition-all duration-300 ${
                  activeTab === "upcoming" 
                    ? "bg-white text-slate-900 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                À venir
              </button>
              <button
                onClick={() => { setActiveTab("past"); setSelectedCategory("Tous"); }}
                className={`px-5 py-2.5 text-xs font-black rounded-xl transition-all duration-300 ${
                  activeTab === "past" 
                    ? "bg-white text-slate-900 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Passés (Archives)
              </button>
            </div>

            {/* Champ de recherche avec halo de focus bleu */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un atelier, une conférence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-google-blue focus:bg-white transition-all text-slate-800 placeholder-slate-400 font-medium"
              />
            </div>
          </div>

          {/* Filtres de catégories par pilules */}
          <div className="border-t border-slate-100 pt-5 flex flex-wrap items-center gap-2 relative z-10">
            <span className="text-xs font-bold text-slate-400 mr-2 flex items-center gap-1.5 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filtrer par :
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${
                  selectedCategory === cat
                    ? "bg-google-blue border-google-blue text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. GRID SYSTEM DES CARTES D'ÉVÉNEMENTS ==================== */}
      <section 
        style={notebookGridStyle}
        className="container mx-auto px-4 max-w-5xl"
      >
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl p-8 max-w-md mx-auto shadow-md">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">Aucun résultat trouvé</h3>
            <p className="text-sm text-slate-500 mt-1">
              Essayez de modifier vos termes de recherche ou de sélectionner une autre catégorie.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => {
              const mapped = colorMaps[event.color];
              return (
                <div
                  key={event.id}
                  className={`group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm ${mapped.shadowHover} hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
                >
                  
                  {/* Miniature Image d'illustration de la carte */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Badge de catégorie */}
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-slate-800 shadow-sm border border-slate-200">
                        {event.category}
                      </span>
                    </div>

                    {/* Étiquette d'état d'inscription / archivage */}
                    <div className="absolute top-4 right-4">
                      {event.isUpcoming ? (
                        event.isOpen ? (
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-full bg-green-500 text-white shadow-sm flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> Ouvert
                          </span>
                        ) : (
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-full bg-google-red text-white shadow-sm flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> Complet
                          </span>
                        )
                      ) : (
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-full bg-slate-600 text-white shadow-sm flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Terminé
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Contenu et corps informatif de la carte */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-google-blue transition-colors line-clamp-2 h-14 leading-snug">
                        {event.title}
                      </h3>
                      
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {event.isUpcoming ? event.description : event.summary}
                      </p>
                    </div>

                    {/* Bloc technique et date de bas de carte */}
                    <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex flex-col gap-1.5 text-xs text-slate-500">
                        <span className="flex items-center gap-2 font-medium">
                          <Calendar className="w-4 h-4 text-slate-400" /> {event.date}
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                          <MapPin className="w-4 h-4 text-slate-400" /> {event.location}
                        </span>
                      </div>

                      {/* Données statistiques archivées pour les événements passés */}
                      {!event.isUpcoming && (
                        <div className="flex items-center justify-between text-xs font-bold pt-1">
                          <span className="text-slate-500 flex items-center gap-1">
                            👥 {event.attendees} inscrits
                          </span>
                          <span className="text-google-yellow flex items-center gap-1">
                            <Award className="w-4 h-4" /> Score : {event.rating}
                          </span>
                        </div>
                      )}

                      {/* Liens et boutons d'inscription correspondants */}
                      <div className="pt-3 flex items-center justify-between">
                        <Link
                          href={`/events/${event.id}`}
                          className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors inline-flex items-center gap-1"
                        >
                          En savoir plus &rarr;
                        </Link>
                        
                        {event.isUpcoming && event.isOpen && (
                          <Link
                            href={`/events/${event.id}/register`}
                            className="text-xs font-bold bg-google-blue text-white px-4 py-2.5 rounded-xl hover:bg-google-blue/90 shadow-sm transition-colors flex items-center gap-1"
                          >
                            S'inscrire <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Ligne séparatrice Google multicolore */}
      <div className="grid grid-cols-4 h-1 w-full max-w-4xl mx-auto opacity-70">
        <div className="bg-google-blue" />
        <div className="bg-google-red" />
        <div className="bg-google-yellow" />
        <div className="bg-google-green" />
      </div>

      {/* ==================== 4. SECTION D'ENTRAIDE COMMUNAUTAIRE FINALE ==================== */}
      <section 
        style={notebookGridStyle}
        className="container mx-auto px-4 max-w-5xl text-center"
      >
        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-md relative overflow-hidden">
          {/* Accent de coin décoratif */}
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-google-green/5 rounded-full blur-xl" />
          
          <h2 className="text-xl font-bold text-slate-900 mb-1">Vous souhaitez animer un atelier ?</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
            Notre communauté grandit grâce à l'implication de ses membres. Si vous souhaitez partager vos connaissances, proposez un sujet à notre équipe.
          </p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 text-xs font-bold bg-white border border-slate-200 px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
          >
            Devenir membre &rarr;
          </Link>
        </div>
      </section>

    </div>
  );
}