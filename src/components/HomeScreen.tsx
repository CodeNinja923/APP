import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HomeScreen() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4">
      {/* Hero Section */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1723915373131-2ee206896ceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGZpZWxkJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2MDYxODM3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Agriculture landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="absolute top-8 left-4 right-4 md:left-8 md:right-8">
          <h1 className="text-white text-2xl md:text-4xl">
            PLATEFORME OPTIMISATION ET GESTION DES ENTREPRISES AGRICOLES
          </h1>
        </div>
      </div>

      {/* Welcome Card */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h2 className="text-green-600 text-2xl md:text-3xl mb-2">Bienvenue</h2>
          <p className="text-gray-600 italic">
            AGENCE DE LA VULGARISATION ET DE LA FORMATION AGRICOLES
          </p>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="text-green-700 mb-2">Notre Mission</h3>
              <p className="text-gray-600">
                Optimiser et moderniser la gestion des entreprises agricoles à travers 
                des solutions innovantes et un accompagnement personnalisé.
              </p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <h3 className="text-orange-700 mb-2">Services</h3>
              <p className="text-gray-600">
                Formation, vulgarisation, conseil technique et gestion des activités 
                agricoles pour améliorer la productivité.
              </p>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
}
