import { Home, Megaphone, Activity, Link, FileText, Menu, LogOut } from "lucide-react";

interface MobileNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function MobileNav({ currentScreen, onNavigate, onLogout }: MobileNavProps) {
  const navItems = [
    { id: "home", label: "ACCUEIL", icon: Home },
    { id: "announcements", label: "ANNONCES", icon: Megaphone },
    { id: "activities", label: "ACTIVITÉS", icon: Activity },
    { id: "links", label: "LIENS", icon: Link },
    { id: "documents", label: "DOCS", icon: FileText },
    { id: "menu", label: "MENU", icon: Menu },
  ];

  return (
    <div className="bg-green-600 shadow-lg">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center justify-center gap-1 px-4 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center px-4 py-2 rounded transition-colors ${
                currentScreen === item.id
                  ? "bg-green-700 text-white"
                  : "text-white hover:bg-green-700"
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={onLogout}
          className="flex flex-col items-center justify-center px-4 py-2 rounded text-white hover:bg-green-700 transition-colors"
        >
          <LogOut className="w-5 h-5 mb-1" />
          <span className="text-xs">DÉCONNEXION</span>
        </button>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-green-600 border-t border-green-700 z-50">
        <div className="grid grid-cols-6 gap-1 px-1 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center px-1 py-2 rounded transition-colors ${
                  currentScreen === item.id
                    ? "bg-green-700 text-white"
                    : "text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
