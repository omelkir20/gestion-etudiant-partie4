'use client';

import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Note {
  id: number;
  studentId: number;
  matiere: string;
  valeur: number;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ studentId: '', matiere: '', valeur: '' });
  const [message, setMessage] = useState('');

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    const res = await fetch(`${API_URL}/api/notes`);
    if (res.ok) setNotes(await res.json());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = { studentId: parseInt(form.studentId), matiere: form.matiere, valeur: parseFloat(form.valeur) };
    const url = editingId ? `${API_URL}/api/notes/${editingId}` : `${API_URL}/api/notes`;
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) {
      setMessage(editingId ? 'Note mise à jour !' : 'Note créée !');
      setForm({ studentId: '', matiere: '', valeur: '' });
      setShowForm(false);
      setEditingId(null);
      await fetchNotes();
    } else {
      const err = await res.json();
      setMessage('Erreur : ' + (err.message || 'inconnue'));
    }
    setTimeout(() => setMessage(''), 4000);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette note ?')) return;
    await fetch(`${API_URL}/api/notes/${id}`, { method: 'DELETE' });
    setMessage('Note supprimée.');
    await fetchNotes();
    setTimeout(() => setMessage(''), 3000);
  };

  const getNoteColor = (valeur: number) => {
    if (valeur >= 16) return 'text-green-700 font-bold';
    if (valeur >= 12) return 'text-blue-700';
    if (valeur >= 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-700 mb-6">📝 Gestion des Notes</h1>

      {message && <div className="mb-4 p-3 bg-purple-100 text-purple-800 rounded">{message}</div>}

      <button
        onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ studentId: '', matiere: '', valeur: '' }); }}
        className="mb-6 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
      >
        {showForm ? '✕ Fermer' : '+ Ajouter une note'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">ID Étudiant</label>
            <input type="number" className="w-full border rounded px-3 py-2" value={form.studentId}
              onChange={e => setForm({ ...form, studentId: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Matière</label>
            <input className="w-full border rounded px-3 py-2" value={form.matiere}
              onChange={e => setForm({ ...form, matiere: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Note (0-20)</label>
            <input type="number" step="0.5" min="0" max="20" className="w-full border rounded px-3 py-2"
              value={form.valeur} onChange={e => setForm({ ...form, valeur: e.target.value })} required />
          </div>
          <div className="col-span-3 flex gap-3">
            <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
              {editingId ? 'Mettre à jour' : 'Créer'}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="bg-gray-400 text-white px-6 py-2 rounded">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-purple-50">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">ID Étudiant</th>
              <th className="px-4 py-3 text-left">Matière</th>
              <th className="px-4 py-3 text-left">Note</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.length === 0 && (
              <tr><td colSpan={5} className="text-center py-8 text-gray-400">Aucune note trouvée.</td></tr>
            )}
            {notes.map((n, i) => (
              <tr key={n.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3">{n.id}</td>
                <td className="px-4 py-3">{n.studentId}</td>
                <td className="px-4 py-3">{n.matiere}</td>
                <td className={`px-4 py-3 ${getNoteColor(n.valeur)}`}>{n.valeur}/20</td>
                <td className="px-4 py-3 flex gap-2">
                  <button onClick={() => { setEditingId(n.id); setForm({ studentId: String(n.studentId), matiere: n.matiere, valeur: String(n.valeur) }); setShowForm(true); }}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600">Modifier</button>
                  <button onClick={() => handleDelete(n.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
