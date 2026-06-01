"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Send, 
  CheckCircle2, 
  Sparkles, 
  User, 
  Mail, 
  Briefcase, 
  Code2, 
  MessageSquare, 
  Check, 
  ArrowRight,
  ShieldCheck,
  Laptop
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
    border: "border-google-blue",
  },
  "google-red": {
    text: "text-google-red",
    bg: "bg-google-red",
    bgLight: "bg-google-red/10",
    ring: "ring-google-red/20",
    border: "border-google-red",
  },
  "google-yellow": {
    text: "text-google-yellow",
    bg: "bg-google-yellow",
    bgLight: "bg-google-yellow/10",
    ring: "ring-google-yellow/20",
    border: "border-google-yellow",
  },
  "google-green": {
    text: "text-google-green",
    bg: "bg-google-green",
    bgLight: "bg-google-green/10",
    ring: "ring-google-green/20",
    border: "border-google-green",
  },
};

const membershipBenefits = [
  {
    title: "Ateliers & Conférences hebdomadaires",
    desc: "Participez gratuitement à toutes nos sessions de formation théoriques et de mise en pratique sur les frameworks modernes.",
    color: "google-blue",
  },
  {
    title: "Projets collectifs & Open Source",
    desc: "Collaborez en équipe sur des applications réelles d'utilité publique pour enrichir considérablement votre portfolio.",
    color: "google-red",
  },
  {
    title: "Accès au Slack Communautaire",
    desc: "Échangez quotidiennement avec nos mentors, posez vos questions techniques et suivez les opportunités d'emploi partagées.",
    color: "google-yellow",
  },
  {
    title: "Mentorat de carrière personnalisé",
    desc: "Bénéficiez de revues de code, d'aide à la refonte de CV et de sessions de simulation d'entretiens techniques.",
    color: "google-green",
  },
];

