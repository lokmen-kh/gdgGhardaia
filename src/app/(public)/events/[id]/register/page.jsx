"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Send, 
  User, 
  Mail, 
  MessageSquare, 
  Laptop 
} from "lucide-react";

// Style inline réutilisable pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

// Base de données simulée des titres d'événements pour l'affichage de l'en-tête
const eventTitles = {
  "1": "Atelier d'Initiation au Développement Web",
  "2": "Hackathon de Printemps : Innovation Locale",
  "3": "Table Ronde : L'avenir du design & IA",
};

export default function RegisterEventPage({ params }) {
  // Déballage moderne du paramètre d'URL asynchrone (React 19 / Next.js 15)
  const { id } = use(params);
  const eventTitle = eventTitles[id] || "Événement GDG";

  // États du formulaire
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    experience: "beginner",
    motivation: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Soumission simulée du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulation d'une requête API réseau de 1.5s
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
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-google-green/5 rounded-full blur-2xl" />
          
          <div className="h-16 w-16 bg-google-green/10 text-google-green rounded-full flex items-center justify-center mx-auto ring-4 ring-google-green/5">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Félicitations, {formData.firstName} !</h2>
            <p className="text-xs font-extrabold uppercase tracking-wider text-google-green">
              Votre inscription est validée
            </p>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto font-medium">
            Un email contenant vos accès de session ainsi que vos ressources de préparation a été envoyé à l'adresse <strong className="text-slate-700">{formData.email}</strong>.
          </p>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link 
              href="/events" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950 px-6 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              Retour aux événements
            </Link>
            <Link 
              href="/" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-google-blue text-white px-6 py-3.5 rounded-xl hover:bg-google-blue/95 transition-colors shadow-sm"
            >
              Aller à l'accueil <Sparkles className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={notebookGridStyle}
      className="min-h-[85vh] py-12 px-4 flex flex-col justify-center items-center"
    >
      <div className="w-full max-w-2xl relative animate-fade-in-up">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-google-blue/5 rounded-full blur-3xl pointer-events-none" />

        {/* Bouton de retour vers la page détails */}
        <div className="mb-6">
          <Link 
            href={`/events/${id}`}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Retour à la fiche d'événement
          </Link>
        </div>

        {/* Boîtier principal blanc du formulaire */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-md space-y-8 relative overflow-hidden">
          {/* Accent déco dégradé discret */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-google-blue/5 to-transparent rounded-bl-3xl" />

          {/* En-tête de formulaire */}
          <div className="space-y-2 relative z-10">
            <span className="inline-flex text-[10px] font-extrabold uppercase px-3 py-1 bg-google-blue/10 text-google-blue rounded-full">
              Formulaire de réservation
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              S'inscrire à : <br />
              <span className="text-google-blue">{eventTitle}</span>
            </h1>
          </div>

          {/* Formulaire d'inscription */}
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            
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
                    placeholder="Ex: Sarah"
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
                    placeholder="Ex: Chen"
                    className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Email */}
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
                  placeholder="Ex: sarah.chen@example.com"
                  className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            {/* Niveau d'expérience */}
            <div className="space-y-2">
              <label htmlFor="experience" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                Votre niveau sur ce sujet
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Laptop className="w-4 h-4" />
                </div>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white transition-all text-slate-700 font-medium"
                >
                  <option value="beginner">Débutant complet (Aucun prérequis)</option>
                  <option value="intermediate">Intermédiaire (Bases acquises)</option>
                  <option value="advanced">Avancé (Pratique professionnelle)</option>
                </select>
              </div>
            </div>

            {/* Motivations */}
            <div className="space-y-2">
              <label htmlFor="motivation" className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                Pourquoi souhaitez-vous participer ?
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
                  placeholder="Expliquez brièvement ce que vous attendez de cet atelier..."
                  className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white resize-none text-slate-800 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            {/* Bouton de Soumission */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-google-blue text-white font-bold py-4 rounded-xl hover:bg-google-blue/90 shadow-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    <span>Validation de votre place...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirmer mon inscription</span>
                  </>
                )}
              </button>
            </div>

          </form>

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