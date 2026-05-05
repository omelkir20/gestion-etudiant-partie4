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
  etudiant: Etudiant;
  onEdit: (e: Etudiant) => void;
  onDelete: (id: number) => void;
}

export default function EtudiantCard({ etudiant, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-start">
      <div>
        <p className="text-xs text-gray-400">ID: {etudiant.id} | CIN: {etudiant.cin}</p>
        <p className="font-semibold text-lg">{etudiant.nom}</p>
        <p className="text-sm text-gray-600">{etudiant.email}</p>
        <p className="text-xs text-blue-600">{etudiant.departement?.nom || 'Sans département'}</p>
      </div>
      <div className="flex flex-col gap-2 ml-4">
        <button
          onClick={() => onEdit(etudiant)}
          className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600"
        >
          Modifier
        </button>
        <button
          onClick={() => onDelete(etudiant.id)}
          className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}
