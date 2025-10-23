# Documentation API - Plateforme Optimisation et Gestion des Entreprises Agricoles (AVFA)

## Base URL
```
https://api.avfa.com/v1
```

## Authentication

### 1. Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "string",
      "nom": "string",
      "prenom": "string",
      "role": "string"
    },
    "token": "string",
    "refreshToken": "string",
    "expiresIn": 3600
  }
}
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Email ou mot de passe incorrect"
  }
}
```

---

### 2. Logout
**Endpoint:** `POST /auth/logout`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Déconnexion réussie"
}
```

---

### 3. Refresh Token
**Endpoint:** `POST /auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "string"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "token": "string",
    "refreshToken": "string",
    "expiresIn": 3600
  }
}
```

---

## Activités Agricoles

### 4. Get All Activities
**Endpoint:** `GET /activities`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (optional): number - Numéro de page (défaut: 1)
- `limit` (optional): number - Nombre d'éléments par page (défaut: 20)
- `type` (optional): string - Filtrer par type d'activité

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "activities": [
      {
        "id": "string",
        "type": "travail-du-sol",
        "libelle": "string",
        "dateDebut": "2025-01-15T10:00:00Z",
        "dateFin": "2025-01-15T16:00:00Z",
        "superficie": 10.5,
        "unite": "Hectare",
        "parcelle": "string",
        "culture": "string",
        "variete": "string",
        "statut": "en-cours",
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 100,
      "itemsPerPage": 20
    }
  }
}
```

---

### 5. Get Activity by ID
**Endpoint:** `GET /activities/{activityId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "type": "travail-du-sol",
    "libelle": "string",
    "dateDebut": "2025-01-15T10:00:00Z",
    "dateFin": "2025-01-15T16:00:00Z",
    "superficie": 10.5,
    "unite": "Hectare",
    "parcelle": "string",
    "culture": "string",
    "variete": "string",
    "statut": "en-cours",
    "charges": {
      "intrants": [],
      "mecanisation": [],
      "mainOeuvreNonPermanente": [],
      "mainOeuvrePermanente": [],
      "autres": []
    },
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 6. Create Activity
**Endpoint:** `POST /activities`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "travail-du-sol",
  "libelle": "Labour principal",
  "dateDebut": "2025-01-15T10:00:00Z",
  "dateFin": "2025-01-15T16:00:00Z",
  "superficie": 10.5,
  "unite": "Hectare",
  "parcelle": "Parcelle A1",
  "culture": "Blé",
  "variete": "Blé dur",
  "statut": "planifie"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "type": "travail-du-sol",
    "libelle": "Labour principal",
    "dateDebut": "2025-01-15T10:00:00Z",
    "dateFin": "2025-01-15T16:00:00Z",
    "superficie": 10.5,
    "unite": "Hectare",
    "parcelle": "Parcelle A1",
    "culture": "Blé",
    "variete": "Blé dur",
    "statut": "planifie",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 7. Update Activity
**Endpoint:** `PUT /activities/{activityId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "libelle": "Labour principal - Modifié",
  "dateDebut": "2025-01-16T10:00:00Z",
  "dateFin": "2025-01-16T16:00:00Z",
  "superficie": 12.0,
  "statut": "en-cours"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "type": "travail-du-sol",
    "libelle": "Labour principal - Modifié",
    "dateDebut": "2025-01-16T10:00:00Z",
    "dateFin": "2025-01-16T16:00:00Z",
    "superficie": 12.0,
    "unite": "Hectare",
    "parcelle": "Parcelle A1",
    "culture": "Blé",
    "variete": "Blé dur",
    "statut": "en-cours",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-16T09:30:00Z"
  }
}
```

---

### 8. Delete Activity
**Endpoint:** `DELETE /activities/{activityId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Activité supprimée avec succès"
}
```

---

## Charges - Intrants

### 9. Get Intrants for Activity
**Endpoint:** `GET /activities/{activityId}/charges/intrants`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "intrants": [
      {
        "id": "string",
        "activityId": "string",
        "produit": "semences fèverole",
        "quantite": 150.5,
        "unite": "Kg",
        "cout": 3500.00,
        "commentaire": "Semences certifiées",
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "total": 3500.00
  }
}
```

---

### 10. Create Intrant
**Endpoint:** `POST /activities/{activityId}/charges/intrants`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "produit": "semences fèverole",
  "quantite": 150.5,
  "unite": "Kg",
  "cout": 3500.00,
  "commentaire": "Semences certifiées"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "produit": "semences fèverole",
    "quantite": 150.5,
    "unite": "Kg",
    "cout": 3500.00,
    "commentaire": "Semences certifiées",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 11. Update Intrant
**Endpoint:** `PUT /activities/{activityId}/charges/intrants/{intrantId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "produit": "semences fèverole",
  "quantite": 160.0,
  "unite": "Kg",
  "cout": 3700.00,
  "commentaire": "Semences certifiées - Quantité ajustée"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "produit": "semences fèverole",
    "quantite": 160.0,
    "unite": "Kg",
    "cout": 3700.00,
    "commentaire": "Semences certifiées - Quantité ajustée",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 12. Delete Intrant
**Endpoint:** `DELETE /activities/{activityId}/charges/intrants/{intrantId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Intrant supprimé avec succès"
}
```

---

## Charges - Mécanisation

### 13. Get Mécanisation for Activity
**Endpoint:** `GET /activities/{activityId}/charges/mecanisation`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "mecanisation": [
      {
        "id": "string",
        "activityId": "string",
        "equipement": "Tracteur 150CV",
        "nbUnites": 8.5,
        "unite": "Heure",
        "prixUnitaire": 45.00,
        "cout": 382.50,
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "total": 382.50
  }
}
```

---

### 14. Create Mécanisation
**Endpoint:** `POST /activities/{activityId}/charges/mecanisation`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "equipement": "Tracteur 150CV",
  "nbUnites": 8.5,
  "unite": "Heure",
  "prixUnitaire": 45.00
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "equipement": "Tracteur 150CV",
    "nbUnites": 8.5,
    "unite": "Heure",
    "prixUnitaire": 45.00,
    "cout": 382.50,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 15. Update Mécanisation
**Endpoint:** `PUT /activities/{activityId}/charges/mecanisation/{mecanisationId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "equipement": "Tracteur 150CV",
  "nbUnites": 10.0,
  "unite": "Heure",
  "prixUnitaire": 45.00
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "equipement": "Tracteur 150CV",
    "nbUnites": 10.0,
    "unite": "Heure",
    "prixUnitaire": 45.00,
    "cout": 450.00,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 16. Delete Mécanisation
**Endpoint:** `DELETE /activities/{activityId}/charges/mecanisation/{mecanisationId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Mécanisation supprimée avec succès"
}
```

---

## Charges - Main-d'oeuvre Non Permanente

### 17. Get Main-d'oeuvre Non Permanente for Activity
**Endpoint:** `GET /activities/{activityId}/charges/main-oeuvre-non-permanente`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "mainOeuvreNonPermanente": [
      {
        "id": "string",
        "activityId": "string",
        "type": "Ouvrier agricole",
        "nbPersonnes": 3,
        "nbUnites": 8.0,
        "unite": "Heure",
        "prixUnitaire": 15.00,
        "cout": 360.00,
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "total": 360.00
  }
}
```

---

### 18. Create Main-d'oeuvre Non Permanente
**Endpoint:** `POST /activities/{activityId}/charges/main-oeuvre-non-permanente`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "Ouvrier agricole",
  "nbPersonnes": 3,
  "nbUnites": 8.0,
  "unite": "Heure",
  "prixUnitaire": 15.00
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "type": "Ouvrier agricole",
    "nbPersonnes": 3,
    "nbUnites": 8.0,
    "unite": "Heure",
    "prixUnitaire": 15.00,
    "cout": 360.00,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 19. Update Main-d'oeuvre Non Permanente
**Endpoint:** `PUT /activities/{activityId}/charges/main-oeuvre-non-permanente/{moNonPermId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "Ouvrier agricole",
  "nbPersonnes": 4,
  "nbUnites": 8.0,
  "unite": "Heure",
  "prixUnitaire": 15.00
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "type": "Ouvrier agricole",
    "nbPersonnes": 4,
    "nbUnites": 8.0,
    "unite": "Heure",
    "prixUnitaire": 15.00,
    "cout": 480.00,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 20. Delete Main-d'oeuvre Non Permanente
**Endpoint:** `DELETE /activities/{activityId}/charges/main-oeuvre-non-permanente/{moNonPermId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Main-d'oeuvre non permanente supprimée avec succès"
}
```

---

## Charges - Main-d'oeuvre Permanente

### 21. Get Main-d'oeuvre Permanente for Activity
**Endpoint:** `GET /activities/{activityId}/charges/main-oeuvre-permanente`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "mainOeuvrePermanente": [
      {
        "id": "string",
        "activityId": "string",
        "salarie": "Jean Dupont",
        "nbUnites": 8.0,
        "unite": "Heure",
        "prixUnitaire": 18.50,
        "cout": 148.00,
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "total": 148.00
  }
}
```

---

### 22. Create Main-d'oeuvre Permanente
**Endpoint:** `POST /activities/{activityId}/charges/main-oeuvre-permanente`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "salarie": "Jean Dupont",
  "nbUnites": 8.0,
  "unite": "Heure",
  "prixUnitaire": 18.50
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "salarie": "Jean Dupont",
    "nbUnites": 8.0,
    "unite": "Heure",
    "prixUnitaire": 18.50,
    "cout": 148.00,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 23. Update Main-d'oeuvre Permanente
**Endpoint:** `PUT /activities/{activityId}/charges/main-oeuvre-permanente/{moPermId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "salarie": "Jean Dupont",
  "nbUnites": 10.0,
  "unite": "Heure",
  "prixUnitaire": 18.50
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "salarie": "Jean Dupont",
    "nbUnites": 10.0,
    "unite": "Heure",
    "prixUnitaire": 18.50,
    "cout": 185.00,
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 24. Delete Main-d'oeuvre Permanente
**Endpoint:** `DELETE /activities/{activityId}/charges/main-oeuvre-permanente/{moPermId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Main-d'oeuvre permanente supprimée avec succès"
}
```

---

## Charges - Autres

### 25. Get Autres Charges for Activity
**Endpoint:** `GET /activities/{activityId}/charges/autres`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "autres": [
      {
        "id": "string",
        "activityId": "string",
        "libelle": "Transport",
        "cout": 250.00,
        "commentaire": "Transport des semences",
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ],
    "total": 250.00
  }
}
```

---

### 26. Create Autres Charge
**Endpoint:** `POST /activities/{activityId}/charges/autres`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "libelle": "Transport",
  "cout": 250.00,
  "commentaire": "Transport des semences"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "libelle": "Transport",
    "cout": 250.00,
    "commentaire": "Transport des semences",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 27. Update Autres Charge
**Endpoint:** `PUT /activities/{activityId}/charges/autres/{autreId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "libelle": "Transport",
  "cout": 300.00,
  "commentaire": "Transport des semences - Prix ajusté"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "activityId": "string",
    "libelle": "Transport",
    "cout": 300.00,
    "commentaire": "Transport des semences - Prix ajusté",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 28. Delete Autres Charge
**Endpoint:** `DELETE /activities/{activityId}/charges/autres/{autreId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Charge supprimée avec succès"
}
```

---

## Intervenants

### 29. Get Intervenants for Charge
**Endpoint:** `GET /activities/{activityId}/charges/{chargeType}/{chargeId}/intervenants`

**Headers:**
```
Authorization: Bearer {token}
```

**Path Parameters:**
- `chargeType`: "mecanisation" | "main-oeuvre-non-permanente"

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "intervenants": [
      {
        "id": "string",
        "chargeId": "string",
        "nom": "Mohamed Ali",
        "prenom": "Ahmed",
        "telephone": "+212 6 12 34 56 78",
        "email": "mohamed.ali@example.com",
        "role": "Conducteur",
        "createdAt": "2025-01-10T08:00:00Z",
        "updatedAt": "2025-01-10T08:00:00Z"
      }
    ]
  }
}
```

---

### 30. Create Intervenant
**Endpoint:** `POST /activities/{activityId}/charges/{chargeType}/{chargeId}/intervenants`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "nom": "Mohamed Ali",
  "prenom": "Ahmed",
  "telephone": "+212 6 12 34 56 78",
  "email": "mohamed.ali@example.com",
  "role": "Conducteur"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "chargeId": "string",
    "nom": "Mohamed Ali",
    "prenom": "Ahmed",
    "telephone": "+212 6 12 34 56 78",
    "email": "mohamed.ali@example.com",
    "role": "Conducteur",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T08:00:00Z"
  }
}
```

---

### 31. Update Intervenant
**Endpoint:** `PUT /activities/{activityId}/charges/{chargeType}/{chargeId}/intervenants/{intervenantId}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "nom": "Mohamed Ali",
  "prenom": "Ahmed",
  "telephone": "+212 6 12 34 56 99",
  "email": "mohamed.ali@example.com",
  "role": "Conducteur principal"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "chargeId": "string",
    "nom": "Mohamed Ali",
    "prenom": "Ahmed",
    "telephone": "+212 6 12 34 56 99",
    "email": "mohamed.ali@example.com",
    "role": "Conducteur principal",
    "createdAt": "2025-01-10T08:00:00Z",
    "updatedAt": "2025-01-10T10:00:00Z"
  }
}
```

---

### 32. Delete Intervenant
**Endpoint:** `DELETE /activities/{activityId}/charges/{chargeType}/{chargeId}/intervenants/{intervenantId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Intervenant supprimé avec succès"
}
```

---

## Productions / Tâches

### 33. Get All Productions
**Endpoint:** `GET /productions`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (optional): number - Numéro de page (défaut: 1)
- `limit` (optional): number - Nombre d'éléments par page (défaut: 20)
- `status` (optional): string - Filtrer par statut

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "productions": [
      {
        "id": "string",
        "numero": "2024-001",
        "parcelle": "Parcelle A1",
        "culture": "Blé",
        "superficie": 15.5,
        "dateDebut": "2024-10-01T00:00:00Z",
        "dateFin": "2025-06-30T00:00:00Z",
        "statut": "en-cours",
        "rendementPrevu": 4500.0,
        "rendementReel": 0.0,
        "createdAt": "2024-09-15T08:00:00Z",
        "updatedAt": "2024-09-15T08:00:00Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "totalItems": 50,
      "itemsPerPage": 20
    }
  }
}
```

---

### 34. Create Production
**Endpoint:** `POST /productions`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "numero": "2024-002",
  "parcelle": "Parcelle B2",
  "culture": "Maïs",
  "superficie": 20.0,
  "dateDebut": "2024-11-01T00:00:00Z",
  "dateFin": "2025-07-31T00:00:00Z",
  "statut": "planifie",
  "rendementPrevu": 8000.0
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "numero": "2024-002",
    "parcelle": "Parcelle B2",
    "culture": "Maïs",
    "superficie": 20.0,
    "dateDebut": "2024-11-01T00:00:00Z",
    "dateFin": "2025-07-31T00:00:00Z",
    "statut": "planifie",
    "rendementPrevu": 8000.0,
    "rendementReel": 0.0,
    "createdAt": "2024-10-15T08:00:00Z",
    "updatedAt": "2024-10-15T08:00:00Z"
  }
}
```

---

## Statistiques et Rapports

### 35. Get Activity Statistics
**Endpoint:** `GET /statistics/activities`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `startDate` (optional): string - Date de début (ISO 8601)
- `endDate` (optional): string - Date de fin (ISO 8601)
- `activityType` (optional): string - Type d'activité

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalActivities": 125,
    "activitiesByType": {
      "travail-du-sol": 15,
      "plantation": 8,
      "semis": 12,
      "irrigation": 30,
      "fertilisation": 20,
      "traitement": 10,
      "entretien": 15,
      "taille": 5,
      "recolte": 7,
      "transformation": 2,
      "compostage": 1
    },
    "activitiesByStatus": {
      "planifie": 20,
      "en-cours": 35,
      "termine": 70
    },
    "totalSuperficie": 450.5,
    "totalCost": 125000.00,
    "costBreakdown": {
      "intrants": 45000.00,
      "mecanisation": 35000.00,
      "mainOeuvreNonPermanente": 20000.00,
      "mainOeuvrePermanente": 15000.00,
      "autres": 10000.00
    }
  }
}
```

---

### 36. Get Cost Summary for Activity
**Endpoint:** `GET /activities/{activityId}/cost-summary`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "activityId": "string",
    "totalCost": 5230.50,
    "breakdown": {
      "intrants": 3700.00,
      "mecanisation": 450.00,
      "mainOeuvreNonPermanente": 480.00,
      "mainOeuvrePermanente": 185.00,
      "autres": 415.50
    },
    "details": {
      "intrants": [
        {
          "produit": "semences fèverole",
          "cout": 3700.00
        }
      ],
      "mecanisation": [
        {
          "equipement": "Tracteur 150CV",
          "cout": 450.00
        }
      ],
      "mainOeuvreNonPermanente": [
        {
          "type": "Ouvrier agricole",
          "cout": 480.00
        }
      ],
      "mainOeuvrePermanente": [
        {
          "salarie": "Jean Dupont",
          "cout": 185.00
        }
      ],
      "autres": [
        {
          "libelle": "Transport",
          "cout": 300.00
        },
        {
          "libelle": "Analyses de sol",
          "cout": 115.50
        }
      ]
    }
  }
}
```

