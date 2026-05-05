'use client';

interface Props {
  nom: string;
  onChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isEditing: boolean;
}

export default function DepartementForm({ nom, onChange, onSubmit, onCancel, isEditing }: Props) {
  return (
    <form onSubmit={onSubmit} className="bg-white rounded-lg shadow p-6 mb-6 flex gap-4 items-end">
      <div className="flex-1">
        <label className="block text-sm font-medium mb-1">Nom du département</label>
        <input
          className="w-full border rounded px-3 py-2"
          value={nom}
          onChange={e => onChange(e.target.value)}
          required
          placeholder="Ex: Informatique"
        />
      </div>
      <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
        {isEditing ? 'Mettre à jour' : 'Créer'}
      </button>
      <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
        Annuler
      </button>
    </form>
  );
}
