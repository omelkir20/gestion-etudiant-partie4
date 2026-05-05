export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Bienvenue sur la plateforme de gestion des étudiants</h1>
      <p className="text-gray-600 mb-8 text-lg">Gérez vos étudiants, départements et notes facilement.</p>
      <div className="flex justify-center gap-6 flex-wrap">
        <a href="/etudiants"
           className="bg-blue-600 text-white px-8 py-4 rounded-lg shadow hover:bg-blue-700 transition text-lg font-medium">
          👨‍🎓 Gérer les Étudiants
        </a>
        <a href="/departements"
           className="bg-green-600 text-white px-8 py-4 rounded-lg shadow hover:bg-green-700 transition text-lg font-medium">
          🏫 Gérer les Départements
        </a>
        <a href="/notes"
           className="bg-purple-600 text-white px-8 py-4 rounded-lg shadow hover:bg-purple-700 transition text-lg font-medium">
          📝 Gérer les Notes
        </a>
      </div>
    </div>
  );
}
