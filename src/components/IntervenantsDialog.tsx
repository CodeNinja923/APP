import { useState } from "react";
import { X, Plus, Check, ArrowUpDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

interface IntervenantsDialogProps {
  open: boolean;
  onClose: () => void;
}

interface Intervenant {
  id: string;
  nom: string;
  prenom: string;
  commentaire: string;
}

export function IntervenantsDialog({ open, onClose }: IntervenantsDialogProps) {
  const [intervenants, setIntervenants] = useState<Intervenant[]>([]);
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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-gray-700">Intervenants</DialogTitle>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <DialogDescription className="sr-only">
            Gestion des intervenants
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-auto p-3 md:p-6 bg-gray-50">
          <div className="mb-4">
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700"
            >
              Ajouter
            </Button>
          </div>

          {showAddForm && (
            <div className="bg-white p-3 rounded shadow mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <div>
                  <Label className="text-gray-700">Nom</Label>
                  <Input
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    placeholder="Nom"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Prénom</Label>
                  <Input
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    placeholder="Prénom"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Commentaire</Label>
                  <Input
                    value={formData.commentaire}
                    onChange={(e) => setFormData({ ...formData, commentaire: e.target.value })}
                    placeholder="Commentaire"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setShowAddForm(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center gap-2">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAdd} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded shadow overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-2 md:px-4 py-2 md:py-3 text-left">
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="text-cyan-500 text-xs md:text-sm">Nom</span>
                      <button className="text-gray-400 hover:text-gray-600">
                        <ArrowUpDown className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                  <th className="px-2 md:px-4 py-2 md:py-3 text-left">
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="text-cyan-500 text-xs md:text-sm">Prénom</span>
                      <button className="text-gray-400 hover:text-gray-600">
                        <ArrowUpDown className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                  <th className="px-2 md:px-4 py-2 md:py-3 text-left">
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="text-cyan-500 text-xs md:text-sm">Commentaire</span>
                      <button className="text-gray-400 hover:text-gray-600">
                        <ArrowUpDown className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {intervenants.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-gray-400">
                      No items to display
                    </td>
                  </tr>
                ) : (
                  intervenants.map((intervenant) => (
                    <tr key={intervenant.id} className="border-b hover:bg-gray-50">
                      <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{intervenant.nom}</td>
                      <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{intervenant.prenom}</td>
                      <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{intervenant.commentaire}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-1">
              <button className="p-2 hover:bg-gray-200 rounded disabled:opacity-50" disabled>
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-200 rounded disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-1 bg-cyan-500 text-white rounded min-w-[32px]">
                {intervenants.length > 0 ? "1" : "0"}
              </button>
              <button className="p-2 hover:bg-gray-200 rounded disabled:opacity-50" disabled>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-200 rounded disabled:opacity-50" disabled>
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm text-gray-500">
              {intervenants.length > 0 ? `1 - ${intervenants.length} of ${intervenants.length} items` : "Aucun élément"}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
