/**
 * API Functions - AVFA Mobile Application
 * Fonctions d'API extraites directement du code de l'application
 * 
 * LISTE DES FONCTIONS PAR COMPOSANT:
 * 
 * LoginScreen.tsx:
 * - login()
 * 
 * ProductionVegetaleScreen.tsx:
 * - getActivities()
 * - createActivity()
 * - updateActivity()
 * - deleteActivity()
 * 
 * ActivityDialog.tsx:
 * - getCampagnes()
 * - getExploitations()
 * - getParcelles()
 * - getCultures()
 * - getActions()
 * 
 * ChargesDialog.tsx:
 * - getIntrants()
 * - createIntrant()
 * - updateIntrant()
 * - deleteIntrant()
 * - getMecanisationCharges()
 * - createMecanisationCharge()
 * - updateMecanisationCharge()
 * - deleteMecanisationCharge()
 * - getMainOeuvreNonPermanenteCharges()
 * - createMainOeuvreNonPermanenteCharge()
 * - updateMainOeuvreNonPermanenteCharge()
 * - deleteMainOeuvreNonPermanenteCharge()
 * - getMainOeuvrePermanenteCharges()
 * - createMainOeuvrePermanenteCharge()
 * - updateMainOeuvrePermanenteCharge()
 * - deleteMainOeuvrePermanenteCharge()
 * - getAutresCharges()
 * - createAutresCharge()
 * - updateAutresCharge()
 * - deleteAutresCharge()
 * - getProduitsIntrants()
 * 
 * IntervenantsDialog.tsx:
 * - getIntervenants()
 * - createIntervenant()
 * - updateIntervenant()
 * - deleteIntervenant()
 */

// Configuration de base
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.avfa.com/v1';

// Types extraits du code
interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      username: string;
      nom: string;
      prenom: string;
      role: string;
    };
    token: string;
    refreshToken: string;
    expiresIn: number;
  };
}

interface ActivityData {
  id?: string;
  campagne: string;
  exploitation: string;
  parcelle: string;
  culture: string;
  action: string;
  type: string;
  dateDebut: string;
  duree: number;
  conditionMeteo?: string;
  temperature?: string | number;
  vitesseVent?: string | number;
}

interface ChargeIntrant {
  id?: string;
  activityId?: string;
  produit: string;
  quantite: number;
  unite: string;
  cout: number;
  commentaire: string;
}

interface ChargeMecanisation {
  id?: string;
  activityId?: string;
  equipement: string;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
  cout?: number;
}

interface ChargeMainOeuvreNonPermanente {
  id?: string;
  activityId?: string;
  type: string;
  nbPersonnes: number;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
  cout?: number;
}

interface ChargeMainOeuvrePermanente {
  id?: string;
  activityId?: string;
  salarie: string;
  nbUnites: number;
  unite: string;
  prixUnitaire: number;
  cout?: number;
}

interface ChargeAutres {
  id?: string;
  activityId?: string;
  libelle: string;
  cout: number;
  commentaire: string;
}

interface Intervenant {
  id?: string;
  chargeId?: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  role: string;
}

