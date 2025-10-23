import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { ActivitiesMenuScreen } from "./components/ActivitiesMenuScreen";
import { ProductionVegetaleScreen } from "./components/ProductionVegetaleScreen";
import { ActivityFormScreen } from "./components/ActivityFormScreen";
import { ActivityDetailsScreen } from "./components/ActivityDetailsScreen";
import { ChargesFormScreen } from "./components/ChargesFormScreen";
import { IntervenantsFormScreen } from "./components/IntervenantsFormScreen";

type Screen = 
  | "login" 
  | "activities-menu" 
  | "activity-detail"
  | "activity-form"
  | "activity-details-view"
  | "charges-form"
  | "intervenants-form";

interface ActivityData {
  id: string;
  campagne: string;
  exploitation: string;
  parcelle: string;
  culture: string;
  action: string;
  type: string;
  dateDebut: string;
  duree: number;
  conditionMeteo?: string;
  temperature?: number;
  vitesseVent?: number;
}

interface ChargeMecanisation {
  id: string;
  equipement: string;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
  cout: number;
}

interface ChargeMainOeuvreNonPermanente {
  id: string;
  type: string;
  nbPersonnes: number;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
}

interface ChargeMainOeuvrePermanente {
  id: string;
  salarie: string;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
  cout: number;
}

interface ChargeAutres {
  id: string;
  libelle: string;
  cout: number;
  commentaire: string;
}

interface ChargeIntrant {
  id: string;
  produit: string;
  quantite: number;
  unite: string;
  cout: number;
  commentaire: string;
}

interface Intervenant {
  id: string;
  nom: string;
  prenom: string;
  commentaire: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [selectedActivityType, setSelectedActivityType] = useState<string>("travail-du-sol");
  const [activityFormMode, setActivityFormMode] = useState<"add" | "edit">("add");
  const [selectedActivityData, setSelectedActivityData] = useState<ActivityData | undefined>();
  const [screenHistory, setScreenHistory] = useState<Screen[]>([]);
  
  // Global activities state (shared across all activity types)
  const [activities, setActivities] = useState<ActivityData[]>([
    {
      id: "1",
      campagne: "2024-2025",
      exploitation: "Ferme Chott",
      parcelle: "CL08",
      culture: "Agrumes",
      action: "1ère Recroisement",
      type: "Superficiel",
      dateDebut: "2025-05-13",
      duree: 6,
    },
    {
      id: "2",
      campagne: "2024-2025",
      exploitation: "Ferme Muscian",
      parcelle: "Nord01",
      culture: "Fèverole",
      action: "Déchaumage",
      type: "Profond",
      dateDebut: "2024-11-03",
      duree: 0,
    },
    {
      id: "3",
      campagne: "2024-2025",
      exploitation: "Ferme Muscian",
      parcelle: "Nord01",
      culture: "Fèverole",
      action: "Déchaumage",
      type: "Moyen",
      dateDebut: "2024-11-04",
      duree: 0,
    },
    {
      id: "4",
      campagne: "2024-2025",
      exploitation: "Ferme Muscian",
      parcelle: "CL09",
      culture: "Fèverole",
      action: "Déchaumage",
      type: "Superficiel",
      dateDebut: "2024-11-05",
      duree: 0,
    },
    {
      id: "5",
      campagne: "2024-2025",
      exploitation: "Ferme Muscian",
      parcelle: "CL10",
      culture: "Fèverole",
      action: "Déchaumage",
      type: "Profond",
      dateDebut: "2024-11-07",
      duree: 0,
    },
  ]);

  // Global charges state (preserved during navigation)
  const [chargesMecanisation, setChargesMecanisation] = useState<ChargeMecanisation[]>([]);
  const [chargesMainOeuvreNonPerm, setChargesMainOeuvreNonPerm] = useState<ChargeMainOeuvreNonPermanente[]>([]);
  const [chargesMainOeuvrePerm, setChargesMainOeuvrePerm] = useState<ChargeMainOeuvrePermanente[]>([]);
  const [chargesAutres, setChargesAutres] = useState<ChargeAutres[]>([]);
  const [chargesIntrants, setChargesIntrants] = useState<ChargeIntrant[]>([]);
  
