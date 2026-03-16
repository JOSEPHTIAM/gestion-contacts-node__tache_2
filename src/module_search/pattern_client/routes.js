import express from 'express';
import { searchContact } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Respect de l'énoncé : Voir un contact par numéro ou par ID
router.get('/contact/:criteria', checkToken, searchContact);

export default router;