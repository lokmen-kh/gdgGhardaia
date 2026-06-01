import React from "react";
import MemberSidebar from "@/components/layout/MemberSidebar";

export default function MemberLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Barre latérale pour la navigation membre */}
      <MemberSidebar />
      
      {/* Zone de contenu principale */}
      <div className="flex flex-col flex-1">
        <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
          <h1 className="text-sm font-semibold text-slate-700">Espace Membre</h1>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-slate-100 px-2.5 py-1.5 rounded text-slate-600 font-medium">
              Mode connecté
            </span>
          </div>
        </header>
        
        <main className="p-6 flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
}