import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between hidden md:flex">
      <div className="p-6">
        <div className="font-bold text-lg mb-8 text-white">
          <span className="text-google-blue">C</span>
          <span className="text-google-red">l</span>
          <span className="text-google-yellow">u</span>
          <span className="text-google-green">b</span>
          <span className="ml-1">Admin</span>
        </div>
        
        <nav className="space-y-2">
          <Link href="/admin/dashboard" className="block px-4 py-2 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            Vue d'ensemble
          </Link>
          <Link href="/admin/events" className="block px-4 py-2 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            Gérer les événements
          </Link>
          <Link href="/admin/members" className="block px-4 py-2 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            Gérer les membres
          </Link>
          <Link href="/admin/registrations" className="block px-4 py-2 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            Inscriptions reçues
          </Link>
        </nav>
      </div>
      
      <div className="p-6 border-t border-slate-800">
        <Link href="/" className="block text-center text-xs text-slate-400 hover:text-white transition-colors">
          Quitter l'administration
        </Link>
      </div>
    </aside>
  );
}