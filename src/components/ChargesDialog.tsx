import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { IntervenantsDialog } from "./IntervenantsDialog";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowUpDown,
  RefreshCw,
  Check,
  Users,
} from "lucide-react";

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

interface ChargesDialogProps {
  open: boolean;
  onClose: () => void;
  activityId?: string;
}

export function ChargesDialog({ open, onClose, activityId }: ChargesDialogProps) {
  // Check if this activity should have Intrants tab
  const hasIntrants = activityId && ["semis", "irrigation", "fertilisation", "traitement"].includes(activityId);
  
  const [activeTab, setActiveTab] = useState(hasIntrants ? "intrants" : "mecanisation");
  const [chargesMecanisation, setChargesMecanisation] = useState<ChargeMecanisation[]>([]);
  const [chargesMainOeuvreNonPerm, setChargesMainOeuvreNonPerm] = useState<ChargeMainOeuvreNonPermanente[]>([]);
  const [chargesMainOeuvrePerm, setChargesMainOeuvrePerm] = useState<ChargeMainOeuvrePermanente[]>([]);
  const [chargesAutres, setChargesAutres] = useState<ChargeAutres[]>([]);
  const [chargesIntrants, setChargesIntrants] = useState<ChargeIntrant[]>([]);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [intervenantsDialogOpen, setIntervenantsDialogOpen] = useState(false);

  // Form states for each tab
  const [formMecanisation, setFormMecanisation] = useState({
    equipement: "",
    nbUnites: 0,
    unite: "",
    prixUnitaire: 0,
  });

  const [formMainOeuvreNonPerm, setFormMainOeuvreNonPerm] = useState({
    type: "",
    nbPersonnes: 0,
    nbUnites: 0,
    unite: "",
    prixUnitaire: 0,
  });

  const [formMainOeuvrePerm, setFormMainOeuvrePerm] = useState({
    salarie: "",
    nbUnites: 0,
    unite: "",
    prixUnitaire: 0,
  });

  const [formAutres, setFormAutres] = useState({
    libelle: "",
    cout: 0,
    commentaire: "",
  });

  const [formIntrant, setFormIntrant] = useState({
    produit: "",
    quantite: 0,
    unite: "",
    cout: 0,
    commentaire: "",
  });

  const tabs = hasIntrants 
    ? [
        { id: "intrants", label: "Intrants" },
        { id: "mecanisation", label: "Mécanisation" },
        { id: "main-oeuvre-non-permanente", label: "Main-d'oeuvre non permanente" },
        { id: "main-oeuvre-permanente", label: "Main-d'oeuvre permanente" },
        { id: "autres", label: "Autres" },
      ]
    : [
        { id: "mecanisation", label: "Mécanisation" },
        { id: "main-oeuvre-non-permanente", label: "Main-d'oeuvre non permanente" },
        { id: "main-oeuvre-permanente", label: "Main-d'oeuvre permanente" },
        { id: "autres", label: "Autres" },
      ];

  const handleAddMecanisation = () => {
    const newCharge: ChargeMecanisation = {
      id: Date.now().toString(),
      equipement: formMecanisation.equipement,
      nbUnites: formMecanisation.nbUnites,
      unite: formMecanisation.unite,
      prixUnitaire: formMecanisation.prixUnitaire,
      cout: formMecanisation.nbUnites * formMecanisation.prixUnitaire,
    };
    setChargesMecanisation([...chargesMecanisation, newCharge]);
    setFormMecanisation({ equipement: "", nbUnites: 0, unite: "", prixUnitaire: 0 });
    setShowAddForm(false);
  };

  const handleAddMainOeuvreNonPerm = () => {
    const newCharge: ChargeMainOeuvreNonPermanente = {
      id: Date.now().toString(),
      type: formMainOeuvreNonPerm.type,
      nbPersonnes: formMainOeuvreNonPerm.nbPersonnes,
      nbUnites: formMainOeuvreNonPerm.nbUnites,
      unite: formMainOeuvreNonPerm.unite,
      prixUnitaire: formMainOeuvreNonPerm.prixUnitaire,
    };
    setChargesMainOeuvreNonPerm([...chargesMainOeuvreNonPerm, newCharge]);
    setFormMainOeuvreNonPerm({ type: "", nbPersonnes: 0, nbUnites: 0, unite: "", prixUnitaire: 0 });
    setShowAddForm(false);
  };

  const handleAddMainOeuvrePerm = () => {
    const newCharge: ChargeMainOeuvrePermanente = {
      id: Date.now().toString(),
      salarie: formMainOeuvrePerm.salarie,
      nbUnites: formMainOeuvrePerm.nbUnites,
      unite: formMainOeuvrePerm.unite,
      prixUnitaire: formMainOeuvrePerm.prixUnitaire,
      cout: formMainOeuvrePerm.nbUnites * formMainOeuvrePerm.prixUnitaire,
    };
    setChargesMainOeuvrePerm([...chargesMainOeuvrePerm, newCharge]);
    setFormMainOeuvrePerm({ salarie: "", nbUnites: 0, unite: "", prixUnitaire: 0 });
    setShowAddForm(false);
  };

  const handleAddAutres = () => {
    const newCharge: ChargeAutres = {
      id: Date.now().toString(),
      libelle: formAutres.libelle,
      cout: formAutres.cout,
      commentaire: formAutres.commentaire,
    };
    setChargesAutres([...chargesAutres, newCharge]);
    setFormAutres({ libelle: "", cout: 0, commentaire: "" });
    setShowAddForm(false);
  };

  const handleAddIntrant = () => {
    const newCharge: ChargeIntrant = {
      id: Date.now().toString(),
      produit: formIntrant.produit,
      quantite: formIntrant.quantite,
      unite: formIntrant.unite,
      cout: formIntrant.cout,
      commentaire: formIntrant.commentaire,
    };
    setChargesIntrants([...chargesIntrants, newCharge]);
    setFormIntrant({ produit: "", quantite: 0, unite: "", cout: 0, commentaire: "" });
    setShowAddForm(false);
  };

  const handleDeleteIntrant = (id: string) => {
    setChargesIntrants(chargesIntrants.filter((c) => c.id !== id));
  };

  const handleEditIntrant = (charge: ChargeIntrant) => {
    setFormIntrant({
      produit: charge.produit,
      quantite: charge.quantite,
      unite: charge.unite,
      cout: charge.cout,
      commentaire: charge.commentaire,
    });
    setShowAddForm(true);
    // Remove the old one to edit it
    setChargesIntrants(chargesIntrants.filter((c) => c.id !== charge.id));
  };

  const handleDeleteMainOeuvrePerm = (id: string) => {
    setChargesMainOeuvrePerm(chargesMainOeuvrePerm.filter((c) => c.id !== id));
  };

  const handleEditMainOeuvrePerm = (charge: ChargeMainOeuvrePermanente) => {
    setFormMainOeuvrePerm({
      salarie: charge.salarie,
      nbUnites: charge.nbUnites,
      unite: charge.unite,
      prixUnitaire: charge.prixUnitaire,
    });
    setShowAddForm(true);
    // Remove the old one to edit it
    setChargesMainOeuvrePerm(chargesMainOeuvrePerm.filter((c) => c.id !== charge.id));
  };

  const handleDeleteAutres = (id: string) => {
    setChargesAutres(chargesAutres.filter((c) => c.id !== id));
  };

  const handleEditAutres = (charge: ChargeAutres) => {
    setFormAutres({
      libelle: charge.libelle,
      cout: charge.cout,
      commentaire: charge.commentaire,
    });
    setShowAddForm(true);
    // Remove the old one to edit it
    setChargesAutres(chargesAutres.filter((c) => c.id !== charge.id));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-gray-700">Charges</DialogTitle>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <DialogDescription className="sr-only">
            Gestion des charges pour l'activité sélectionnée
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={(value) => { setActiveTab(value); setShowAddForm(false); }} className="flex-1 flex flex-col">
            <TabsList className="w-full bg-cyan-500 text-white rounded-none h-auto p-0 flex flex-wrap">
              {tabs.map((tab, index) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={`data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-white py-2 px-2 rounded-none text-[10px] md:text-sm whitespace-normal text-center border-b border-cyan-600 leading-tight ${
                    hasIntrants 
                      ? 'w-1/2 md:w-1/5 border-r md:border-r md:last:border-r-0' 
                      : 'w-1/2 md:w-1/4 border-r md:border-r md:last:border-r-0'
                  } ${index % 2 === 1 ? 'border-r-0 md:border-r' : ''}`}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Intrants Tab */}
            {hasIntrants && (
              <TabsContent value="intrants" className="flex-1 overflow-auto mt-0 p-3 md:p-6 bg-gray-50">
                <div className="mb-4">
                  <Button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                  >
                    Ajouter
                  </Button>
                </div>

                {showAddForm && (
                  <div className="bg-white p-3 rounded shadow mb-4">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-3">
                      <div>
                        <Label className="text-gray-700">Produit</Label>
                        <Select
                          value={formIntrant.produit}
                          onValueChange={(value) => setFormIntrant({ ...formIntrant, produit: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="semences fèverole">semences fèverole</SelectItem>
                            <SelectItem value="Engrais NPK">Engrais NPK</SelectItem>
                            <SelectItem value="Engrais DAP">Engrais DAP</SelectItem>
                            <SelectItem value="Herbicide">Herbicide</SelectItem>
                            <SelectItem value="Insecticide">Insecticide</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-gray-700">Quantité</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={formIntrant.quantite}
                          onChange={(e) => setFormIntrant({ ...formIntrant, quantite: parseFloat(e.target.value) || 0 })}
                          placeholder="0,00"
                        />
                      </div>
                      <div>
                        <Label className="text-gray-700">Unité</Label>
                        <Select
                          value={formIntrant.unite}
                          onValueChange={(value) => setFormIntrant({ ...formIntrant, unite: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Quintal">Quintal</SelectItem>
                            <SelectItem value="Kg">Kg</SelectItem>
                            <SelectItem value="Litre">Litre</SelectItem>
                            <SelectItem value="Tonne">Tonne</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-gray-700">Coût</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={formIntrant.cout}
                          onChange={(e) => setFormIntrant({ ...formIntrant, cout: parseFloat(e.target.value) || 0 })}
                          placeholder="0,00"
                        />
                      </div>
                      <div>
                        <Label className="text-gray-700">Commentaire</Label>
                        <Input
                          value={formIntrant.commentaire}
                          onChange={(e) => setFormIntrant({ ...formIntrant, commentaire: e.target.value })}
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2">
                        <X className="w-4 h-4" />
                        Annuler
                      </Button>
                      <Button onClick={handleAddIntrant} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Enregistrer
                      </Button>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded shadow overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="bg-gray-50 border-b">
                        <th className="px-2 md:px-4 py-2 md:py-3 text-left">
                          <div className="flex items-center gap-1 md:gap-2">
                            <span className="text-cyan-500 text-xs md:text-sm">Produit</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-500">Quantité</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-500">Unité</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-500">Coût</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-500">Commentaire</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                        <th className="px-4 py-3 text-center">
                          <span className="text-cyan-500">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {chargesIntrants.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center gap-2">
                              <span className="text-gray-400">No items to display</span>
                              <button className="text-gray-400 hover:text-gray-600">
                                <RefreshCw className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        chargesIntrants.map((charge) => (
                          <tr key={charge.id} className="border-b hover:bg-gray-50">
                            <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.produit}</td>
                            <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.quantite}</td>
                            <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.unite}</td>
                            <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.cout}</td>
                            <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.commentaire}</td>
                            <td className="px-2 md:px-4 py-2 md:py-3">
                              <div className="flex items-center justify-center gap-1">
                                <Button
                                  size="sm"
                                  onClick={() => handleEditIntrant(charge)}
                                  className="bg-green-500 hover:bg-green-600 text-white h-7 px-2 text-[10px] md:text-xs"
                                >
                                  Modifier
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => handleDeleteIntrant(charge.id)}
                                  className="bg-red-500 hover:bg-red-600 text-white h-7 px-2 text-[10px] md:text-xs"
                                >
                                  Supprimer
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>

                  <div className="flex items-center justify-between px-4 py-3 border-t">
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                        <ChevronsLeft className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-1 bg-cyan-500 text-white rounded">1</span>
                      <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                        <ChevronsRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-sm text-gray-500">
                      {chargesIntrants.length > 0 ? `1 - ${chargesIntrants.length} of ${chargesIntrants.length} items` : "Aucun élément"}
                    </div>
                  </div>
                </div>
              </TabsContent>
            )}

            {/* Mécanisation Tab */}
            <TabsContent value="mecanisation" className="flex-1 overflow-auto mt-0 p-3 md:p-6 bg-gray-50">
              <div className="mb-4">
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                >
                  Ajouter
                </Button>
              </div>

              {showAddForm && (
                <div className="bg-white p-4 rounded shadow mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Équipement</Label>
                      <Input
                        value={formMecanisation.equipement}
                        onChange={(e) => setFormMecanisation({ ...formMecanisation, equipement: e.target.value })}
                        placeholder="Nom équipement"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Nb. Unités</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMecanisation.nbUnites}
                        onChange={(e) => setFormMecanisation({ ...formMecanisation, nbUnites: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Unité</Label>
                      <Select
                        value={formMecanisation.unite}
                        onValueChange={(value) => setFormMecanisation({ ...formMecanisation, unite: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Heure">Heure</SelectItem>
                          <SelectItem value="Jour">Jour</SelectItem>
                          <SelectItem value="Unité">Unité</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-gray-700">Prix Unitaire</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMecanisation.prixUnitaire}
                        onChange={(e) => setFormMecanisation({ ...formMecanisation, prixUnitaire: parseFloat(e.target.value) || 0 })}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Coût</Label>
                      <Input
                        type="number"
                        value={(formMecanisation.nbUnites * formMecanisation.prixUnitaire).toFixed(2)}
                        disabled
                        className="bg-gray-100"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Annuler
                    </Button>
                    <Button onClick={handleAddMecanisation} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              )}

              <div className="bg-white rounded shadow">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Équipement</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Nb. Unités</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Unité</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Prix Unitaire</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Coût</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-center">
                        <span className="text-cyan-500">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {chargesMecanisation.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-gray-400">No items to display</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <RefreshCw className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      chargesMecanisation.map((charge) => (
                        <tr key={charge.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3">{charge.equipement}</td>
                          <td className="px-4 py-3">{charge.nbUnites}</td>
                          <td className="px-4 py-3">{charge.unite}</td>
                          <td className="px-4 py-3">{charge.prixUnitaire.toFixed(2)}</td>
                          <td className="px-4 py-3">{charge.cout.toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600 text-white h-8 px-3"
                              >
                                Modifier
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => setIntervenantsDialogOpen(true)}
                                className="bg-purple-600 hover:bg-purple-700 text-white h-8 px-3 flex items-center gap-1"
                              >
                                <Users className="w-4 h-4" />
                                Intervenants
                              </Button>
                              <Button
                                size="sm"
                                className="bg-red-500 hover:bg-red-600 text-white h-8 px-3"
                              >
                                Supprimer
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                <div className="flex items-center justify-between px-4 py-3 border-t">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 bg-cyan-500 text-white rounded">0</span>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {chargesMecanisation.length > 0 ? `${chargesMecanisation.length} élément(s)` : "Aucun élément"}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Main-d'oeuvre non permanente Tab */}
            <TabsContent value="main-oeuvre-non-permanente" className="flex-1 overflow-auto mt-0 p-3 md:p-6 bg-gray-50">
              <div className="mb-4">
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                >
                  Ajouter
                </Button>
              </div>

              {showAddForm && (
                <div className="bg-white p-4 rounded shadow mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Type</Label>
                      <Input
                        value={formMainOeuvreNonPerm.type}
                        onChange={(e) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, type: e.target.value })}
                        placeholder="Type"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Nb. Personnes</Label>
                      <Input
                        type="number"
                        step="1"
                        value={formMainOeuvreNonPerm.nbPersonnes}
                        onChange={(e) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, nbPersonnes: parseInt(e.target.value) || 0 })}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Nb. Unités</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMainOeuvreNonPerm.nbUnites}
                        onChange={(e) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, nbUnites: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Unité</Label>
                      <Select
                        value={formMainOeuvreNonPerm.unite}
                        onValueChange={(value) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, unite: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Heure">Heure</SelectItem>
                          <SelectItem value="Jour">Jour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-gray-700">Prix Unitaire</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMainOeuvreNonPerm.prixUnitaire}
                        onChange={(e) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, prixUnitaire: parseFloat(e.target.value) || 0 })}
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Annuler
                    </Button>
                    <Button onClick={handleAddMainOeuvreNonPerm} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              )}

              <div className="bg-white rounded shadow">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Type</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Nb. Personnes</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Nb. Unités</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Unité</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Prix Unitaire</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-center">
                        <span className="text-cyan-500">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {chargesMainOeuvreNonPerm.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-gray-400">No items to display</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <RefreshCw className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      chargesMainOeuvreNonPerm.map((charge) => (
                        <tr key={charge.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3">{charge.type}</td>
                          <td className="px-4 py-3">{charge.nbPersonnes}</td>
                          <td className="px-4 py-3">{charge.nbUnites}</td>
                          <td className="px-4 py-3">{charge.unite}</td>
                          <td className="px-4 py-3">{charge.prixUnitaire.toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600 text-white h-8 px-3"
                              >
                                Modifier
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => setIntervenantsDialogOpen(true)}
                                className="bg-purple-600 hover:bg-purple-700 text-white h-8 px-3 flex items-center gap-1"
                              >
                                <Users className="w-4 h-4" />
                                Intervenants
                              </Button>
                              <Button
                                size="sm"
                                className="bg-red-500 hover:bg-red-600 text-white h-8 px-3"
                              >
                                Supprimer
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                <div className="flex items-center justify-between px-4 py-3 border-t">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 bg-cyan-500 text-white rounded">0</span>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {chargesMainOeuvreNonPerm.length > 0 ? `${chargesMainOeuvreNonPerm.length} élément(s)` : "Aucun élément"}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Main-d'oeuvre permanente Tab */}
            <TabsContent value="main-oeuvre-permanente" className="flex-1 overflow-auto mt-0 p-3 md:p-6 bg-gray-50">
              <div className="mb-4">
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                >
                  Ajouter
                </Button>
              </div>

              {showAddForm && (
                <div className="bg-white p-4 rounded shadow mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Salarié</Label>
                      <Input
                        value={formMainOeuvrePerm.salarie}
                        onChange={(e) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, salarie: e.target.value })}
                        placeholder="Nom du salarié"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Nb. Unités</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMainOeuvrePerm.nbUnites}
                        onChange={(e) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, nbUnites: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Unité</Label>
                      <Select
                        value={formMainOeuvrePerm.unite}
                        onValueChange={(value) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, unite: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Heure">Heure</SelectItem>
                          <SelectItem value="Jour">Jour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-gray-700">Prix Unitaire</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formMainOeuvrePerm.prixUnitaire}
                        onChange={(e) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, prixUnitaire: parseFloat(e.target.value) || 0 })}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Coût</Label>
                      <Input
                        type="number"
                        value={(formMainOeuvrePerm.nbUnites * formMainOeuvrePerm.prixUnitaire).toFixed(2)}
                        disabled
                        className="bg-gray-100"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Annuler
                    </Button>
                    <Button onClick={handleAddMainOeuvrePerm} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              )}

              <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Salarié</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Nb. Unités</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Unité</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Prix Unitaire</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Coût</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-center">
                        <span className="text-cyan-500">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {chargesMainOeuvrePerm.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-gray-400">No items to display</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <RefreshCw className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      chargesMainOeuvrePerm.map((charge) => (
                        <tr key={charge.id} className="border-b hover:bg-gray-50">
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.salarie}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.nbUnites}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.unite}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.prixUnitaire.toFixed(2)}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.cout.toFixed(2)}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3">
                            <div className="flex items-center justify-center gap-1">
                              <Button
                                size="sm"
                                onClick={() => handleEditMainOeuvrePerm(charge)}
                                className="bg-green-500 hover:bg-green-600 text-white h-7 px-2 text-[10px] md:text-xs"
                              >
                                Modifier
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleDeleteMainOeuvrePerm(charge.id)}
                                className="bg-red-500 hover:bg-red-600 text-white h-7 px-2 text-[10px] md:text-xs"
                              >
                                Supprimer
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                <div className="flex items-center justify-between px-4 py-3 border-t">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 bg-cyan-500 text-white rounded">1</span>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {chargesMainOeuvrePerm.length > 0 ? `1 - ${chargesMainOeuvrePerm.length} of ${chargesMainOeuvrePerm.length} items` : "Aucun élément"}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Autres Tab */}
            <TabsContent value="autres" className="flex-1 overflow-auto mt-0 p-3 md:p-6 bg-gray-50">
              <div className="mb-4">
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                >
                  Ajouter
                </Button>
              </div>

              {showAddForm && (
                <div className="bg-white p-4 rounded shadow mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Libellé</Label>
                      <Input
                        value={formAutres.libelle}
                        onChange={(e) => setFormAutres({ ...formAutres, libelle: e.target.value })}
                        placeholder="Libellé"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Coût</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formAutres.cout}
                        onChange={(e) => setFormAutres({ ...formAutres, cout: parseFloat(e.target.value) || 0 })}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700">Commentaire</Label>
                      <Input
                        value={formAutres.commentaire}
                        onChange={(e) => setFormAutres({ ...formAutres, commentaire: e.target.value })}
                        placeholder="Commentaire"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Annuler
                    </Button>
                    <Button onClick={handleAddAutres} className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              )}

              <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Libellé</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Coût</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-500">Commentaire</span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <ArrowUpDown className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-center">
                        <span className="text-cyan-500">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {chargesAutres.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-gray-400">No items to display</span>
                            <button className="text-gray-400 hover:text-gray-600">
                              <RefreshCw className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      chargesAutres.map((charge) => (
                        <tr key={charge.id} className="border-b hover:bg-gray-50">
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.libelle}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.cout.toFixed(2)}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3 text-xs md:text-sm">{charge.commentaire}</td>
                          <td className="px-2 md:px-4 py-2 md:py-3">
                            <div className="flex items-center justify-center gap-1">
                              <Button
                                size="sm"
                                onClick={() => handleEditAutres(charge)}
                                className="bg-green-500 hover:bg-green-600 text-white h-7 px-2 text-[10px] md:text-xs"
                              >
                                Modifier
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleDeleteAutres(charge.id)}
                                className="bg-red-500 hover:bg-red-600 text-white h-7 px-2 text-[10px] md:text-xs"
                              >
                                Supprimer
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                <div className="flex items-center justify-between px-4 py-3 border-t">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 bg-cyan-500 text-white rounded">1</span>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50" disabled>
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {chargesAutres.length > 0 ? `1 - ${chargesAutres.length} of ${chargesAutres.length} items` : "Aucun élément"}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>

      {/* Intervenants Dialog */}
      <IntervenantsDialog
        open={intervenantsDialogOpen}
        onClose={() => setIntervenantsDialogOpen(false)}
      />
    </Dialog>
  );
}