// Utility function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('authToken');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: { message: 'Une erreur est survenue' }
    }));
    throw new Error(error.error?.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// ============================================
// AUTHENTICATION API FUNCTIONS
// ============================================

/**
 * Login user
 * Source: LoginScreen.tsx - handleSubmit()
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await apiCall<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
  
  if (response.success && response.data.token) {
    localStorage.setItem('authToken', response.data.token);
    localStorage.setItem('refreshToken', response.data.refreshToken);
  }
  
  return response;
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  await apiCall('/auth/logout', {
    method: 'POST',
  });
  
  localStorage.removeItem('authToken');
  localStorage.removeItem('refreshToken');
}

/**
 * Refresh authentication token
 */
export async function refreshToken(): Promise<LoginResponse> {
  const refreshToken = localStorage.getItem('refreshToken');
  
  const response = await apiCall<LoginResponse>('/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });
  
  if (response.success && response.data.token) {
    localStorage.setItem('authToken', response.data.token);
    localStorage.setItem('refreshToken', response.data.refreshToken);
  }
  
  return response;
}

// ============================================
// ACTIVITIES API FUNCTIONS
// ============================================

/**
 * Get all activities with filters
 * Source: ProductionVegetaleScreen.tsx - selectedCampagne, selectedExploitation states
 */
export async function getActivities(params?: {
  campagne?: string;
  exploitation?: string;
  activityType?: string;
  page?: number;
  limit?: number;
}): Promise<{ success: boolean; data: { activities: ActivityData[]; pagination: any } }> {
  const queryParams = new URLSearchParams();
  
  if (params?.campagne) queryParams.append('campagne', params.campagne);
  if (params?.exploitation) queryParams.append('exploitation', params.exploitation);
  if (params?.activityType) queryParams.append('activityType', params.activityType);
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.limit) queryParams.append('limit', params.limit.toString());
  
  return apiCall(`/activities?${queryParams.toString()}`);
}

/**
 * Get activity by ID
 */
export async function getActivityById(id: string): Promise<{ success: boolean; data: ActivityData }> {
  return apiCall(`/activities/${id}`);
}

/**
 * Create new activity
 * Source: ProductionVegetaleScreen.tsx - handleSaveActivity()
 * Source: ActivityDialog.tsx - handleSubmit()
 */
export async function createActivity(
  activityData: Omit<ActivityData, 'id'>
): Promise<{ success: boolean; data: ActivityData }> {
  return apiCall('/activities', {
    method: 'POST',
    body: JSON.stringify(activityData),
  });
}

/**
 * Update activity
 * Source: ProductionVegetaleScreen.tsx - handleSaveActivity()
 * Source: ActivityDialog.tsx - handleSubmit()
 */
export async function updateActivity(
  id: string,
  activityData: Partial<ActivityData>
): Promise<{ success: boolean; data: ActivityData }> {
  return apiCall(`/activities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(activityData),
  });
}

/**
 * Delete activity
 * Source: ProductionVegetaleScreen.tsx - confirmDelete()
 */
export async function deleteActivity(id: string): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${id}`, {
    method: 'DELETE',
  });
}

// ============================================
// CHARGES - INTRANTS API FUNCTIONS
// ============================================

/**
 * Get all intrants for an activity
 * Source: ChargesDialog.tsx - chargesIntrants state
 */
export async function getIntrants(
  activityId: string
): Promise<{ success: boolean; data: { intrants: ChargeIntrant[]; total: number } }> {
  return apiCall(`/activities/${activityId}/charges/intrants`);
}

/**
 * Create intrant
 * Source: ChargesDialog.tsx - handleSaveIntrant()
 */
export async function createIntrant(
  activityId: string,
  intrant: Omit<ChargeIntrant, 'id' | 'activityId'>
): Promise<{ success: boolean; data: ChargeIntrant }> {
  return apiCall(`/activities/${activityId}/charges/intrants`, {
    method: 'POST',
    body: JSON.stringify(intrant),
  });
}

/**
 * Update intrant
 * Source: ChargesDialog.tsx - handleUpdateIntrant()
 */
export async function updateIntrant(
  activityId: string,
  intrantId: string,
  intrant: Partial<ChargeIntrant>
): Promise<{ success: boolean; data: ChargeIntrant }> {
  return apiCall(`/activities/${activityId}/charges/intrants/${intrantId}`, {
    method: 'PUT',
    body: JSON.stringify(intrant),
  });
}

/**
 * Delete intrant
 * Source: ChargesDialog.tsx - handleDeleteIntrant()
 */
export async function deleteIntrant(
  activityId: string,
  intrantId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/intrants/${intrantId}`, {
    method: 'DELETE',
  });
}

// ============================================
// CHARGES - MÉCANISATION API FUNCTIONS
// ============================================

/**
 * Get all mécanisation charges for an activity
 * Source: ChargesDialog.tsx - chargesMecanisation state
 */
export async function getMecanisationCharges(
  activityId: string
): Promise<{ success: boolean; data: { mecanisation: ChargeMecanisation[]; total: number } }> {
  return apiCall(`/activities/${activityId}/charges/mecanisation`);
}

/**
 * Create mécanisation charge
 * Source: ChargesDialog.tsx - handleSaveMecanisation()
 */
export async function createMecanisationCharge(
  activityId: string,
  charge: Omit<ChargeMecanisation, 'id' | 'activityId' | 'cout'>
): Promise<{ success: boolean; data: ChargeMecanisation }> {
  return apiCall(`/activities/${activityId}/charges/mecanisation`, {
    method: 'POST',
    body: JSON.stringify(charge),
  });
}

/**
 * Update mécanisation charge
 */
export async function updateMecanisationCharge(
  activityId: string,
  chargeId: string,
  charge: Partial<ChargeMecanisation>
): Promise<{ success: boolean; data: ChargeMecanisation }> {
  return apiCall(`/activities/${activityId}/charges/mecanisation/${chargeId}`, {
    method: 'PUT',
    body: JSON.stringify(charge),
  });
}

/**
 * Delete mécanisation charge
 */
export async function deleteMecanisationCharge(
  activityId: string,
  chargeId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/mecanisation/${chargeId}`, {
    method: 'DELETE',
  });
}

