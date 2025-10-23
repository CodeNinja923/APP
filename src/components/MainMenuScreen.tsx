import { Settings, Building2, Sprout, Beef, Package, FileText, GraduationCap, LogOut } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MainMenuScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function MainMenuScreen({ onNavigate, onLogout }: MainMenuScreenProps) {
  const menuItems = [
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
      id: "prod-vegetale",
      label: "PROD. VÉGÉTALE",
      icon: Sprout,
      color: "bg-green-500",
      enabled: true,
    },
    {
      id: "prod-animale",
      label: "PROD. ANIMALE",
      icon: Beef,
      color: "bg-pink-500",
      enabled: false,
    },
    {
      id: "appro-stock",
      label: "APPRO & STOCK",
      icon: Package,
      color: "bg-purple-600",
      enabled: false,
    },
    {
      id: "editions",
      label: "EDITIONS",
      icon: FileText,
      color: "bg-cyan-500",
      enabled: false,
    },
    {
      id: "pedagogie",
      label: "PÉDAGOGIE",
      icon: GraduationCap,
      color: "bg-blue-400",
      enabled: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxncmVlbiUyMG5hdHVyZSUyMGJsdXJ8ZW58MXx8fHwxNzYwNjE5NTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-cyan-400 text-white px-4 py-4 shadow-md">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-xl md:text-2xl">MENU PRINCIPAL</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm hidden sm:inline">Bienvenue, OTD</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-2 hover:bg-cyan-500 rounded transition-colors"
              title="Déconnexion"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Grid */}
      <main className="relative z-10 p-4 md:p-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => item.enabled && onNavigate(item.id)}
                disabled={!item.enabled}
                className={`${item.color} text-white rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex flex-col items-center justify-center gap-4 aspect-square`}
              >
                <Icon className="w-12 h-12 md:w-16 md:h-16" />
                <span className="text-sm md:text-base text-center">{item.label}</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
