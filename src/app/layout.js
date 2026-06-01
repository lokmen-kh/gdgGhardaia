import "./globals.css";  // Assurez-vous que cette ligne est présente
import { Inter } from "next/font/google";
import FlickeringGrid from "./components/ui/FlickeringGrid";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Club Platform",
  description: "Plateforme de gestion et d'activités pour notre club.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
         {/* 1. Section Hero (Introduction) */}
      <div className="absolute inset-0 z-0">
          <FlickeringGrid 
            squareSize={4}
            gridGap={6}
            flickerChance={0.03}
            color="#4285F4" // Couleur bleue Google
            maxOpacity={0.15}
          />
          {/* Masque dégradé pour adoucir les bords et fusionner avec le fond blanc */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-slate-50 pointer-events-none" />
        </div>
        {children}
      </body>
    </html>
  );
}