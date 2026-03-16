import express from 'express';
import dotenv from 'dotenv';

// Importations des modules AUTH
import authRoutes from './module_authentification/pattern_client/routes.js';

// Importations des modules CREATE
import createClient from './module_create/pattern_client/routes.js';
import createAdmin from './module_create/pattern_admin/routes.js';

// Importations des modules READ / SEARCH
import readClient from './module_read/pattern_client/routes.js';

import readAdmin from './module_read/pattern_admin/routes.js';
import searchClient from './module_search/pattern_client/routes.js';

// Importations des modules UPDATE / DELETE
import updateClient from './module_update/pattern_client/routes.js';
import updateAdmin from './module_update/pattern_admin/routes.js';
import deleteAdmin from './module_delete/pattern_admin/routes.js';
import deleteClient from './module_delete/pattern_client/routes.js';

dotenv.config();
const app = express();
app.use(express.json());

// --- SECTION AUTHENTIFICATION ---
app.use('/api/auth', authRoutes);

// --- SECTION CLIENT (Accès à ses propres données) ---
app.use('/api/client/create', createClient); // Créer contact (9 chiffres)
app.use('/api/client/read', readClient);     // Liste ses contacts
app.use('/api/client/search', searchClient); // Chercher par ID ou Numéro
app.use('/api/client/update', updateClient); // Modifier son contact
app.use('/api/client/delete', deleteClient); // RENVOIE UNE ERREUR (Interdit)

// --- SECTION ADMIN (Gestion globale) ---
app.use('/api/admin/create', createAdmin);   // Créer Pays / Créer Admin
app.use('/api/admin/read', readAdmin);       // Voir Pays / Voir tous les contacts
app.use('/api/admin/update', updateAdmin);   // Modifier Pays
app.use('/api/admin/delete', deleteAdmin);   // Supprimer Pays / Supprimer Contact user

// Middleware Global de gestion des erreurs (Sécurité serveur)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: "Erreur serveur mal lancé ! Une erreur interne est survenue, veuillez réessayer plus tard le serveur." 
    });
});

export default app;