import { LucideIcon } from "lucide-react";

interface PlaceholderScreenProps {
  title: string;
  icon: LucideIcon;
  description: string;
}

export function PlaceholderScreen({ title, icon: Icon, description }: PlaceholderScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-gray-800 mb-4">{title}</h1>
        <p className="text-gray-600 max-w-md mx-auto">{description}</p>
      </div>
    </div>
  );
}
