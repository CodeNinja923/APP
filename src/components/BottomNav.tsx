import { Home } from "lucide-react";

interface BottomNavProps {
  onHome: () => void;
}

export function BottomNav({ onHome }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-md mx-auto">
        <button
          onClick={onHome}
          className="w-full flex flex-col items-center justify-center py-3 px-4 text-green-600 hover:bg-green-50 active:bg-green-100 transition-colors"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs mt-1">ACCUEIL</span>
        </button>
      </div>
    </div>
  );
}
