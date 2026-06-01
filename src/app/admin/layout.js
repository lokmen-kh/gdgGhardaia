import React from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Barre latérale dédiée aux options d'administration */}
      <AdminSidebar />
      
      {/* Zone d'administration principale */}
      <div className="flex flex-col flex-1">
        <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
          <h1 className="text-sm font-semibold text-slate-700">Console d'Administration</h1>
          <span className="text-xs bg-google-red/10 text-google-red px-2.5 py-1.5 rounded font-semibold">
            Rôle Administrateur
          </span>
        </header>
        
        <main className="p-6 flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
}