import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { X } from "lucide-react";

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

interface ActivityDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  activity: Activity | null;
}

export function ActivityDetailsDialog({ open, onClose, activity }: ActivityDetailsDialogProps) {
  if (!activity) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-gray-700">Détails Activité</DialogTitle>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <DialogDescription className="sr-only">
            Détails complets de l'activité sélectionnée
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Campagne */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Campagne</Label>
            <div className="md:col-span-2">
              <Select value={activity.campagne} disabled>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.campagne}>{activity.campagne}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Exploitation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Exploitation</Label>
            <div className="md:col-span-2">
              <Select value={activity.exploitation} disabled>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.exploitation}>{activity.exploitation}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Parcelle */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Parcelle</Label>
            <div className="md:col-span-2">
              <Select value={activity.parcelle} disabled>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.parcelle}>{activity.parcelle}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Culture */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Culture</Label>
            <div className="md:col-span-2">
              <Select value={activity.culture} disabled>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.culture}>{activity.culture}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Action */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Action</Label>
            <div className="md:col-span-2">
              <Select value={activity.action} disabled>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.action}>{activity.action}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Type</Label>
            <div className="md:col-span-2">
              <Select value={activity.type} disabled>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={activity.type}>{activity.type}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date Début */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Date Début</Label>
            <div className="md:col-span-2">
              <Input type="date" value={activity.dateDebut} disabled className="bg-gray-50" />
            </div>
          </div>

          {/* Durée / heures */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Durée / heures</Label>
            <div className="md:col-span-2">
              <Input type="number" step="0.01" value={activity.duree} disabled className="bg-gray-50" />
            </div>
          </div>

          {/* Condition Météo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Condition Météo</Label>
            <div className="md:col-span-2">
              <Input value={activity.conditionMeteo || ""} disabled className="bg-gray-50" />
            </div>
          </div>

          {/* Température */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Température</Label>
            <div className="md:col-span-2">
              <Input type="number" step="0.1" value={activity.temperature || ""} disabled className="bg-gray-50" />
            </div>
          </div>

          {/* Vitesse Vent */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Label className="text-right md:text-right text-left">Vitesse Vent</Label>
            <div className="md:col-span-2">
              <Input type="number" step="0.1" value={activity.vitesseVent || ""} disabled className="bg-gray-50" />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
