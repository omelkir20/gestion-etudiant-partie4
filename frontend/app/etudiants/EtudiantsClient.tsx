'use client';

import { useState } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Departement {
  id: number;
  nom: string;
}

interface Etudiant {
  id: number;
  cin: string;
  nom: string;
  email: string;
  dateNaissance: string;
  anneePremiereInscription: number;
  departement?: Departement;
}

interface Props {
  initialEtudiants: Etudiant[];
  departements: Departement[];
}

export default function EtudiantsClient({ initialEtudiants, departements }: Props) {
  const [etudiants, setEtudiants] = useState<Etudiant[]>(initialEtudiants);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    cin: '', nom: '', email: '', dateNaissance: '', anneePremiereInscription: '', departementId: '',
  });
  const [message, setMessage] = useState('');

  const refreshEtudiants = async () => {
    const res = await fetch(`${API_URL}/api/etudiants`);
    if (res.ok) setEtudiants(await res.json());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      cin: form.cin,
      nom: form.nom,
      email: form.email,
      dateNaissance: form.dateNaissance,
      anneePremiereInscription: parseInt(form.anneePremiereInscription),
      departementId: form.departementId ? parseInt(form.departementId) : null,
    };

    const url = editingId ? `${API_URL}/api/etudiants/${editingId}` : `${API_URL}/api/etudiants`;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      setMessage(editingId ? 'Étudiant mis à jour !' : 'Étudiant créé !');
      setForm({ cin: '', nom: '', email: '', dateNaissance: '', anneePremiereInscription: '', departementId: '' });
      setShowForm(false);
      setEditingId(null);
      await refreshEtudiants();
    } else {
      setMessage('Erreur lors de la sauvegarde.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEdit = (et: Etudiant) => {
    setEditingId(et.id);
    setForm({
      cin: et.cin || '',
      nom: et.nom || '',
      email: et.email || '',
      dateNaissance: et.dateNaissance || '',
      anneePremiereInscription: String(et.anneePremiereInscription || ''),
      departementId: String(et.departement?.id || ''),
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cet étudiant ?')) return;
    const res = await fetch(`${API_URL}/api/etudiants/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessage('Étudiant supprimé.');
      await refreshEtudiants();
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      {message && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{message}</div>
      )}

      <button
        onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ cin: '', nom: '', email: '', dateNaissance: '', anneePremiereInscription: '', departementId: '' }); }}
        className="mb-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {showForm ? '✕ Fermer' : '+ Ajouter un étudiant'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">CIN</label>
            <input className="w-full border rounded px-3 py-2" value={form.cin} onChange={e => setForm({ ...form, cin: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nom complet</label>
            <input className="w-full border rounded px-3 py-2" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" className="w-full border rounded px-3 py-2" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date de naissance</label>
            <input type="date" className="w-full border rounded px-3 py-2" value={form.dateNaissance} onChange={e => setForm({ ...form, dateNaissance: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Année première inscription</label>
            <input type="number" className="w-full border rounded px-3 py-2" value={form.anneePremiereInscription} onChange={e => setForm({ ...form, anneePremiereInscription: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Département</label>
            <select className="w-full border rounded px-3 py-2" value={form.departementId} onChange={e => setForm({ ...form, departementId: e.target.value })}>
              <option value="">-- Aucun --</option>
              {departements.map(d => (
                <option key={d.id} value={d.id}>{d.nom}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2 flex gap-3">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
              {editingId ? 'Mettre à jour' : 'Créer'}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-blue-50">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">CIN</th>
              <th className="px-4 py-3 text-left">Nom</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Département</th>
              <th className="px-4 py-3 text-left">Année Inscr.</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {etudiants.length === 0 && (
              <tr><td colSpan={7} className="text-center py-8 text-gray-400">Aucun étudiant trouvé.</td></tr>
            )}
            {etudiants.map((et, i) => (
              <tr key={et.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3">{et.id}</td>
                <td className="px-4 py-3">{et.cin}</td>
                <td className="px-4 py-3 font-medium">{et.nom}</td>
                <td className="px-4 py-3">{et.email}</td>
                <td className="px-4 py-3">{et.departement?.nom || '—'}</td>
                <td className="px-4 py-3">{et.anneePremiereInscription}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button onClick={() => handleEdit(et)} className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600">Modifier</button>
                  <button onClick={() => handleDelete(et.id)} className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