export default function JoinPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    status: "student", // "student", "professional", "other"
    fieldOfInterest: "web", // "web", "design", "ai", "cloud", "mobile"
    motivation: "",
    portfolio: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulation d'une requête réseau (1.5 secondes)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Écran de succès post-soumission (Stylisé et animé)
  if (isSubmitted) {
    return (
      <div 
        style={notebookGridStyle}
        className="min-h-[85vh] flex items-center justify-center px-4 py-16"
      >
        <div className="bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-md max-w-lg w-full text-center space-y-6 relative overflow-hidden animate-fade-in-up">
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-google-blue/5 rounded-full blur-2xl" />
          
          <div className="h-16 w-16 bg-google-blue/10 text-google-blue rounded-full flex items-center justify-center mx-auto ring-4 ring-google-blue/5">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Demande reçue, {formData.firstName} !</h2>
            <p className="text-xs font-extrabold uppercase tracking-wider text-google-blue">
              Dossier en cours d'examen
            </p>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto font-medium">
            Votre demande d'adhésion au club GDG Ghardaia a été transmise au bureau directeur. Nous analyserons vos motivations et vous répondrons par email sous <strong className="text-slate-800">48 à 72 heures</strong>.
          </p>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link 
              href="/" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950 px-6 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              Retour à l'accueil
            </Link>
            <Link 
              href="/events" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-google-blue text-white px-6 py-3.5 rounded-xl hover:bg-google-blue/95 transition-colors shadow-sm"
            >
              Découvrir nos événements <Sparkles className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={notebookGridStyle}
      className="relative pb-24 min-h-screen flex items-center"
    >
      
      {/* Halo de fond */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-google-blue/5 via-google-green/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Colonne Gauche : Avantages & Présentation (5/12 - Entrée animée rapide) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10 bg-slate-900 text-white rounded-3xl p-8 lg:p-10 shadow-xl relative overflow-hidden animate-fade-in-up">
            {/* Décoration en arrière-plan */}
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-google-blue/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <span className="inline-flex text-[10px] font-extrabold uppercase px-3 py-1 bg-google-blue/20 text-google-blue rounded-full border border-google-blue/30">
                Pourquoi nous rejoindre ?
              </span>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                Une aventure tech <br />
                et humaine unique.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Rejoindre GDG Group Developers Google, c'est intégrer un environnement d'apprentissage structuré et collaboratif pour développer vos compétences.
              </p>
            </div>

            {/* Liste des Avantages (Chaque point réagit au survol) */}
            <div className="space-y-6 py-6 border-y border-slate-800">
              {membershipBenefits.map((benefit, index) => {
                const mapped = colorMaps[benefit.color];
                return (
                  <div key={index} className="flex gap-4 group/item hover:translate-x-1.5 transition-transform duration-300">
                    <div className={`h-6 w-6 rounded-full ${mapped.bgLight} ${mapped.text} flex items-center justify-center shrink-0 mt-0.5 border border-slate-800 transition-colors group-hover/item:bg-slate-800`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100 group-hover/item:text-google-blue transition-colors">{benefit.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <ShieldCheck className="w-6 h-6 text-google-green animate-pulse" />
              <div className="text-xs text-slate-400 leading-snug">
                Adhésion gratuite soumise à étude de motivation.
              </div>
            </div>
          </div>

          {/* Colonne Droite : Formulaire d'adhésion (7/12 - Entrée légèrement différée) */}
          <div 
            className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-md space-y-8 animate-fade-in-up"
            style={{ animationDelay: "150ms" }}
          >
            
            <div className="space-y-2">
              <span className="inline-flex text-[10px] font-extrabold uppercase px-3 py-1 bg-google-blue/10 text-google-blue rounded-full">
                Formulaire de candidature
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Soumettre ma demande
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                Remplissez attentivement les champs ci-dessous pour postuler au club.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Groupe : Prénom & Nom */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    Prénom
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      required
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Ex: Anès"
                      className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    Nom
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      required
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Ex: Rahmani"
                      className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Adresse Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                  Adresse Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    required
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ex: name@example.com"
                    className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              {/* Groupe : Statut actuel & Domaine d'intérêt principal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="status" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    Profil Actuel
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white transition-all text-slate-700 font-medium"
                    >
                      <option value="student">Étudiant (Lycée / Université)</option>
                      <option value="professional">Professionnel / Freelance</option>
                      <option value="other">Autre / En reconversion</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="fieldOfInterest" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    Domaine d'intérêt
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Laptop className="w-4 h-4" />
                    </div>
                    <select
                      id="fieldOfInterest"
                      name="fieldOfInterest"
                      value={formData.fieldOfInterest}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white transition-all text-slate-700 font-medium"
                    >
                      <option value="web">Développement Web (Frontend / Backend)</option>
                      <option value="design">Design UI/UX & Produit</option>
                      <option value="ai">IA & Data Science</option>
                      <option value="cloud">Cloud Computing & DevOps</option>
                      <option value="mobile">Développement Mobile (Flutter, etc.)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Lien Portfolio / GitHub (Optionnel) */}
              <div className="space-y-2">
                <label htmlFor="portfolio" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                  Portfolio ou profil GitHub (Optionnel)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                    placeholder="Ex: https://github.com/votre-username"
                    className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              {/* Motivations */}
              <div className="space-y-2">
                <label htmlFor="motivation" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                  Vos Motivations
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-0 pl-4 flex items-start pointer-events-none text-slate-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    required
                    id="motivation"
                    name="motivation"
                    rows={4}
                    value={formData.motivation}
                    onChange={handleInputChange}
                    placeholder="Décrivez votre parcours tech et expliquez pourquoi vous souhaitez rejoindre GDG Group Developers Google..."
                    className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white resize-none text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              {/* Bouton d'envoi */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-google-blue text-white font-bold py-4 rounded-xl hover:bg-google-blue/90 shadow-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                      <span>Envoi de votre candidature...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Soumettre ma candidature</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>

      {/* Animation d'affichage progressif CSS */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>
    </div>
  );
}