  // Global intervenants state (preserved during navigation)
  const [intervenants, setIntervenants] = useState<Intervenant[]>([]);

  const handleLogin = () => {
    setCurrentScreen("activities-menu");
    setScreenHistory([]);
  };

  const handleLogout = () => {
    setCurrentScreen("login");
    setScreenHistory([]);
  };

  const handleNavigateToActivity = (activityId: string) => {
    setSelectedActivityType(activityId);
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen("activity-detail");
  };

  const handleNavigateBack = () => {
    if (screenHistory.length > 0) {
      const previousScreen = screenHistory[screenHistory.length - 1];
      setScreenHistory(screenHistory.slice(0, -1));
      setCurrentScreen(previousScreen);
    } else {
      setCurrentScreen("activities-menu");
    }
  };

  const handleOpenActivityForm = (mode: "add" | "edit", activity?: ActivityData) => {
    setActivityFormMode(mode);
    setSelectedActivityData(activity);
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen("activity-form");
  };

  const handleSaveActivity = (activityData: Omit<ActivityData, "id"> | ActivityData) => {
    if (activityFormMode === "edit" && "id" in activityData) {
      setActivities(activities.map((a) => (a.id === activityData.id ? activityData : a)));
    } else {
      const newActivity = {
        ...activityData,
        id: Date.now().toString(),
      } as ActivityData;
      setActivities([...activities, newActivity]);
    }
    handleNavigateBack();
  };

  const handleDeleteActivity = (id: string) => {
    setActivities(activities.filter((a) => a.id !== id));
  };

  const handleOpenActivityDetails = (activity: ActivityData) => {
    setSelectedActivityData(activity);
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen("activity-details-view");
  };

  const handleOpenChargesForm = () => {
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen("charges-form");
  };

  const handleOpenIntervenantsForm = () => {
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen("intervenants-form");
  };

  if (currentScreen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (currentScreen === "activities-menu") {
    return (
      <ActivitiesMenuScreen
        onNavigate={handleNavigateToActivity}
        onLogout={handleLogout}
      />
    );
  }

  if (currentScreen === "activity-detail") {
    return (
      <ProductionVegetaleScreen
        activityId={selectedActivityType}
        activities={activities}
        onNavigateBack={handleNavigateBack}
        onLogout={handleLogout}
        onOpenActivityForm={handleOpenActivityForm}
        onOpenActivityDetails={handleOpenActivityDetails}
        onOpenChargesForm={handleOpenChargesForm}
        onDeleteActivity={handleDeleteActivity}
      />
    );
  }

  if (currentScreen === "activity-form") {
    return (
      <ActivityFormScreen
        onNavigateBack={handleNavigateBack}
        onSave={handleSaveActivity}
        activity={selectedActivityData}
        mode={activityFormMode}
      />
    );
  }

  if (currentScreen === "activity-details-view") {
    return (
      <ActivityDetailsScreen
        onNavigateBack={handleNavigateBack}
        activity={selectedActivityData || null}
      />
    );
  }

  if (currentScreen === "charges-form") {
    return (
      <ChargesFormScreen
        onNavigateBack={handleNavigateBack}
        onNavigateToIntervenants={handleOpenIntervenantsForm}
        activityId={selectedActivityType}
        chargesMecanisation={chargesMecanisation}
        setChargesMecanisation={setChargesMecanisation}
        chargesMainOeuvreNonPerm={chargesMainOeuvreNonPerm}
        setChargesMainOeuvreNonPerm={setChargesMainOeuvreNonPerm}
        chargesMainOeuvrePerm={chargesMainOeuvrePerm}
        setChargesMainOeuvrePerm={setChargesMainOeuvrePerm}
        chargesAutres={chargesAutres}
        setChargesAutres={setChargesAutres}
        chargesIntrants={chargesIntrants}
        setChargesIntrants={setChargesIntrants}
      />
    );
  }

  if (currentScreen === "intervenants-form") {
    return (
      <IntervenantsFormScreen
        onNavigateBack={handleNavigateBack}
        intervenants={intervenants}
        setIntervenants={setIntervenants}
      />
    );
  }

  return null;
}

export default App;