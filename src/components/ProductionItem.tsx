import { Pencil, Eye, Trash2 } from "lucide-react";
import { Button } from "./ui/button";

interface ProductionItemProps {
  id: string;
  category: string;
  location: string;
  culture: string;
  period: string;
  onEdit: (id: string) => void;
  onView: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProductionItem({
  id,
  category,
  location,
  culture,
  period,
  onEdit,
  onView,
  onDelete,
}: ProductionItemProps) {
  return (
    <div className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-gray-200">
      <div className="mb-3">
        <div className="text-gray-600 mb-1">{category}</div>
        <div className="text-gray-800">{location}</div>
        <div className="text-gray-600 mt-1">{culture}</div>
        {period && <div className="text-gray-500 mt-1">{period}</div>}
      </div>
      <div className="flex gap-2">
        <Button
          onClick={() => onEdit(id)}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white"
        >
          <Pencil className="w-4 h-4 mr-1" />
          Modifier
        </Button>
        <Button
          onClick={() => onView(id)}
          className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-white"
        >
          <Eye className="w-4 h-4 mr-1" />
          Consulter
        </Button>
        <Button
          onClick={() => onDelete(id)}
          className="flex-1 bg-orange-400 hover:bg-orange-500 text-white"
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Supprimer
        </Button>
      </div>
    </div>
  );
}
