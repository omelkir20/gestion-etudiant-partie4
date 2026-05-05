'use client';

import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Departement {
  id: number;
  nom: string;
}

export default function DepartementsPage() {
  const [departements, setDepartements] = useState<Departement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nom, setNom] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchDepartements();
  }, []);

  const fetchDepartements = async () => {
    const res = await fetch(`${API_URL}/api/departements`);
    if (res.ok) setDepartements(await res.json());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `${API_URL}/api/departements/${editingId}` : `${API_URL}/api/departements`;
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom }),
    });
    if (res.ok) {
      setMessage(editingId ? 'Département mis à jour !' : 'Département créé !');
      setNom('');
      setShowForm(false);
      setEditingId(null);
      await fetchDepartements();
    } else {
      setMessage('Erreur lors de la sauvegarde.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce département ?')) return;
    const res = await fetch(`${API_URL}/api/departements/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessage('Département supprimé.');
      await fetchDepartements();
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700 mb-6">🏫 Gestion des Départements</h1>

      {message && <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{message}</div>}

      <button
        onClick={() => { setShowForm(!showForm); setEditingId(null); setNom(''); }}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {showForm ? '✕ Fermer' : '+ Ajouter un département'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Nom du département</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={nom}
              onChange={e => setNom(e.target.value)}
              required
              placeholder="Ex: Informatique"
            />
          </div>
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            {editingId ? 'Mettre à jour' : 'Créer'}
          </button>
          <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="bg-gray-400 text-white px-4 py-2 rounded">
            Annuler
          </button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {departements.length === 0 && (
          <p className="text-gray-400 col-span-3">Aucun département trouvé.</p>
        )}
        {departements.map(d => (
          <div key={d.id} className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-400">ID: {d.id}</p>
              <p className="font-semibold text-lg">{d.nom}</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { setEditingId(d.id); setNom(d.nom); setShowForm(true); }}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600"
              >Modifier</button>
              <button
                onClick={() => handleDelete(d.id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
              >Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
