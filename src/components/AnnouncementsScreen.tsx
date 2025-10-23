import { useState } from "react";
import { Mail, Phone, FileText, User } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Announcement {
  id: string;
  title: string;
  date: string;
  category: string;
  author: string;
  email: string;
  phone: string;
  attachment?: string;
}

export function AnnouncementsScreen() {
  const [selectedType, setSelectedType] = useState("all");

  const announcements: Announcement[] = [
    {
      id: "1",
      title: "arboriculture",
      date: "30/11/2022",
      category: "taille",
      author: "sameh",
      email: "xxzjjdl@outlart.art",
      phone: "222222222",
    },
    {
      id: "2",
      title: "Besoins pièce tracteur",
      date: "22/11/2022",
      category: "null",
      author: "karoui Farouk",
      email: "farouk.karoui@gmail.com",
      phone: "28950930",
    },
    {
      id: "3",
      title: "visite d'un groupe d'éleveur",
      date: "27/05/2022",
      category: "apiculture",
      author: "amel gaywachi",
      email: "test@gmail.com",
      phone: "73480040",
    },
    {
      id: "4",
      title: "gestion",
      date: "27/05/2022",
      category: "plan d'affaires",
      author: "Helmi ABID",
      email: "helmi.1415@gmail.com",
      phone: "98472646",
      attachment: "20220570317_guide-de-redaction-plan-affaires-agricole.pdf",
    },
    {
      id: "5",
      title: "arbo",
      date: "27/05/2022",
      category: "pommier",
      author: "ali ali",
      email: "ali@outlook.com",
      phone: "0031457815",
    },
  ];

  const filteredAnnouncements =
    selectedType === "all"
      ? announcements
      : announcements.filter((a) => a.category === selectedType);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-gray-800 mb-6">ANNONCES</h1>

        {/* Filter */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Type</label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="bg-white max-w-md">
              <SelectValue placeholder="Sélectionnez..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="taille">Taille</SelectItem>
              <SelectItem value="apiculture">Apiculture</SelectItem>
              <SelectItem value="pommier">Pommier</SelectItem>
              <SelectItem value="plan d'affaires">Plan d'affaires</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {filteredAnnouncements.map((announcement) => (
            <div
              key={announcement.id}
              className="bg-white rounded-lg shadow p-4 md:p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-gray-800 mb-2">{announcement.title}</h3>
              <p className="text-green-600 mb-3">{announcement.date}</p>
              <p className="text-gray-600 mb-4">{announcement.category}</p>

              <div className="space-y-2 text-gray-700">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <span>{announcement.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <a
                    href={`mailto:${announcement.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {announcement.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <a href={`tel:${announcement.phone}`} className="hover:underline">
                    {announcement.phone}
                  </a>
                </div>
                {announcement.attachment && (
                  <div className="flex items-center gap-2 mt-3">
                    <FileText className="w-4 h-4 text-orange-500" />
                    <a
                      href="#"
                      className="text-blue-600 hover:underline text-sm break-all"
                    >
                      {announcement.attachment}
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
          1 - 5 de {announcements.length} éléments
        </p>
      </div>
    </div>
  );
}
