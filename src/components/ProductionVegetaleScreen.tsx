import { useState } from "react";
import {
  Edit,
  Eye,
  Trash2,
  Plus,
  ArrowLeft,
  Tractor,
  TreePine,
  Sprout,
  Droplets,
  Leaf,
  Activity,
  Scissors,
  Wheat,
  Recycle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BottomNav } from "./BottomNav";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface ProductionVegetaleScreenProps {
  activityId: string;
  activities: ActivityData[];
  onNavigateBack: () => void;
  onLogout: () => void;
  onOpenActivityForm: (mode: "add" | "edit", activity?: ActivityData) => void;
  onOpenActivityDetails: (activity: ActivityData) => void;
  onOpenChargesForm: () => void;
  onDeleteActivity: (id: string) => void;
}

interface ActivityData {
  id: string;
  campagne: string;
  exploitation: string;
  parcelle: string;
  culture: string;
  action: string;
  type: string;
  dateDebut: string;
  duree: number;
  conditionMeteo?: string;
  temperature?: number;
  vitesseVent?: number;
}

export function ProductionVegetaleScreen({ 
  activityId,
  activities,
  onNavigateBack,
  onLogout,
  onOpenActivityForm,
  onOpenActivityDetails,
  onOpenChargesForm,
  onDeleteActivity
}: ProductionVegetaleScreenProps) {
  const [selectedCampagne, setSelectedCampagne] = useState("2025-2026");
  const [selectedExploitation, setSelectedExploitation] = useState("Ferme Chott");
  
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [activityToDelete, setActivityToDelete] = useState<string | null>(null);

  const activityLabels: Record<string, string> = {
    "travail-du-sol": "TRAVAIL DU SOL",
    "plantation": "PLANTATION",
    "semis": "SEMIS",
    "irrigation": "IRRIGATION",
    "fertilisation": "FERTILISATION",
    "traitement": "TRAITEMENT",
    "entretien": "ENTRETIEN",
    "taille": "TAILLE",
    "recolte": "RÉCOLTE",
    "transformation": "TRANSFORMATION",
    "compostage": "COMPOSTAGE",
  };

  const getSectionTitle = () => {
    return activityLabels[activityId] || activityId.toUpperCase();
  };

  const handleAddActivity = () => {
    onOpenActivityForm("add");
  };

  const handleEditActivity = (activity: ActivityData) => {
    onOpenActivityForm("edit", activity);
  };

  const handleDeleteActivity = (id: string) => {
    setActivityToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (activityToDelete) {
      onDeleteActivity(activityToDelete);
      setActivityToDelete(null);
    }
    setDeleteDialogOpen(false);
  };

  const handleOpenCharges = () => {
    onOpenChargesForm();
  };

  const handleOpenDetails = (activity: ActivityData) => {
    onOpenActivityDetails(activity);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Header */}
      <header className="bg-green-500 text-white px-3 py-3 shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateBack}
            className="p-2 hover:bg-green-600 rounded-lg active:bg-green-700 transition-colors"
            title="Retour au menu"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg flex-1">{getSectionTitle()}</h1>
        </div>
      </header>

      {/* Activity Table Content */}
      <main className="p-3 overflow-auto">
        <div className="max-w-full">
          {/* Activity Table View */}
                <div className="mb-4">
                  {/* Filters */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Campagne</label>
                      <Select value={selectedCampagne} onValueChange={setSelectedCampagne}>
                        <SelectTrigger className="bg-white h-9 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024-2025">2024-2025</SelectItem>
                          <SelectItem value="2025-2026">2025-2026</SelectItem>
                          <SelectItem value="2026-2027">2026-2027</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Exploitation</label>
                      <Select value={selectedExploitation} onValueChange={setSelectedExploitation}>
                        <SelectTrigger className="bg-white h-9 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ferme Chott">Ferme Chott</SelectItem>
                          <SelectItem value="Ferme Muscian">Ferme Muscian</SelectItem>
                          <SelectItem value="Ferme Nord">Ferme Nord</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Ajouter Button */}
                  <div className="mb-3">
                    <Button
                      onClick={handleAddActivity}
                      className="bg-green-500 hover:bg-green-600 text-white w-full h-9 text-sm"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Ajouter une activité
                    </Button>
                  </div>

                  {/* Activities List (Mobile Optimized) */}
                  <div className="space-y-2">
                    {activities.map((activity) => (
                      <div key={activity.id} className="bg-white rounded-lg shadow p-3">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="text-sm text-gray-700">{activity.culture}</div>
                              <div className="text-xs text-gray-500">{activity.action}</div>
                            </div>
                            <div className="text-xs text-gray-500">{formatDate(activity.dateDebut)}</div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                            <div>
                              <span className="text-gray-400">Exploitation:</span> {activity.exploitation}
                            </div>
                            <div>
                              <span className="text-gray-400">Durée:</span> {activity.duree}h
                            </div>
                          </div>

                          <div className="flex gap-1.5 pt-2">
                            <Button
                              size="sm"
                              onClick={() => handleEditActivity(activity)}
                              className="bg-green-500 hover:bg-green-600 text-white flex-1 h-8 text-xs"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Modifier
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleOpenDetails(activity)}
                              className="bg-blue-400 hover:bg-blue-500 text-white flex-1 h-8 text-xs"
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              Détails
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleOpenCharges}
                              className="bg-orange-500 hover:bg-orange-600 text-white h-8 text-xs px-2"
                            >
                              💰
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleDeleteActivity(activity.id)}
                              className="bg-red-500 hover:bg-red-600 text-white h-8 text-xs px-2"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer cette activité ? Cette action ne peut pas être annulée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-500 hover:bg-red-600">
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bottom Navigation */}
      <BottomNav 
        onHome={onNavigateBack}
      />
    </div>
  );
}
