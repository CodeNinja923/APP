import { useState } from "react";
import { X, Plus, Check, ArrowUpDown, ArrowLeft, Trash2, Edit } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface Intervenant {
  id: string;
  nom: string;
  prenom: string;
  commentaire: string;
}

interface IntervenantsFormScreenProps {
  onNavigateBack: () => void;
  intervenants: Intervenant[];
  setIntervenants: (intervenants: Intervenant[]) => void;
}

export function IntervenantsFormScreen({ onNavigateBack, intervenants, setIntervenants }: IntervenantsFormScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Omit<Intervenant, "id">>({
    nom: "",
    prenom: "",
    commentaire: "",
  });

  const handleAdd = () => {
    if (!formData.nom || !formData.prenom) return;

    const newIntervenant: Intervenant = {
      id: Date.now().toString(),
      ...formData,
    };

    setIntervenants([...intervenants, newIntervenant]);
    setFormData({ nom: "", prenom: "", commentaire: "" });
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setIntervenants(intervenants.filter((i) => i.id !== id));
  };

  const handleEdit = (intervenant: Intervenant) => {
    setFormData({
      nom: intervenant.nom,
      prenom: intervenant.prenom,
      commentaire: intervenant.commentaire,
    });
    setShowAddForm(true);
    setIntervenants(intervenants.filter((i) => i.id !== intervenant.id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-green-500 text-white px-3 py-3 shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateBack}
            className="p-2 hover:bg-green-600 rounded-lg active:bg-green-700 transition-colors"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg flex-1">Intervenants</h1>
        </div>
      </header>

      {/* Content */}
      <main className="p-3">
        <div className="mb-3">
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-green-500 hover:bg-green-600 text-white w-full"
          >
            <Plus className="w-4 h-4 mr-1" />
            {showAddForm ? "Annuler" : "Ajouter un intervenant"}
          </Button>
        </div>

        {showAddForm && (
          <div className="bg-white p-4 rounded-lg shadow mb-3">
            <div className="space-y-3">
              <div>
                <Label className="text-gray-700">Nom</Label>
                <Input
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Nom"
                  className="bg-white"
                />
              </div>
              <div>
                <Label className="text-gray-700">Prénom</Label>
                <Input
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  placeholder="Prénom"
                  className="bg-white"
                />
              </div>
              <div>
                <Label className="text-gray-700">Commentaire</Label>
                <Input
                  value={formData.commentaire}
                  onChange={(e) => setFormData({ ...formData, commentaire: e.target.value })}
                  placeholder="Commentaire"
                  className="bg-white"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                onClick={() => {
                  setShowAddForm(false);
                  setFormData({ nom: "", prenom: "", commentaire: "" });
                }}
                variant="outline"
                className="flex items-center gap-2 flex-1"
              >
                <X className="w-4 h-4" />
                Annuler
              </Button>
              <Button
                onClick={handleAdd}
                className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1"
              >
                <Check className="w-4 h-4" />
                Enregistrer
              </Button>
            </div>
          </div>
        )}

        {/* Liste des intervenants */}
        <div className="space-y-2">
          {intervenants.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-400">
              Aucun intervenant
            </div>
          ) : (
            intervenants.map((intervenant) => (
              <div key={intervenant.id} className="bg-white rounded-lg shadow p-3">
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-gray-500">Nom complet</span>
                    <div className="text-sm text-gray-700">{intervenant.nom} {intervenant.prenom}</div>
                  </div>
                  {intervenant.commentaire && (
                    <div>
                      <span className="text-xs text-gray-500">Commentaire</span>
                      <div className="text-sm text-gray-700">{intervenant.commentaire}</div>
                    </div>
                  )}
                  <div className="flex gap-1.5 pt-2 border-t">
                    <Button
                      size="sm"
                      onClick={() => handleEdit(intervenant)}
                      className="bg-green-500 hover:bg-green-600 text-white flex-1 h-8 text-xs"
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Modifier
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleDelete(intervenant.id)}
                      className="bg-red-500 hover:bg-red-600 text-white flex-1 h-8 text-xs"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {intervenants.length > 0 && (
          <div className="mt-4 text-center text-sm text-gray-500">
            {intervenants.length} intervenant(s)
          </div>
        )}
      </main>
    </div>
  );
}
