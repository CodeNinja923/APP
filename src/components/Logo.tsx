export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="text-green-600 text-4xl">A</div>
        <div className="absolute top-0 right-0 text-orange-500 text-2xl transform translate-x-2">V</div>
      </div>
      <div>
        <div className="text-green-600 text-xl">VFA</div>
        <div className="text-gray-600 text-xs">Agence Agricole</div>
      </div>
    </div>
  );
}
