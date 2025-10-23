import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface AddTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (task: any) => void;
  editingTask?: any;
}

export function AddTaskDialog({
  open,
  onOpenChange,
  onSave,
  editingTask,
}: AddTaskDialogProps) {
  const [category, setCategory] = useState(editingTask?.category || "");
  const [location, setLocation] = useState(editingTask?.location || "");
  const [culture, setCulture] = useState(editingTask?.culture || "");
  const [period, setPeriod] = useState(editingTask?.period || "");

  const handleSave = () => {
    onSave({
      id: editingTask?.id || Date.now().toString(),
      category,
      location,
      culture,
      period,
    });
    setCategory("");
    setLocation("");
    setCulture("");
    setPeriod("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] rounded-lg">
        <DialogHeader>
          <DialogTitle>
            {editingTask ? "Modifier la tâche" : "Nouvelle tâche"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="category">Catégorie</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Sélectionner..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ferme Dotti">Ferme Dotti</SelectItem>
                <SelectItem value="Ferme Marichal">Ferme Marichal</SelectItem>
                <SelectItem value="Ferme Muselain">Ferme Muselain</SelectItem>
                <SelectItem value="Ferme Mawado">Ferme Mawado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="location">Localisation</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ex: Agrumes, Riziculture..."
            />
          </div>
          <div>
            <Label htmlFor="culture">Culture</Label>
            <Input
              id="culture"
              value={culture}
              onChange={(e) => setCulture(e.target.value)}
              placeholder="Ex: Ferme Reconversion Mécanisunage"
            />
          </div>
          <div>
            <Label htmlFor="period">Période</Label>
            <Input
              id="period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="Ex: 2024-2025"
            />
          </div>
          <Button onClick={handleSave} className="w-full bg-cyan-400 hover:bg-cyan-500">
            Ajouter
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
