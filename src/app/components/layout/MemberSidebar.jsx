import Link from "next/link";

export default function MemberSidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between hidden md:flex">
      <div className="p-6">
        <div className="font-bold text-lg mb-8">
          <span className="text-google-blue">C</span>
          <span className="text-google-red">l</span>
          <span className="text-google-yellow">u</span>
          <span className="text-google-green">b</span>
          <span className="ml-1 text-slate-800">Espace</span>
        </div>
        
        <nav className="space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50 hover:text-google-blue transition-colors">
            Tableau de bord
          </Link>
          <Link href="/profile" className="block px-4 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50 hover:text-google-blue transition-colors">
            Mon Profil
          </Link>
          <Link href="/my-registrations" className="block px-4 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50 hover:text-google-blue transition-colors">
            Mes inscriptions
          </Link>
          <Link href="/members" className="block px-4 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50 hover:text-google-blue transition-colors">
            Annuaire des membres
          </Link>
        </nav>
      </div>
      
      <div className="p-6 border-t">
        <Link href="/" className="block text-center text-xs text-muted-foreground hover:text-google-red transition-colors">
          Retour au site public
        </Link>
      </div>
    </aside>
  );
}