import { Download } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Document {
  id: string;
  title: string;
  author: string;
  filename: string;
}

export function DocumentsScreen() {
  const documents: Document[] = [
    {
      id: "1",
      title: "Fiche Technique Olivier",
      author: "CFPA Chott mariem",
      filename: "fiche-technique-olivier.pdf",
    },
    {
      id: "2",
      title: "Fiche Technique Piment",
      author: "Farouk Karoui",
      filename: "fiche-technique-piment.pdf",
    },
    {
      id: "3",
      title: "Fiche Technique Tomate",
      author: "centro Kef",
      filename: "fiche-technique-tomate.pdf",
    },
    {
      id: "4",
      title: "Fiche Technique Pastèque",
      author: "CM",
      filename: "fiche-technique-pasteque.pdf",
    },
    {
      id: "5",
      title: "Fiche Technique Melon",
      author: "CFPA Chott mariem",
      filename: "fiche-technique-melon.pdf",
    },
    {
      id: "6",
      title: "Fiche Technique Orge",
      author: "Farouk Karoui",
      filename: "fiche-technique-orge.pdf",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4">
      {/* Hero Section */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kJTIwaG9sZGluZyUyMHdoZWF0JTIwZ3JhaW58ZW58MXx8fHwxNzYwNjE5MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Hand holding wheat"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        <div className="absolute inset-0 flex items-center px-6 md:px-12">
          <h1 className="text-white text-3xl md:text-5xl">DOCUMENTS</h1>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-gray-800 mb-2">{doc.title}</h3>
              <p className="text-green-600 mb-4 italic">Publié par: {doc.author}</p>
              
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
