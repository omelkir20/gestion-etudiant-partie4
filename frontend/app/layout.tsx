import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gestion Étudiants',
  description: 'Application de gestion des étudiants et départements',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-700 text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
            <span className="font-bold text-xl">🎓 Gestion Étudiants</span>
            <a href="/" className="hover:underline">Accueil</a>
            <a href="/etudiants" className="hover:underline">Étudiants</a>
            <a href="/departements" className="hover:underline">Départements</a>
            <a href="/notes" className="hover:underline">Notes</a>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