// ============================================
// CHARGES - MAIN D'OEUVRE NON PERMANENTE API FUNCTIONS
// ============================================

/**
 * Get all main d'oeuvre non permanente charges for an activity
 * Source: ChargesDialog.tsx - chargesMainOeuvreNonPerm state
 */
export async function getMainOeuvreNonPermanenteCharges(
  activityId: string
): Promise<{ success: boolean; data: { mainOeuvreNonPermanente: ChargeMainOeuvreNonPermanente[]; total: number } }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-non-permanente`);
}

/**
 * Create main d'oeuvre non permanente charge
 * Source: ChargesDialog.tsx - handleSaveMainOeuvreNonPerm()
 */
export async function createMainOeuvreNonPermanenteCharge(
  activityId: string,
  charge: Omit<ChargeMainOeuvreNonPermanente, 'id' | 'activityId' | 'cout'>
): Promise<{ success: boolean; data: ChargeMainOeuvreNonPermanente }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-non-permanente`, {
    method: 'POST',
    body: JSON.stringify(charge),
  });
}

/**
 * Update main d'oeuvre non permanente charge
 */
export async function updateMainOeuvreNonPermanenteCharge(
  activityId: string,
  chargeId: string,
  charge: Partial<ChargeMainOeuvreNonPermanente>
): Promise<{ success: boolean; data: ChargeMainOeuvreNonPermanente }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-non-permanente/${chargeId}`, {
    method: 'PUT',
    body: JSON.stringify(charge),
  });
}

/**
 * Delete main d'oeuvre non permanente charge
 */
export async function deleteMainOeuvreNonPermanenteCharge(
  activityId: string,
  chargeId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-non-permanente/${chargeId}`, {
    method: 'DELETE',
  });
}

// ============================================
// CHARGES - MAIN D'OEUVRE PERMANENTE API FUNCTIONS
// ============================================

/**
 * Get all main d'oeuvre permanente charges for an activity
 * Source: ChargesDialog.tsx - chargesMainOeuvrePerm state
 */
export async function getMainOeuvrePermanenteCharges(
  activityId: string
): Promise<{ success: boolean; data: { mainOeuvrePermanente: ChargeMainOeuvrePermanente[]; total: number } }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-permanente`);
}

/**
 * Create main d'oeuvre permanente charge
 * Source: ChargesDialog.tsx - handleSaveMainOeuvrePerm()
 */
export async function createMainOeuvrePermanenteCharge(
  activityId: string,
  charge: Omit<ChargeMainOeuvrePermanente, 'id' | 'activityId' | 'cout'>
): Promise<{ success: boolean; data: ChargeMainOeuvrePermanente }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-permanente`, {
    method: 'POST',
    body: JSON.stringify(charge),
  });
}

