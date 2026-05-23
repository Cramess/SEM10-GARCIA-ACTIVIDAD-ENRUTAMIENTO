import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "García Rick - Rick and Morty Portal",
  description: "A premium Next.js Rick and Morty static & dynamic portal application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="flex flex-col min-h-screen">
        {/* Futuristic Navbar */}
        <header className="sticky top-0 z-50 bg-[#060913]/70 backdrop-blur-md border-b border-purple-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/RickAndMorty" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center bg-black rounded-full overflow-hidden border border-portal-green neon-glow-green animate-portal">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 via-green-500 to-lime-300 opacity-80" />
              </div>
              <span className="font-mono text-xl font-bold tracking-widest text-portal-green neon-text-green">
                GARCÍA RICK
              </span>
            </Link>

            {/* Navigation links */}
            <nav className="flex items-center gap-6">
              <Link 
                href="/RickAndMorty" 
                className="font-mono text-sm uppercase tracking-wider text-gray-300 hover:text-portal-green hover:neon-text-green transition-all duration-300 border-b-2 border-transparent hover:border-portal-green/50 pb-1"
              >
                Dashboard
              </Link>
              <Link 
                href="/RickAndMorty/search" 
                className="font-mono text-sm uppercase tracking-wider text-gray-300 hover:text-portal-green hover:neon-text-green transition-all duration-300 border-b-2 border-transparent hover:border-portal-green/50 pb-1"
              >
                Portal de Búsqueda
              </Link>
            </nav>
          </div>
        </header>

        {/* Content container */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#03060f] border-t border-purple-900/40 py-8 text-center text-gray-500 text-sm font-mono mt-12">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2">
              Desarrollado para el laboratorio de Node.js / Next.js
            </p>
            <p className="text-xs text-portal-green/60 neon-text-green">
              © {new Date().getFullYear()} García Rick. Rick and Morty Multiverse API.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
