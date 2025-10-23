import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar as CalendarIcon, X, Check } from "lucide-react";

interface Activity {
  id: string;
  campagne: string;
  exploitation: string;
  parcelle: string;
  culture: string;
  action: string;
  type: string;
  dateDebut: string;
  duree: number;
  conditionMeteo: string;
  temperature: string;
  vitesseVent: string;
}

interface ActivityDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (activity: Omit<Activity, "id"> | Activity) => void;
  activity?: Activity;
  mode: "add" | "edit";
}

export function ActivityDialog({ open, onClose, onSave, activity, mode }: ActivityDialogProps) {
  const [formData, setFormData] = useState<Omit<Activity, "id">>({
    campagne: "",
    exploitation: "",
    parcelle: "",
    culture: "",
    action: "",
    type: "",
    dateDebut: new Date().toISOString().split("T")[0],
    duree: 0,
    conditionMeteo: "",
    temperature: "",
    vitesseVent: "",
  });

  useEffect(() => {
    if (activity && mode === "edit") {
      setFormData({
        campagne: activity.campagne || "",
        exploitation: activity.exploitation || "",
        parcelle: activity.parcelle || "",
        culture: activity.culture || "",
        action: activity.action || "",
        type: activity.type || "",
        dateDebut: activity.dateDebut || new Date().toISOString().split("T")[0],
        duree: activity.duree || 0,
        conditionMeteo: activity.conditionMeteo || "",
        temperature: activity.temperature || "",
        vitesseVent: activity.vitesseVent || "",
      });
    } else {
      setFormData({
        campagne: "",
        exploitation: "",
        parcelle: "",
        culture: "",
        action: "",
        type: "",
        dateDebut: new Date().toISOString().split("T")[0],
        duree: 0,
        conditionMeteo: "",
        temperature: "",
        vitesseVent: "",
      });
    }
  }, [activity, mode, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "edit" && activity) {
      onSave({ ...activity, ...formData });
    } else {
      onSave(formData);
    }
    onClose();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-gray-700">
              {mode === "add" ? "Nouvelle Activité" : "Modifier Activité"}
            </DialogTitle>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <DialogDescription className="sr-only">
            Formulaire pour {mode === "add" ? "ajouter une nouvelle activité" : "modifier l'activité"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Campagne */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Campagne</Label>
              <Select
                value={formData.campagne}
                onValueChange={(value) => setFormData({ ...formData, campagne: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-2025">2024-2025</SelectItem>
                  <SelectItem value="2025-2026">2025-2026</SelectItem>
                  <SelectItem value="2026-2027">2026-2027</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Exploitation */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Exploitation</Label>
              <Select
                value={formData.exploitation}
                onValueChange={(value) => setFormData({ ...formData, exploitation: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Ferme Chott">Ferme Chott</SelectItem>
                  <SelectItem value="Ferme Muscian">Ferme Muscian</SelectItem>
                  <SelectItem value="Ferme Nord">Ferme Nord</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Parcelle */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Parcelle</Label>
              <Select
                value={formData.parcelle}
                onValueChange={(value) => setFormData({ ...formData, parcelle: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CL08">CL08</SelectItem>
                  <SelectItem value="CL09">CL09</SelectItem>
                  <SelectItem value="CL10">CL10</SelectItem>
                  <SelectItem value="Nord01">Nord01</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Culture */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Culture</Label>
              <Select
                value={formData.culture}
                onValueChange={(value) => setFormData({ ...formData, culture: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Agrumes">Agrumes</SelectItem>
                  <SelectItem value="Fèverole">Fèverole</SelectItem>
                  <SelectItem value="Blé">Blé</SelectItem>
                  <SelectItem value="Tomate">Tomate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Action</Label>
              <Select
                value={formData.action}
                onValueChange={(value) => setFormData({ ...formData, action: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1ère Recroisement">1ère Recroisement</SelectItem>
                  <SelectItem value="Déchaumage">Déchaumage</SelectItem>
                  <SelectItem value="Labour">Labour</SelectItem>
                  <SelectItem value="Semis">Semis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Type */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Superficiel">Superficiel</SelectItem>
                  <SelectItem value="Profond">Profond</SelectItem>
                  <SelectItem value="Moyen">Moyen</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Début */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Date Début</Label>
              <div className="relative">
                <Input
                  type="date"
                  value={formData.dateDebut}
                  onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                  className="pr-10"
                />
                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Durée / heures */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Durée / heures</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.duree}
                onChange={(e) => setFormData({ ...formData, duree: parseFloat(e.target.value) || 0 })}
                placeholder="0,00"
              />
            </div>

            {/* Condition Météo */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Condition Météo</Label>
              <Input
                type="text"
                value={formData.conditionMeteo}
                onChange={(e) => setFormData({ ...formData, conditionMeteo: e.target.value })}
                placeholder=""
              />
            </div>

            {/* Température */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Température</Label>
              <Input
                type="number"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                placeholder=""
              />
            </div>

            {/* Vitesse Vent */}
            <div className="md:col-span-2">
              <Label className="text-gray-700">Vitesse Vent</Label>
              <Input
                type="number"
                value={formData.vitesseVent}
                onChange={(e) => setFormData({ ...formData, vitesseVent: e.target.value })}
                placeholder=""
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Enregistrer
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
