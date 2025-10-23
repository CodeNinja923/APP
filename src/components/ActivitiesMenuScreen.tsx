import { 
  Tractor, 
  TreePine, 
  Sprout, 
  Droplets, 
  Leaf, 
  Activity, 
  Scissors, 
  Wheat, 
  Recycle,
  LogOut,
  Settings,
  Building2
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ActivitiesMenuScreenProps {
  onNavigate: (activityId: string) => void;
  onLogout: () => void;
}

export function ActivitiesMenuScreen({ onNavigate, onLogout }: ActivitiesMenuScreenProps) {
  const activities = [
    {
      id: "parametres",
      label: "PARAMÈTRES",
      icon: Settings,
      color: "bg-orange-500",
      enabled: false,
    },
    {
      id: "exploitations",
      label: "EXPLOITATIONS",
      icon: Building2,
      color: "bg-cyan-400",
      enabled: false,
    },
    {
      id: "travail-du-sol",
      label: "PROD. VÉGÉTALE",
      icon: Sprout,
      color: "bg-green-500",
      enabled: true,
      submenu: true,
    },
    {
      id: "prod-animale",
      label: "PROD. ANIMALE",
      icon: Activity,
      color: "bg-pink-500",
      enabled: false,
    },
    {
      id: "appro-stock",
      label: "APPRO & STOCK",
      icon: Recycle,
      color: "bg-purple-600",
      enabled: false,
    },
    {
      id: "editions",
      label: "EDITIONS",
      icon: Wheat,
      color: "bg-cyan-500",
      enabled: false,
    },
    {
      id: "pedagogie",
      label: "PÉDAGOGIE",
      icon: TreePine,
      color: "bg-blue-400",
      enabled: false,
    },
  ];

  const vegetalActivities = [
    {
      id: "travail-du-sol",
      label: "Travail du sol",
      icon: Tractor,
      color: "bg-orange-500",
    },
    {
      id: "plantation",
      label: "Plantation",
      icon: TreePine,
      color: "bg-cyan-400",
    },
    {
      id: "semis",
      label: "Semis",
      icon: Sprout,
      color: "bg-green-500",
    },
    {
      id: "irrigation",
      label: "Irrigation",
      icon: Droplets,
      color: "bg-pink-500",
    },
    {
      id: "fertilisation",
      label: "Fertilisation",
      icon: Leaf,
      color: "bg-purple-600",
    },
    {
      id: "traitement",
      label: "Traitement",
      icon: Activity,
      color: "bg-cyan-500",
    },
    {
      id: "entretien",
      label: "Entretien",
      icon: Scissors,
      color: "bg-blue-400",
    },
    {
      id: "taille",
      label: "Taille",
      icon: Scissors,
      color: "bg-orange-500",
    },
    {
      id: "recolte",
      label: "Récolte",
      icon: Wheat,
      color: "bg-green-500",
    },
    {
      id: "transformation",
      label: "Transformation",
      icon: Recycle,
      color: "bg-cyan-400",
    },
    {
      id: "compostage",
      label: "Compostage",
      icon: Recycle,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxncmVlbiUyMG5hdHVyZSUyMGJsdXJ8ZW58MXx8fHwxNzYwNjE5NTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-cyan-400 text-white px-3 py-3 shadow-md flex-shrink-0">
        <div className="flex items-center justify-between">
          <h1 className="text-lg">ACTIVITÉS</h1>
          <div className="flex items-center gap-2">
            <span className="text-xs">OTD</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1 px-2 py-1 bg-cyan-500 rounded active:bg-cyan-600 transition-colors"
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-xs">Déconnecter</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Grid - Centered */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Title Section */}
          <div className="text-center mb-6">
            <h2 className="text-white text-2xl drop-shadow-lg mb-2">Production Végétale</h2>
            <p className="text-white/90 text-sm drop-shadow">Sélectionnez une activité</p>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {vegetalActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <button
                  key={activity.id}
                  onClick={() => onNavigate(activity.id)}
                  className={`${activity.color} text-white rounded-xl p-3 shadow-lg active:scale-95 transition-transform flex flex-col items-center justify-center gap-2 aspect-square`}
                >
                  <Icon className="w-7 h-7" />
                  <span className="text-xs text-center leading-tight">{activity.label}</span>
                </button>
              );
            })}
          </div>

          {/* Info Footer */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md text-center">
            <p className="text-xs text-gray-600">
              PLATEFORME OPTIMISATION ET GESTION<br />
              DES ENTREPRISES AGRICOLES (AVFA)
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