/**
 * Update main d'oeuvre permanente charge
 * Source: ChargesDialog.tsx - handleUpdateMainOeuvrePerm()
 */
export async function updateMainOeuvrePermanenteCharge(
  activityId: string,
  chargeId: string,
  charge: Partial<ChargeMainOeuvrePermanente>
): Promise<{ success: boolean; data: ChargeMainOeuvrePermanente }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-permanente/${chargeId}`, {
    method: 'PUT',
    body: JSON.stringify(charge),
  });
}

/**
 * Delete main d'oeuvre permanente charge
 * Source: ChargesDialog.tsx - handleDeleteMainOeuvrePerm()
 */
export async function deleteMainOeuvrePermanenteCharge(
  activityId: string,
  chargeId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/main-oeuvre-permanente/${chargeId}`, {
    method: 'DELETE',
  });
}

// ============================================
// CHARGES - AUTRES API FUNCTIONS
// ============================================

/**
 * Get all autres charges for an activity
 * Source: ChargesDialog.tsx - chargesAutres state
 */
export async function getAutresCharges(
  activityId: string
): Promise<{ success: boolean; data: { autres: ChargeAutres[]; total: number } }> {
  return apiCall(`/activities/${activityId}/charges/autres`);
}

/**
 * Create autres charge
 * Source: ChargesDialog.tsx - handleSaveAutres()
 */
export async function createAutresCharge(
  activityId: string,
  charge: Omit<ChargeAutres, 'id' | 'activityId'>
): Promise<{ success: boolean; data: ChargeAutres }> {
  return apiCall(`/activities/${activityId}/charges/autres`, {
    method: 'POST',
    body: JSON.stringify(charge),
  });
}

/**
 * Update autres charge
 * Source: ChargesDialog.tsx - handleUpdateAutres()
 */
export async function updateAutresCharge(
  activityId: string,
  chargeId: string,
  charge: Partial<ChargeAutres>
): Promise<{ success: boolean; data: ChargeAutres }> {
  return apiCall(`/activities/${activityId}/charges/autres/${chargeId}`, {
    method: 'PUT',
    body: JSON.stringify(charge),
  });
}

/**
 * Delete autres charge
 * Source: ChargesDialog.tsx - handleDeleteAutres()
 */
