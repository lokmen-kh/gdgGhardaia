"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, LogIn, UserPlus, ChevronRight } from "lucide-react"; // Importation des icônes Lucide

// Dictionnaire statique pour permettre à Tailwind de compiler correctement les classes
const colorClasses = {
  "google-blue": {
    text: "text-google-blue",
    activeText: "text-google-blue font-bold",
    bg: "bg-google-blue",
    hoverBg: "hover:bg-google-blue/10"
  },
  "google-red": {
    text: "text-google-red",
    activeText: "text-google-red font-bold",
    bg: "bg-google-red",
    hoverBg: "hover:bg-google-red/10"
  },
  "google-green": {
    text: "text-google-green",
    activeText: "text-google-green font-bold",
    bg: "bg-google-green",
    hoverBg: "hover:bg-google-green/10"
  },
  "google-yellow": {
    text: "text-google-yellow",
    activeText: "text-google-yellow font-bold",
    bg: "bg-google-yellow",
    hoverBg: "hover:bg-google-yellow/10"
  },
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Gestion de l'état de défilement (scroll) de la page
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fermeture automatique du menu mobile lors du changement d'URL
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Désactiver le défilement de la page en arrière-plan lorsque le menu mobile est ouvert
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Accueil", href: "/", colorKey: "google-blue" },
    { name: "À propos", href: "/about", colorKey: "google-red" },
    { name: "Événements", href: "/events", colorKey: "google-green" },
    { name: "Rejoindre", href: "/join", colorKey: "google-yellow" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-md shadow-md py-1" 
            : "bg-white/80 backdrop-blur-sm py-2"
        }`}
      >
        {/* Ligne animée supérieure aux couleurs emblématiques de Google */}
        <div className="relative h-1 w-full overflow-hidden">
          <div className="absolute inset-0 flex">
            <div className="h-full w-1/4 bg-google-blue animate-slide-in" />
            <div className="h-full w-1/4 bg-google-red animate-slide-in delay-75" />
            <div className="h-full w-1/4 bg-google-yellow animate-slide-in delay-150" />
            <div className="h-full w-1/4 bg-google-green animate-slide-in delay-300" />
          </div>
        </div>

        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo GDG (Google Developer Groups / Group Developers Google) */}
          <Link 
            href="/" 
            className="group relative flex items-center gap-1.5 text-2xl font-bold tracking-tight z-50"
          >
            <span className="relative inline-flex">
              <span className="absolute inset-0 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-google-blue via-google-red to-google-yellow" />
              <span className="relative text-google-blue animate-bounce-slow">G</span>
            </span>
            <span className="text-google-red hover:scale-110 transition-transform duration-200">D</span>
            <span className="text-google-yellow hover:scale-110 transition-transform duration-200 delay-75">G</span>
            <div className="flex flex-col ml-1.5 leading-none">
              <span className="text-xs text-slate-700 font-bold tracking-wide uppercase">
                Group
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                Developers Google
              </span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const classes = colorClasses[link.colorKey];
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? classes.activeText 
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                  {/* Bordure inférieure animée */}
                  <span 
                    className={`absolute bottom-0 left-0 h-0.5 ${classes.bg} transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Boutons d'Action Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 hover:text-google-blue transition-colors duration-300 group"
            >
              <LogIn className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              Connexion
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-google-blue to-google-green rounded-full shadow-sm hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group"
            >
              <UserPlus className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span>S'inscrire</span>
            </Link>
          </div>

          {/* Bouton Menu Mobile (Lucide Menu / Lucide X) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 active:scale-95 text-slate-600 transition-all z-50"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-800 transition-all" />
            ) : (
              <Menu className="w-6 h-6 text-slate-600 transition-all" />
            )}
          </button>
        </div>

        {/* Panneau de Navigation Mobile */}
        <div 
          className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 md:hidden transition-all duration-500 transform ${
            isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          }`}
        >
          <nav className="flex flex-col items-center justify-center h-full gap-6 px-6">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;
              const classes = colorClasses[link.colorKey];

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`w-full max-w-xs flex items-center justify-between text-2xl font-bold py-3 border-b border-slate-100/80 transition-all duration-300 transform hover:translate-x-2 ${
                    isActive ? classes.activeText : "text-slate-600 hover:text-slate-900"
                  }`}
                  style={{
                    animation: isMenuOpen 
                      ? `slideInFromRight 0.4s ease-out ${index * 0.08}s both`
                      : "none",
                  }}
                >
                  <span>{link.name}</span>
                  <ChevronRight className={`w-6 h-6 opacity-60 ${isActive ? classes.text : "text-slate-400"}`} />
                </Link>
              );
            })}
            
            {/* Boutons d'Action Mobile */}
            <div 
              className="flex flex-col gap-4 mt-8 w-full max-w-xs"
              style={{
                animation: isMenuOpen 
                  ? "fadeIn 0.5s ease-out 0.35s both"
                  : "none",
              }}
            >
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-6 py-3.5 text-slate-600 font-semibold rounded-xl border-2 border-slate-200 hover:border-google-blue hover:text-google-blue transition-all duration-300"
              >
                <LogIn className="w-5 h-5" />
                Connexion
              </Link>
              <Link
                href="/join"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-6 py-3.5 text-white font-bold bg-gradient-to-r from-google-blue to-google-green rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <UserPlus className="w-5 h-5" />
                S'inscrire
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Espace tampon pour combler le vide lié à l'en-tête fixe */}
      <div className="h-16" />

      {/* Styles d'animations natifs */}
      <style>{`
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }
      `}</style>
    </>
  );
}