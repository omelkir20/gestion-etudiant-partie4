import EtudiantsClient from './EtudiantsClient';

const API_URL = process.env.API_GATEWAY_URL || 'http://localhost:8080';

async function getEtudiants() {
  try {
    const res = await fetch(`${API_URL}/api/etudiants`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getDepartements() {
  try {
    const res = await fetch(`${API_URL}/api/departements`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function EtudiantsPage() {
  const [etudiants, departements] = await Promise.all([getEtudiants(), getDepartements()]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-700 mb-6">👨‍🎓 Gestion des Étudiants</h1>
      <EtudiantsClient initialEtudiants={etudiants} departements={departements} />
    </div>
  );
}