export async function deleteAutresCharge(
  activityId: string,
  chargeId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/autres/${chargeId}`, {
    method: 'DELETE',
  });
}

// ============================================
// INTERVENANTS API FUNCTIONS
// ============================================

/**
 * Get all intervenants for a charge
 * Source: IntervenantsDialog.tsx - intervenants state
 */
export async function getIntervenants(
  activityId: string,
  chargeType: 'mecanisation' | 'main-oeuvre-non-permanente',
  chargeId: string
): Promise<{ success: boolean; data: { intervenants: Intervenant[] } }> {
  return apiCall(`/activities/${activityId}/charges/${chargeType}/${chargeId}/intervenants`);
}

/**
 * Create intervenant
 * Source: IntervenantsDialog.tsx - handleSave()
 */
export async function createIntervenant(
  activityId: string,
  chargeType: 'mecanisation' | 'main-oeuvre-non-permanente',
  chargeId: string,
  intervenant: Omit<Intervenant, 'id' | 'chargeId'>
): Promise<{ success: boolean; data: Intervenant }> {
  return apiCall(`/activities/${activityId}/charges/${chargeType}/${chargeId}/intervenants`, {
    method: 'POST',
    body: JSON.stringify(intervenant),
  });
}

/**
 * Update intervenant
 */
export async function updateIntervenant(
  activityId: string,
  chargeType: 'mecanisation' | 'main-oeuvre-non-permanente',
  chargeId: string,
  intervenantId: string,
  intervenant: Partial<Intervenant>
): Promise<{ success: boolean; data: Intervenant }> {
  return apiCall(`/activities/${activityId}/charges/${chargeType}/${chargeId}/intervenants/${intervenantId}`, {
    method: 'PUT',
    body: JSON.stringify(intervenant),
  });
}

/**
 * Delete intervenant
 */
export async function deleteIntervenant(
  activityId: string,
  chargeType: 'mecanisation' | 'main-oeuvre-non-permanente',
  chargeId: string,
  intervenantId: string
): Promise<{ success: boolean; message: string }> {
  return apiCall(`/activities/${activityId}/charges/${chargeType}/${chargeId}/intervenants/${intervenantId}`, {
    method: 'DELETE',
  });
}

// ============================================
// REFERENCE DATA API FUNCTIONS
// ============================================

/**
 * Get campagnes list
 * Source: ProductionVegetaleScreen.tsx - SelectContent items, ActivityDialog.tsx - SelectContent items
 */
export async function getCampagnes(): Promise<{ success: boolean; data: string[] }> {
  return apiCall('/reference-data/campagnes');
}

/**
 * Get exploitations list
 * Source: ProductionVegetaleScreen.tsx - SelectContent items, ActivityDialog.tsx - SelectContent items
 */
export async function getExploitations(): Promise<{ success: boolean; data: string[] }> {
  return apiCall('/reference-data/exploitations');
}

/**
 * Get parcelles list
 * Source: ActivityDialog.tsx - SelectContent items
 */
export async function getParcelles(exploitationId?: string): Promise<{ success: boolean; data: string[] }> {
  const params = exploitationId ? `?exploitationId=${exploitationId}` : '';
  return apiCall(`/reference-data/parcelles${params}`);
}

/**
 * Get cultures list
 * Source: ActivityDialog.tsx - SelectContent items
 */
export async function getCultures(): Promise<{ success: boolean; data: string[] }> {
  return apiCall('/reference-data/cultures');
}

/**
 * Get actions list for activity type
 * Source: ActivityDialog.tsx - SelectContent items
 */
export async function getActions(activityType?: string): Promise<{ success: boolean; data: string[] }> {
  const params = activityType ? `?activityType=${activityType}` : '';
  return apiCall(`/reference-data/actions${params}`);
}

/**
 * Get produits intrants list
 * Extrait de: ChargesDialog.tsx (lignes 272-285)
 */
export async function getProduitsIntrants(): Promise<{ success: boolean; data: string[] }> {
  return apiCall('/reference-data/produits-intrants');
}

// ============================================
// EXPORT ALL FUNCTIONS
// ============================================

export const api = {
  // Auth
  auth: {
    login,
    logout,
    refreshToken,
  },
  
  // Activities
  activities: {
    getAll: getActivities,
    getById: getActivityById,
    create: createActivity,
    update: updateActivity,
    delete: deleteActivity,
  },
  
  // Charges
  charges: {
    intrants: {
      getAll: getIntrants,
      create: createIntrant,
      update: updateIntrant,
      delete: deleteIntrant,
    },
    mecanisation: {
      getAll: getMecanisationCharges,
      create: createMecanisationCharge,
      update: updateMecanisationCharge,
      delete: deleteMecanisationCharge,
    },
    mainOeuvreNonPermanente: {
      getAll: getMainOeuvreNonPermanenteCharges,
      create: createMainOeuvreNonPermanenteCharge,
      update: updateMainOeuvreNonPermanenteCharge,
      delete: deleteMainOeuvreNonPermanenteCharge,
    },
    mainOeuvrePermanente: {
      getAll: getMainOeuvrePermanenteCharges,
      create: createMainOeuvrePermanenteCharge,
      update: updateMainOeuvrePermanenteCharge,
      delete: deleteMainOeuvrePermanenteCharge,
    },
    autres: {
      getAll: getAutresCharges,
      create: createAutresCharge,
      update: updateAutresCharge,
      delete: deleteAutresCharge,
    },
  },
  
  // Intervenants
  intervenants: {
    getAll: getIntervenants,
    create: createIntervenant,
    update: updateIntervenant,
    delete: deleteIntervenant,
  },
  
  // Reference Data
  referenceData: {
    getCampagnes,
    getExploitations,
    getParcelles,
    getCultures,
    getActions,
    getProduitsIntrants,
  },
};

export default api;
