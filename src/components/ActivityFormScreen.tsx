import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar as CalendarIcon, X, Check, ArrowLeft } from "lucide-react";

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

interface ActivityFormScreenProps {
  onNavigateBack: () => void;
  onSave: (activity: Omit<Activity, "id"> | Activity) => void;
  activity?: Activity;
  mode: "add" | "edit";
}

export function ActivityFormScreen({ onNavigateBack, onSave, activity, mode }: ActivityFormScreenProps) {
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
    }
  }, [activity, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "edit" && activity) {
      onSave({ ...activity, ...formData });
    } else {
      onSave(formData);
    }
    onNavigateBack();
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
          <h1 className="text-lg flex-1">
            {mode === "add" ? "Nouvelle Activité" : "Modifier Activité"}
          </h1>
        </div>
      </header>

      {/* Form Content */}
      <main className="p-3">
        <div className="bg-white rounded-lg shadow p-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Campagne */}
            <div>
              <Label className="text-gray-700">Campagne</Label>
              <Select
                value={formData.campagne}
                onValueChange={(value) => setFormData({ ...formData, campagne: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Exploitation</Label>
              <Select
                value={formData.exploitation}
                onValueChange={(value) => setFormData({ ...formData, exploitation: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Parcelle</Label>
              <Select
                value={formData.parcelle}
                onValueChange={(value) => setFormData({ ...formData, parcelle: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Culture</Label>
              <Select
                value={formData.culture}
                onValueChange={(value) => setFormData({ ...formData, culture: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Action</Label>
              <Select
                value={formData.action}
                onValueChange={(value) => setFormData({ ...formData, action: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger className="bg-white">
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
            <div>
              <Label className="text-gray-700">Date Début</Label>
              <div className="relative">
                <Input
                  type="date"
                  value={formData.dateDebut}
                  onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                  className="pr-10 bg-white"
                />
                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Durée / heures */}
            <div>
              <Label className="text-gray-700">Durée / heures</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.duree}
                onChange={(e) => setFormData({ ...formData, duree: parseFloat(e.target.value) || 0 })}
                placeholder="0,00"
                className="bg-white"
              />
            </div>

            {/* Condition Météo */}
            <div>
              <Label className="text-gray-700">Condition Météo</Label>
              <Input
                type="text"
                value={formData.conditionMeteo}
                onChange={(e) => setFormData({ ...formData, conditionMeteo: e.target.value })}
                placeholder=""
                className="bg-white"
              />
            </div>

            {/* Température */}
            <div>
              <Label className="text-gray-700">Température</Label>
              <Input
                type="number"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                placeholder=""
                className="bg-white"
              />
            </div>

            {/* Vitesse Vent */}
            <div>
              <Label className="text-gray-700">Vitesse Vent</Label>
              <Input
                type="number"
                value={formData.vitesseVent}
                onChange={(e) => setFormData({ ...formData, vitesseVent: e.target.value })}
                placeholder=""
                className="bg-white"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onNavigateBack}
                className="flex items-center gap-2 flex-1"
              >
                <X className="w-4 h-4" />
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1"
              >
                <Check className="w-4 h-4" />
                Enregistrer
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
