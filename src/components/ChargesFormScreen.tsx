import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  X,
  Check,
  ArrowLeft,
  Trash2,
  Edit,
  Users,
  Plus,
  ArrowUpDown,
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

interface ChargesFormScreenProps {
  onNavigateBack: () => void;
  onNavigateToIntervenants: () => void;
  activityId?: string;
  chargesMecanisation: ChargeMecanisation[];
  setChargesMecanisation: (charges: ChargeMecanisation[]) => void;
  chargesMainOeuvreNonPerm: ChargeMainOeuvreNonPermanente[];
  setChargesMainOeuvreNonPerm: (charges: ChargeMainOeuvreNonPermanente[]) => void;
  chargesMainOeuvrePerm: ChargeMainOeuvrePermanente[];
  setChargesMainOeuvrePerm: (charges: ChargeMainOeuvrePermanente[]) => void;
  chargesAutres: ChargeAutres[];
  setChargesAutres: (charges: ChargeAutres[]) => void;
  chargesIntrants: ChargeIntrant[];
  setChargesIntrants: (charges: ChargeIntrant[]) => void;
}

export function ChargesFormScreen({ 
  onNavigateBack, 
  onNavigateToIntervenants, 
  activityId,
  chargesMecanisation,
  setChargesMecanisation,
  chargesMainOeuvreNonPerm,
  setChargesMainOeuvreNonPerm,
  chargesMainOeuvrePerm,
  setChargesMainOeuvrePerm,
  chargesAutres,
  setChargesAutres,
  chargesIntrants,
  setChargesIntrants
}: ChargesFormScreenProps) {
  // Check if this activity should have Intrants tab
  const hasIntrants = activityId && ["semis", "irrigation", "fertilisation", "traitement"].includes(activityId);
  
  const [activeTab, setActiveTab] = useState(hasIntrants ? "intrants" : "mecanisation");
  const [showAddForm, setShowAddForm] = useState(false);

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
    setChargesIntrants(chargesIntrants.filter((c) => c.id !== charge.id));
  };

  const handleDeleteMecanisation = (id: string) => {
    setChargesMecanisation(chargesMecanisation.filter((c) => c.id !== id));
  };

  const handleEditMecanisation = (charge: ChargeMecanisation) => {
    setFormMecanisation({
      equipement: charge.equipement,
      nbUnites: charge.nbUnites,
      unite: charge.unite,
      prixUnitaire: charge.prixUnitaire,
    });
    setShowAddForm(true);
    setChargesMecanisation(chargesMecanisation.filter((c) => c.id !== charge.id));
  };

  const handleDeleteMainOeuvreNonPerm = (id: string) => {
    setChargesMainOeuvreNonPerm(chargesMainOeuvreNonPerm.filter((c) => c.id !== id));
  };

  const handleEditMainOeuvreNonPerm = (charge: ChargeMainOeuvreNonPermanente) => {
    setFormMainOeuvreNonPerm({
      type: charge.type,
      nbPersonnes: charge.nbPersonnes,
      nbUnites: charge.nbUnites,
      unite: charge.unite,
      prixUnitaire: charge.prixUnitaire,
    });
    setShowAddForm(true);
    setChargesMainOeuvreNonPerm(chargesMainOeuvreNonPerm.filter((c) => c.id !== charge.id));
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
    setChargesAutres(chargesAutres.filter((c) => c.id !== charge.id));
  };

  const handleChangeTab = (tabId: string) => {
    setActiveTab(tabId);
    setShowAddForm(false);
  };

  const renderTabContent = () => {
    if (activeTab === "intrants" && hasIntrants) {
      return (
        <div className="space-y-3">
          {showAddForm && (
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-700">Produit</Label>
                  <Select
                    value={formIntrant.produit}
                    onValueChange={(value) => setFormIntrant({ ...formIntrant, produit: value })}
                  >
                    <SelectTrigger className="bg-white">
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Unité</Label>
                  <Select
                    value={formIntrant.unite}
                    onValueChange={(value) => setFormIntrant({ ...formIntrant, unite: value })}
                  >
                    <SelectTrigger className="bg-white">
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Commentaire</Label>
                  <Input
                    value={formIntrant.commentaire}
                    onChange={(e) => setFormIntrant({ ...formIntrant, commentaire: e.target.value })}
                    placeholder=""
                    className="bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2 flex-1">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAddIntrant} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-cyan-500">
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Produit
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Quantité
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Unité
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Coût
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chargesIntrants.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-400 py-8">
                      Aucun intrant
                    </TableCell>
                  </TableRow>
                ) : (
                  chargesIntrants.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell className="text-sm">{charge.produit}</TableCell>
                      <TableCell className="text-sm">{charge.quantite}</TableCell>
                      <TableCell className="text-sm">{charge.unite}</TableCell>
                      <TableCell className="text-sm text-orange-600">{charge.cout} DT</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            size="sm"
                            onClick={() => handleEditIntrant(charge)}
                            className="bg-green-500 hover:bg-green-600 text-white h-7 text-xs px-2"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteIntrant(charge.id)}
                            className="bg-red-500 hover:bg-red-600 text-white h-7 text-xs px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    }

    if (activeTab === "mecanisation") {
      return (
        <div className="space-y-3">
          {showAddForm && (
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-700">Équipement</Label>
                  <Input
                    value={formMecanisation.equipement}
                    onChange={(e) => setFormMecanisation({ ...formMecanisation, equipement: e.target.value })}
                    placeholder="Nom équipement"
                    className="bg-white"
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Unité</Label>
                  <Select
                    value={formMecanisation.unite}
                    onValueChange={(value) => setFormMecanisation({ ...formMecanisation, unite: value })}
                  >
                    <SelectTrigger className="bg-white">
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Coût Total</Label>
                  <Input
                    type="number"
                    value={(formMecanisation.nbUnites * formMecanisation.prixUnitaire).toFixed(2)}
                    disabled
                    className="bg-gray-100"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2 flex-1">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAddMecanisation} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-cyan-500">
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Équipement
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Nb. Unités
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Unité
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">Prix Unit.</TableHead>
                  <TableHead className="text-white">Coût</TableHead>
                  <TableHead className="text-white text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chargesMecanisation.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-gray-400 py-8">
                      Aucune mécanisation
                    </TableCell>
                  </TableRow>
                ) : (
                  chargesMecanisation.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell className="text-sm">{charge.equipement}</TableCell>
                      <TableCell className="text-sm">{charge.nbUnites}</TableCell>
                      <TableCell className="text-sm">{charge.unite}</TableCell>
                      <TableCell className="text-sm">{charge.prixUnitaire} DT</TableCell>
                      <TableCell className="text-sm text-orange-600">{charge.cout.toFixed(2)} DT</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            size="sm"
                            onClick={() => handleEditMecanisation(charge)}
                            className="bg-green-500 hover:bg-green-600 text-white h-7 text-xs px-2"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={onNavigateToIntervenants}
                            className="bg-purple-600 hover:bg-purple-700 text-white h-7 text-xs px-2"
                          >
                            <Users className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteMecanisation(charge.id)}
                            className="bg-red-500 hover:bg-red-600 text-white h-7 text-xs px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    }

    if (activeTab === "main-oeuvre-non-permanente") {
      return (
        <div className="space-y-3">
          {showAddForm && (
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-700">Type</Label>
                  <Input
                    value={formMainOeuvreNonPerm.type}
                    onChange={(e) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, type: e.target.value })}
                    placeholder="Type"
                    className="bg-white"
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
                    className="bg-white"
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Unité</Label>
                  <Select
                    value={formMainOeuvreNonPerm.unite}
                    onValueChange={(value) => setFormMainOeuvreNonPerm({ ...formMainOeuvreNonPerm, unite: value })}
                  >
                    <SelectTrigger className="bg-white">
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
                    className="bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2 flex-1">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAddMainOeuvreNonPerm} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-cyan-500">
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Type
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Nb. Pers.
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Nb. Unités
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Unité
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">Prix Unit.</TableHead>
                  <TableHead className="text-white">Coût</TableHead>
                  <TableHead className="text-white text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chargesMainOeuvreNonPerm.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-gray-400 py-8">
                      Aucune main-d'oeuvre non permanente
                    </TableCell>
                  </TableRow>
                ) : (
                  chargesMainOeuvreNonPerm.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell className="text-sm">{charge.type}</TableCell>
                      <TableCell className="text-sm">{charge.nbPersonnes}</TableCell>
                      <TableCell className="text-sm">{charge.nbUnites}</TableCell>
                      <TableCell className="text-sm">{charge.unite}</TableCell>
                      <TableCell className="text-sm">{charge.prixUnitaire} DT</TableCell>
                      <TableCell className="text-sm text-orange-600">
                        {(charge.nbPersonnes * charge.nbUnites * charge.prixUnitaire).toFixed(2)} DT
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            size="sm"
                            onClick={() => handleEditMainOeuvreNonPerm(charge)}
                            className="bg-green-500 hover:bg-green-600 text-white h-7 text-xs px-2"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={onNavigateToIntervenants}
                            className="bg-purple-600 hover:bg-purple-700 text-white h-7 text-xs px-2"
                          >
                            <Users className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteMainOeuvreNonPerm(charge.id)}
                            className="bg-red-500 hover:bg-red-600 text-white h-7 text-xs px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    }

    if (activeTab === "main-oeuvre-permanente") {
      return (
        <div className="space-y-3">
          {showAddForm && (
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-700">Salarié</Label>
                  <Input
                    value={formMainOeuvrePerm.salarie}
                    onChange={(e) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, salarie: e.target.value })}
                    placeholder="Nom du salarié"
                    className="bg-white"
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Unité</Label>
                  <Select
                    value={formMainOeuvrePerm.unite}
                    onValueChange={(value) => setFormMainOeuvrePerm({ ...formMainOeuvrePerm, unite: value })}
                  >
                    <SelectTrigger className="bg-white">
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Coût Total</Label>
                  <Input
                    type="number"
                    value={(formMainOeuvrePerm.nbUnites * formMainOeuvrePerm.prixUnitaire).toFixed(2)}
                    disabled
                    className="bg-gray-100"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2 flex-1">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAddMainOeuvrePerm} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-cyan-500">
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Salarié
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Nb. Unités
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Unité
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">Prix Unit.</TableHead>
                  <TableHead className="text-white">Coût</TableHead>
                  <TableHead className="text-white text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chargesMainOeuvrePerm.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-gray-400 py-8">
                      Aucune main-d'oeuvre permanente
                    </TableCell>
                  </TableRow>
                ) : (
                  chargesMainOeuvrePerm.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell className="text-sm">{charge.salarie}</TableCell>
                      <TableCell className="text-sm">{charge.nbUnites}</TableCell>
                      <TableCell className="text-sm">{charge.unite}</TableCell>
                      <TableCell className="text-sm">{charge.prixUnitaire} DT</TableCell>
                      <TableCell className="text-sm text-orange-600">{charge.cout.toFixed(2)} DT</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            size="sm"
                            onClick={() => handleEditMainOeuvrePerm(charge)}
                            className="bg-green-500 hover:bg-green-600 text-white h-7 text-xs px-2"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteMainOeuvrePerm(charge.id)}
                            className="bg-red-500 hover:bg-red-600 text-white h-7 text-xs px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    }

    if (activeTab === "autres") {
      return (
        <div className="space-y-3">
          {showAddForm && (
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-700">Libellé</Label>
                  <Input
                    value={formAutres.libelle}
                    onChange={(e) => setFormAutres({ ...formAutres, libelle: e.target.value })}
                    placeholder="Libellé"
                    className="bg-white"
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
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Commentaire</Label>
                  <Input
                    value={formAutres.commentaire}
                    onChange={(e) => setFormAutres({ ...formAutres, commentaire: e.target.value })}
                    placeholder="Commentaire"
                    className="bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex items-center gap-2 flex-1">
                  <X className="w-4 h-4" />
                  Annuler
                </Button>
                <Button onClick={handleAddAutres} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 flex-1">
                  <Check className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-cyan-500">
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Libellé
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Coût
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white">
                    <div className="flex items-center gap-1">
                      Commentaire
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </TableHead>
                  <TableHead className="text-white text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chargesAutres.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-gray-400 py-8">
                      Aucune autre charge
                    </TableCell>
                  </TableRow>
                ) : (
                  chargesAutres.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell className="text-sm">{charge.libelle}</TableCell>
                      <TableCell className="text-sm text-orange-600">{charge.cout.toFixed(2)} DT</TableCell>
                      <TableCell className="text-sm">{charge.commentaire || "-"}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            size="sm"
                            onClick={() => handleEditAutres(charge)}
                            className="bg-green-500 hover:bg-green-600 text-white h-7 text-xs px-2"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteAutres(charge.id)}
                            className="bg-red-500 hover:bg-red-600 text-white h-7 text-xs px-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-green-500 text-white px-3 py-3 shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateBack}
            className="p-2 hover:bg-green-600 rounded-lg active:bg-green-700 transition-colors"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg flex-1">Charges</h1>
        </div>
      </header>

      {/* Content */}
      <main className="p-3">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow overflow-x-auto mb-3">
          <div className="flex min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleChangeTab(tab.id)}
                className={`flex-1 px-3 py-2 text-xs transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-cyan-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ajouter Button */}
        <div className="mb-3">
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-green-500 hover:bg-green-600 text-white w-full"
          >
            <Plus className="w-4 h-4 mr-1" />
            {showAddForm ? "Annuler" : "Ajouter"}
          </Button>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </main>
    </div>
  );
}
