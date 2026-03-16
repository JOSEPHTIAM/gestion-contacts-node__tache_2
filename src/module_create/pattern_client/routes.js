import express from 'express';
// On importe UNIQUEMENT la création ici
import { addContact } from './controllers.js'; 
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Route pour CRÉER un contact
router.post('/contact', checkToken, addContact);

export default router;