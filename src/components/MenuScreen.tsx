import { Settings, TreePine, Wheat, Beef, Package, FileText, GraduationCap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MenuScreenProps {
  onNavigate?: (screen: string) => void;
}

interface MenuItemProps {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  onClick: () => void;
}

function MenuItem({ title, icon, bgColor, onClick }: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} text-white rounded-lg p-6 flex flex-col items-center justify-center gap-3 hover:opacity-90 transition-all hover:scale-105 shadow-lg min-h-[140px] md:min-h-[160px]`}
    >
      <div className="text-white">{icon}</div>
      <span className="text-center text-sm md:text-base">{title}</span>
    </button>
  );
}

export function MenuScreen({ onNavigate }: MenuScreenProps) {
  const menuItems = [
    {
      title: "PARAMÈTRES",
      icon: <Settings className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-orange-500",
      onClick: () => console.log("Paramètres"),
    },
    {
      title: "EXPLOITATIONS",
      icon: <TreePine className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-cyan-400",
      onClick: () => console.log("Exploitations"),
    },
    {
      title: "PROD. VÉGÉTALE",
      icon: <Wheat className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-green-500",
      onClick: () => onNavigate?.("production-vegetale"),
    },
    {
      title: "PROD. ANIMALE",
      icon: <Beef className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-pink-500",
      onClick: () => console.log("Production Animale"),
    },
    {
      title: "APPRO & STOCK",
      icon: <Package className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-purple-600",
      onClick: () => console.log("Appro & Stock"),
    },
    {
      title: "ÉDITIONS",
      icon: <FileText className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-teal-500",
      onClick: () => console.log("Éditions"),
      },
    {
      title: "PÉDAGOGIE",
      icon: <GraduationCap className="w-8 h-8 md:w-10 md:h-10" />,
      bgColor: "bg-blue-300",
      onClick: () => console.log("Pédagogie"),
    },
  ];

  return (
    <div className="min-h-screen relative pb-20 md:pb-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZpZWxkJTIwcm93cyUyMHN1bnNldHxlbnwxfHx8fDE3NjA2MTk1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Agricultural field"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Menu Grid */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {menuItems.map((item, index) => (
              <MenuItem
                key={index}
                title={item.title}
                icon={item.icon}
                bgColor={item.bgColor}
                onClick={item.onClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
