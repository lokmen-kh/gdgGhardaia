
import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function PublicLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Barre de navigation publique */}
      <Navbar />
      
      {/* Contenu principal */}
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Pied de page public */}
      <Footer />
    </div>
  );
}