---

## Gestion des Parcelles

### 37. Get All Parcelles
**Endpoint:** `GET /parcelles`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "parcelles": [
      {
        "id": "string",
        "code": "A1",
        "nom": "Parcelle A1",
        "superficie": 15.5,
        "unite": "Hectare",
        "typesSol": "Argileux",
        "localisation": {
          "latitude": 33.5731,
          "longitude": -7.5898
        },
        "culturesHistorique": ["Blé", "Maïs", "Tournesol"],
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

## Gestion des Cultures

### 38. Get All Cultures
**Endpoint:** `GET /cultures`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "cultures": [
      {
        "id": "string",
        "nom": "Blé",
        "varietes": ["Blé dur", "Blé tendre"],
        "categorieActivites": [
          "travail-du-sol",
          "semis",
          "fertilisation",
          "traitement",
          "recolte"
        ],
        "cycleDuree": 240,
        "rendementMoyen": 4500.0,
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| `INVALID_CREDENTIALS` | Email ou mot de passe incorrect |
| `TOKEN_EXPIRED` | Le token d'authentification a expiré |
| `TOKEN_INVALID` | Le token d'authentification est invalide |
| `UNAUTHORIZED` | Accès non autorisé |
| `NOT_FOUND` | Ressource non trouvée |
| `VALIDATION_ERROR` | Erreur de validation des données |
| `DUPLICATE_ENTRY` | Entrée dupliquée |
| `SERVER_ERROR` | Erreur interne du serveur |
| `FORBIDDEN` | Accès interdit |
| `BAD_REQUEST` | Requête invalide |

---

## Types d'activités supportés

- `travail-du-sol` - Travail du sol
- `plantation` - Plantation
- `semis` - Semis
- `irrigation` - Irrigation
- `fertilisation` - Fertilisation
- `traitement` - Traitement
- `entretien` - Entretien
- `taille` - Taille
- `recolte` - Récolte
- `transformation` - Transformation
- `compostage` - Compostage

---

## Statuts d'activité

- `planifie` - Planifié
- `en-cours` - En cours
- `termine` - Terminé
- `annule` - Annulé

---

## Notes d'implémentation

1. **Authentification**: Toutes les requêtes (sauf `/auth/login`) doivent inclure un header `Authorization: Bearer {token}`

2. **Pagination**: Les endpoints de liste supportent la pagination avec les paramètres `page` et `limit`

3. **Validation**: Toutes les données sont validées côté serveur. Les erreurs de validation retournent un code 400 avec les détails des erreurs

4. **Calculs automatiques**: Les champs `cout` dans les charges sont calculés automatiquement côté serveur

5. **Soft Delete**: Les suppressions sont des soft deletes (marquage comme supprimé) pour maintenir l'historique

6. **Dates**: Toutes les dates sont au format ISO 8601 (UTC)

7. **Monnaie**: Tous les montants sont en MAD (Dirham Marocain) avec 2 décimales

8. **Rate Limiting**: L'API implémente un rate limiting de 100 requêtes par minute par utilisateur
