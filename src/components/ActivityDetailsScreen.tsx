import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft } from "lucide-react";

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
  conditionMeteo?: string;
  temperature?: number;
  vitesseVent?: number;
}

interface ActivityDetailsScreenProps {
  onNavigateBack: () => void;
  activity: Activity | null;
}

export function ActivityDetailsScreen({ onNavigateBack, activity }: ActivityDetailsScreenProps) {
  if (!activity) return null;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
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
          <h1 className="text-lg flex-1">Détails Activité</h1>
        </div>
      </header>

      {/* Content */}
      <main className="p-3">
        <div className="bg-white rounded-lg shadow p-4 space-y-4">
          {/* Campagne */}
          <div>
            <Label className="text-gray-700">Campagne</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.campagne}
            </div>
          </div>

          {/* Exploitation */}
          <div>
            <Label className="text-gray-700">Exploitation</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.exploitation}
            </div>
          </div>

          {/* Parcelle */}
          <div>
            <Label className="text-gray-700">Parcelle</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.parcelle}
            </div>
          </div>

          {/* Culture */}
          <div>
            <Label className="text-gray-700">Culture</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.culture}
            </div>
          </div>

          {/* Action */}
          <div>
            <Label className="text-gray-700">Action</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.action}
            </div>
          </div>

          {/* Type */}
          <div>
            <Label className="text-gray-700">Type</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.type}
            </div>
          </div>

          {/* Date Début */}
          <div>
            <Label className="text-gray-700">Date Début</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {formatDate(activity.dateDebut)}
            </div>
          </div>

          {/* Durée / heures */}
          <div>
            <Label className="text-gray-700">Durée / heures</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.duree} heures
            </div>
          </div>

          {/* Condition Météo */}
          <div>
            <Label className="text-gray-700">Condition Météo</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.conditionMeteo || "-"}
            </div>
          </div>

          {/* Température */}
          <div>
            <Label className="text-gray-700">Température</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.temperature ? `${activity.temperature}°C` : "-"}
            </div>
          </div>

          {/* Vitesse Vent */}
          <div>
            <Label className="text-gray-700">Vitesse Vent</Label>
            <div className="mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-gray-700">
              {activity.vitesseVent ? `${activity.vitesseVent} km/h` : "-"}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
