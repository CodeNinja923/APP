import { useState } from "react";
import { User, Mail, Phone } from "lucide-react";

interface Activity {
  id: string;
  campaign: string;
  exploitation: string;
  culture: string;
  action: string;
  date: string;
  description: string;
  author: string;
  email: string;
  phone: string;
}

export function ActivitiesScreen() {
  const activities: Activity[] = [
    {
      id: "1",
      campaign: "2024-2025",
      exploitation: "sidi mbarek",
      culture: "Blé dur",
      action: "moisson",
      date: "14/06/2025",
      description: "moisson",
      author: "xediovg",
      email: "null",
      phone: "null",
    },
    {
      id: "2",
      campaign: "2024-2025",
      exploitation: "Ferme Chott",
      culture: "Agrumes",
      action: "Traitement",
      date: "20/09/2025",
      description: "traitement bjdilmaskd",
      author: "habib",
      email: "elmedbub@yahoo.com",
      phone: "null",
    },
    {
      id: "3",
      campaign: "2022-2023",
      exploitation: "Exploitation manouba",
      culture: "laitue",
      action: "Fertilisation",
      date: "09/12/2022",
      description: "fertilisation",
      author: "sassi",
      email: "sdddfiffgvhh",
      phone: "555215265",
    },
    {
      id: "4",
      campaign: "2022-2023",
      exploitation: "Exploitation manouba",
      culture: "laitue",
      action: "Fertilisation",
      date: "09/12/2022",
      description: "fertilisation",
      author: "sassi",
      email: "null",
      phone: "11111111",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-4">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-gray-800 mb-6">
          ACTIVITÉS PLANIFIÉES
        </h1>

        {/* Activities List */}
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-lg shadow p-4 md:p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-gray-800 mb-3">
                Campagne: {activity.campaign} | Exploitation:{" "}
                {activity.exploitation} Culture:{" "}
                {activity.culture} | Action: {activity.action}
              </h3>
              <p className="text-green-600 mb-2">
                {activity.date}
              </p>
              <p className="text-gray-600 mb-4">
                {activity.description}
              </p>

              <div className="space-y-2 text-gray-700">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <span>{activity.author}</span>
                </div>
                {activity.email !== "null" && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <a
                      href={`mailto:${activity.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {activity.email}
                    </a>
                  </div>
                )}
                {activity.phone !== "null" && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <a
                      href={`tel:${activity.phone}`}
                      className="hover:underline"
                    >
                      {activity.phone}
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
          <button className="px-3 py-2 bg-blue-500 text-white rounded">
            1
          </button>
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
          1 - 5 de 16 éléments
        </p>
      </div>
    </div>
  );
}