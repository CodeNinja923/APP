import { useState } from "react";
import { User, Mail, Link as LinkIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Link {
  id: string;
  title: string;
  date: string;
  description: string;
  author: string;
  email: string;
  url: string;
  type: string;
}

export function LinksScreen() {
  const [selectedType, setSelectedType] = useState("all");

  const links: Link[] = [
    {
      id: "1",
      title: "volaille",
      date: "22/11/2022",
      description: "physiologie volaille",
      author: "",
      email: "",
      url: "https://www.poulets-isa.com/fr/produits/les-poules/isa-brown-classic/",
      type: "physiologie",
    },
    {
      id: "2",
      title: "blilogie végétale",
      date: "27/05/2022",
      description: "bv",
      author: "rkjujsmmd",
      email: "https://www.poulesoiessciences.fr/sd/biologie-vegetale/",
      url: "",
      type: "biologie",
    },
    {
      id: "3",
      title: "aviculture",
      date: "27/05/2022",
      description: "guide prathique",
      author: "Farouk Karoui",
      email: "www.izsvi.it",
      url: "",
      type: "guide",
    },
    {
      id: "4",
      title: "culture maraichères",
      date: "27/05/2022",
      description: "tomate greffée",
      author: "CM",
      email: "mnjeh.befarfari@gmail.com",
      url: "",
      type: "culture",
    },
    {
      id: "5",
      title: "fertilisation",
      date: "27/05/2022",
      description: "progr",
      author: "CFPA Chott mariem",
      email: "nasrkapp@yahoo.fr",
      url: "",
      type: "fertilisation",
    },
  ];

  const filteredLinks =
    selectedType === "all"
      ? links
      : links.filter((link) => link.type === selectedType);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-gray-800 mb-6">LIENS UTILES</h1>

        {/* Filter */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Type</label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="bg-white max-w-md">
              <SelectValue placeholder="Sélectionnez..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="physiologie">Physiologie</SelectItem>
              <SelectItem value="biologie">Biologie</SelectItem>
              <SelectItem value="guide">Guide</SelectItem>
              <SelectItem value="culture">Culture</SelectItem>
              <SelectItem value="fertilisation">Fertilisation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Links List */}
        <div className="space-y-4">
          {filteredLinks.map((link) => (
            <div
              key={link.id}
              className="bg-white rounded-lg shadow p-4 md:p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-gray-800 mb-2">{link.title}</h3>
              <p className="text-green-600 mb-2">{link.date}</p>
              <p className="text-gray-600 mb-4">{link.description}</p>

              <div className="space-y-2 text-gray-700">
                {link.author && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span>{link.author}</span>
                  </div>
                )}
                {link.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-blue-600">{link.email}</span>
                  </div>
                )}
                {link.url && (
                  <div className="flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-gray-500" />
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline break-all"
                    >
                      {link.url}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            ««
          </button>
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            «
          </button>
          <button className="px-3 py-2 bg-blue-500 text-white rounded">1</button>
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            2
          </button>
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            3
          </button>
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            »
          </button>
          <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded">
            »»
          </button>
        </div>
        <p className="text-center text-gray-500 mt-4">
          1 - 5 de 12 éléments
        </p>
      </div>
    </div>
  );
}
