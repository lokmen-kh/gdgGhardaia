"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  LogIn, 
  Sparkles 
} from "lucide-react";

// Style inline réutilisable pour générer le quadrillage bleu "Notebook"
const notebookGridStyle = {
  backgroundSize: "32px 32px",
  backgroundImage: `linear-gradient(to right, rgba(66, 133, 244, 0.07) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(66, 133, 244, 0.07) 1px, transparent 1px)`
};

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulation de l'authentification (1.2 secondes)
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirection simulée (par exemple vers le tableau de bord membre)
      window.location.href = "/dashboard";
    }, 1200);
  };

  return (
    <div 
      style={notebookGridStyle}
      className="min-h-screen py-12 px-4 flex flex-col justify-center items-center relative"
    >
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-google-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-google-green/5 rounded-full blur-3xl pointer-events-none" />

      {/* Bouton retour accueil */}
      <div className="mb-6 w-full max-w-md animate-fade-in-up">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
        </Link>
      </div>

      {/* Carte principale de connexion */}
      <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-md space-y-8 relative overflow-hidden animate-fade-in-up">
        {/* Accent dégradé de coin */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-google-blue/5 to-transparent rounded-bl-3xl" />

        {/* En-tête avec titre "Surligné" */}
        <div className="text-center space-y-3 relative z-10">
          <div className="relative inline-block">
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight leading-none">
              Connexion au Club
            </h1>
            <svg className="w-full h-4 mt-2 px-1" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none">
              <path 
                d="M5 12 Q 75 2, 150 12 T 295 12" 
                stroke="url(#paint_brush_gradient_login)" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none"
              />
              <defs>
                <linearGradient id="paint_brush_gradient_login" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="50%" stopColor="#FBBC05" />
                  <stop offset="100%" stopColor="#34A853" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Accédez à votre espace membre GDG Ghardaia
          </p>
        </div>

        {/* Formulaire de saisie */}
        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          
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
                placeholder="Ex: name@example.com"
                className="w-full pl-11 pr-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Mot de passe
              </label>
              <Link 
                href="/forgot-password" 
                className="text-[11px] font-bold text-google-blue hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                required
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Saisissez votre mot de passe"
                className="w-full pl-11 pr-12 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-google-blue/35 focus:border-google-blue transition-all bg-slate-50/30 hover:bg-slate-50/80 focus:bg-white text-slate-800 placeholder-slate-400 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Bouton de Soumission */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-google-blue text-white font-bold py-3.5 rounded-xl hover:bg-google-blue/90 shadow-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  <span>Connexion en cours...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Se connecter</span>
                </>
              )}
            </button>
          </div>

          {/* Séparateur pour options alternatives */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-[10px] font-bold uppercase tracking-wider">OU</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          {/* Bouton Google Authentification (Tracé SVG natif) */}
          <div>
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 rounded-xl py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
            >
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Se connecter avec Google</span>
            </button>
          </div>

        </form>

        {/* Pied de carte d'accès d'inscription */}
        <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium relative z-10">
          <span>Pas encore membre ? </span>
          <Link 
            href="/join" 
            className="text-google-blue font-bold hover:underline inline-flex items-center gap-0.5"
          >
            Rejoindre le club <Sparkles className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

      {/* Style d'animation d'entrée */}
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